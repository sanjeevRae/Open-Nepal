import * as T from "three";

// Grid origins match tools/landscape.py. Both layers are optional, so a
// failed request can never prevent loading a save or the physical terrain.
let cover: Uint8Array | undefined;
let ranges: Uint8Array | undefined;
async function bytes(name: string, expected: number) {
  const response = await fetch("./map/" + name + ".bin?v=sentinel1");
  if (!response.ok || !response.body) throw Error(name);
  const buffer = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  if (buffer.byteLength !== expected) throw Error(name + " size");
  return new Uint8Array(buffer);
}
export async function loadLandscape() {
  await Promise.all(
    [
      bytes("landcover", 1350 ** 2).then((v) => {
        cover = v;
      }),
      bytes("ridges", 1024 ** 2 * 3).then((v) => {
        ranges = v;
      }),
    ].map((p) =>
      p.catch((e) => console.warn("Unavailable landscape layer", e)),
    ),
  );
}

// The high bits describe urban ground, forest, fields, grass, bare land,
// and water. Low bits encode brightness and vegetation from Sentinel-2.
export function surfaceAt(x: number, z: number) {
  const i = Math.floor((x + 11000) / 20),
    j = Math.floor((z + 12000) / 20);
  return cover && i >= 0 && j >= 0 && i < 1350 && j < 1350
    ? cover[j * 1350 + i]
    : -1;
}

export const groundTones = [
  [0.98, 0.97, 0.96],
  [0.53, 0.73, 0.57],
  [1.25, 0.88, 0.62],
  [0.93, 1.03, 0.9],
  [1.17, 0.95, 0.78],
  [0.52, 0.83, 0.91],
];
export const groundGrass = [0, 1, 0.76, 0.92, 0.18, 0];

export function horizon(
  scene: T.Scene,
  sunDir: { value: T.Vector3 },
  dusk: { value: number },
  warmth: { value: number },
) {
  if (!ranges) return;
  const map = new T.DataTexture(ranges, 1024, 1024, T.RGBFormat);
  // Explicit sized format for WebGL 2 immutable texture storage.
  map.internalFormat = "RGB8";
  map.magFilter = map.minFilter = T.LinearFilter;
  map.needsUpdate = true;
  const eye = new T.Vector3();
  // Sample a polar grid around the camera. The most distant rings draw
  // first. Project elevation angles into the existing skydome range so
  // depth precision and near-world occlusion remain unchanged.
  const geometry = new T.PlaneGeometry(1, 1, 384, 96);
  const material = new T.ShaderMaterial({
    uniforms: {
      land: { value: map },
      eye: { value: eye },
      haze: { value: scene.fog!.color },
      sunDir,
      dusk,
      warmth,
    },
    side: T.DoubleSide,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      uniform sampler2D land;
      uniform vec3 eye, sunDir, haze;
      uniform float dusk,warmth;
      varying vec3 ridgeColor;
      float metres(vec3 data) {return dot(data.rg,vec2(65280.,255.));}
      void main(){
        float angle=uv.x*6.28318530718;
        vec2 dir=vec2(sin(angle),-cos(angle));
        float dist=650.*pow(155.,uv.y);
        vec2 st=(eye.xz+dir*dist+vec2(80000.,110000.))/163840.;
        vec2 border=min(st,1.-st);
        float edge=smoothstep(0.,.06,min(border.x,border.y));
        vec3 sampleDEM=texture2D(land,st).rgb;
        float h=metres(sampleDEM);
        vec2 pixel=vec2(1./1024.,0.);
        float dx=metres(texture2D(land,st+pixel.xy).rgb)-h;
        float dz=metres(texture2D(land,st+pixel.yx).rgb)-h;
        vec3 normal=normalize(vec3(-dx,145.,-dz));
        float diffuse=max(0.,dot(normal,normalize(sunDir)));
        // Earth curvature and a gentle vertical exaggeration for distant
        // peaks. Close ranges blend down into the game's atmospheric fog.
        float nearBlend=smoothstep(680.,2800.,dist);
        float rise=(h-eye.y-dist*dist/12742000.)/dist;
        float slope=mix(-.078,rise*mix(.57,1.34,smoothstep(9000.,51000.,dist)),edge*nearBlend);
        vec3 lit=vec3(1.,1.-.13*warmth,1.-.25*warmth);
        vec3 rock=mix(vec3(.048,.106,.079),vec3(.19,.19,.17),smoothstep(0.,.69,sampleDEM.b));
        vec3 stone=rock*(.4+diffuse*.82)*lit;
        float snow=smoothstep(.78,.96,sampleDEM.b)*smoothstep(3000.,4700.,h);
        vec3 ice=mix(vec3(.26,.34,.48),lit*1.24,diffuse);
        vec3 ridge=mix(stone,ice,snow);
        ridge=mix(ridge,ridge*vec3(.23,.19,.41)+vec3(.045,.036,.064),dusk);
        vec3 air=mix(haze,vec3(.34,.46,.62),smoothstep(1200.,28000.,dist)*(.74-.54*dusk));
        float fog=.42+.36*smoothstep(4000.,60000.,dist)-snow*.43;
        ridgeColor=mix(haze,mix(ridge,air,fog),edge*nearBlend*smoothstep(-.025,.039,slope));
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*vec3(dir.x,slope,dir.y)*430.,1.);
      }`,
    fragmentShader: `
      varying vec3 ridgeColor;
      void main(){
        gl_FragColor=vec4(ridgeColor,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -99;
  scene.add(mesh);
  return eye;
}

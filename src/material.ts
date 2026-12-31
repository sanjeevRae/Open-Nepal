import * as T from "three";
const loader = new T.TextureLoader();
export function texture(name: string, x = 1, y = x) {
  const t = loader.load("./" + name + ".webp");
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(x, y);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export const stone = new T.MeshLambertMaterial({ map: texture("stone", 5, 5) });
export const paving = new T.MeshLambertMaterial({
  map: texture("stone", 0.8, 34),
});
export const lime = new T.MeshLambertMaterial({ map: texture("lime", 4, 1) });
export const goldLeaf = new T.MeshLambertMaterial({
  map: texture("gilt", 3, 1),
});
const wear = texture("wear");
wear.colorSpace = T.NoColorSpace;
export const paintLines = new T.MeshLambertMaterial({
  map: wear,
  vertexColors: true,
  side: T.DoubleSide,
});
paintLines.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <map_fragment>",
    `
  float chip = texture2D(map, vMapUv*2.5).r;
  diffuseColor.rgb=mix(vec3(.083,.078,.07),diffuseColor.rgb,smoothstep(.35,.78,chip));
 `,
  );
};
function surface(name: string) {
  const t = loader.load("./" + name + ".jpg");
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.setScalar(0.96);
  t.anisotropy = 8;
  if (name === "diff") t.colorSpace = T.SRGBColorSpace;
  return t;
}
// The three color attributes on the asphalt are signed edge distance,
// lane count and local dust. All surface noise stays anchored in metres.
const roughness = surface("rough");
const wet = texture("wet");
wet.colorSpace = T.NoColorSpace;
export const roadSky = { value: new T.Color(0xb79a7e) };
export const road = new T.MeshStandardMaterial({
  map: surface("diff"),
  normalMap: surface("nor_gl"),
  normalScale: new T.Vector2(0.73, 0.73),
  roughnessMap: roughness,
  roughness: 1,
  metalness: 0,
  vertexColors: true,
  side: T.DoubleSide,
});
road.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, {
    wear: { value: wear },
    wetMask: { value: wet },
    roadSky,
  });
  shader.fragmentShader =
    "uniform sampler2D wear,wetMask; uniform vec3 roadSky;\n" +
    shader.fragmentShader
      .replace("#include <color_fragment>", "")
      .replace(
        "#include <map_fragment>",
        `
    #include <map_fragment>
    float grit=texture2D(wear,vMapUv*3.71).r;
    float chips=texture2D(wear,vMapUv*.91).r;
    float patches=texture2D(wear,vMapUv*.213).r;
    float rim=smoothstep(.68,1.02,abs(vColor.r)+.24*(chips-.5)+.13*(grit-.5));
    float rut=abs(fract((vColor.r+.0001)*vColor.g)-.5);
    float tyre=1.-smoothstep(.052,.15,abs(rut-.212));
    float polished=texture2D(wetMask,vMapUv*.42).r*(1.-rim);
    diffuseColor.rgb*=clamp(.31+.67*chips+.34*patches+.29*grit,.46,1.32)*(1.-.18*tyre);
    vec3 dust=mix(vec3(.157,.144,.131),vec3(.303,.221,.153),vColor.b);
    diffuseColor.rgb=mix(diffuseColor.rgb,dust*(.31+chips*.64),rim*.67);
    diffuseColor.rgb*=1.-.15*polished;
    `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.52+.47*roughnessFactor+.17*rim-.095*tyre-.19*polished,.55,1.);
    `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
    float grazing=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
    outgoingLight=mix(outgoingLight,roadSky,.24*grazing*(1.-roughnessFactor)*polished);
    #include <opaque_fragment>
    `,
      );
};

// U stores the facade variant in bands of 256 and the repeat count within each band.
// Sampling the gradients before fract keeps the brickwork sharp at the seams.
export const facadeMap = texture("fronts");
export const homes = texture("homes");
export const facades = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  map: facadeMap,
});
facades.onBeforeCompile = (shader) => {
  shader.uniforms.newHomes = { value: homes };
  shader.uniforms.wear = { value: wear };
  shader.fragmentShader =
    "uniform sampler2D newHomes, wear;\n" +
    shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
  float seed = floor(vMapUv.x/256.);
  vec2 q = vec2(mod(vMapUv.x,256.),vMapUv.y);
  float floorIndex = floor(q.y);
  float column = floor(q.x);
  bool residential=seed>=32.;
  float style=mod(seed,32.);
  bool useNew=floorIndex<1.? (residential||mod(style+column,3.)==0.) : mod(style,3.)!=0.;
  float row=floorIndex<1.?(residential?1.:useNew?0.:mod(style+column,2.)):2.+mod(floor(style/4.),2.);
  float variant=mod(style+(floorIndex<1.&&!residential?column:0.),4.);
  vec2 tile = vec2(variant,3.-row);
  vec2 st = (tile + .018 + .964*fract(q))*.25;
  vec4 wall= useNew?textureGrad(newHomes,st,dFdx(vMapUv)*.241,dFdy(vMapUv)*.241):textureGrad(map,st,dFdx(vMapUv)*.241,dFdy(vMapUv)*.241);
  float ao = smoothstep(0.,.40,q.y)*.43+.57;
  vec2 grainUV=vec2(q.x*.41,q.y*.088);
  float stain=texture2D(wear,grainUV).r;
  float shadow=1.-.22*smoothstep(.73,1.,fract(q.y));
  float tint=fract(sin(style*19.+column*12.)*442.3);
  vec3 finish=mix(vec3(.93,.96,1.05),vec3(1.09,.99,.89),tint);
  float leaks = texture2D(wear,vec2(q.x*1.28,q.y*.132+seed*.34)).r;
  float mottling = texture2D(wear,q*vec2(.28,.35)+seed*.138).r;
  float salt = smoothstep(.56,.78,leaks+.22*mottling)*(1.-smoothstep(.15,1.1,q.y));
  float drips = smoothstep(.62,.89,leaks)*smoothstep(.23,.84,fract(q.y));
  wall.rgb=mix(wall.rgb,wall.rgb*vec3(.57,.435,.318),salt*.74+drips*.54);
  diffuseColor*=wall*vec4(ao*shadow*(.68+.32*stain+.21*mottling)*finish,1.);
`,
    );
};

// The street mesh uses world-space UVs at eight metres per repeat.
export function scanned(name: string, x: number, y = x, tint = 0xffffff) {
  const map = texture("surfaces/" + name + "_Diffuse", x, y);
  const normalMap = texture("surfaces/" + name + "_nor_gl", x, y);
  normalMap.colorSpace = T.NoColorSpace;
  return new T.MeshPhongMaterial({
    map,
    normalMap,
    normalScale: new T.Vector2(0.64, 0.64),
    specular: 0x151312,
    shininess: 11,
    color: tint,
    side: T.DoubleSide,
  });
}
export const pavers = scanned("red_brick_pavers", 8 / 1.8);
export const gravel = scanned("gravel", 3.4);
export const pavement = scanned("concrete_pavement", 3.7);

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
export const road = new T.MeshPhongMaterial({
  map: texture("asphalt", 0.6),
  specularMap: texture("wet", 0.42),
  shininess: 32,
  specular: 0xffd391,
  side: T.DoubleSide,
});
road.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
 float skyPower = pow(1.0 - abs(dot(normal,normalize(vViewPosition))), 3.0);
 outgoingLight = mix(outgoingLight,vec3(.55,.53,.49),specularStrength * skyPower*.6);
 #include <opaque_fragment>`,
  );
};

// U stores the facade variant in bands of 256 and the repeat count within each band.
// Sampling the gradients before fract keeps the brickwork sharp at the seams.
export const facadeMap = texture("fronts");
export const facades = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  map: facadeMap,
});
facades.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <map_fragment>",
    `
  float seed = floor(vMapUv.x/256.);
  vec2 q = vec2(mod(vMapUv.x,256.),vMapUv.y);
  float floorIndex = floor(q.y);
  float column = floor(q.x);
  float row = floorIndex<1. ? mod(seed+column,2.) : (mod(seed,5.)<2.?2.:3.);
  float variant = mod(seed + column + floorIndex,4.);
  vec2 tile = vec2(variant,3.-row);
  vec2 st = (tile + .018 + .964*fract(q))*.25;
  vec4 wall=textureGrad(map,st,dFdx(vMapUv)*.241,dFdy(vMapUv)*.241);
  float ao = smoothstep(0.,.40,q.y)*.43+.57;
  diffuseColor*=wall*vec4(vec3(ao),1.);
`,
  );
};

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

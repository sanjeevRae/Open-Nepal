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
export const goldLeaf = new T.MeshStandardMaterial({
  map: texture("gilt", 3, 1),
  roughness: 0.37,
  metalness: 0.37,
});
function surface(name: string) {
  const t = loader.load("./" + name + ".jpg");
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.setScalar(0.96);
  t.anisotropy = 8;
  if (name === "diff") t.colorSpace = T.SRGBColorSpace;
  return t;
}
export const road = new T.MeshStandardMaterial({
  map: surface("diff"),
  normalMap: surface("nor_gl"),
  normalScale: new T.Vector2(0.65, 0.65),
  roughnessMap: surface("rough"),
  roughness: 0.93,
  side: T.DoubleSide,
});
const damp = texture("wet", 0.32);
road.onBeforeCompile = (shader) => {
  shader.uniforms.damp = { value: damp };
  shader.fragmentShader =
    "uniform sampler2D damp;\n" +
    shader.fragmentShader
      .replace(
        "#include <roughnessmap_fragment>",
        `
 #include <roughnessmap_fragment>
 float puddle=smoothstep(.28,.78,texture2D(damp,vMapUv*.28).r);
 roughnessFactor=mix(roughnessFactor,.19,puddle);
 diffuseColor.rgb*=1.-puddle*.37;
 `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
 float graze=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.32,.37,.42)*graze*(.13+.61*puddle);
 #include <opaque_fragment>`,
      );
};

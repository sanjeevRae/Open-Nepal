import * as T from "three";
import type { Block } from "./wallCollision";

// A local projection of the actual building outlines for devices without
// live shadow maps. The grid moves in exact 16 m steps to avoid shimmer.
const size = 192,
  density = 4;
const source = document.createElement("canvas");
source.width = source.height = size * density;
const ctx = source.getContext("2d")!;
const shade = new T.CanvasTexture(source);
shade.generateMipmaps = false;
shade.minFilter = T.LinearFilter;
shade.flipY = false;
const anchor = new T.Vector3();
const sun = new T.Vector2();
const receivers = new WeakSet<T.Material>();
export function receiveGroundLight(material: T.Material) {
  if (receivers.has(material)) return;
  receivers.add(material);
  const original = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-street";
  material.onBeforeCompile = (shader, renderer) => {
    original.call(material, shader, renderer);
    Object.assign(shader.uniforms, {
      streetShadow: { value: shade },
      streetOrigin: { value: anchor },
    });
    shader.vertexShader =
      "varying vec2 streetXZ;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        `
    #include <project_vertex>
    streetXZ=(modelMatrix*vec4(transformed,1.)).xz;
  `,
      );
    shader.fragmentShader =
      "uniform vec3 streetOrigin; uniform sampler2D streetShadow; varying vec2 streetXZ;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   if(streetOrigin.z>0.){
     vec2 q=(streetXZ-streetOrigin.xy)/${size}.;
     float fade=1.-smoothstep(.37,.49,max(abs(q.x),abs(q.y)));
     float amount=texture2D(streetShadow,.5+q).a*fade*streetOrigin.z;
     outgoingLight*=1.-vec3(.62,.565,.47)*amount;
   }
   #include <opaque_fragment>
  `,
      );
  };
}
export function setProjection(direction: T.Vector3) {
  sun.set(-direction.x / direction.y, -direction.z / direction.y);
}
let version = -1;
let previousSun = Infinity;
export function projectShadows(
  p: T.Vector3,
  low: boolean,
  revision: number,
  tiles: Iterable<{ blocks: Block[] }>,
) {
  if (!low) {
    anchor.z = 0;
    return;
  }
  const x = Math.round(p.x / 16) * 16,
    z = Math.round(p.z / 16) * 16;
  if (
    anchor.z &&
    anchor.x === x &&
    anchor.y === z &&
    version === revision &&
    previousSun === sun.x
  )
    return;
  version = revision;
  previousSun = sun.x;
  anchor.set(x, z, sun.y > 3 ? 0.59 : 1);
  ctx.setTransform(
    density,
    0,
    0,
    density,
    (size / 2 - x) * density,
    (size / 2 - z) * density,
  );
  ctx.clearRect(x - size / 2, z - size / 2, size, size);
  ctx.fillStyle = "#000";
  for (const tile of tiles)
    for (const { a, x: l, z: t, X: r, Z: b, h } of tile.blocks) {
      if (!h) continue;
      const dx = sun.x * h,
        dz = sun.y * h;
      if (
        l + Math.min(0, dx) > x + 96 ||
        r + Math.max(0, dx) < x - 96 ||
        t + Math.min(0, dz) > z + 96 ||
        b + Math.max(0, dz) < z - 96
      )
        continue;
      // Each projected wall is filled separately so opposing windings do not
      // cancel one another on an L-shaped block.
      for (let j = a.length - 2, i = 0; i < a.length; j = i, i += 2) {
        ctx.beginPath();
        ctx.moveTo(a[j], a[j + 1]);
        ctx.lineTo(a[i], a[i + 1]);
        ctx.lineTo(a[i] + dx, a[i + 1] + dz);
        ctx.lineTo(a[j] + dx, a[j + 1] + dz);
        ctx.fill();
      }
    }
  shade.needsUpdate = true;
}

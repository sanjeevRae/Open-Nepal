import * as T from "three";
import type { Body } from "./traffic";

// One draw call for both tracks. Each segment follows the actual rear-axle
// contact path rather than the direction in which the bonnet is pointing.
export function tyreTracks(scene: T.Scene) {
  const count = 240;
  const strip = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const ink = new T.MeshBasicMaterial({
    color: 0x251d19,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new T.InstancedMesh(strip, ink, count);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.count = 0;
  scene.add(mesh);
  const previous = [new T.Vector3(), new T.Vector3()];
  const pose = new T.Object3D(),
    point = new T.Vector3();
  let cursor = 0,
    linked = false,
    lastTime = -Infinity;
  return (time: number, b?: Body, height = 0) => {
    // Fade the remaining rubber together once the slide ends.
    ink.opacity = 0.48 * (1 - T.MathUtils.smoothstep(time - lastTime, 4, 7));
    if (!ink.opacity) mesh.count = cursor = 0;
    if (!b) {
      linked = false;
      return;
    }
    const c = Math.cos(b.yaw),
      s = Math.sin(b.yaw),
      rear = b.halfLength * 0.62;
    for (let side = 0; side < 2; side++) {
      const lateral = (side ? 1 : -1) * b.halfWidth * 0.79;
      point.set(
        b.x + c * lateral - s * rear,
        height + 0.039,
        b.z + s * lateral + c * rear,
      );
      const last = previous[side],
        len = point.distanceTo(last);
      if (linked && len > 0.005 && len < 1.2) {
        pose.position.lerpVectors(last, point, 0.5);
        pose.rotation.set(
          -Math.asin((point.y - last.y) / len),
          Math.atan2(point.x - last.x, point.z - last.z),
          0,
          "YXZ",
        );
        pose.scale.set(b.halfWidth * 0.19, 1, len + 0.012);
        pose.updateMatrix();
        mesh.setMatrixAt(cursor, pose.matrix);
        lastTime = time;
        cursor = (cursor + 1) % count;
        mesh.count = Math.min(count, mesh.count + 1);
        mesh.instanceMatrix.needsUpdate = true;
      }
      last.copy(point);
    }
    linked = true;
  };
}

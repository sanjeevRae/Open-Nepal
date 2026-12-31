import * as T from "three";

// Split the existing west.glb scooter along the two axles authored in
// tools/west_models.py. Reuse the vertex colours and share each wheel.
let parts: T.Mesh[] | undefined;
export function scooterRig(model: T.Mesh) {
  if (!parts) {
    const geo = model.geometry.clone().rotateY(Math.PI / 2);
    const p = geo.getAttribute("position"),
      idx = geo.index!;
    const groups: number[][] = [[], [], []];
    const a = new T.Vector3(),
      b = new T.Vector3(),
      c = new T.Vector3();
    for (let i = 0; i < idx.count; i += 3) {
      const ids = [idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)];
      a.fromBufferAttribute(p, ids[0])
        .add(b.fromBufferAttribute(p, ids[1]))
        .add(c.fromBufferAttribute(p, ids[2]))
        .multiplyScalar(1 / 3);
      // Fold away the kickstand under the floorboard.
      if (a.y < 0.31 && a.z > 0.3 && a.z < 0.48 && Math.abs(a.x) > 0.09)
        continue;
      const wheel =
        Math.abs(a.x) < 0.092 &&
        Math.hypot(Math.abs(a.z) - 0.62, a.y - 0.272) < 0.274;
      groups[wheel ? (a.z < 0 ? 1 : 2) : 0].push(...ids);
    }
    parts = groups.map((ids, i) => {
      const part = geo.clone();
      part.setIndex(ids);
      const m = new T.Mesh(part, model.material);
      if (i) {
        m.position.set(0, 0.272, i === 1 ? -0.62 : 0.62);
        part.translate(0, -m.position.y, -m.position.z);
        m.rotation.order = "YXZ";
      }
      m.castShadow = m.receiveShadow = true;
      return m;
    });
  }
  const root = new T.Group();
  const [body, front, rear] = parts.map((p) => p.clone());
  root.add(body, front, rear);
  return {
    root,
    door() {},
    update(travel: number, steer: number) {
      front.rotation.x = rear.rotation.x = -travel / 0.272;
      front.rotation.y = -steer;
    },
  };
}

// The supplied scans have one textured mesh and no skeleton. Preserve the
// atlas and fit the surface to the same bind pose as the gameplay solver.
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { dogAnimator, fitDog } from "./dog";
import { personRig } from "./figure";
import { meshIslands, distantGeometry, readySimplifier } from "./meshIslands";
import { human } from "./art";

const models = new Map<string, T.Group>();
export const castTemplate = (id: string) => models.get(id);
const residents = [
  "bishesh",
  "basket",
  "elder",
  "couple",
  "manish",
  "student",
  "conductor",
  "boju",
  "jeni",
  "couple",
  "local",
  "sudeep",
];
const drivers = ["local", "manish", "bishesh"];
const { smoothstep: smooth } = T.MathUtils;
const skins = new Map<string, ReturnType<typeof fit>>();
export async function loadCast() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  await readySimplifier;
  await Promise.all(
    [
      ...new Set([
        ...residents.filter((id) => id !== "sudeep"),
        "students",
        "dog-a",
        "dog-b",
        "monkey",
      ]),
    ].map(async (id) => {
      try {
        const { scene } = await loader.loadAsync("./local/" + id + ".glb");
        const box = new T.Box3().setFromObject(scene, true);
        scene.userData.bounds = {
          min: box.min.toArray(),
          max: box.max.toArray(),
        };
        const part = scene.getObjectByProperty("isMesh", true) as T.Mesh<
          T.BufferGeometry,
          T.MeshStandardMaterial
        >;
        part.castShadow = part.receiveShadow = true;
        if (part.material.map) part.material.map.anisotropy = 4;
        models.set(id, scene);
        if (residents.includes(id)) skins.set(id, fit(part, id));
        if (id === "couple") skins.set("sudeep", fit(part, "sudeep"));
      } catch (e) {
        console.warn("Cast model unavailable", id, e);
      }
    }),
  );
}

// Decode the quantised coordinates before fitting, without touching the
// geometry used by the static paired/group instances at city sights.
export function surface(mesh: T.Mesh) {
  const geo = mesh.geometry.clone() as T.BufferGeometry;
  const p = geo.attributes.position;
  const xyz = new T.Float32BufferAttribute(new Float32Array(p.count * 3), 3);
  const v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
    xyz.setXYZ(i, v.x, v.y, v.z);
  }
  geo.setAttribute("position", xyz);
  geo.computeBoundingBox();
  return geo;
}
// The student was scanned leaning, with one leg extended and the other
// shoe across the centre line. Undo that pose before computing skin weights.
// Measurements are in the rig's 1.87 m space, after rotating to face -Z.
function standStudent(v: T.Vector3, normal: T.Vector3) {
  const { x, y, z } = v;
  const head = smooth(y, 1.46, 1.62);
  const tilt = -0.255 * head;
  const hips = 0.012 + 0.041 * smooth(y, 1, 1.45);
  v.x = (x - hips) * Math.cos(tilt) - (y - 1.52) * Math.sin(tilt);
  v.y = 1.52 + (y - 1.52) * Math.cos(tilt) + (x - hips) * Math.sin(tilt);
  v.z -= 0.072;
  if (head) normal.applyAxisAngle(forwardAxis, tilt);
  if (y >= 0.72) return;

  // Below the hem the empty strip between the stockings is at x=0.087,
  // not x=0. Keep each sole rigid, including the duplicated UV seam vertices.
  const right = x > 0.087;
  const shin = T.MathUtils.clamp((y - 0.112) / 0.431, 0, 1);
  const ax = right ? 0.394 - 0.193 * shin : 0.001 - 0.085 * shin;
  const az = (right ? 0.161 : 0.147) - 0.066 * shin;
  const twist = (right ? 0.697 : 0.09) * (1 - smooth(y, 0.12, 0.43));
  const w = 1 - smooth(y, 0.535, 0.72);
  const tx =
    (right ? 0.111 : -0.111) +
    (x - ax) * Math.cos(twist) +
    (z - az) * Math.sin(twist);
  const tz =
    (z - az) * Math.cos(twist) - (x - ax) * Math.sin(twist) - 0.016 * shin;
  v.x = T.MathUtils.lerp(v.x, tx, w);
  v.z = T.MathUtils.lerp(v.z, tz, w);
  if (right) v.y -= 0.01347 * w;
  normal.applyAxisAngle(upAxis, twist);
}
const forwardAxis = new T.Vector3(0, 0, 1);
const upAxis = new T.Vector3(0, 1, 0);

function fit(
  mesh: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>,
  id: string,
) {
  const geo = surface(mesh),
    p = geo.attributes.position;
  let ids = geo.index!;
  if (id === "couple" || id === "sudeep") {
    // The sari-clad resident is the left member of the pair viewed from +Z.
    const keep: number[] = [];
    const mid = geo.boundingBox!.getCenter(new T.Vector3()).x;
    for (let i = 0; i < ids.count; i += 3) {
      const [a, b, c] = [ids.getX(i), ids.getX(i + 1), ids.getX(i + 2)];
      const left = (p.getX(a) + p.getX(b) + p.getX(c)) / 3 < mid;
      if (left === (id === "couple")) keep.push(a, b, c);
    }
    geo.setIndex(keep);
    ids = geo.index!;
  }
  const bounds = new T.Box3(),
    v = new T.Vector3();
  for (let i = 0; i < ids.count; i++)
    bounds.expandByPoint(v.fromBufferAttribute(p, ids.getX(i)));
  const scale = 1.87 / (bounds.max.y - bounds.min.y);
  // Backpacks, a doko, lifted hands and asymmetrical poses skew box centres.
  const head = new T.Vector3();
  let count = 0;
  for (let i = 0; i < ids.count; i++) {
    v.fromBufferAttribute(p, ids.getX(i));
    if ((v.y - bounds.min.y) * scale > 1.65) {
      head.add(v);
      count++;
    }
  }
  head.divideScalar(count);
  const indices = new Uint16Array(p.count * 4),
    weights = new Float32Array(p.count * 4);
  const longDress = id === "boju" || id === "couple" || id === "basket";
  // Only the short-sleeve scan has detached hands. The others have
  // pockets, luggage, folded hands or joined clothing at the wrist.
  const fixedArms = id !== "local";
  const cut = bounds.min.y + 1.22 / scale;
  const islands = fixedArms ? undefined : meshIslands(geo, cut);
  const hands = new Set<number>();
  if (islands) {
    for (let i = 0; i < p.count; i++) {
      const y = (p.getY(i) - bounds.min.y) * scale;
      if (y > 0.79 && y < 0.91 && Math.abs(p.getX(i) - head.x) * scale > 0.268)
        hands.add(islands[i]);
    }
  }
  const angle = id === "basket" ? -Math.PI / 2 : Math.PI,
    axis = new T.Vector3(0, 1, 0);
  const normal = geo.attributes.normal,
    n = new T.Vector3();
  head.y = bounds.min.y;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
      .sub(head)
      .multiplyScalar(scale)
      .applyAxisAngle(axis, angle);
    v.z += 0.025;
    n.fromBufferAttribute(normal, i).applyAxisAngle(axis, angle);
    if (id === "student") standStudent(v, n);
    normal.setXYZ(i, n.x, n.y, n.z);
    const { x, y, z } = v;
    const k = i * 4,
      side = x > 0 ? 1 : 0,
      arm = 1 + side * 4,
      leg = arm + 2;
    // Separate the load on the back from the person carrying it.
    const pack = id === "basket" && z > 0.14;
    const neck = pack ? 0 : smooth(y, 1.51, 1.65);
    const armMask = !islands
      ? 0
      : y < 1.18
        ? Number(hands.has(islands[i]))
        : smooth(Math.abs(x), 0.176, 0.223) * (1 - smooth(y, 1.38, 1.55));
    const legMask = (1 - smooth(y, 0.79, 1.015)) * (1 - armMask);
    if (id === "student" && y >= 0.6 && y <= 1.015) {
      // The skirt is one continuous surface. Blend its centre across both
      // thighs, fading out before the hand and bag at the hip.
      const across = smooth(x, -0.076, 0.076);
      const hand = smooth(x, 0.075, 0.135) * (1 - smooth(z, -0.095, -0.06));
      const follow =
        (1 - smooth(y, 0.675, 0.94)) * (1 - hand * smooth(y, 0.76, 0.81));
      indices.set([0, 3, 7, 0], k);
      weights.set([1 - follow, follow * (1 - across), follow * across, 0], k);
    } else if (legMask > 0 && armMask < 0.03) {
      const ankle = 1 - smooth(y, id === "student" ? 0.125 : 0.08, 0.2),
        knee = 1 - smooth(y, 0.41, 0.62);
      if (longDress && y > 0.09) {
        const blend = smooth(x, -0.15, 0.15);
        const move = legMask * (0.57 + 0.43 * (1 - smooth(y, 0.12, 0.37)));
        indices.set([0, 3, 7, leg + 1], k);
        weights.set(
          [
            1 - move,
            move * (1 - blend) * (1 - knee * 0.34),
            move * blend * (1 - knee * 0.34),
            move * knee * 0.34,
          ],
          k,
        );
      } else {
        indices.set([0, leg, leg + 1, 9 + side], k);
        weights.set(
          [
            1 - legMask,
            legMask * (1 - knee),
            legMask * (knee - ankle),
            legMask * ankle,
          ],
          k,
        );
      }
    } else {
      const elbow = 1 - smooth(y, 1.1, 1.27);
      indices.set([0, arm, arm + 1, 11], k);
      weights.set(
        [1 - armMask - neck, armMask * (1 - elbow), armMask * elbow, neck],
        k,
      );
    }
    p.setXYZ(i, x, y, z);
  }
  geo.setAttribute("skinIndex", new T.BufferAttribute(indices, 4));
  geo.setAttribute("skinWeight", new T.BufferAttribute(weights, 4));
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  const far = distantGeometry(geo, 1800);
  return { geo, far, material: mesh.material, fixedArms, longDress };
}
// Unnamed townspeople for the crowd. Named residents are never duplicated.
export const townsfolk = () =>
  ["couple", "local", "elder", "boju", "student", "basket"].flatMap(
    (id) => {
      const s = skins.get(id);
      return s ? [{ id, geo: s.geo, material: s.material }] : [];
    },
  );
export function citizen(index: number, driver = false, passenger = false) {
  const requested = driver ? drivers[index % drivers.length] : residents[index];
  const id = skins.has(requested)
    ? requested
    : skins.has("local")
      ? "local"
      : skins.keys().next().value;
  if (!id) return human(passenger, false);
  const template = skins.get(id)!;
  const rig = personRig(),
    { g, torso, limbs, joints, ankles, bones } = rig;
  const neck = new T.Bone();
  neck.position.y = 0.62;
  torso.add(neck);
  bones.push(neck);
  let material = template.material;
  if (id === "couple" && index === 9) {
    // Laxmi and Sita share a base mesh. Dye the gold fabric separately,
    // keeping the original folds, skin, blouse and jewellery.
    material = material.clone();
    material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        "varying float bindHeight;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n bindHeight=position.y;",
        );
      shader.fragmentShader =
        "varying float bindHeight;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
      #include <map_fragment>
      vec3 fabric=diffuseColor.rgb;
      float dye=(1.-smoothstep(1.5,1.56,bindHeight))*smoothstep(.69,.86,fabric.g/max(.02,fabric.r))*smoothstep(.021,.065,fabric.g-fabric.b);
      diffuseColor.rgb=mix(fabric, fabric*vec3(.89,.075,.17),dye);`,
        );
    };
  }
  const mesh = new T.SkinnedMesh(template.geo, material);
  mesh.name = id;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 0.92, 0), 1.54);
  g.add(mesh);
  g.updateMatrixWorld(true);
  mesh.bind(new T.Skeleton(bones));
  g.name = "Resident · " + id;
  g.userData.face = index + 1;
  g.userData.neck = neck;
  g.userData.model = id;
  g.userData.fixedArms = template.fixedArms;
  g.userData.longDress = template.longDress;
  g.userData.detail = (far: boolean) =>
    (mesh.geometry = far ? template.far : template.geo);
  g.scale.setScalar(0.946);
  if (passenger) {
    torso.rotation.x = -0.19;
    for (let n = 0; n < 2; n++) {
      limbs[n * 2].rotation.x = 0.39;
      joints[n * 2].rotation.x = 0.6;
      limbs[n * 2 + 1].rotation.set(1.08, 0, (n ? 1 : -1) * 0.25);
      joints[n * 2 + 1].rotation.x = -1.45;
      ankles[n].rotation.x = 0.39;
    }
  }
  return { g, torso, limbs, joints, ankles };
}

// Both dog scans are seated. Keep the silhouette at rest. Give the head,
// tail and four paw regions independent weights for attention and following.
export function animal(root: T.Group, id: string, height: number) {
  const monkey = id === "monkey";
  const template =
    models.get(id) ?? (!monkey && (models.get("dog-b") ?? models.get("dog-a")));
  const bone = (x: number, y: number, z: number) => {
    const b = new T.Bone();
    b.position.set(x, y, z);
    root.add(b);
    return b;
  };
  const torso = bone(0, 0, 0),
    head = bone(0, height * 0.68, -0.21 * height),
    tail = bone(0, 0.19 * height, 0.21 * height);
  const legs = [-1, 1].flatMap((x) =>
    [-1, 1].map((z) =>
      bone(x * 0.13 * height, 0.4 * height, z * 0.15 * height),
    ),
  );

  if (template) {
    const part = template.getObjectByProperty("isMesh", true) as T.Mesh;
    const geo = surface(part);
    const yaw = monkey
      ? Math.PI
      : id === "dog-b"
        ? -Math.PI / 2
        : Math.PI * 0.753;
    geo.rotateY(yaw);
    geo.computeBoundingBox();
    const b = geo.boundingBox!,
      k = height / (b.max.y - b.min.y);
    const center = b.getCenter(new T.Vector3());
    geo.translate(-center.x, -b.min.y, -center.z);
    geo.scale(k, k, k);
    if (!monkey) {
      const ready = fitDog(geo, id === "dog-a", height);
      const mesh = new T.SkinnedMesh(ready, part.material);
      mesh.castShadow = mesh.receiveShadow = true;
      root.add(mesh);
      legs.push(...Array.from({ length: 4 }, () => bone(0, 0, 0)));
      for (const l of legs) l.position.setScalar(0);
      root.updateWorldMatrix(true, true);
      mesh.bind(new T.Skeleton([torso, head, tail, ...legs]));
      root.userData.model = id;
      const poseDog = dogAnimator(mesh, legs, height);
      return { head, torso, tail, legs, poseDog };
    }
    const p = geo.attributes.position,
      indices = new Uint16Array(p.count * 4),
      weights = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / height,
        z = p.getZ(i) / height;
      const neck = smooth(y, 0.7, 0.82);
      const wag = (1 - smooth(y, 0.18, 0.34)) * smooth(z, 0.04, 0.28);

      indices.set([0, 1, 2, 0], i * 4);
      weights.set([1 - neck - wag, neck, wag, 0], i * 4);
    }
    geo.setAttribute("skinIndex", new T.BufferAttribute(indices, 4));
    geo.setAttribute("skinWeight", new T.BufferAttribute(weights, 4));
    const mesh = new T.SkinnedMesh(geo, part.material);
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
    root.updateWorldMatrix(true, true);
    mesh.bind(new T.Skeleton([torso, head, tail, ...legs]));
    root.userData.model = id;
  }
  return { head, torso, tail, legs, poseDog: undefined };
}

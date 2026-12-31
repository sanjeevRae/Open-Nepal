import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { gearFraction, turn, type Transfer } from "./boarding";
import { reach } from "./boardingPose";
import { reflection, type human } from "./art";

type Actor = ReturnType<typeof human>;
const { smoothstep: smooth } = T.MathUtils;
const up = new T.Vector3(0, 1, 0);

export async function loadHelmet() {
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync("./helmet.glb");
  scene.rotation.y = -Math.PI / 2;
  // Set the origin between the ears. Original model includes the strap.
  scene.position.set(-0.005, -0.733, 0);
  const sky = reflection.clone();
  sky.mapping = T.EquirectangularReflectionMapping;
  sky.needsUpdate = true;
  scene.traverse((part) => {
    if (!(part instanceof T.Mesh)) return;
    part.castShadow = part.receiveShadow = true;
    part.material.side = T.DoubleSide;
    part.material.envMap = sky;
    part.material.envMapIntensity = 0.36;
    part.material.map.anisotropy = 4;
  });
  return scene;
}

// One real helmet per personal vehicle. Always transform the same object,
// including during the change between the walking and riding skeletons.
export function outfit(bike: T.Group, shell: T.Group, scooter = false) {
  const helmet = new T.Group();
  helmet.name = "STUDDS";
  helmet.add(shell.clone());
  helmet.scale.setScalar(0.309);
  bike.add(helmet);
  const seat = new T.Vector3(
    0,
    scooter ? 0.955 : 1.022,
    scooter ? 0.106 : 0.27,
  );
  const mount = new T.Vector3(),
    head = new T.Vector3(),
    grip = new T.Vector3();
  const inv = new T.Quaternion(),
    aim = new T.Quaternion();
  const parkRotation = new T.Quaternion().setFromAxisAngle(up, -0.22);
  function park() {
    helmet.position.copy(seat);
    helmet.quaternion.copy(parkRotation);
    helmet.visible = true;
    helmet.userData.state = "parked";
  }
  park();
  function update(
    person: T.Group | undefined,
    classic: boolean,
    walker: Actor,
    t?: Transfer,
  ) {
    if (!person) {
      park();
      return;
    }
    helmet.visible = person.visible;
    const neck: T.Object3D = person.userData.neck;
    const q = t ? Math.min(1, t.progress / gearFraction) : 1;
    const get = smooth(q, 0.21, 0.8);
    const side = t?.side ?? 1;
    if (t && q < 1) {
      // Face the saddle and lean in to lift the shell with the near hand.
      const bend = smooth(q, 0, 0.2) * (1 - smooth(q, 0.24, 0.52));
      person.rotation.y = turn(person.rotation.y, -t.yaw + side * 1.13, bend);
      walker.torso.rotation.x -= 0.61 * bend;
      neck.rotation.x -= 0.13 * bend;
    }
    if (person.userData.topi) person.userData.topi.visible = q < 0.45;
    helmet.userData.state = q <= 0.21 ? "parked" : q >= 0.8 ? "worn" : "held";
    bike.getWorldQuaternion(inv).invert();
    neck.getWorldQuaternion(aim).premultiply(inv);
    head.set(0, classic ? 0.247 : 0.202, classic ? 0.004 : -0.041);
    bike.worldToLocal(neck.localToWorld(head));
    helmet.quaternion.copy(parkRotation).slerp(aim, get);
    helmet.position.copy(seat);
    if (q >= 0.8) helmet.position.copy(head);
    else if (q > 0.21) {
      // Clear the rider's nose before lowering the opening over the crown.
      const lift = smooth(q, 0.21, 0.63),
        lower = smooth(q, 0.63, 0.8);
      mount.set(0, 0.235, -0.035).applyQuaternion(aim);
      helmet.position
        .lerp(head, lift)
        .addScaledVector(mount, lift * (1 - lower));
      helmet.position.z -= 0.345 * Math.sin(Math.PI * lift);
      helmet.rotateX(0.24 * Math.sin(Math.PI * get));
    }
    if (!t || q >= 1) return;
    for (const sign of [-1, 1]) {
      const weight =
        smooth(q, sign === side ? 0.29 : 0.025, sign === side ? 0.51 : 0.195) *
        (1 - smooth(q, 0.815, 1));
      if (!weight) continue;
      // Hand targets in the skeleton's parent frame, independent of bike yaw.
      grip
        .set(
          sign * 0.14 * (sign === side ? 1 : 2 * smooth(q, 0.26, 0.49) - 1),
          -0.054,
          -0.012,
        )
        .applyQuaternion(helmet.quaternion)
        .add(helmet.position);
      person.worldToLocal(bike.localToWorld(grip));
      reach(
        walker,
        sign < 0 ? 0 : 2,
        grip,
        new T.Vector3(sign * 0.55, -0.69, -0.4),
        weight,
      );
    }
  }
  return { helmet, update, park };
}

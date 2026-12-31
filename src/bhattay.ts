import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { group, ridingHelmet, type human } from "./art";

// An independent skeleton per pose, one set of texture and vertex buffers.
// Pose references match the gameplay IK solver used by the classic character.
function rig(g: T.Group, riding: boolean): ReturnType<typeof human> {
  const bone = (name: string) => {
    const b = g.getObjectByName(name);
    if (!(b instanceof T.Bone)) throw Error("Missing Bhattay bone " + name);
    return b;
  };
  const body = g.getObjectByName("Bhattay");
  if (!(body instanceof T.SkinnedMesh)) throw Error("Missing Bhattay skin");
  body.boundingSphere = new T.Sphere(new T.Vector3(0, 0.93, 0), 1.48);
  body.castShadow = body.receiveShadow = true;
  const torso = bone("Spine"),
    neck = bone("Neck");
  const limbs = [
    bone("ShoulderL"),
    bone("HipL"),
    bone("ShoulderR"),
    bone("HipR"),
  ];
  const joints = [bone("ElbowL"), bone("KneeL"), bone("ElbowR"), bone("KneeR")];
  const ankles = [bone("AnkleL"), bone("AnkleR")];
  g.userData.neck = neck;
  g.userData.face = 0;
  if (riding) {
    torso.rotation.x = -0.26;
    neck.rotation.x = 0.2;
    const helmet = group(neck, 0, -0.668, -0.027);
    helmet.scale.set(0.852, 0.915, 0.842);
    ridingHelmet(helmet);
    for (const i of [0, 1]) {
      const side = i ? 1 : -1;
      limbs[i * 2].rotation.set(0.635, 0, side * 0.236);
      joints[i * 2].rotation.x = 0.665;
      limbs[i * 2 + 1].rotation.set(1.08, 0, side * 0.23);
      joints[i * 2 + 1].rotation.x = -1.45;
      ankles[i].rotation.x = 0.39;
    }
  }
  return { g, torso, limbs, joints, ankles };
}

export async function loadBhattay() {
  const { scene } = await new GLTFLoader().loadAsync("./bhattay.glb?rig=2");
  const bike = clone(scene) as T.Group;
  return { walker: rig(scene, false), rider: rig(bike, true).g };
}

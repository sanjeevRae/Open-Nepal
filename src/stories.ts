import * as T from "three";
import { V, bike, group, finish, finishes, box, cyl, bake } from "./art";
import { local, angle } from "./street";
import * as sound from "./sound";

export const rescue = 6,
  postcards = 7;
export const stories = [
  {
    name: "Roadside Rescue",
    icon: "bike",
    reward: 600,
    time: 150,
    steps: [
      "Meet Kiran by the pagoda",
      "Get a repair kit from the mechanic",
      "Fix Kiran’s bike",
    ],
    actions: ["Talk to Kiran", "Choose a tool kit", "Repair the bike"],
    points: [local(-6.6, -52), local(-6.6, -72), local(-6.6, -52)],
  },
  {
    name: "Boudha Postcards",
    icon: "camera",
    reward: 550,
    time: 180,
    steps: [
      "Meet Nima at the south wall",
      "Photograph the prayer wheels",
      "Photograph the dome from the east",
      "Bring both photos to Nima",
    ],
    actions: [
      "Speak to Nima",
      "Frame the wheels",
      "Frame the dome",
      "Give Nima the photos",
    ],
    points: [
      new V(4141.6, 0, -2330.1),
      new V(4133.6, 0, -2331.1),
      new V(4153.6, 0, -2331.1),
      new V(4141.6, 0, -2330.1),
    ],
  },
];
const savedPaint = () => localStorage.getItem("bikePaint") || "Pomegranate";
export function applyFinish(name = savedPaint()) {
  const [color, hex] = finishes.find(([n]) => n === name) ?? finishes[0];
  finish.color.set(hex);
  localStorage.setItem("bikePaint", color);
}
export function roadside(scene: T.Scene) {
  const body = finish.clone();
  body.onBeforeCompile = finish.onBeforeCompile;
  body.customProgramCacheKey = finish.customProgramCacheKey;
  body.color.set("#1d7184");
  const broken = bike(body);
  broken.position.copy(local(-7.52, -51.5));
  broken.rotation.set(0, -angle + 0.24, 0.18, "YXZ");
  scene.add(broken);
  const tools = group(scene);
  box(tools, "#933322", 0, 0.184, 0, 0.65, 0.34, 0.285, true);
  box(tools, "#3b3534", 0, 0.28, 0, 0.65, 0.024, 0.295);
  box(tools, "#322e2c", 0, 0.389, 0, 0.29, 0.042, 0.054);
  for (const s of [-1, 1]) {
    cyl(tools, "#332725", s * 0.124, 0.36, 0, 0.022, 0.076);
    box(tools, "#a79473", s * 0.204, 0.257, 0.154, 0.075, 0.086, 0.024);
  }
  bake(tools);
  return { broken, tools };
}

export const quiz = [
  {
    question: "Which river passes Pashupatinath Temple?",
    answers: ["Bagmati", "Koshi", "Karnali"],
    answer: 0,
    detail: "The ghats and shrines at Pashupatinath line the Bagmati.",
  },
  {
    question: "What is Patan’s other name?",
    answers: ["Bhaktapur", "Kirtipur", "Lalitpur"],
    answer: 2,
    detail: "Patan is also known as Lalitpur, the city of fine arts.",
  },
  {
    question: "Which way do pilgrims usually walk around Boudha?",
    answers: ["Counterclockwise", "Clockwise"],
    answer: 1,
    detail: "During kora, pilgrims keep the stupa on their right.",
  },
];
// Render a clean view from the player's actual position, without the HUD and mission helpers.
export function postcard(
  renderer: T.WebGLRenderer,
  scene: T.Scene,
  p: V,
  close: boolean,
  hidden: T.Object3D[],
) {
  const canvas = renderer.domElement;
  const camera = new T.PerspectiveCamera(
    close ? 36 : 54,
    canvas.width / canvas.height,
    0.06,
    980,
  );
  camera.position.copy(p).setY(close ? 1.31 : 2.35);
  const delta = new V(4141.6, 0, -2376.1).sub(p);
  camera.lookAt(
    close
      ? p.clone().addScaledVector(delta.normalize(), 6).setY(1.6)
      : new V(4141.6, 16.9, -2376.1),
  );
  const show = hidden.map((m) => m.visible);
  try {
    hidden.forEach((m) => (m.visible = false));
    renderer.render(scene, camera);
    sound.shutter();
    return canvas.toDataURL("image/jpeg", 0.91);
  } finally {
    hidden.forEach((m, i) => (m.visible = show[i]));
  }
}

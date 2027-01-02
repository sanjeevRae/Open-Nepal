import { signalLenses, registerHead } from "./signals";
import { box, cyl, group, G } from "./art";
type Segment = [
  widthDM: number,
  surface: number,
  lanes: number,
  sidewalk: number,
  bridge: number,
  oneWay: number,
];
type Property = [
  roof: number,
  use: number,
  wall: string,
  cap: string,
  overhang: number,
];
type Survey = [
  Record<number, Segment>,
  Record<number, Property>,
  number[][],
  number[][],
];
type Fit = [number, number, number];
export let survey: Record<string, Survey> = {},
  fit: Record<string, Fit> = {};
export function registerSurvey(data: [typeof survey, typeof fit]) {
  [survey, fit] = data;
}
export function signal(g: G, x: number, z: number, yaw: number) {
  registerHead(x, z, yaw);
  const mast = group(g, x, 0, z, yaw);
  cyl(mast, "#454443", 0, 1.85, 0, 0.069, 3.7, 1, 8);
  for (let j = 0; j < 5; j++)
    cyl(
      mast,
      j % 2 ? "#343337" : "#e0bd53",
      0,
      0.19 + j * 0.27,
      0,
      0.103,
      0.27,
      1,
      8,
    );
  for (let j = 0; j < 2; j++) {
    const f = group(mast, 0, 3.34, 0, j * Math.PI);
    // Full size 300 mm lamps, readable from the back of the queue.
    f.scale.set(1.45, 1.45, 1.2);
    box(f, "#23252a", 0, 0, 0.16, 0.37, 1.01, 0.16);
    for (let i = 0; i < 3; i++) {
      const y = 0.304 * (1 - i);
      cyl(
        f,
        signalLenses(yaw)[i],
        0,
        y,
        0.248,
        0.119,
        0.047,
        1,
        12,
      ).rotation.x = Math.PI / 2;
      box(f, "#25282b", 0, y + 0.134, 0.31, 0.316, 0.025, 0.21);
    }
  }
}

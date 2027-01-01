import assert from "node:assert/strict";
import { Drive, stuntKind } from "./src/motion.ts";
import { fleet, cabSpec, motorbike, scooter } from "./src/fleet.ts";
import { blockedMove, body, pedestrian } from "./src/traffic.ts";

for (const spec of [...fleet, cabSpec, motorbike, scooter]) {
  const d = new Drive(),
    move = stuntKind(spec);
  const bike = move === "Wheelie";
  const step = (speed, turn, input = move, brake = false) =>
    d.update(
      1 / 60,
      speed,
      speed,
      turn,
      !spec.saddle,
      brake,
      spec.halfLength,
      input,
    );
  for (const speed of [0, -6, 2]) for (let i = 0; i < 60; i++) step(speed, 1);
  assert.equal(d.distance, 0);
  for (let i = 0; i < 90; i++) step(12, 0);
  if (bike) assert(d.lift > 0.5 && d.lift < 0.7 && d.distance > 13 && !d.drift);
  else assert(!d.distance && !d.lift);
  for (let i = 0; i < 90; i++) step(12, 1);
  if (move === "Drift") {
    assert(d.drift > 0.96 && d.distance > 11 && d.slip > 0.2);
    if (spec.halfLength > 4.5) assert(d.slip < 0.3);
    for (let i = 0; i < 60; i++) step(12, -1);
    assert(d.slip < -0.2);
  } else assert.equal(d.slip, 0);
  for (let i = 0; i < 90; i++) step(12, 0, "");
  assert(!d.lift && !d.drift && !d.distance && Math.abs(d.slip) < 0.001);
  for (let i = 0; i < 60; i++) step(12, 1);
  for (let i = 0; i < 42; i++) step(0, 0, move, true);
  assert(!d.lift && !d.distance);
  d.contact();
  assert(!d.slip && !d.yaw && !d.drift);
  // A high-speed pass through a person, and a tail swinging into a standing bystander.
  const car = body({ x: 0, z: 0 }, 0, spec);
  assert(
    blockedMove(
      { ...car, z: 15 },
      { ...car, z: -15 },
      body(car, 0, pedestrian),
    ),
  );
  const corner = body(
    { x: spec.halfWidth + 0.45, z: -spec.halfLength + 0.24 },
    0,
    pedestrian,
  );
  assert(blockedMove(car, { ...car, yaw: 0.48 }, corner));
  assert(
    !blockedMove(
      car,
      { ...car, z: -0.25 },
      body({ x: 0, z: spec.halfLength + 0.2 }, 0, pedestrian),
    ),
  );
  console.log(spec.id, move || "pedal", "OK");
}

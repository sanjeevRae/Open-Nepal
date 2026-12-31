import { MathUtils } from "three";
import { V } from "./art";
import * as sound from "./sound";

const walkSpeed = 1.8,
  runSpeed = 6.75;

// Metres per complete left/right cycle. The contact solver uses this same
// distance so the planted shoe travels backwards at the player's speed.
export function cycleLength(weight: number, sprint: number) {
  return weight * (1.56 + 2.04 * sprint);
}

export class Foot {
  velocity = new V();
  height = 0;
  vertical = 0;
  energy = 100;
  facing = 0;
  phase = 0;
  stickX = 0;
  stickZ = 0;
  running = false;
  gait = 0;
  sprint = 0;
  bank = 0;
  land = 0;
  buffered = 0;
  winded = false;
  reset(angle: number) {
    this.velocity.set(0, 0, 0);
    this.height = this.vertical = this.phase = this.stickX = this.stickZ = 0;
    this.facing = angle;
    this.gait = this.sprint = this.bank = this.land = this.buffered = 0;
    this.running = false;
  }
  jump() {
    if (this.vertical < 0 && this.height < 0.28) {
      this.buffered = 0.12;
      return;
    }
    if (this.height > 0 || this.vertical > 0 || this.energy < 9) return;
    this.land = this.buffered = 0;
    this.vertical = 4.85;
    this.energy -= 9;
    sound.step();
  }
  // Short automatic walks share the player's weight transfer, distance
  // phase and footfall sounds. Brake at each corner before turning.
  approach(
    dt: number,
    p: V,
    goal: V,
    solid: (x: number, z: number) => boolean,
  ) {
    const dx = goal.x - p.x,
      dz = goal.z - p.z;
    const distance = Math.hypot(dx, dz);
    const pace = Math.min(walkSpeed, Math.sqrt(10 * distance), distance / dt);
    const delta = Math.atan2(dx, -dz) - this.facing;
    const angle = Math.atan2(Math.sin(delta), Math.cos(delta));
    this.facing += MathUtils.clamp(angle, -8 * dt, 8 * dt);
    this.running = false;
    const step = Math.min(distance, dt * pace * Math.max(0, Math.cos(angle)));
    const x = p.x + (dx * step) / distance,
      z = p.z + (dz * step) / distance;
    const moved = step > 0 && !solid(x, z) ? step : 0;
    this.velocity.set((x - p.x) / dt, 0, (z - p.z) / dt);
    if (moved) p.set(x, 0, z);
    else this.velocity.set(0, 0, 0);
    this.animateStep(moved, dt, 0);
    return moved;
  }
  // Move relative to the camera. Facing is independent of the orbit.
  move(
    dt: number,
    cam: number,
    keys: Set<string>,
    p: V,
    solid: (x: number, z: number) => boolean,
  ) {
    let x = this.stickX + Number(keys.has("d")) - Number(keys.has("a"));
    let z = this.stickZ + Number(keys.has("w")) - Number(keys.has("s"));
    const length = Math.hypot(x, z);
    if (this.energy <= 1 && !this.winded) {
      this.winded = true;
      sound.react("tired");
    }
    if (this.energy >= 15) this.winded = false;
    this.running =
      length > 0.55 &&
      (keys.has("shift") || Math.hypot(this.stickX, this.stickZ) > 0.86) &&
      !this.winded;
    this.energy = MathUtils.clamp(
      this.energy + dt * (this.running ? -4 : length > 0.01 ? 2 : 6),
      0,
      100,
    );
    const k = (this.running ? runSpeed : walkSpeed) / Math.max(1, length);
    const dx = (x * Math.cos(cam) + z * Math.sin(cam)) * k,
      dz = (x * Math.sin(cam) - z * Math.cos(cam)) * k;
    const friction =
      this.height > 0
        ? 2.5
        : this.velocity.x * dx + this.velocity.z * dz < 0
          ? 21
          : 14;
    this.velocity.x = MathUtils.damp(this.velocity.x, dx, friction, dt);
    this.velocity.z = MathUtils.damp(this.velocity.z, dz, friction, dt);
    let bank = 0;
    if (length > 0.01) {
      const a = Math.atan2(dx, -dz) - this.facing;
      bank = -Math.sin(a) * (this.running ? 0.19 : 0.09);
      this.facing +=
        Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-15 * dt));
    }
    const oldX = p.x,
      oldZ = p.z;
    const mx = this.velocity.x * dt,
      mz = this.velocity.z * dt;
    if (mx && !solid(p.x + mx + Math.sign(mx) * 0.215, p.z)) p.x += mx;
    else this.velocity.x = 0;
    if (mz && !solid(p.x, p.z + mz + Math.sign(mz) * 0.215)) p.z += mz;
    else this.velocity.z = 0;
    this.land = Math.max(0, this.land - dt * 5.2);
    this.buffered = Math.max(0, this.buffered - dt);
    this.vertical -= 13 * dt;
    this.height += this.vertical * dt;
    if (this.height <= 0) {
      if (this.vertical < -2) {
        sound.step(true);
        this.land = 1;
      }
      this.vertical = this.height = 0;
      if (this.buffered > 0) this.jump();
    }
    const dist = Math.hypot(p.x - oldX, p.z - oldZ);
    this.animateStep(dist, dt, bank);
    return dist / dt;
  }
  private animateStep(dist: number, dt: number, bank: number) {
    const before = this.phase;
    const pace = dist / dt;
    this.gait = MathUtils.damp(
      this.gait,
      Math.min(1, Math.sqrt(pace / walkSpeed)),
      16,
      dt,
    );
    this.sprint = MathUtils.damp(
      this.sprint,
      MathUtils.clamp((pace - walkSpeed) / (runSpeed - walkSpeed), 0, 1),
      11,
      dt,
    );
    this.bank = MathUtils.damp(this.bank, bank, 9, dt);
    if (!this.height) {
      const cycle = Math.max(0.36, cycleLength(this.gait, this.sprint));
      this.phase += 2 * Math.PI * Math.min(dist / cycle, 2.15 * dt);
      if (this.gait < 0.002 && pace < 0.001) this.phase = 0;
    }
    if (
      !this.height &&
      !this.land &&
      Math.floor(this.phase / Math.PI) > Math.floor(before / Math.PI)
    )
      sound.step(this.running);
  }
  bind(el: HTMLElement) {
    const dot = el.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left - b.width / 2) / (0.37 * b.width);
      const z = (b.top + b.height / 2 - e.clientY) / (0.37 * b.height);
      const radius = Math.hypot(x, z);
      const length = radius < 0.12 ? Infinity : Math.max(1, radius);
      this.stickX = x / length;
      this.stickZ = z / length;
      dot.style.transform =
        "translate(" + this.stickX * 30 + "px," + -this.stickZ * 30 + "px)";
    };
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      move(e);
    };
    el.onpointermove = (e) => {
      if (el.hasPointerCapture(e.pointerId)) move(e);
    };
    el.onlostpointercapture = () => {
      this.stickX = this.stickZ = 0;
      dot.style.transform = "";
    };
  }
}

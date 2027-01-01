import { MathUtils } from "three";
import type { VehicleSpec } from "./fleet";
const { damp, clamp, smoothstep } = MathUtils;

export function stuntKind(spec: VehicleSpec) {
  return spec.poweredBike ? "Wheelie" : spec.saddle ? "" : "Drift";
}

// Single-track steering with an estimated wheelbase for each vehicle. All distances in metres.
export class Drive {
  yaw = 0;
  lean = 0;
  pitch = 0;
  travel = 0;
  slip = 0;
  lift = 0;
  drift = 0;
  distance = 0;
  private liftRate = 0;

  contact() {
    this.yaw =
      this.slip =
      this.drift =
      this.lift =
      this.liftRate =
      this.distance =
        0;
  }
  reset() {
    this.contact();
    this.pitch = this.lean = this.travel = 0;
  }
  update(
    dt: number,
    speed: number,
    last: number,
    steer: number,
    car: boolean,
    brake: boolean,
    halfLength?: number,
    stunt: ReturnType<typeof stuntKind> = "",
  ) {
    const v = Math.abs(speed);
    const heavy = smoothstep(halfLength ?? 2.1, 2.35, 4.5);
    const wheelie = stunt === "Wheelie" && !brake && speed > 3.3;
    const target = wheelie
      ? (halfLength && halfLength < 1 ? 0.54 : 0.69) *
        smoothstep(speed, 3.3, 5.2) *
        (1 - Math.abs(steer) * 0.27)
      : 0;
    // Critically damped rear-axle pitch. A brake tap brings the front down faster.
    const rate = brake ? 18 : wheelie ? 9 : 11;
    this.liftRate +=
      ((target - this.lift) * rate * rate - 2 * rate * this.liftRate) * dt;
    this.lift += this.liftRate * dt;
    if (!target && this.lift < 0.001) this.lift = this.liftRate = 0;
    const slide = stunt === "Drift" && !brake && speed > 5;
    this.drift = damp(
      this.drift,
      slide
        ? smoothstep(speed, 5, 8) * smoothstep(Math.abs(steer), 0.1, 0.7)
        : 0,
      slide ? 5 : 7,
      dt,
    );
    if (this.drift < 0.001) this.drift = 0;
    const lock =
      ((car ? 0.57 : 0.44) / (1 + v * 0.024)) * (1 - this.lift * 0.85);
    const base =
      (speed * Math.tan(lock * steer)) /
      (halfLength ? Math.max(1.08, halfLength * 1.22) : car ? 2.62 : 1.63);
    const limit = Math.min(
      car ? 1.18 : 1.62,
      (car ? 9 : 10.5) / Math.max(1, v),
    );
    this.yaw = damp(this.yaw, clamp(base, -limit, limit), car ? 7 : 11, dt);
    // The chassis turns into the bend while velocity lags behind it. Long
    // vehicles lose less rear grip so the tail swings through a smaller angle.
    const handbrake = brake && v > 5;
    const slip = handbrake
      ? car
        ? 0.44 - heavy * 0.23
        : 0.19
      : this.drift * (0.59 - heavy * 0.34);
    this.slip = damp(this.slip, steer * slip, handbrake || slide ? 6 : 9, dt);
    const lateral = this.yaw * speed;
    this.lean = damp(
      this.lean,
      car ? lateral * 0.006 : -clamp(Math.atan2(lateral, 9.81), -0.58, 0.58),
      7,
      dt,
    );
    this.pitch = damp(
      this.pitch,
      clamp(((last - speed) / dt) * 0.004, -0.048, 0.087),
      9,
      dt,
    );
    this.travel += speed * dt;
    this.distance =
      this.lift > 0.12 || (this.drift > 0.16 && Math.abs(this.slip) > 0.09)
        ? this.distance + Math.max(speed, 0) * dt
        : 0;
    return dt * (this.yaw + this.slip * (1.37 - 0.65 * this.drift));
  }
}

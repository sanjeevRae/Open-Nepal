import { MathUtils } from "three";
const { damp, clamp } = MathUtils;
// Single-track steering with an estimated wheelbase for each vehicle. All distances in metres.
export class Drive {
  yaw = 0;
  lean = 0;
  pitch = 0;
  travel = 0;
  slip = 0;
  reset() {
    this.yaw = this.pitch = this.lean = this.travel = this.slip = 0;
  }
  update(
    dt: number,
    speed: number,
    last: number,
    steer: number,
    car: boolean,
    brake: boolean,
    halfLength?: number,
  ) {
    let v = Math.abs(speed);
    let lock = (car ? 0.57 : 0.44) / (1 + v * 0.024);
    let base =
      (speed * Math.tan(lock * steer)) /
      (halfLength ? Math.max(1.08, halfLength * 1.22) : car ? 2.62 : 1.63);
    // Limit high-speed turning by available lateral grip.
    let limit = Math.min(car ? 1.18 : 1.62, (car ? 9 : 10.5) / Math.max(1, v));
    this.yaw = damp(this.yaw, clamp(base, -limit, limit), car ? 7 : 11, dt);
    const slide = brake && v > 5;
    this.slip = damp(
      this.slip,
      slide ? steer * (car ? 0.44 : 0.19) : 0,
      slide ? 6 : 9,
      dt,
    );
    let lateral = this.yaw * speed;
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
    return dt * (this.yaw + this.slip * 1.37);
  }
}

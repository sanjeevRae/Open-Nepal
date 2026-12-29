let ctx: AudioContext, motor: OscillatorNode, level: GainNode;
export let on = false;
export function toggle() {
  if (!ctx) {
    ctx = new AudioContext();
    motor = ctx.createOscillator();
    motor.type = "sawtooth";
    level = ctx.createGain();
    level.gain.value = 0;
    let lp = ctx.createBiquadFilter();
    lp.frequency.value = 230;
    motor.connect(lp).connect(level).connect(ctx.destination);
    motor.start();
  }
  on = !on;
  if (on) ctx.resume();
  else ctx.suspend();
}
export function engine(speed: number, active: boolean) {
  if (!on) return;
  motor.frequency.setTargetAtTime(
    35 + (speed % 11) * 5 + speed * 1.8,
    ctx.currentTime,
    0.09,
  );
  level.gain.setTargetAtTime(
    active ? 0.038 + speed * 0.002 : 0,
    ctx.currentTime,
    0.06,
  );
}
export function beep(freq = 730, d = 0.18, type: OscillatorType = "sine") {
  if (!on) return;
  let a = ctx.createOscillator(),
    g = ctx.createGain();
  a.type = type;
  a.frequency.value = freq;
  g.gain.setValueAtTime(0.105, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d);
  a.connect(g).connect(ctx.destination);
  a.start();
  a.stop(ctx.currentTime + d);
}

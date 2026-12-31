// Shared audio graph. The browser unlocks audio on the first input.
let ctx: AudioContext,
  master: GainNode,
  level: GainNode,
  air: GainNode,
  noise: AudioBuffer;
const engineLayers: OscillatorNode[] = [];
export let on = false;
const volume = (v: number) => {
  const g = ctx.createGain();
  g.gain.value = v;
  return g;
};
function setup() {
  ctx = new AudioContext();
  master = volume(0.8);
  master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
  analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  ctx.createMediaElementSource(voice).connect(analyser).connect(master);
  level = volume(0);
  level.connect(master);
  for (const [i, type] of (
    ["triangle", "sawtooth", "sine"] as const
  ).entries()) {
    const osc = ctx.createOscillator(),
      filter = ctx.createBiquadFilter();
    filter.frequency.value = i === 1 ? 275 : 460;
    osc.type = type;
    osc
      .connect(filter)
      .connect(volume([0.73, 0.24, 0.23][i]))
      .connect(level);
    engineLayers.push(osc);
    osc.start();
  }
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  air = volume(0);
  const wind = ctx.createBufferSource(),
    low = ctx.createBiquadFilter();
  wind.loop = true;
  wind.buffer = noise;
  low.frequency.value = 640;
  wind.connect(low).connect(air).connect(master);
  wind.start();
}
let tried = false;
export function unlock() {
  if (!tried && localStorage.getItem("mute") !== "1") toggle();
}
export function toggle() {
  tried = true;
  if (!ctx) setup();
  on = !on;
  localStorage.setItem("mute", on ? "0" : "1");
  if (on) void ctx.resume();
  else {
    voice.pause();
    void ctx.suspend();
  }
}
let analyser: AnalyserNode;
const samples = new Float32Array(1024);
let mouth = 0;
export function speechLevel() {
  if (!on || voice.paused || voice.ended || !analyser) return 0;
  analyser.getFloatTimeDomainData(samples);
  let energy = 0;
  for (const v of samples) energy += v * v;
  const next = Math.min(1, Math.sqrt(energy / samples.length) * 10);
  mouth += (next - mouth) * (next > mouth ? 0.85 : 0.57);
  return mouth;
}
const voice = new Audio();
voice.preload = "none";
voice.volume = 0.98;
let lastReaction = -6000;
export function react(line: string) {
  const now = performance.now();
  if (!on || !voice.paused || now - lastReaction < 4200) return;
  lastReaction = now;
  say(line);
}
export function say(line: string) {
  if (!on) return;
  mouth = 0;
  voice.src = "./voice/" + line + ".mp3";
  void voice.play().catch(() => {});
}
let lastRpm = 0;
export function engine(
  speed: number,
  active: boolean,
  car = false,
  brake = false,
) {
  if (!on) return;
  const t = ctx.currentTime,
    rpm = (car ? 28 : 39) + speed * 1.34 + (speed % 9.2) * (car ? 4 : 8);
  if (Math.abs(rpm - lastRpm) > 0.45 || !lastRpm) {
    engineLayers.forEach((o, i) =>
      o.frequency.setTargetAtTime(rpm * [1, 2.012, 3.01][i], t, 0.071),
    );
    lastRpm = rpm;
  }
  level.gain.setTargetAtTime(
    active
      ? ((car ? 0.083 : 0.116) + speed * 0.002) * (voice.paused ? 1 : 0.38)
      : 0,
    t,
    0.058,
  );
  air.gain.setTargetAtTime(
    active ? 0.009 + speed * 0.004 + (brake && speed > 8 ? 0.17 : 0) : 0.008,
    t,
    0.13,
  );
}
export function beep(
  freq = 730,
  d = 0.18,
  type: OscillatorType = "sine",
  gain = 0.105,
) {
  if (!on) return;
  const osc = ctx.createOscillator(),
    g = volume(gain),
    t = ctx.currentTime;
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  osc.connect(g).connect(master);
  osc.start();
  osc.stop(t + d);
}
function burst(frequency: number, duration: number, gain: number) {
  if (!on) return;
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    g = volume(gain),
    t = ctx.currentTime;
  src.buffer = noise;
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  src.connect(filter).connect(g).connect(master);
  src.start(t, Math.random());
  src.stop(t + duration);
}
export function step(hard = false) {
  burst(1100 + Math.random() * 410, 0.158, hard ? 0.33 : 0.13);
  beep(94 + Math.random() * 19, 0.12, "triangle", hard ? 0.26 : 0.1);
}
export function door(shut: boolean) {
  // Short latch click, followed by the lower resonance of the door skin.
  burst(shut ? 950 : 1850, 0.092, 0.29);
  burst(shut ? 295 : 536, shut ? 0.32 : 0.18, 0.41);
  if (shut) beep(89, 0.245, "sine", 0.255);
}
export function impact() {
  burst(410, 0.46, 0.76);
  beep(76, 0.25, "triangle", 0.31);
}
export function bell() {
  for (const h of [1, 2.38, 3.51, 5.17])
    beep(409 * h, 3.6 / h, "sine", 0.17 / h);
}
export function horn() {
  for (const f of [376, 467]) beep(f, 0.49, "sawtooth", 0.109);
}
export function shutter() {
  burst(1550, 0.087, 0.31);
  setTimeout(() => burst(620, 0.095, 0.27), 85);
}
export function birds(distance: number, pan: number) {
  if (!on || distance > 26) return;
  const t = ctx.currentTime;
  const out = ctx.createStereoPanner();
  out.pan.value = Math.max(-1, Math.min(1, pan));
  out.connect(master);
  const gain = 0.027 * (1 - distance / 26);
  for (let i = 0; i < 3; i++) {
    const chirp = ctx.createOscillator(),
      env = volume(0),
      start = t + i * 0.147;
    chirp.frequency.setValueAtTime(2180 + i * 135, start);
    chirp.frequency.exponentialRampToValueAtTime(3850, start + 0.04);
    chirp.frequency.exponentialRampToValueAtTime(2370 + i * 108, start + 0.118);
    env.gain.linearRampToValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(gain, start + 0.018);
    env.gain.exponentialRampToValueAtTime(0.00001, start + 0.118);
    chirp.connect(env).connect(out);
    chirp.start(start);
    chirp.stop(start + 0.13);
  }
}
export function wings() {
  burst(440, 0.21, 0.13);
  setTimeout(() => burst(730, 0.21, 0.085), 135);
}
export function bark(distance: number) {
  if (!on || distance > 14) return;
  const t = ctx.currentTime;
  for (let i = 0; i < 2; i++) {
    const start = t + i * 0.24;
    const v = ctx.createOscillator(),
      filter = ctx.createBiquadFilter(),
      env = volume(0);
    v.type = "sawtooth";
    v.frequency.setValueAtTime(146, start);
    v.frequency.exponentialRampToValueAtTime(310 - i * 36, start + 0.042);
    v.frequency.exponentialRampToValueAtTime(78, start + 0.18);
    filter.type = "bandpass";
    filter.frequency.value = 750;
    filter.Q.value = 0.92;
    env.gain.linearRampToValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(0.19 * (1 - distance / 15), start + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);
    v.connect(filter).connect(env).connect(master);
    v.start(start);
    v.stop(start + 0.2);
  }
  burst(780, 0.16, 0.096);
}

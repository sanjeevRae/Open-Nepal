// Run against Vite on port 5173. Exercise real impacts and driver reactions.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 900, height: 510 },
    deviceScaleFactor: 1,
  });
  page.setDefaultTimeout(125000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("Unable to load")) {
      console.error(m.text().slice(0, 170));
      errors.push(m.text());
    }
  });
  await page.addInitScript(() => localStorage.setItem("graphicsTier", "Lite"));
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(
    () => window.inspectGame?.().ready && !window.inspectGame().pending,
  );
  const inspect = (n = 1) =>
    page.evaluate((n) => {
      window.advance(n, false);
      return {
        ...window.inspectGame(),
        toast: document.querySelector("#toast").textContent,
      };
    }, n);
  const key = (k) => page.keyboard.press(k);

  const ready = async () => {
    await page.waitForFunction(
      () => window.inspectGame().ready && !window.inspectGame().pending,
    );
    await page.waitForFunction(() => {
      window.streamFrame();
      return !window.inspectGame().scenery.pending.length;
    });
  };

  await ready();
  await page.keyboard.down("w");
  await inspect(58);
  await page.keyboard.down("a");
  const impact = await inspect(100);
  await page.keyboard.up("w");
  await page.keyboard.up("a");
  console.log("Impact", impact.fallen, impact.toast, impact.x, impact.z);
  assert(impact.fallen > 0 && impact.bikeDown);
  let walk = false,
    lift = false,
    mount = false;
  for (let i = 0; i < 62; i++) {
    const state = await inspect(12);
    if (state.transfer === "walk") walk = true;
    if (state.transfer === "lift") {
      assert(walk && !state.ride && state.bikeDown);
      lift = true;
    }
    if (state.transfer === "seat") {
      assert(lift && !state.bikeDown);
      mount = true;
    }
    if (i % 4 === 0)
      console.log(
        "Recovery",
        i,
        state.fallen.toFixed(2),
        state.transfer,
        state.ride,
        state.toast,
      );
    if (state.ride) break;
  }
  assert(walk && mount && (await inspect()).ride);
  let pursued = 0,
    fled = 0,
    reclaimed = 0;
  for (let i = 0; i < 19; i++) {
    await page.evaluate(() => window.trafficStart("taxi"));
    await inspect(2);
    await key("Enter");
    let t = await inspect(10);
    for (let k = 0; k < 48 && !t.ride; k++) t = await inspect(9);
    assert(t.ride && t.traffic[t.fleet].taken);
    const slot = t.fleet,
      owner = t.traffic[slot];
    if (owner.returning && pursued) {
      const end = await inspect(440);
      assert(!end.ride && !end.traffic[slot].taken);
      reclaimed++;
    } else {
      await page.keyboard.down("w");
      const away = await inspect(197);
      await page.keyboard.up("w");
      if (owner.returning) pursued++;
      else fled++;
      const o = away.traffic[slot];
      console.log("Owner", i, o.ownerRun, away.speed, away.ride, o.returning);
      assert(o.ownerRun > 2 && !o.returning && away.ride);
    }
    if (pursued && fled && reclaimed) break;
  }
  assert(fled && pursued && reclaimed);
  console.log("Owner chased, ran away and reclaimed", pursued, fled, reclaimed);
  await page.evaluate(() =>
    window.testLocation(
      1250.65,
      3623.93,
      Math.atan2(1197 - 1250.65, 3623.93 - 3697),
      true,
    ),
  );
  await ready();
  await page.keyboard.down("w");
  let top = 0,
    exited = false;
  // The street under the flyover has its own surveyed height.
  const ground = (await inspect(1)).level;
  for (let i = 0; i < 60; i++) {
    const state = await inspect(25);
    const height = state.level - ground;
    top = Math.max(top, height);
    if (top > 5 && state.z > 3753 && Math.abs(height) < 0.05) {
      exited = true;
      break;
    }
    console.log(
      "Bridge",
      i,
      Math.round(state.x),
      Math.round(state.z),
      state.level.toFixed(2),
      state.speed.toFixed(2),
    );
  }
  await page.keyboard.up("w");
  assert(top > 5 && exited);
  // Cross Ring Road toward a resident on the pavement. Watch the front bumper
  // on each step, including the instant the taxi starts to bounce back.
  await page.evaluate(() => {
    const a = 0.105;
    window.testLocation(
      -3658 + 2 * Math.cos(a) + 38.04 * Math.sin(a),
      -1175 + 2 * Math.sin(a) - 38.04 * Math.cos(a),
      a + Math.PI / 2,
      true,
    );
  });
  await ready();
  await page.evaluate(() => window.advance(1, true));
  await key("v");
  const before = await inspect();
  assert(before.car && before.residents[2][2]);
  await page.keyboard.down("w");
  const gap = await page.evaluate(() => {
    let min = Infinity;
    for (let i = 0; i < 120; i++) {
      window.advance(1, false);
      const s = window.inspectGame();
      min = Math.min(min, s.personGap);
    }
    return min;
  });
  await page.keyboard.up("w");
  console.log("Taxi to pavement, minimum pedestrian gap", gap);
  assert(gap >= 0.1 && gap < 0.35);
  await page.evaluate(() => window.advance(25, true));
  const contact = await inspect();
  console.log(
    "Residents down",
    contact.fallenResidents,
    "shadow tilt",
    contact.shadowTilt,
  );
  assert(contact.fallenResidents > 0 && contact.shadowTilt < 1e-5);
  if (process.env.SHOTS)
    await page.screenshot({ path: "qa-output/meena/contact.jpg" });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

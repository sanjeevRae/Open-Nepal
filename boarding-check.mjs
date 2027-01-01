// Run against the dev server on port 5173. Exercise the real controller and renderer.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const touch = !!process.env.TOUCH,
  classic = !!process.env.CLASSIC,
  photos = !!process.env.PHOTOS;
const dir =
  "qa-output/boarding-" +
  (touch ? "touch" : "desktop") +
  (classic ? "-classic" : "");
mkdirSync(dir, { recursive: true });
try {
  const page = await browser.newPage({
    hasTouch: touch,
    viewport: touch ? { width: 390, height: 780 } : { width: 880, height: 516 },
  });
  page.setDefaultTimeout(135000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      errors.push(m.text());
      console.error(m.text().slice(0, 250));
    }
  });
  await page.addInitScript(
    ({ classic, tier }) => {
      localStorage.setItem("graphicsTier", tier);
      if (classic) localStorage.setItem("character", "classic");
    },
    { classic, tier: process.env.TIER || "Lite" },
  );
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(
    () => window.inspectGame?.().ready && !window.inspectGame().pending,
  );
  const state = () => page.evaluate(() => window.inspectGame());
  async function advance(n, shot) {
    const v = await page.evaluate((n) => {
      window.advance(n);
      return window.inspectGame();
    }, n);
    assert.deepEqual(errors, []);
    assert.equal(v.character, "bhattay");
    assert(!v.blocked && v.actor.every(Number.isFinite));
    if (shot) {
      console.log(
        shot,
        v.transfer,
        v.progress?.toFixed(2),
        v.door.toFixed(2),
        v.ride,
        v.speed.toFixed(1),
      );
      if (photos)
        await page.screenshot({ path: dir + "/" + shot + ".jpg", quality: 95 });
    }
    return v;
  }
  const key = (k) => page.keyboard.press(k);
  const enter = () =>
    touch ? page.locator('[data-key="enter"]').tap() : key("Enter");
  await advance(2);
  await key("f");
  assert((await state()).ride && !(await state()).transfer);
  assert.equal(await page.locator("#travelMode kbd").textContent(), "Enter");
  for (const car of [false, true]) {
    const id = car ? "taxi" : "bike";
    if (car) await key("v");
    assert.equal((await state()).car, car);
    await enter();
    const mid = await advance(car ? 64 : 46, id + "-exit");
    assert(mid.leaving && !mid.ride && mid.transfer === "seat");
    if (car) assert(mid.door > 0.9);
    const off = await advance(218, id + "-stand");
    assert(!off.ride && !off.transfer);
    await enter();
    const walk = await advance(9, id + "-walk");
    assert(!walk.ride && walk.transfer === "walk");
    assert(Math.hypot(off.x - walk.x, off.z - walk.z) < 0.33);
    assert.deepEqual(walk.vehicle, off.vehicle);
    if (!touch) {
      await enter();
      assert.equal((await state()).transfer, null);
      await page.keyboard.down("s");
      await advance(59);
      await page.keyboard.up("s");
      await enter();
      const walking = await advance(30, id + "-approach");
      assert(!walking.ride && walking.speed > 0 && walking.transfer === "walk");
    }
    let v = await state();
    let tries = 0;
    while (v.transfer === "walk" && tries++ < 14) v = await advance(12);
    assert.equal(v.transfer, "seat");
    let frame = 0;
    for (const f of [0.22, 0.4, 0.55, 0.72, 0.88]) {
      const step = Math.round((f - v.progress) * (car ? 135 : 163.2));
      if (step > 0) v = await advance(step, id + "-enter-" + ++frame);
      assert(!v.ride && v.transfer === "seat" && !v.leaving);
      if (car && f > 0.38 && f < 0.72) assert(v.door > 0.95);
      if (f === 0.55) {
        await enter();
        assert.equal((await state()).transfer, "seat");
      }
    }
    const seated = await advance(36, id + "-seated");
    assert(
      seated.ride &&
        !seated.transfer &&
        seated.door === 0 &&
        seated.car === car,
    );
    await page.keyboard.down("w");
    assert((await advance(30, id + "-drive")).speed > 1);
    await page.keyboard.up("w");
    await page.keyboard.down("Space");
    await advance(23);
    await page.keyboard.up("Space");
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS",
    touch ? "touch" : "desktop",
    classic ? "Bhattay with legacy save" : "Bhattay",
  );
} finally {
  await browser.close();
}

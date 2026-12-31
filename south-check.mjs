// Run on the development server. Compare the same arrivals with a prior checkout
// by passing its local test URL and a different output label.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const url = process.argv[2] || "http://localhost:5173/?test";
const touch = !!process.env.TOUCH;
const dest =
  "qa-output/south/" + (process.argv[3] || (touch ? "touch" : "desktop"));
mkdirSync(dest, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    hasTouch: touch,
    viewport: touch ? { width: 390, height: 844 } : { width: 960, height: 540 },
  });
  page.setDefaultTimeout(180000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("using fallback"))
      errors.push(m.text().slice(0, 250));
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const tier = process.env.GRAPHICS_TIER || "Lite";
  await page.addInitScript(
    (t) => localStorage.setItem("graphicsTier", t),
    tier,
  );
  const ready = () =>
    page.waitForFunction(
      () => window.inspectGame?.().ready && !window.inspectGame().pending,
    );
  const advance = (n) =>
    page.evaluate((n) => {
      window.advance(n);
      return window.inspectGame();
    }, n);
  const click = (selector) =>
    touch ? page.tap(selector) : page.click(selector);
  await page.goto(url);
  await ready();
  const report = [];
  // At Z29 both pairs of stairs should lead to the same deck. A player
  // crossing the same coordinates underneath it must stay at road level.
  const levels = await page.evaluate(async () => {
    const { crossingHeight } = await import("/src/kaushaltar.ts");
    const length = Math.hypot(2.5, 32);
    const sample = (x, z, h) =>
      crossingHeight(
        4398.25 + (32 * x - 2.5 * z) / length,
        2826.5 + (2.5 * x + 32 * z) / length,
        h,
      );
    const results = [];
    for (const sign of [-1, 1]) {
      let level = 0;
      for (let i = 130; i >= 0; i--)
        level = sample((sign * i) / 10, length / 2, level);
      results.push(level);
      for (let i = 0; i <= 320; i++)
        level = sample(0, length * (0.5 - i / 320), level);
      results.push(level);
      for (let i = 0; i <= 130; i++)
        level = sample((sign * i) / 10, -length / 2, level);
      results.push(level);
      for (let i = -120; i <= 120; i++) level = sample(i / 10, sign * 7, level);
      results.push(level);
    }
    return results;
  });
  assert.deepEqual(levels, [6, 6, 0, 0, 6, 6, 0, 0]);
  for (const [id, ride] of touch
    ? [
        ["AA19", false],
        ["AF32", true],
      ]
    : [
        ["W06", false],
        ["Z18", true],
        ["AA19", false],
        ["AD20", true],
        ["AF32", false],
        ["V16", true],
        ["Z29", false],
        ["AA01", true],
        ["AA19", false],
      ]) {
    if (touch) {
      await click("#radar");
      await click("#openGrid");
    } else await page.keyboard.press("g");
    await page.fill("#gridQuery", id);
    assert.equal(await page.textContent("#gridCode"), id);
    await click(ride ? "#gridRide" : "#gridWalk");
    await ready();
    const s = await advance(2);
    assert.equal(s.district, id);
    assert.equal(s.ride, ride);
    assert(!s.blocked);
    await page.screenshot({ path: dest + "/" + id + ".jpg", quality: 94 });
    const cdp = await page.context().newCDPSession(page);
    if (touch) {
      const b = await page
        .locator(ride ? '[data-key="w"]' : "#stick")
        .boundingBox();
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [
          { x: b.x + b.width / 2, y: b.y + (ride ? b.height / 2 : 6) },
        ],
      });
    } else await page.keyboard.down("w");
    const a = await advance(ride ? 44 : 75);
    if (touch)
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    else await page.keyboard.up("w");
    const distance = Math.hypot(s.x - a.x, s.z - a.z);
    const check = {
      id,
      ride,
      distance,
      blocked: a.blocked,
      triangles: s.tris,
      draw: s.draw,
      resolution: s.resolution,
      period: s.period,
      tier: s.quality,
    };
    console.log(JSON.stringify(check));
    report.push(check);
    assert(distance > 0.65 && !a.blocked, id + " movement");
    assert.deepEqual(errors, []);
  }
  writeFileSync(dest + "/report.json", JSON.stringify(report, null, 2));
  console.log("PASS", dest);
} finally {
  await browser.close();
}

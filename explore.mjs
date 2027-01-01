import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 810, height: 470 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(65000);
  const clips = new Set();
  page.on("response", (r) => {
    if (r.ok() && r.url().includes("voice"))
      clips.add(r.url().split("/").pop());
  });
  const run = (n) => page.evaluate((n) => window.advance(n), n);
  const state = () => page.evaluate(() => window.inspectGame());
  const key = (k) => page.keyboard.press(k);
  async function go(k, n) {
    await page.keyboard.down(k);
    await run(n);
    await page.keyboard.up(k);
    await run(24);
    const { x, z, dist, speed, level } = await state();
    console.log(
      k,
      n,
      Math.round(x),
      Math.round(z),
      dist.toFixed(1),
      speed.toFixed(1),
      level,
      await page.locator("#action").textContent(),
    );
  }

  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().tiles >= 9);
  await run(1);
  await page.locator("#job").tap();
  await page.getByText("Lost Satchel  ·  Rs. 350").tap();
  assert(!(await state()).ride);
  await go("w", 188);
  await key("e");
  assert.equal((await state()).step, 1);
  await go("d", 36);
  await go("w", 600);
  await key("e");
  console.log("vendor", await page.locator("dialog h2").textContent());
  await page.getByText("Drink chiya", { exact: false }).tap();
  await go("w", 174);
  await go("d", 584);
  await key("e");
  assert.equal((await state()).step, 2);
  await run(2);

  await go("a", 584);
  await go("s", 762);
  await key("e");
  assert.equal((await state()).money, 820);
  await page.getByText("Free ride", { exact: true }).tap();
  await key("Space");
  await run(12);
  assert((await state()).height > 0.35);

  await run(60);
  assert(clips.size >= 3);
  console.log([...clips]);
  await key("j");
  await page.getByText("Climb the 365 steps").tap();
  await page.waitForFunction(() => window.inspectGame().tiles >= 8);
  await page.keyboard.down("Shift");
  await go("w", 838);
  await page.keyboard.up("Shift");
  assert((await state()).level > 35);
  assert.equal((await state()).money, 1070);
  await key("j");
  await page.locator("dialog button").filter({ hasText: "Boudha ·" }).tap();
  await page.waitForFunction(() => window.inspectGame().tiles >= 8);
  await run(2);
  await key("e");
  assert.equal((await state()).money, 1170);
  assert.equal((await state()).visited, 1);
  await page.getByText("Keep walking").tap();
  await key("e");
  assert.equal((await state()).money, 1170);
  await page.getByText("Keep walking").tap();
  await go("w", 262);
  assert.match(await page.locator("#action").innerText(), /Turn prayer wheels/);
  await page.locator("#action").tap();
  await run(2);
  assert.match(await page.locator("#toast").innerText(), /Prayer wheels/);
  const wall = await state();
  assert(wall.z > -2336.1 && wall.z < -2335);
  await page.reload();
  await page.waitForFunction(() => window.inspectGame?.().tiles >= 9);
  assert.equal((await state()).visited, 1);
  await page.keyboard.down("w");
  await run(58);
  await page.keyboard.down("a");
  await run(100);
  await page.keyboard.up("w");
  await page.keyboard.up("a");
  assert((await state()).fallen > 0);
  await run(420);
  assert.equal((await state()).ride, true);
  assert.equal((await state()).fallen, 0);
  assert.equal((await state()).speed, 0);
  assert.deepEqual(errors, []);
  console.log(
    "Satchel, vendor, voice, jump, stairs, journal, crash and recovery passed",
  );
} finally {
  await browser.close();
}

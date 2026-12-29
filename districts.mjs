import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  mkdirSync("qa-output", { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 768, height: 478 },
    hasTouch: true,
  });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 250));
  });
  const step = (n) =>
    page.evaluate((n) => {
      window.advance(n);
      return window.inspectGame();
    }, n);
  const key = (k) => page.keyboard.press(k);
  const shot = (n) =>
    page.screenshot({ path: "qa-output/play-" + n + ".jpg", quality: 94 });
  const tap = (t) =>
    page.locator("dialog button").filter({ hasText: t }).first().tap();
  await page.goto("http://localhost:5173/?test");
  const ready = async () => {
    await page.waitForFunction(() => window.inspectGame?.().tiles >= 8);
    return step(3);
  };
  await ready();
  await page.keyboard.down("w");
  const stopped = await step(420);
  const past = await step(250);
  assert(stopped.dist < 7 && past.dist > 25 && past.speed > 5);
  await page.keyboard.up("w");
  await page.locator("#travelMode").tap();
  const left = await step(110);
  assert(!left.ride);
  await page.keyboard.down("w");
  const walked = await step(185);
  assert(Math.hypot(left.x - walked.x, left.z - walked.z) > 5);
  await page.keyboard.up("w");
  await page.locator("#travelMode").tap();
  assert((await step(3)).ride);
  console.log("Passed pickup, brake, dismount, walk, call bike");
  await key("Tab");
  await shot("city");
  await tap("Resume");
  for (const site of [
    "Pashupatinath",
    "Hiranya Varna Mahavihar",
    "Jagan Nath Temple",
    "Narayanhiti Palace Museum",
    "Durbar High School",
    "Swayambhunath",
    "Boudha",
  ]) {
    await key("j");
    await tap(site + " ·");
    const at = await ready();
    await shot(site.split(" ")[0]);
    console.log(
      site,
      at.x,
      at.z,
      at.tris,
      await page.locator("#action").textContent(),
    );
    assert(!at.ride);
    await page.keyboard.down("w");
    const moved = await step(35);
    await page.keyboard.up("w");
    assert(
      Math.hypot(moved.x - at.x, moved.z - at.z) > 0.28,
      site + " blocked",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

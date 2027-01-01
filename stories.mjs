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
    viewport: { width: 704, height: 435 },
    hasTouch: true,
  });
  const errors = [];
  page.setDefaultTimeout(120000);
  if (process.env.GRAPHICS_TIER)
    await page.addInitScript(
      (t) => localStorage.setItem("graphicsTier", t),
      process.env.GRAPHICS_TIER,
    );
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  const run = (n = 1) => page.evaluate((n) => window.advance(n), n);
  const state = () => page.evaluate(() => window.inspectGame());
  const tap = (label) =>
    page.locator("dialog button").filter({ hasText: label }).first().tap();
  const act = async () => {
    await run();
    await page.locator("#action").tap();
  };
  const shot = (name) =>
    page.screenshot({ path: "qa-output/" + name + ".jpg", quality: 94 });
  const wait = async () => {
    await page.waitForFunction(() => window.inspectGame?.().tiles >= 8);
    await run(2);
  };
  const start = async (name) => {
    await page.locator("#job").tap();
    await tap(name);
    await wait();
  };
  async function go(key, t) {
    await page.keyboard.down(key);
    await run(t);
    await page.keyboard.up(key);
    await run(24);
    const { step, dist, x, z } = await state();
    console.log(
      key,
      t,
      step,
      dist.toFixed(2),
      x.toFixed(2),
      z.toFixed(2),
      await page.locator("#action").textContent(),
    );
  }
  await page.goto("http://localhost:5173/?test");
  await wait();
  await start("Roadside Rescue");
  await go("w", 165);
  await shot("rescue");
  await act();
  await shot("manish");
  await tap("get the tools");
  await go("w", 668);
  await act();
  await tap("Patch kit");
  assert.equal((await state()).step, 1);
  await act();
  await tap("Axle wrench");
  // Walk back along the pavement, clear of moving traffic, stopping just
  // before the broken motorcycle. Manish is 20 metres from the tool stand.
  await go("a", 90);
  await go("s", 640);
  await go("d", 72);
  assert((await state()).dist < 3);
  await act();
  await tap("Check chain slack");
  assert.equal((await state()).money, 1100);
  await tap("Choose bike paint");
  await tap("Phewa blue");
  await page.reload();
  await wait();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("bikePaint")),
    "Phewa blue",
  );
  await shot("painted");
  await start("Boudha Postcards");
  await act();
  await tap("Take the assignment");
  await go("w", 92);
  await go("a", 267);
  await act();
  await shot("wheels-print");
  await tap("Retake");
  await act();
  await tap("Keep photo");
  await go("d", 666);
  await act();
  await shot("dome-print");
  await tap("Keep photo");
  await go("a", 399);
  await go("s", 34);
  await act();
  assert.equal((await state()).money, 1650);
  assert.equal(await page.locator(".prints a[download]").count(), 2);
  await tap("Keep exploring");
  await start("Lost Satchel");
  await act();
  await tap("Street quiz");
  await tap("Bagmati");
  assert.equal((await state()).money, 1725);
  await tap("Thanks");
  await act();
  await tap("Street quiz");
  await tap("Bagmati");
  assert.equal((await state()).money, 1725);
  assert.deepEqual(errors, []);
  console.log(
    "Completed both missions and checked paint, downloads and non-repeatable quiz reward",
  );
} finally {
  await browser.close();
}

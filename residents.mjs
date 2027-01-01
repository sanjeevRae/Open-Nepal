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
  const errors = [],
    spoken = new Set();
  page.setDefaultTimeout(60000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 250));
  });
  page.on("response", (r) => {
    if (r.ok() && r.url().includes("/voice/"))
      spoken.add(r.url().split("/").pop());
  });
  const tap = (label) =>
    page.locator("dialog button").filter({ hasText: label }).first().tap();
  const shot = (name) =>
    page.screenshot({ path: "qa-output/" + name + ".jpg", quality: 94 });
  const run = (n = 1) => page.evaluate((n) => window.advance(n), n);
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().tiles >= 9);
  const names = [
    "Aarav",
    "Maya",
    "Dawa",
    "Sita",
    "Manish",
    "Meena",
    "Prakash",
    "Aama",
    "Jenish",
    "Laxmi",
    "Pemba",
    "Moti",
  ];
  for (const [i, name] of names.entries()) {
    if (i === 5) await page.setViewportSize({ width: 396, height: 795 });
    if (i === 6) await page.setViewportSize({ width: 704, height: 435 });
    if (i % 2) {
      await page.locator("#job").tap();
      await tap("Meet locals");
    } else await page.keyboard.press("p");
    await tap(name + " ·");
    await run(10);
    const prompt = await page.locator("#action").textContent();
    console.log(name, prompt);
    assert(prompt.includes(name));
    if (i === 11) await shot("moti");
    if (i % 2) await page.locator("#action").tap();
    else await page.keyboard.press("e");
    assert((await page.locator("dialog h2").textContent()).includes(name));
    if ([0, 2, 3, 5, 7, 10].includes(i)) await shot("local" + i);
    if (i === 0) {
      await tap("How is the climb?");
      await page.getByText("Take it slowly.", { exact: false }).waitFor();
      await tap("Thanks");
      await page.keyboard.press("e");
      assert.match(await page.locator("dialog p").innerText(), /trail starts/);
    }
    if (i === 3) {
      await tap("Choose a topi");
      await tap("Indigo");
      assert.equal(await page.evaluate(() => localStorage.topi), "#243e78");
    } else if (i === 11) {
      await tap("Pet Moti");
      await run(45);
      await shot("pet");
      await page.keyboard.press("e");
      await tap("Walk together");
      const start = await page.evaluate(() => window.inspectGame());
      await page.keyboard.down("s");
      // At 1.8 m/s, allow enough steps for the 3.5 m follow check.
      await run(145);
      await page.keyboard.up("s");
      await run(32);
      const end = await page.evaluate(() => window.inspectGame());
      assert(Math.hypot(start.x - end.x, start.z - end.z) > 3.5);
      assert.match(await page.locator("#action").textContent(), /Moti/);
      await shot("follower");
      await page.keyboard.press("e");
      await tap("Stay here");
    } else await tap("Leave");
    if (i === 5) {
      for (const [key, frames] of [
        ["w", 84],
        ["a", 53],
      ]) {
        await page.keyboard.down(key);
        await run(frames);
        await page.keyboard.up(key);
      }
      await run(32);
      await shot("pigeons");
    }
  }
  console.log([...spoken], errors);
  for (let i = 0; i < 11; i++) assert(spoken.has("local" + i + ".mp3"));
  assert(spoken.has("again0.mp3") && spoken.has("pet.mp3"));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

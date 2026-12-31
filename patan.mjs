import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({ viewport: { width: 872, height: 506 } });
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.text().slice(0, 300));
      errors.push(m.text());
    }
  });
  page.setDefaultTimeout(90000);
  mkdirSync("qa-output", { recursive: true });
  await page.goto("http://localhost:5173/?test");
  const state = () => page.evaluate(() => window.inspectGame());
  const ready = () => page.waitForFunction(() => window.inspectGame?.().ready);
  const step = (t) => page.evaluate((t) => window.advance(t), t);
  await ready();
  for (const name of [
    "Mahapal Road",
    "Mangalbazar Marg",
    "Chha Baha Jagmadu Pukhu Marg",
    "Okubahal · Rudrabarna Road",
    "Mahabouddha Marga",
    "Sundhara Okubhal Street",
    "Mahabouddha Temple",
    "Rudra Varna Mahavihar",
    "Yog Narendra Malla Column",
  ]) {
    await page.locator("#radar").click();
    await page.getByText("Travel to district").click();
    await page.getByRole("button", { name, exact: true }).click();
    await ready();
    await step(2);
    const s = await state();
    const landmark = /Temple|Mahavihar|Column/.test(name);
    await page.screenshot({
      path: "qa-output/patan-" + name.replaceAll(" ", "-") + ".jpg",
      quality: 90,
    });
    if (name === "Chha Baha Jagmadu Pukhu Marg") {
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press("t");
        await step(3);
        if (i < 2)
          await page.screenshot({
            path: `qa-output/patan-pond-${i}.jpg`,
            quality: 90,
          });
      }
    }
    if (landmark) {
      await page.keyboard.press("Enter");
      await step(260);
    }
    await page.keyboard.down("w");
    await step(landmark ? 45 : 100);
    await page.keyboard.up("w");
    const m = await state(),
      metres = Math.hypot(s.x - m.x, s.z - m.z);
    console.log(
      name,
      s.x.toFixed(1),
      s.z.toFixed(1),
      s.tris,
      s.draw,
      s.blocked,
      metres.toFixed(2),
      m.speed.toFixed(1),
      m.ride,
    );
    if (s.blocked || metres < (landmark ? 0.8 : 10) || m.ride === landmark)
      errors.push(name);
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}

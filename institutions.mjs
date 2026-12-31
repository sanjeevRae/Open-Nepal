import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 900, height: 580 } });
  p.setDefaultTimeout(90000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.text().slice(0, 1000));
      errors.push(m.text());
    }
  });
  await p.goto("http://localhost:5173/?test");
  await p.waitForFunction(() => window.inspectGame?.().ready);
  for (const [name, x, z] of [
    ["Durbar High School", -594.6, -862.5],
    ["Patan Hospital", 41.3, 3496.7],
    ["St. Xavier's College", 112.4, 747.4],
    ["Tribhuvan University", -2994.6, 2080.3],
  ]) {
    await p.locator("#radar").click();
    await p.getByLabel("Search map").fill(name);
    await p
      .getByRole("button", { name: "Visit " + name, exact: true })
      .first()
      .click();
    await p.waitForFunction(() => window.inspectGame().ready);
    await p.evaluate(() => window.advance(1));
    const state = await p.evaluate(() => window.inspectGame());
    console.log(name, state);
    assert(!state.blocked);
    assert(Math.hypot(x - state.x, z - state.z) < 250);
    await p.screenshot({
      path: "qa-output/" + name.split(" ")[0] + ".jpg",
      quality: 92,
    });
    await p.keyboard.press("Enter");
    await p.evaluate(() => window.advance(260));
    assert(!(await p.evaluate(() => window.inspectGame().ride)));
    assert(!(await p.evaluate(() => window.inspectGame().blocked)));
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

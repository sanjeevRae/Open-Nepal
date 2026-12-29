import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 640 },
  });
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.text().slice(0, 700));
      errors.push(m.text());
    }
  });
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().tiles >= 9);
  const snap = async (name) => {
    await page.evaluate(() => window.advance(1));
    console.log(name, await page.evaluate(() => window.inspectGame()));
    await page.screenshot({ path: "qa-output/" + name + ".jpg", quality: 92 });
  };
  await snap("market");
  await page.keyboard.press("Escape");
  await page.getByText("Switch to dusk").click();
  await snap("dusk");
  await page.keyboard.press("Escape");
  await page.getByText("Switch to daylight").click();
  for (const name of [
    "Boudhanath Stupa",
    "Nyatapola Temple",
    "Pashupatinath Temple",
    "Swayambhunath",
    "Krishna Mandir",
    "Kasthamandap",
    "Changu Narayan",
  ]) {
    await page.locator("#radar").click();
    if (name === "Boudhanath Stupa")
      await page.screenshot({ path: "qa-output/valley.jpg" });
    await page.getByText("Travel to district").click();
    await page.getByRole("button", { name, exact: true }).click();
    await page.waitForFunction(() => window.inspectGame().ready);
    await snap(name.split(" ")[0]);
    assert(!(await page.evaluate(() => window.inspectGame().blocked)));
    await page.keyboard.press("f");
    assert(!(await page.evaluate(() => window.inspectGame())).ride);
    await page.keyboard.down("w");
    await page.evaluate(() => window.advance(45));
    await page.keyboard.up("w");
    console.log(
      "walking",
      await page.evaluate(() => window.inspectGame().speed),
    );
    assert(await page.evaluate(() => window.inspectGame().speed > 0));
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

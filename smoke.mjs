import { chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  mkdirSync("qa-output", { recursive: true });
  let page = await browser.newPage({
    viewport: { width: 1056, height: 608 },
  });
  const errors = [];
  function trackErrors(page) {
    page.setDefaultTimeout(65000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url() + " " + r.status());
    });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 120));
    });
  }
  trackErrors(page);
  const base = process.argv[2] || "http://localhost:4173/";
  await page.goto(base);
  await page.locator("#loading").waitFor({ state: "hidden" });
  async function capture(file) {
    await page.waitForTimeout(600);
    await page.screenshot({ path: "qa-output/" + file + ".jpg", quality: 91 });
    console.log(file);
  }
  await capture("start");
  await page.keyboard.press("v");
  await capture("car");
  await page.locator("#radar").click();
  await capture("map");
  await page.getByText("Travel to district").click();
  await page.getByRole("button", { name: "Koteshwor" }).click();
  await page.waitForFunction(
    () => document.getElementById("place").textContent === "Koteshwor",
  );
  await capture("east");
  await page.keyboard.press("v");
  await page.locator("#radar").click();
  await page.getByText("Travel to district").click();
  await page.getByRole("button", { name: "Chabahil" }).click();
  await page.waitForFunction(
    () => document.getElementById("place").textContent === "Chabahil",
  );
  await capture("shrine");
  await page.keyboard.down("w");
  await page.waitForFunction(
    () => Number(document.getElementById("value").textContent) > 6,
  );
  await page.keyboard.up("w");
  await page.locator("#journal").click();
  await page.locator("dialog button").filter({ hasText: "Boudha ·" }).click();
  await page.waitForFunction(
    () => document.getElementById("place").textContent === "Boudha",
  );
  await capture("boudha-live");
  await page.close();
  page = await browser.newPage({
    ...devices["Pixel 5"],
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1.5,
  });
  trackErrors(page);
  await page.goto(base);
  await page.locator("#loading").waitFor({ state: "hidden" });
  await capture("phone");
  const client = await page.context().newCDPSession(page);
  async function hold(key, until) {
    const pad = page.locator('[data-key="' + key + '"]');
    assert(await pad.isVisible());
    const b = await pad.boundingBox();
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: b.x + b.width / 2, y: b.y + b.height / 2 }],
    });
    await page.waitForFunction(until);
    console.log(
      "Touch",
      key,
      await page.locator("#value").textContent(),
      "km/h",
    );
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  }
  await hold(
    "w",
    () => Number(document.querySelector("#value").textContent) > 22,
  );
  await hold(
    "s",
    () => Number(document.querySelector("#value").textContent) === 0,
  );
  await page.setViewportSize({ width: 844, height: 390 });
  await page.locator("#pause").tap();
  await page.getByRole("button", { name: /Lighting/ }).tap();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("lighting")),
    "1",
  );
  await capture("landscape");
  await page.locator("#radar").click();
  await page.getByText("Back to Swayambhu").click();
  await capture("return");
  await page.locator('[data-key="enter"]').tap();
  await page.locator("#stick").waitFor({ state: "visible" });
  await page.locator("#jump").tap();
  await capture("walk-phone");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

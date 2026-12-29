import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  mkdirSync("qa-output", { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1056, height: 608 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url() + " " + r.status());
  });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 120));
  });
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
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#radar").click();
  await page.getByText("Back to Swayambhu").click();
  await capture("phone");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

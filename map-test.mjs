import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 680, height: 500 },
    hasTouch: true,
  });
  p.setDefaultTimeout(90000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (!r.ok()) errors.push(r.url());
  });
  await p.goto(process.argv[2] || "http://localhost:4173/");
  await p.locator("#loading").waitFor({ state: "hidden" });
  await p.locator("#radar").tap();
  const urls = await p
    .locator("#compare a")
    .evaluateAll((as) => as.map((a) => a.href));
  assert.equal(urls.length, 3);
  assert(
    urls.every((url) => url.startsWith("https://") && url.includes("27.71")),
  );
  await p.getByRole("button", { name: "Local", exact: true }).tap();
  await p.getByLabel("Search map").fill("Nyatapola");
  await p.locator(".results button").first().tap();
  await p.getByText("Free Ride", { exact: true }).waitFor();
  await p.keyboard.down("w");
  await p.waitForFunction(
    () => Number(document.getElementById("value").textContent) > 5,
  );
  await p.keyboard.up("w");
  assert.deepEqual(errors, []);
  console.log(
    "Search, map scale, external location links and production acceleration passed.",
  );
} finally {
  await browser.close();
}

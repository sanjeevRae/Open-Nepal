import { chromium, devices } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    ...devices["Pixel 5"],
    viewport: { width: 720, height: 428 },
    deviceScaleFactor: 1,
  });
  p.setDefaultTimeout(90000);
  const errors = [],
    assets = new Set();
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (!r.ok() && r.status() >= 400) errors.push(r.url());
    else assets.add(new URL(r.url()).pathname.split("/").pop());
  });
  p.on("requestfailed", (r) => {
    if (r.failure()?.errorText !== "net::ERR_ABORTED") errors.push(r.url());
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
  const url = process.argv[2] || "http://localhost:4173/";
  const bundle = readFileSync("dist/index.html", "utf8").match(
    /index-[\w-]+\.js/,
  )[0];
  await p.goto(url);
  assert(
    (await p.content()).includes(bundle),
    "Server must match npm run build",
  );
  console.log(url, bundle);
  await p.locator("#loading").waitFor({ state: "hidden" });
  mkdirSync("qa-output", { recursive: true });
  await p.keyboard.down("w");
  await p.waitForFunction(
    () => Number(document.querySelector("#value").textContent) > 5,
  );
  await p.keyboard.up("w");
  const destinations = process.argv.includes("--swayambhu")
    ? ["Swayambhunath", "Buddha Park"]
    : process.argv.includes("--patan")
      ? [
          "Chha Baha Jagmadu Pukhu Marg",
          "Mahabouddha Temple",
          "Rudra Varna Mahavihar",
        ]
      : ["Shahid Gate", "Nyatapola Temple"];
  for (const name of destinations) {
    await p.locator("#radar").tap();
    await p.getByText("Travel to district").tap();
    await p.getByRole("button", { name, exact: true }).tap();
    await p.waitForFunction(
      (site) =>
        document.getElementById(site.endsWith("Marg") ? "place" : "title")
          .textContent === site,
      name,
    );
    await p.waitForTimeout(1300);
    await p.screenshot({
      path: "qa-output/square-" + name.split(" ")[0] + ".jpg",
      quality: 94,
    });
    console.log(name);
    await p.locator('[data-key="enter"]').tap();
    await p.locator("#stick").waitFor({ state: "visible" });
    await p.keyboard.down("w");
    await p.waitForFunction(
      () => Number(document.querySelector("#value").textContent) > 1,
    );
    await p.keyboard.up("w");
  }
  for (const file of [
    "detail.bin",
    "grass_ground_Diffuse.webp",
    "red_bricks_04_nor_gl.webp",
    "red_brick_pavers_Diffuse.webp",
  ])
    assert(assets.has(file), file);
  assert.deepEqual(errors, []);
  console.log(
    "Driving, landmark travel, dismounting, walking and surface assets passed.",
  );
} finally {
  await browser.close();
}

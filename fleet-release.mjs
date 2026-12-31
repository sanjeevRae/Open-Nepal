// Run against npm run preview or pass the public GitHub Pages URL.
import { fleet } from "./src/fleet.ts";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";

const url = process.argv[2] || "http://localhost:4173/";
const scooter = !!process.env.SCOOTER;
const output = scooter ? "qa-output/helmet-release" : "qa-output/fleet-release";
mkdirSync(output, { recursive: true });
const bundle = readFileSync("dist/index.html", "utf8").match(
  /src="\.\/(assets\/index-[^"]+\.js)"/,
)[1];
const assets = [
  bundle,
  "bullet.glb",
  "helmet.glb",
  "fleet/scooter.glb",
  "west.glb",
  "taxi.glb",
  "taxi-traffic.glb",
  ...fleet.map(({ id }) => "fleet/" + id + ".glb"),
];
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});

try {
  for (const touch of [!!process.env.TOUCH]) {
    const mode = touch ? "touch" : "desktop";
    const page = await browser.newPage({
      hasTouch: touch,
      deviceScaleFactor: Number(process.env.DPR || 0.55),
      viewport: touch
        ? { width: 390, height: 844 }
        : { width: 840, height: 480 },
    });
    page.setDefaultTimeout(180000);
    await page.addInitScript(
      (tier) => localStorage.setItem("graphicsTier", tier),
      process.env.GRAPHICS_TIER || "Lite",
    );
    const errors = [],
      results = new Map();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("using fallback"))
        errors.push(m.text().slice(0, 300));
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
      const file = assets.find((f) =>
        new URL(response.url()).pathname.endsWith("/" + f),
      );
      if (file)
        results.set(
          file,
          response
            .body()
            .then((bytes) => bytes.equals(readFileSync("dist/" + file)))
            .catch(() => false),
        );
    });
    console.log(mode, url, bundle);
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator("#loading").waitFor({ state: "hidden" });
    await page.waitForFunction(
      () => document.querySelector("#tileLabel").textContent,
    );
    for (const file of assets)
      assert(await results.get(file), file + " missing or stale");
    assert.deepEqual(errors, []);
    const cdp = await page.context().newCDPSession(page);
    const press = async (key, down) => {
      if (!touch) return down ? page.keyboard.down(key) : page.keyboard.up(key);
      const button = page.locator(
        '[data-key="' + (key === "Space" ? "s" : key) + '"]',
      );
      const box = await button.boundingBox();
      assert(box, "Missing touch control " + key);
      await cdp.send("Input.dispatchTouchEvent", {
        type: down ? "touchStart" : "touchEnd",
        touchPoints: down
          ? [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }]
          : [],
      });
    };
    const snapshot = async (name) => {
      await page.screenshot({
        path: output + "/" + mode + "-" + name + ".jpg",
        quality: 93,
      });
    };
    async function drive(name) {
      await press("w", true);
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) >= 5,
      );
      await press("w", false);
      const speed = await page.locator("#value").textContent();
      await press("Space", true);
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) === 0,
      );
      await snapshot(name);
      await press("Space", false);
      console.log(mode, name, "accelerated to", speed, "km/h and stopped");
    }
    const enter = () =>
      touch
        ? page.locator('[data-key="enter"]').tap()
        : page.keyboard.press("Enter");
    const modeIs = (text) =>
      page
        .locator("#modeName")
        .filter({ hasText: text })
        .waitFor({ state: "attached" });

    console.log("Verified live bundle and all vehicle files", assets.length);
    const click = async (button) => (touch ? button.tap() : button.click());
    const btn = (name) => page.getByRole("button", { name, exact: true });
    if (scooter) await snapshot("riding-bullet");
    await enter();
    await page.locator("#hud.walking").waitFor({ state: "attached" });
    await modeIs("Ride bike");
    if (scooter) await snapshot("parked-bullet");
    await click(page.locator("#pause"));
    await click(btn("Park a vehicle nearby"));
    for (const spec of fleet)
      assert(await btn(spec.name).isVisible(), spec.name);
    assert(await btn("My scooter").isVisible());
    console.log("Vehicle choices and personal scooter present");
    const choice = scooter ? "Scooter" : "White SUV";
    await click(btn(scooter ? "My scooter" : choice));
    await modeIs("Drive " + choice);
    await enter();
    await modeIs(scooter ? "Mounting" : "Getting in");
    await snapshot("boarding");
    await page.locator("#hud.walking").waitFor({ state: "detached" });
    await modeIs("Walk");
    console.log("Boarded", choice);
    await drive(scooter ? "scooter" : "white-suv");
    await enter();
    await page.locator("#hud.walking").waitFor({ state: "attached" });
    await modeIs("Drive " + choice);
    await snapshot("exit");
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      "PASS",
      mode,
      "fleet, parking, entry, driving, braking and exit",
    );
  }
} finally {
  await browser.close();
}

// Run against npm run preview or pass the public GitHub Pages URL.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";

const url = process.argv[2] || "http://localhost:4173/";
const output = "qa-output/vehicles";
mkdirSync(output, { recursive: true });
const bundle = readFileSync("dist/index.html", "utf8").match(
  /src="\.\/(assets\/index-[^"]+\.js)"/,
)[1];
const assets = [bundle, "bullet.glb", "taxi.glb", "taxi-traffic.glb"];
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});

try {
  for (const touch of [false, true]) {
    const mode = touch ? "touch" : "desktop";
    const page = await browser.newPage({
      hasTouch: touch,
      viewport: touch
        ? { width: 390, height: 844 }
        : { width: 960, height: 568 },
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
    async function board(car) {
      await enter();
      await modeIs(car ? "Getting out" : "Getting off");
      await modeIs(car ? "Drive taxi" : "Ride bike");
      await page.locator("#hud.walking").waitFor({ state: "attached" });
      await enter();
      await modeIs("Cancel walk");
      await modeIs(car ? "Getting in" : "Mounting");
      await snapshot(car ? "getting-in" : "mounting");
      await page.locator("#hud.walking").waitFor({ state: "detached" });
      await modeIs("Walk");
      assert.deepEqual(errors, []);
      console.log(
        mode,
        car ? "taxi" : "bike",
        "exit, walk and boarding passed",
      );
    }
    assert.equal(await page.locator("#travelMode kbd").textContent(), "Enter");
    await board(false);
    await drive("bullet");
    if (touch) {
      await page.locator("#pause").tap();
      await page
        .getByRole("button", { name: "Switch to taxi", exact: true })
        .tap();
    } else await page.keyboard.press("v");
    await page.locator("#toast").filter({ hasText: "inDrive taxi" }).waitFor();
    await board(true);
    await drive("taxi");
    if (touch) {
      await page.locator("#pause").tap();
      await page
        .getByRole("button", { name: "Switch to bike", exact: true })
        .tap();
    } else await page.keyboard.press("v");
    await page
      .locator("#toast")
      .filter({ hasText: "Bhattay Dai’s Bullet" })
      .waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      mode,
      "verified files, brakes, exit, re-entry and switching back to the Bullet",
    );
  }
} finally {
  await browser.close();
}

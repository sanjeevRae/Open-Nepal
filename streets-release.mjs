// Exercise the built site through its public controls. Run after npm run build.
// node streets-release.mjs https://…/Open-Nepal/
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";

const url = process.argv[2] || "http://localhost:4173/";
const dir = "qa-output/streets-release";
mkdirSync(dir, { recursive: true });
const expected = readFileSync("dist/index.html", "utf8").match(
  /src="\.\/(assets\/index-[^"]+\.js)"/,
)[1];
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const touch of [false, true]) {
    const page = await browser.newPage({
      hasTouch: touch,
      viewport: touch
        ? { width: 390, height: 845 }
        : { width: 1050, height: 625 },
    });
    const tier = process.env.GRAPHICS_TIER;
    if (tier) {
      assert(["Lite", "Eco", "High"].includes(tier));
      await page.addInitScript(
        (t) => localStorage.setItem("graphicsTier", t),
        tier,
      );
    }
    page.setDefaultTimeout(120000);
    console.log(touch ? "Touch" : "Desktop", tier || "auto", url);
    const errors = [];
    page.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 280));
    });
    page.on("response", (r) => {
      if (r.status() >= 400) {
        console.log("Request failed", r.status(), r.url());
        errors.push(r.url());
      }
    });
    const bytes = [];
    page.on("response", (res) => {
      for (const f of [
        expected,
        "map/frontages.bin",
        "map/streetscape.bin",
        "map/meadows.bin",
        "west.glb",
        "bhattay.glb",
      ]) {
        if (new URL(res.url()).pathname.endsWith("/" + f))
          bytes.push(
            res
              .body()
              .then((data) => data.equals(readFileSync("dist/" + f)))
              .catch(() => false),
          );
      }
    });
    const click = (l) => (touch ? l.tap() : l.click());
    const select = (s) => click(page.locator(s));
    const title = (t) =>
      page.waitForFunction(
        (t) => document.querySelector("#title")?.textContent === t,
        t,
      );
    const district = (t) =>
      page.waitForFunction(
        (t) => document.querySelector("#tileLabel")?.textContent === t,
        t,
      );
    async function snap(name) {
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r())),
          ),
      );
      await page.screenshot({ path: dir + "/" + name + ".jpg", quality: 93 });
      console.log(
        name,
        await page.locator("#tileLabel").textContent(),
        await page.locator("#title").textContent(),
      );
    }
    const res = await page.goto(url, { waitUntil: "domcontentloaded" });
    assert.equal(res.status(), 200);
    assert.equal(
      await page.locator('script[type="module"]').first().getAttribute("src"),
      "./" + expected,
    );
    await page.locator("#loading").waitFor({ state: "hidden" });
    await page.waitForFunction(
      () => document.querySelector("#tileLabel")?.textContent,
    );
    assert.equal(bytes.length, 6);
    assert(
      (await Promise.all(bytes)).every(Boolean),
      "Published JS or scene data differs from build",
    );
    console.log("Build, street data and both GLBs match the release.");
    async function jump() {
      const energy = () =>
        page.locator("#energy").evaluate((el) => parseFloat(el.style.width));
      const before = await energy();
      if (touch) await select("#jump");
      else await page.keyboard.press("Space");
      await page.waitForFunction(
        (prior) =>
          parseFloat(document.querySelector("#energy").style.width) < prior - 5,
        before,
      );
      await page.screenshot({
        path: dir + "/" + (touch ? "jump-touch" : "jump") + ".jpg",
        quality: 93,
      });
      console.log("Jump registered at", await energy(), "% stamina");
    }
    await snap(touch ? "start-touch" : "start");
    if (!touch) {
      const toggle = (name) =>
        page.getByRole("button", { name: "Character · " + name, exact: true });
      await page.keyboard.press("Escape");
      await toggle("Bhattay").click();
      await page.getByRole("button", { name: "Keep Bhattay" }).click();
      await toggle("Bhattay").click();
      await page.getByRole("button", { name: "Switch to Classic" }).click();
      await toggle("Classic").click();
      await page.getByRole("button", { name: "Switch to Bhattay" }).click();
      await toggle("Bhattay").waitFor();
      console.log("Character switch passed");
      await page.keyboard.press("Escape");
      await page.keyboard.down("w");
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) >= 10,
      );
      console.log("Riding", await page.locator("#value").innerText(), "km/h");
      await page.keyboard.up("w");
      await page.keyboard.down("Space");
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) === 0,
      );
      await page.keyboard.up("Space");
      for (const tile of ["K11", "Q14"]) {
        await page.keyboard.press("g");
        await page.fill("#gridQuery", tile);
        await page.click("#gridWalk");
        await district(tile);
        await page.locator("#hud.walking").waitFor();
        await page.keyboard.down("w");
        await page.waitForFunction(
          () => Number(document.querySelector("#value").textContent) > 1,
        );
        if (tile === "K11") {
          await page.waitForFunction(
            () => Number(document.querySelector("#value").textContent) === 6,
          );
          await snap("walk");
          await page.keyboard.down("Shift");
          await page.waitForFunction(
            () => Number(document.querySelector("#value").textContent) >= 20,
          );
          await snap("sprint");
          await jump();
          await page.keyboard.up("Shift");
        }
        await page.keyboard.up("w");
        await snap(tile);
      }
      for (const name of [
        "Pashupatinath Temple",
        "Boudhanath Stupa",
        "Swayambhunath",
      ]) {
        await select("#radar");
        await click(page.getByText("Travel to district"));
        await click(page.getByRole("button", { name, exact: true }));
        await title(name);
        await snap(name.split(" ")[0]);
      }
    } else {
      await select("#radar");
      await select("#openGrid");
      await select("#gridWest");
      await click(
        page.getByRole("button", {
          name: "Walk at Kalimati Market",
          exact: true,
        }),
      );
      await district("S12");
      await page.locator("#hud.walking").waitFor();
      const client = await page.context().newCDPSession(page);
      const box = await page.locator("#stick").boundingBox();
      await client.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: box.x + box.width / 2, y: box.y + 7 }],
      });
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) > 1,
      );
      await client.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await jump();
      await snap("Kalimati-touch");
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(touch ? "Touch passed" : "Desktop passed", expected);
  }
} finally {
  await browser.close();
}

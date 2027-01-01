import { chromium, devices } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  mkdirSync("qa-output", { recursive: true });
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      ...(mobile ? devices["Pixel 5"] : {}),
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1072, height: 630 },
      deviceScaleFactor: 1,
    });
    page.setDefaultTimeout(90000);
    const errors = [];
    // Check actual speech samples reaching the game's analyser during a portrait.
    await page.addInitScript(() => {
      const read = AnalyserNode.prototype.getFloatTimeDomainData;
      window.peakSpeech = 0;
      AnalyserNode.prototype.getFloatTimeDomainData = function (samples) {
        read.call(this, samples);
        for (const value of samples)
          window.peakSpeech = Math.max(window.peakSpeech, Math.abs(value));
      };
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 230));
    });
    const click = (loc) => (mobile ? loc.tap() : loc.click());
    const button = (name) =>
      click(page.locator("dialog button").filter({ hasText: name }).first());
    const snap = async (name) => {
      await page.screenshot({
        path: "qa-output/release-" + name + ".jpg",
        quality: 93,
      });
      console.log(name);
    };
    await page.goto(process.argv[2] || "http://localhost:4173/");
    await page.locator("#loading").waitFor({ state: "hidden" });
    await snap(mobile ? "portrait" : "desktop");
    if (!mobile) {
      await page.keyboard.down("w");
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) > 18,
      );
      await page.keyboard.up("w");
      await page.keyboard.down("Space");
      await page.waitForFunction(
        () => Number(document.querySelector("#value").textContent) === 0,
      );
      await page.keyboard.up("Space");
      await page.keyboard.press("Enter");
      await page.locator("#hud.walking").waitFor();
      await click(page.locator("#job"));
      await button("Roadside Rescue");
      await page.keyboard.down("w");
      await page.waitForFunction(() =>
        document.querySelector("#action").textContent.includes("Manish"),
      );
      await page.keyboard.up("w");
      await page.keyboard.press("e");
      await page.getByText("I’ll get the tools").waitFor();
      await snap("Manish");
      await button("get the tools");
      await page.waitForFunction(() =>
        document.querySelector("#task").textContent.includes("repair kit"),
      );
    } else {
      await page.setViewportSize({ width: 820, height: 390 });
      await click(page.locator("#job"));
      await button("Boudha Postcards");
      await page.locator("#stick").waitFor({ state: "visible" });
      await page.waitForFunction(() =>
        document.querySelector("#action").textContent.includes("Meena"),
      );
      await click(page.locator("#action"));
      await snap("Meena");
      await button("Take the assignment");
      await page.waitForFunction(() =>
        document.querySelector("#task").textContent.includes("prayer wheels"),
      );
      const client = await page.context().newCDPSession(page);
      const bb = await page.locator("#stick").boundingBox();
      await client.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: bb.x + 8, y: bb.y + bb.height / 2 - 7 }],
      });
      try {
        await page.waitForFunction(() =>
          document
            .querySelector("#action")
            .textContent.includes("Frame the wheels"),
        );
      } finally {
        await client.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
      await click(page.locator("#action"));
      await page.locator(".postcard").waitFor();
      await snap("postcard");
      await button("Keep photo");
      await page.waitForFunction(() =>
        document.querySelector("#task").textContent.includes("dome"),
      );
    }
    await click(page.locator("#job"));
    await button("Meet locals");
    await button("Dawa ·");
    await page.waitForFunction(() =>
      document.querySelector("#action").textContent.includes("Dawa"),
    );
    await page.evaluate(() => {
      window.peakSpeech = 0;
    });
    const speech = page.waitForResponse(
      (r) => r.ok() && r.url().endsWith("/voice/local2.mp3"),
    );
    await click(page.locator("#action"));
    await speech;
    await page.waitForFunction(() => window.peakSpeech > 0.005, null, {
      timeout: 20000,
    });
    await snap(mobile ? "mobile-Dawa" : "desktop-Dawa");
    await button("Hear the valley legend");
    await page.getByText("Dawa’s valley legend").waitFor();
    await button("Thanks");
    assert.deepEqual(errors, []);
    console.log(
      mobile
        ? "Touch walk and camera passed"
        : "Desktop riding and dialogue passed",
    );
    await page.close();
  }
} finally {
  await browser.close();
}

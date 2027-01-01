// Use the normal input and boarding controls on Ring Road. Start Vite first.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const dir = "qa-output/mobility";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const touch of [false, true]) {
    const p = await browser.newPage({
      viewport: touch
        ? { width: 390, height: 844 }
        : { width: 1120, height: 630 },
      hasTouch: touch,
    });
    p.setDefaultTimeout(180000);
    const errors = [];
    p.on("pageerror", (e) => {
      console.log(e.message);
      errors.push(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text());
        console.log(m.text().slice(0, 140));
      }
    });
    await p.addInitScript(() => localStorage.setItem("graphicsTier", "Lite"));
    await p.goto("http://127.0.0.1:" + (process.env.PORT || 5173) + "/?test");
    const ready = () =>
      p.waitForFunction(
        () => window.inspectGame?.().ready && !window.inspectGame().pending,
      );
    await ready();
    const step = (n, draw = false) =>
      p.evaluate(
        ([n, draw]) => {
          window.advance(n, draw);
          return window.inspectGame();
        },
        [n, draw],
      );
    const c = await p.context().newCDPSession(p);
    const touchKeys = async (keys) => {
      const points = [];
      for (const key of keys) {
        const b = await p.locator('[data-key="' + key + '"]').boundingBox();
        assert(b, key);
        points.push({
          x: b.x + b.width / 2,
          y: b.y + b.height / 2,
          id: points.length + 1,
        });
      }
      await c.send("Input.dispatchTouchEvent", {
        type: keys.length ? "touchStart" : "touchEnd",
        touchPoints: points,
      });
    };
    const click = async (name) => {
      const b = p.getByRole("button", { name, exact: true });
      await (touch ? b.tap() : b.click());
    };
    for (const name of touch
      ? ["My scooter", "Local bus"]
      : ["Bullet", "Taxi", "My scooter", "Local bus"]) {
      const bike = name === "Bullet" || name === "My scooter";
      if (name === "Bullet" || name === "Taxi") {
        await p.evaluate(() => window.testLocation(-3660, -1176, 0.105, true));
        await ready();
        await step(2);
        if (!bike) await p.keyboard.press("v");
      } else {
        await p.evaluate(() => window.trafficStart());
        await step(2);
        await (touch ? p.locator("#pause").tap() : p.keyboard.press("Escape"));
        await click("Park a vehicle nearby");
        await click(name);
        await (touch
          ? p.locator("[data-key=enter]").tap()
          : p.keyboard.press("Enter"));
        const s = await step(350);
        assert(
          s.ride &&
            s.traffic[s.fleet].model === (bike ? "scooter" : "local-bus"),
        );
      }
      if (touch) {
        const rect = await p.locator("#stunt").boundingBox();
        const gauge = await p.locator("#speed").boundingBox();
        const credits = await p.locator("#credit").boundingBox();
        assert(
          rect &&
            rect.x + rect.width < gauge.x &&
            rect.y + rect.height < credits.y,
        );
      }
      if (touch) await touchKeys(["stunt"]);
      else {
        await p.keyboard.down("w");
        await p.keyboard.down("x");
      }
      const v = await step(name === "Local bus" ? 110 : 68);
      if (!bike) {
        if (touch) await touchKeys(["stunt", "d"]);
        else await p.keyboard.down("d");
      }
      if (!touch) {
        await p.mouse.move(390, 301);
        await p.mouse.down();
        await p.mouse.move(bike ? 135 : 285, 312);
      }
      const s = await step(bike ? 10 : 28, true);
      console.log(
        name,
        touch ? "touch" : "keyboard",
        v.speed,
        s.speed,
        s.lift,
        s.slip,
        s.stuntDistance,
        s.personGap,
        s.wallHit,
      );
      await p.screenshot({
        path:
          dir + "/" + (touch ? "touch-" : "") + name.replace(" ", "-") + ".jpg",
        quality: 91,
      });
      assert(
        s.ride &&
          !s.wallHit &&
          s.personGap > 0 &&
          s.stuntDistance > 1 &&
          (bike ? s.lift > 0.45 : s.drift > 0.5 && Math.abs(s.slip) > 0.1),
      );
      const meter = await p.locator("#stuntMeter").boundingBox();
      assert(meter && meter.y + meter.height < (touch ? 340 : 240));
      if (touch) await touchKeys([]);
      else {
        await p.mouse.up();
        for (const k of ["w", "x", "d"]) await p.keyboard.up(k);
      }
      await p.keyboard.down("Space");
      const after = await step(85);
      await p.keyboard.up("Space");
      assert(
        !after.speed && !after.stuntDistance && !after.lift && !after.drift,
      );
      assert.deepEqual(errors, []);
    }
    await p.close();
  }
} finally {
  await browser.close();
}

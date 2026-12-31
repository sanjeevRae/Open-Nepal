// Start the Vite server on 5173. Drive every new vehicle with game inputs.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fleet, cabSpec } from "./src/fleet.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const dir = process.env.TOUCH ? "qa-output/fleet-touch" : "qa-output/fleet";
mkdirSync(dir, { recursive: true });
try {
  const touch = !!process.env.TOUCH;
  const page = await browser.newPage({
    hasTouch: touch,
    viewport: touch ? { width: 390, height: 780 } : { width: 800, height: 450 },
  });
  page.setDefaultTimeout(160000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("using fallback")) {
      errors.push(m.text());
      console.log(m.text().slice(0, 200));
    }
  });
  await page.addInitScript(() => localStorage.setItem("graphicsTier", "Lite"));
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(
    () => window.inspectGame?.().ready && !window.inspectGame().pending,
  );
  const step = async (n, shot = "") => {
    const v = await page.evaluate(
      ([n, draw]) => {
        window.advance(n, draw);
        return {
          ...window.inspectGame(),
          toast: document.getElementById("toast").textContent,
        };
      },
      [n, !!shot],
    );
    assert.deepEqual(errors, []);
    if (shot)
      await page.screenshot({ path: dir + "/" + shot + ".jpg", quality: 94 });
    return v;
  };
  const press = async () =>
    touch
      ? page.locator("[data-key=enter]").tap()
      : page.keyboard.press("Enter");
  const click = async (name) => {
    const l = page.getByRole("button", { name, exact: true });
    await (touch ? l.tap() : l.click());
  };
  const reset = async (id) => {
    await page.evaluate((id) => window.trafficStart(id), id);
    return step(2);
  };
  const cdp = await page.context().newCDPSession(page);
  async function control(key, down) {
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
  }
  const drive = async (spec) => {
    await control("w", true);
    const d = await step(35);
    await control("w", false);
    assert(d.speed > 1, spec.id + " drive " + d.speed);
    await control("Space", true);
    await step(touch ? 18 : 34, "drive-" + spec.id);
    await control("Space", false);
    await press();
    const off = await step(222);
    assert(!off.ride && !off.transfer, spec.id + " exit " + off.toast);
  };
  const spawn = await step(4, "spawn");
  console.log(
    "visible:",
    spawn.traffic
      .filter((t) => t.visible)
      .map((t) => t.model + (t.taken ? " parked" : ""))
      .join(", "),
  );
  assert(
    spawn.traffic.some((t) => t.lot && t.visible) &&
      spawn.traffic.some((t) => !t.lot && t.visible),
  );
  // Regression at the real start point. Avoid parking the SUV right
  // behind the Bullet with no forward clearance to pull out.
  if (!touch) {
    await press();
    const off = await step(260);
    assert(!off.transfer && !off.ride);
    await page.keyboard.press("Escape");
    await click("Park a vehicle nearby");
    await click("White SUV");
    await press();
    const on = await step(320);
    assert(on.ride && on.traffic[on.fleet]?.model === "suv-white", on.toast);
    await control("w", true);
    const moved = await step(45);
    await control("w", false);
    assert(moved.speed > 5 && Math.hypot(moved.x - on.x, moved.z - on.z) > 2);
    console.log("Spawn departure OK", moved.speed);
  }
  for (const spec of touch ? [fleet[3], fleet[2]] : fleet) {
    await reset();
    if (touch) await page.locator("#pause").tap();
    else await page.keyboard.press("Escape");
    await click("Park a vehicle nearby");
    await click(spec.name);
    const parked = await step(1);
    assert(
      parked.traffic[parked.nearby]?.model === spec.id,
      spec.id + " " + parked.toast,
    );
    await press();
    let v = await step(1);
    assert(v.transfer === "walk", spec.id + " " + v.toast);
    while (v.transfer === "walk") v = await step(12);
    assert(v.transfer === "seat", spec.id + " " + v.toast);
    v = await step(spec.saddle ? 41 : 61, "board-" + spec.id);
    assert(v.door > 0.9 || spec.saddle);
    v = await step(100);
    assert(
      v.ride &&
        v.traffic[v.fleet]?.model === spec.id &&
        v.actor.every(Number.isFinite),
    );
    await drive(spec);
    console.log("parked OK", spec.id);
  }
  let returned = 0;
  for (const spec of touch ? [fleet[0], cabSpec] : [...fleet, cabSpec]) {
    const car = await reset(spec.id);
    assert(
      car.traffic[car.nearby]?.model === spec.id,
      "nearest: " + spec.id + " " + car.nearby,
    );
    await press();
    const stop = await step(1);
    assert(stop.waiting, "brake " + spec.id + " " + stop.toast);
    let v = await step(30);
    while (v.transfer === "walk") v = await step(10);
    assert(v.exchange && v.transfer === "seat", spec.id + " " + v.toast);
    const pic =
      touch ||
      ["micro", "taxi", "local-bus", "svu-red", "cycle"].includes(spec.id);
    v = await step(102, pic ? "pull-" + spec.id : "");
    assert(v.exchange && !v.ride && v.traffic[v.fleet].model === spec.id);
    v = await step(137);
    assert(v.ride && v.traffic[v.fleet].taken);
    if (v.traffic[v.fleet].returning) {
      const back = await step(274, !returned ? "return-" + spec.id : "");
      assert(back.exchange && back.leaving);
      const out = await step(210);
      assert(!out.ride && !out.transfer && !out.traffic[v.fleet].taken);
      returned++;
    } else {
      await control("w", true);
      const drove = await step(35);
      await control("w", false);
      assert(drove.speed > 1);
    }
    console.log("traffic OK", spec.id, v.toast);
  }
  assert(touch || returned > 0);
  console.log(
    "PASS",
    touch ? "touch" : "desktop",
    "driver recoveries",
    returned,
  );
} finally {
  await browser.close();
}

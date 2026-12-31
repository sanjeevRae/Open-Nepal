// With Vite on 5173. Test both personal vehicles, street parking, and taking vehicles.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const dir = process.env.TOUCH ? "qa-output/helmet-touch" : "qa-output/helmet";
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
    if (m.type() === "error" || /unavailable|using fallback/i.test(m.text())) {
      errors.push(m.text());
      console.log(m.text().slice(0, 200));
    }
  });
  await page.addInitScript((classic) => {
    localStorage.setItem("graphicsTier", "Lite");
    if (classic) localStorage.setItem("character", "classic");
  }, !!process.env.CLASSIC);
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

  const active = async (n, shot) => {
    const v = await step(n, shot);
    assert(v.actor.every(Number.isFinite));
    assert(!v.helmetPosition || v.helmetPosition.every(Number.isFinite));
    return v;
  };
  const pause = () =>
    touch ? page.locator("#pause").tap() : page.keyboard.press("Escape");
  async function owned(name) {
    await press();
    const off = await active(121, name + "-removing");
    assert.equal(off.helmet, "held");
    const parked = await active(145, name + "-parked");
    assert(!parked.ride && !parked.transfer);
    assert.equal(parked.helmet, "parked");
    assert(Math.abs(parked.helmetPosition[1] - 1) < 0.05);
    if (parked.character === "classic") assert(parked.topiVisible);
    await press();
    let v = await step(1);
    assert.equal(v.transfer, "walk");
    for (let j = 0; j < 65 && v.transfer === "walk"; j++) v = await step(6);
    assert.equal(v.transfer, "seat", v.toast);
    const lift = await active(32, name + "-lifting");
    assert.equal(lift.helmet, "held");
    const mount = await active(56, name + "-mount");
    assert.equal(mount.helmet, "worn");
    if (mount.character === "classic") assert(!mount.topiVisible);
    const on = await active(112, name + "-riding");
    assert(on.ride && !on.transfer && on.helmet === "worn" && on.helmetVisible);
    assert(on.helmetPosition[1] > 1.48);
    console.log("PASS", name, on.character, on.helmetPosition);
    await control("w", true);
    assert((await step(29)).speed > 1);
    await control("w", false);
    await control("Space", true);
    await step(touch ? 16 : 35);
    await control("Space", false);
  }
  const first = await active(3, "initial");
  assert.equal(first.helmet, "worn");
  await owned("bullet");
  await reset();
  await pause();
  await click("Park a vehicle nearby");
  await click("My scooter");
  const selected = await step(1);
  assert(selected.traffic[selected.nearby]?.personal);
  await press();
  const ride = await active(350, "personal-scooter");
  assert(
    ride.ride && ride.traffic[ride.fleet].personal && ride.helmet === "worn",
    ride.toast,
  );
  assert(ride.scooterRig, "Missing supplied scooter");
  assert.equal(ride.bikeHelmet, "parked");
  await owned("scooter");
  for (const id of ["motorbike", "scooter"]) {
    const s = await reset(id);
    assert.equal(s.traffic[s.nearby]?.model, id);
    await press();
    const v = await active(490, "stolen-" + id);
    if (id === "scooter") assert(v.scooterRig);
    assert.equal(v.helmet, null);
    assert(v.ride && v.traffic[v.fleet].model === id, v.toast);
    assert.equal(v.bikeHelmet, "parked");
    await control("w", true);
    const moved = await step(30);
    await control("w", false);
    assert(moved.speed > 1);
    await control("Space", true);
    await step(touch ? 14 : 30);
    await control("Space", false);
    await press();
    const out = await active(230, "stolen-parked-" + id);
    assert(!out.ride && !out.transfer && out.helmet === null);
    await press();
    const again = await active(260, "stolen-again-" + id);
    assert(
      again.ride &&
        again.helmet === null &&
        again.traffic[again.fleet].model === id,
    );
    console.log("PASS takeover, parked and re-entered without helmet", id);
  }
  if (!touch) {
    await page.evaluate(() => window.streetStart(0));
    await page.waitForFunction(
      () => window.inspectGame().ready && !window.inspectGame().pending,
    );
    const street = await step(3);
    assert(
      street.traffic[street.nearby]?.street,
      street.toast + " " + street.nearby,
    );
    await press();
    const v = await active(350, "street");
    assert(v.ride && v.traffic[v.fleet].street && v.helmet === null, v.toast);
    assert(v.scooterRig);
    console.log("PASS street scooter");
  }
  console.log("PASS", touch ? "touch" : "desktop", "helmet");
} finally {
  await browser.close();
}

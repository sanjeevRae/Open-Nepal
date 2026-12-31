import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 640, height: 430 },
    hasTouch: true,
  });
  page.setDefaultTimeout(180000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 1500));
  });
  const state = () => page.evaluate(() => window.inspectGame());
  const run = (n) => page.evaluate((n) => window.advance(n), n);
  const key = (k) => page.keyboard.press(k);
  const go = async (n, k = "w") => {
    await page.keyboard.down(k);
    await run(n);
    await page.keyboard.up(k);
  };
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().tiles >= 9);
  await run(1);
  console.log("Spawn", (await state()).dist);
  await key("n");
  await run(1);
  assert(await page.locator("#speech").isVisible());
  await key("t");
  assert.equal((await state()).period, 1);
  await key("v");
  assert((await state()).car);
  await go(35);
  assert((await state()).speed > 1);
  await go(32, "Space");
  await key("v");
  assert(!(await state()).car);
  await key("Enter");
  await run(260);
  assert(!(await state()).ride);
  await key("Enter");
  await run(260);
  assert((await state()).ride && (await state()).helmet === "worn");
  await go(410);
  console.log("Pickup", (await state()).dist);
  await key("e");
  assert.equal((await state()).step, 1);
  await go(610);
  console.log("Delivery", (await state()).dist);
  await key("e");
  assert.equal((await state()).money, 750);
  await key("Escape");
  assert((await state()).paused);
  await page.getByText("Choose job", { exact: true }).tap();
  await page.getByText("Momo Delivery  ·  Rs. 250").tap();
  await go(140);
  await key("e");
  assert.equal((await state()).step, 1);
  await run(4300);
  await page.getByText("Retry from pickup").tap();
  assert.equal((await state()).step, 0);
  await page.locator("#job").tap();
  await page.getByText("Street Sparring  ·  Rs. 500").tap();
  await go(215);
  console.log("Arena", (await state()).dist);
  await key("Enter");
  await run(260);
  await key("e");
  for (let i = 0; i < 3; i++) {
    await key("e");
    await run(40);
  }
  assert.equal((await state()).money, 1250);
  await page.getByText("Free ride", { exact: true }).tap();
  await page.locator("#radar").tap();
  await page.getByRole("searchbox").fill("Durbar Marg");
  await page
    .locator("#matches")
    .getByText("Durbar Marg", { exact: true })
    .tap();
  assert.equal(await page.locator("#title").textContent(), "Free Ride");
  assert((await state()).dist > 1000);
  await page.locator("#job").tap();
  await page.getByText("Chiya Round  ·  Rs. 420").tap();
  for (const [i, n] of [190, 430, 430].entries()) {
    await go(n);
    console.log("Chiya", i, (await state()).dist, (await state()).speed);
    await key("e");
    if (i < 2) assert.equal((await state()).step, i + 1);
  }
  assert.equal((await state()).money, 1670);
  await page.getByText("Free ride", { exact: true }).tap();
  await page.locator("#radar").tap();
  await page.locator("#city").tap();
  await key("r");
  const client = await page.context().newCDPSession(page),
    b = await page.locator("[data-key=w]").boundingBox();
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: b.x + 14, y: b.y + 15 }],
  });
  await run(30);
  await client.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  assert((await state()).speed > 2);
  console.log("Touch", (await state()).dist);
  const beforeTurn = await state();
  await go(19, "d");
  const afterTurn = await state();
  assert(afterTurn.heading > beforeTurn.heading);
  assert(afterTurn.lean < -0.01);
  await go(60, "Space");
  assert.equal((await state()).speed, 0);
  await run(100);
  const stopped = (await state()).heading;
  await go(30, "d");
  assert(Math.abs((await state()).heading - stopped) < 0.001);
  console.log("Bike leaned into a turn and stayed still after braking");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

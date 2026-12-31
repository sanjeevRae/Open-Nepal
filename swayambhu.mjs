import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({ viewport: { width: 872, height: 506 } });
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.text().slice(0, 300));
      errors.push(m.text());
    }
  });
  page.setDefaultTimeout(90000);
  mkdirSync("qa-output", { recursive: true });
  await page.goto("http://localhost:5173/?test");
  const state = () => page.evaluate(() => window.inspectGame());
  const ready = () => page.waitForFunction(() => window.inspectGame?.().ready);
  const step = (t) => page.evaluate((t) => window.advance(t), t);
  await ready();
  const key = (k) => page.keyboard.press(k);
  async function walk(n) {
    await page.keyboard.down("w");
    await step(n);
    await page.keyboard.up("w");
  }
  async function snap(name) {
    await step(2);
    const s = await state();
    console.log(
      name,
      s.blocked,
      s.x.toFixed(2),
      s.z.toFixed(2),
      s.level,
      s.ride,
      s.money,
      s.tris,
      s.draw,
      await page.locator("#action").innerText(),
    );
    if (s.blocked) errors.push(name);
    await page.screenshot({
      path: "qa-output/sway-" + name + ".jpg",
      quality: 93,
    });
  }
  async function travel(name) {
    await page.locator("#radar").click();
    await page.getByText("Travel to district").click();
    await page.getByRole("button", { name, exact: true }).click();
    await ready();
  }
  await travel("Buddha Park");
  await snap("park");
  await key("Enter");
  await step(190);
  await walk(159);
  await snap("statues");
  assert(!(await state()).ride);
  await travel("Swayambhunath");
  await snap("stupa");
  await key("t");
  await key("t");
  await snap("twilight");
  await key("t");
  await key("Enter");
  await step(190);
  await walk(165);
  await snap("court");
  await walk(232);
  await snap("wheels");
  if (
    (await page.locator("#action").innerText()).includes("Turn prayer wheels")
  ) {
    await key("e");
    await step(8);
    assert.match(await page.locator("#toast").innerText(), /Prayer wheels/);
  } else errors.push("No wheel interaction");
  await travel("Harati Shrine");
  await snap("shrine");
  await walk(186);
  await snap("inside");
  assert((await state()).z < -1669);
  await travel("Swayambhu East Gate");
  await snap("gate");
  await walk(396);
  await snap("entrance");
  assert((await state()).x < -2800);
  await key("j");
  await page.getByText("Climb the 365 steps").click();
  await ready();
  const cash = (await state()).money;
  await page.keyboard.down("Shift");
  await walk(450);
  await snap("climb");
  await walk(388);
  await page.keyboard.up("Shift");
  await snap("summit");
  assert.equal((await state()).money, cash + 250);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}

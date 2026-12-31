import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const out = "qa-output/" + (process.env.TOUCH ? "west-touch" : "west");
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const errors = [],
  records = [];
try {
  const page = await browser.newPage({
    hasTouch: !!process.env.TOUCH,
    viewport: process.env.TOUCH
      ? { width: 390, height: 845 }
      : { width: 960, height: 610 },
  });
  page.setDefaultTimeout(90000);
  page.on("pageerror", (e) => {
    console.log(e);
    errors.push(e.message);
  });
  page.on("console", (e) => {
    if (e.type() === "error") {
      console.log(e.text().slice(0, 250));
      errors.push(e.text());
    }
  });
  await page.goto("http://localhost:5173/?test");
  const ready = () =>
    page.waitForFunction(
      () => window.inspectGame?.().ready && !window.inspectGame().pending,
    );
  const act = (key) => page.keyboard.press(key);
  const step = (n) =>
    page.evaluate((n) => {
      window.advance(n);
      return window.inspectGame();
    }, n);
  const snap = (id) =>
    page.screenshot({ path: out + "/" + id + ".jpg", quality: 91 });
  await ready();
  if (!process.env.STOPS && !process.env.TOUCH)
    for (const id of (process.env.TILES || "K12 O09 R10 T11 P09 S11").split(
      " ",
    )) {
      await act("g");
      await page.fill("#gridQuery", id);
      await page.click("#gridWalk");
      await ready();
      let s = await step(1);
      assert.equal(s.district, id);
      assert(!s.blocked);
      await snap(id);
      console.log(id, s.x, s.z, s.draw, s.tris);
      records.push(s);
      await page.keyboard.down("w");
      const t = await step(80);
      await page.keyboard.up("w");
      assert(Math.hypot(t.x - s.x, t.z - s.z) > 2 && !t.blocked);
    }
  const touch = !!process.env.TOUCH;
  const locations = JSON.parse(readFileSync("src/west.json", "utf8")).stops;
  const go = async (i, walk) => {
    await act("l");
    const b = page
      .locator("#westList>div")
      .nth(i)
      .locator("button")
      .nth(walk ? 0 : 1);
    if (touch) await b.tap();
    else await b.click();
    await ready();
    if (
      !walk &&
      (await page.evaluate(() => window.inspectGame().car)) !== (i % 2 === 0)
    )
      await act("v");
    const s = await step(1),
      [name, x, z] = locations[i];
    console.log(
      name,
      s.district,
      walk ? "walking" : s.car ? "car" : "motorcycle",
      s.draw,
      s.tris,
      s.blocked,
    );
    assert(
      !s.blocked && s.ride !== walk && Math.hypot(s.x - x, s.z - z) < 0.1,
      name,
    );
    if (!walk) assert.equal(s.car, i % 2 === 0);
    await snap("stop" + i + (walk ? "" : "-ride"));
    await page.keyboard.down("w");
    const t = await step(walk ? 80 : 63);
    await page.keyboard.up("w");
    const moved = Math.hypot(t.x - s.x, t.z - s.z);
    console.log("advanced", moved);
    assert(moved > 1.5 && !t.blocked, name);
    records.push({ ...s, stop: name, moved });
  };
  await act("g");
  await page.click("#gridWest");
  await page.locator("#westStart").waitFor();
  await snap("menu");
  await act("Escape");
  if (touch) {
    await go(9, true);
    await go(2, false);
  } else {
    const ids = (process.env.STOPS || "9 1 0 2 3 4 5 6 7 8")
      .split(" ")
      .map(Number);
    for (const i of ids) {
      await go(i, true);
      if (!process.env.FAST) {
        await go(i, false);
      }
    }
    await act("l");
    await page.click("#westSummit");
    await ready();
    let summit = await step(1);
    assert(!summit.ride && !summit.blocked);
    await snap("summit");
    await act("l");
    await page.click("#westStart");
    await ready();
    const tour = await step(48);
    assert(tour.ride && tour.westIndex === 1 && tour.routeNodes > 0);
    await snap("tour");
  }

  assert.deepEqual(errors, []);
  writeFileSync(out + "/records.json", JSON.stringify(records, null, 2));
} finally {
  await browser.close();
}

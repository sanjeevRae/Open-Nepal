import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
const out = "qa-output/grid";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const errs = [];
try {
  const desktop = !process.env.TOUCH;
  const page = await browser.newPage({
    viewport: desktop
      ? { width: 1120, height: 760 }
      : { width: 390, height: 844 },
    hasTouch: !desktop,
  });
  page.on("pageerror", (e) => {
    errs.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      errs.push(m.text());
      console.log(m.text().slice(0, 700));
    }
  });
  page.setDefaultTimeout(90000);
  const state = () => page.evaluate(() => window.inspectGame());
  const steps = (n) => page.evaluate((n) => window.advance(n), n);
  const snap = (name) =>
    page.screenshot({
      path: out + "/" + (desktop ? "" : "mobile-") + name + ".jpg",
      quality: 90,
    });
  const act = (sel) => (desktop ? page.click(sel) : page.tap(sel));
  const press = (k) => page.keyboard.press(k);
  const ready = () =>
    page.waitForFunction(
      () => window.inspectGame?.().ready && window.inspectGame().tiles >= 4,
    );
  await page.goto("http://localhost:5173/?test");
  await ready();
  await steps(1);
  console.log("Spawn", await state());
  const manifest = await page.evaluate(async () => {
    const { districts, districtAt, coverage, searchGrid } =
      await import("/src/grid.ts");
    const { elevation } = await import("/src/heritage.ts");
    const { World } = await import("/src/world.ts");
    // Check permanent landmark and market collision masks separately from packed footprint tests.
    const masks = new World(null, new Set());
    return {
      staticHits: districts
        .filter((d) => masks.blocked(d.x, d.z, 1))
        .map((d) => d.id),
      count: districts.length,
      cells: coverage.size,
      invalid: districts
        .filter(
          (d) =>
            districtAt(d.x, d.z) !== d ||
            searchGrid(d.id)[0] !== d ||
            !Number.isFinite(elevation(d.x, d.z)),
        )
        .map((d) => d.id),
      entries: districts.map((d) => [
        d.id,
        d.x,
        d.z,
        d.width,
        elevation(d.x, d.z),
      ]),
    };
  });
  console.log("Landmark conflicts", manifest.staticHits);
  assert.deepEqual(manifest.staticHits, []);
  assert.equal(manifest.count, 1024);
  assert.equal(manifest.cells, 2958);
  assert.deepEqual(manifest.invalid, []);
  writeFileSync(
    out + "/starts.csv",
    "tile,x,z,road_width,game_elevation\n" +
      manifest.entries.map((e) => e.join(",")).join("\n") +
      "\n",
  );
  console.log("Grid starts", manifest.count);
  async function travel(id, ride, first = false) {
    if (first || !desktop) {
      await act("#radar");
      await act("#openGrid");
    } else await press("g");
    if (first) {
      await page.fill("#gridQuery", "Swayambhu");
      assert.equal(await page.textContent("#gridCode"), "O09");
      await page.fill("#gridQuery", "bogusABC");
      assert(await page.isDisabled("#gridRide"));
      await act("#gridCanvas");
      assert(!(await page.isDisabled("#gridRide")));
    }
    await page.fill("#gridQuery", id);
    await press("Enter");
    assert.equal(await page.textContent("#gridCode"), id);
    assert.match(await page.textContent("#gridInfo"), /~[0-9,]+ m elevation/);
    if (first) await snap("overview");
    await act(ride ? "#gridRide" : "#gridWalk");
    await ready();
    await steps(2);
    const s = await state();
    console.log(
      id,
      s.district,
      s.x,
      s.z,
      s.level,
      s.ride,
      s.blocked,
      s.draw,
      s.tris,
      s.tiles,
    );
    assert.equal(s.district, id);
    assert.equal(s.ride, ride);
    assert(!s.blocked);
    assert(
      s.loadedKeys.includes(
        Math.floor(s.x / 240) + "_" + Math.floor(s.z / 240),
      ),
    );
    if (["I19", "O09", "B02", "Q15", "AF32"].includes(id)) await snap(id);
  }
  async function move(n, min) {
    const s = await state();
    await page.keyboard.down("w");
    await steps(n);
    await page.keyboard.up("w");
    const t = await state(),
      distance = Math.hypot(s.x - t.x, s.z - t.z);
    console.log("movement", s.district, t.district, distance, t.car, t.ride);
    assert(distance > min && !t.blocked);
    return t;
  }
  await travel("I19", true, true);
  await press("v");
  assert((await state()).car);
  await move(75, 1);
  if (desktop) {
    await travel("O09", false);
    await move(31, 0.8);
    await press("Enter");
    await steps(425);
    assert((await state()).ride);
    await press("v");
    assert(!(await state()).car);
    await move(60, 1);
    for (const id of [
      "B02",
      "A01",
      "A32",
      "AF01",
      "AF32",
      "Q15",
      "N28",
      "Q25",
      "Z19",
      "AE01",
      "I19",
    ]) {
      await travel(id, id !== "B02");
      await move(45, 0.6);
    }
    await travel("F06", true);
    const old = await state();
    const result = await move(245, 34);
    assert.notEqual(result.district, old.district);
    await page.waitForFunction(() => {
      const s = window.inspectGame();
      return (
        !s.pending &&
        s.loadedKeys.includes(
          Math.floor(s.x / 240) + "_" + Math.floor(s.z / 240),
        )
      );
    });
    await steps(1);
    await snap("crossing");
    await press("g");
    await page.fill("#gridQuery", "N28");
    await act("#gridRoute");
    await steps(1);
    assert((await state()).dist > 1000);
  } else {
    await act("#pause");
    await page.getByText("Graphics: Eco", { exact: true }).tap();
    assert.equal((await state()).quality, "Lite");
    await press("Escape");
    await travel("AF32", false);
    await move(44, 0.5);
    await travel("I19", false);
    await act("#radar");
    await act("#openGrid");
    await page.fill("#gridQuery", "H02");
    assert.equal(await page.textContent("#gridRoute"), "Walking route");
    await act("#gridRoute");
    await steps(2);
    assert((await state()).routeNodes > 1);
    await press("Enter");
    await steps(425);
    assert((await state()).ride);
    assert.equal((await state()).routeNodes, 0);
    await press("Enter");
    await steps(425);
    assert((await state()).routeNodes > 1);
    await act("#pause");
    await page.getByText("Graphics: Lite", { exact: true }).tap();
    assert.equal((await state()).quality, "High");
    await press("Escape");
    await steps(1);
  }
  assert.deepEqual(errs, []);
  console.log("Passed", desktop ? "desktop" : "touch");
} finally {
  await browser.close();
}

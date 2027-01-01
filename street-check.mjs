import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output/arch", { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  p.setDefaultTimeout(150000);
  const errors = [];
  p.on("console", (m) => {
    if (m.type() === "error") {
      errors.push(m.text());
      console.log(m.text().slice(0, 300));
    }
  });
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  await p.addInitScript(() => localStorage.setItem("graphicsTier", "Eco"));
  await p.goto("http://127.0.0.1:" + (process.env.PORT || 5173) + "/?test");
  const ready = () =>
    p.waitForFunction(
      () => window.inspectGame?.().ready && !window.inspectGame().pending,
    );
  await ready();
  const cast = await p.evaluate(() => window.inspectGame());
  assert.deepEqual(
    cast.residents.map((r) => r[1]),
    [
      "bishesh",
      "basket",
      "elder",
      "couple",
      "manish",
      "student",
      "conductor",
      "boju",
      "jeni",
      "couple",
      "local",
      "sudeep",
    ],
  );
  assert.deepEqual(cast.pets, [
    "dog-a",
    "dog-b",
    "dog-b",
    "dog-a",
    "dog-b",
    "dog-a",
  ]);
  assert.equal(cast.driverModels.length, 3);
  const client = await p.context().newCDPSession(p);
  async function touch(keys) {
    const touchPoints = [];
    for (const k of keys) {
      const rect = await p.locator("[data-key=" + k + "]").boundingBox();
      assert(rect, "Touch button missing " + k);
      touchPoints.push({
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
        id: touchPoints.length + 1,
      });
      await client.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints,
      });
    }
  }
  await p.evaluate(() => window.testLocation(-830.5, -975.75, -0.489957, true));
  await ready();
  const state = async (n, draw = false) =>
    p.evaluate(
      ([n, draw]) => {
        window.advance(n, draw);
        const s = window.inspectGame();
        return [
          s.district,
          s.car,
          s.x,
          s.z,
          s.heading,
          s.speed,
          s.wallHit,
          s.trafficWalls,
          s.traffic.filter((o) => o.visible).length,
          s.traffic.filter((o) => o.visible && o.speed > 0).length,
          document.querySelector("#toast").textContent,
        ];
      },
      [n, draw],
    );
  await p.keyboard.press("v");
  const start = await state(1, true);
  assert.equal(start[0], "Q15");
  assert.equal(start[1], true);
  let moving = 0;
  await p.screenshot({ path: "qa-output/arch/Asan.jpg" });
  for (const [key, frames, reverse] of [
    ["wd", 120],
    ["", 30],
    ["s", 15],
    ["s", 40, true],
    ["wa", 126],
    // Hold the phone brake to a full stop before the next press selects reverse.
    ["s", 60],
    ["s", 60, true],
    ["w", 100],
    ["", 480],
  ]) {
    await touch(key);
    const rows = await p.evaluate(
      (n) =>
        Array.from({ length: n }, () => {
          window.advance(1, false);
          const s = window.inspectGame();
          return [s.wallHit, s.trafficWalls, s.speed];
        }),
      frames,
    );
    if (key)
      await client.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    const bad = rows.filter(([hit, walls]) => hit || walls.length);
    const speed = Math.max(...rows.map((r) => Math.abs(r[2])));
    const s = await state(0, false);
    moving = Math.max(s[9], moving);
    console.log(
      key || "coast",
      speed.toFixed(2),
      s[8],
      "vehicles",
      s[9],
      "in motion",
      bad.length,
      "contacts",
    );
    if (key === "wd") {
      assert(speed > 2);
      assert(Math.abs(s[4] - start[4]) > 0.15);
    }
    if (key === "s" && frames === 60 && !reverse) assert.equal(s[5], 0);
    if (reverse) assert(rows.some((r) => r[2] < 0));
    if (key === "wd") {
      await state(0, true);
      await p.screenshot({ path: "qa-output/arch/Asan-turn.jpg" });
    }
    assert.equal(bad.length, 0);
  }
  assert(moving > 0);
  for (const [id, x, z, yaw] of [
    ["G29", 4370.25, -5236, 0.919],
    ["O10", -2894.3, -1654.1, -0.819],
  ]) {
    await p.evaluate(
      ([x, z, yaw]) => window.testLocation(x, z, yaw, false),
      [x, z, yaw],
    );
    await ready();
    await p.waitForFunction(() => {
      window.streamFrame();
      return !window.inspectGame().scenery.pending.length;
    });
    const s = await p.evaluate(() => {
      window.advance(2, true);
      return window.inspectGame();
    });
    assert.equal(s.district, id);
    assert.equal(s.blocked, false);
    if (id === "G29")
      assert(s.architecture.walls > 0 && s.architecture.plants > 0);
    else
      for (const piece of ["guardian", "bell", "monkey", "chaitya"])
        assert(s.scenery.active.includes(piece), piece);
    await p.screenshot({
      path: "qa-output/arch/" + id + "-portrait.jpg",
      quality: 95,
    });
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS touch driving, Asan traffic, residents, plantings and summit assets",
  );
} finally {
  await b.close();
}

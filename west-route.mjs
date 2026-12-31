import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const dir = "qa-output/west";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 480, height: 360 } });
  const errors = [];
  page.on("pageerror", (err) => {
    errors.push(err.message);
    console.log(err.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 320));
    if (m.text().startsWith("Sweep")) console.log(m.text());
  });
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().ready, null, {
    timeout: 120000,
  });
  await page.keyboard.press("Escape");
  const rows = await page.evaluate(async () => {
    const { westStops } = await import("/src/west.ts");
    const { World, data } = await import("/src/world.ts");
    const { V, G } = await import("/src/art.ts");
    const map = window.gameMap;
    const [keys] = await data("index");
    const w = new World(new G(), new Set(keys));
    const pt = (i) => new V(westStops[i][1], 0, westStops[i][2]);
    const report = [];
    const pause = () => new Promise((done) => setTimeout(done, 0));
    let cell = "";
    for (let i = 1; i < westStops.length; i++) {
      const route = map.routes.route(pt(i - 1), pt(i), (p) => map.near(p));
      if (!route.length) throw Error("No road route to " + westStops[i][0]);
      const walking = map.routes.route(
        pt(i - 1),
        pt(i),
        (p) => map.near(p, false, false, true),
        true,
      );
      if (!walking.length)
        throw Error("No walking route to " + westStops[i][0]);
      const collisions = [];
      let length = 0,
        count = 0,
        p = pt(i - 1),
        first;
      for (const q of route) {
        const dist = q.distanceTo(p);
        length += dist;
        const steps = Math.ceil(dist / 0.5);
        for (let j = 1; j <= steps; j++) {
          const point = p.clone().lerp(q, j / steps);
          const k = Math.floor(point.x / 240) + "_" + Math.floor(point.z / 240);
          if (k !== cell) {
            cell = k;
            w.update(point, true);
            let tries = 0;
            while (w.pending.size) {
              await pause();
              for (let i = 0; i < 9 && w.pending.size; i++) w.tick();
              if (++tries > 600) throw Error("Stream timeout " + k);
            }
            if (!w.loaded.get(k)?.full) throw Error("Missing " + k);
          }
          count++;
          if (w.blocked(point.x, point.z, 0.96)) {
            if (!first) collisions.push([point.x, point.z]);
            first = true;
          } else first = false;
        }
        p = q;
      }
      const row = {
        from: westStops[i - 1][0],
        to: westStops[i][0],
        length,
        count,
        collisions,
      };
      console.log("Sweep " + JSON.stringify(row));
      report.push(row);
    }
    for (const k of [...w.loaded.keys()]) w.remove(k);
    if (w.blocks.size) throw Error("Stale colliders");
    return report;
  });
  writeFileSync(dir + "/route.json", JSON.stringify(rows, null, 2));
  assert.deepEqual(errors, []);
  assert(rows.every((r) => !r.collisions.length));
} finally {
  await browser.close();
}

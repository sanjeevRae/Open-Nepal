// Run with Vite on port 5173. Test the actual collision buckets before and
// after unloading parts of town, including streets that crossed old lots.
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      m.type() === "error" ||
      m.text().includes("Building corrections unavailable")
    )
      errors.push(m.text());
  });
  await page.addInitScript(() => localStorage.setItem("graphicsTier", "Lite"));
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(() => window.inspectGame?.().ready, null, {
    timeout: 150000,
  });
  await page.keyboard.press("Escape");
  const report = await page.evaluate(async () => {
    const { World, data, contains } = await import("/src/world.ts");
    const { G, V } = await import("/src/art.ts");
    const { Foot } = await import("/src/foot.ts");
    const { lots } = await import("/src/neighborhoods.ts");
    const [keys] = await data("index"),
      corrections = await data("clearance");
    const w = new World(new G(), new Set(keys));
    const load = async (x, z) => {
      w.update(new V(x, 0, z), true);
      while (w.pending.size) {
        await new Promise((r) => setTimeout(r, 0));
        for (let n = 0; n < 9 && w.pending.size; n++) w.tick();
      }
    };
    // Each point was inside a building in the OSM base layer, on the road
    // centreline. Test both the released patch and its remaining wall.
    const samples = [
      ["-2_1", 33, -462.666, 367.663, -461.23, 386.5, -45.5, 2.5],
      ["1_-17", 24, 334.5, -3991.5, 332.65, -4006.62, -32, 5],
      ["19_7", 19, 4702.008, 1821.042, 4714.37, 1812.34, -35, -26.5],
      ["-3_1", 83, -545.75, 372.104, -547.75, 363, -45.5, 2],
    ];
    const walks = [];
    for (const [k, n, x, z, X, Z, dx, dz] of [...samples, samples[0]]) {
      await load(x, z);
      const original = w.cache.get(k)[1][n].map((t) => t / 2);
      if (!contains(original, x, z) || w.blocked(x, z))
        throw Error("Old wall remained in " + k);
      if (!contains(corrections[k][n], X, Z) || !w.blocked(X, Z))
        throw Error("Lost wall in " + k);
      const yaw = Math.atan2(dx, -dz);
      const f = new Foot(),
        origin = new V(x, 0, z),
        p = origin.clone(),
        held = new Set(["w"]);
      f.reset(yaw);
      for (let i = 0; i < 90; i++)
        f.move(1 / 60, yaw, held, p, (u, v) => w.blocked(u, v));
      if (origin.distanceTo(p) < 2) throw Error("Blocked lane in " + k);
      walks.push([k, origin.distanceTo(p)]);
    }
    // The duplicate east pavilion is cleared by the shoreline replacement.
    await load(519.34, -1192.03);
    if (
      corrections["2_-5"]?.[162]?.length !== 0 ||
      !w.blocked(519.34, -1192.03) ||
      !w.blocked(574.1, -1186) ||
      w.blocked(515.25, -1138.03)
    )
      throw Error("Kamalpokhari shore");
    // Check the opening on foot as well as the wider Shahid Gate pier bases.
    await load(-495.6, 45.9);
    if (w.blocked(-495.6, 45.9) || !w.blocked(-488.1, 45.9))
      throw Error("Gate opening or stonework");
    let kept = 0;
    for (const [lot, p] of lots) {
      const [k, n] = lot.split(":");
      if (corrections[k]?.[n]) throw Error("Masked custom property " + lot);
      await load(p.x, p.z);
      if (!w.blocked(p.x, p.z)) throw Error("Unprotected lot " + lot);
      const x = p.x + Math.sin(p.yaw) * (p.depth / 2 + 0.6),
        z = p.z + Math.cos(p.yaw) * (p.depth / 2 + 0.6);
      if (w.blocked(x, z)) throw Error("Blocked entrance " + lot);
      kept++;
    }
    for (const k of [...w.loaded.keys()]) w.remove(k);
    if (w.blocks.size) throw Error("Stale collision data after unloading");
    return { walks, kept };
  });
  assert.deepEqual(errors, []);
  assert(report.kept >= 164);
  console.log("Passed", report);
} finally {
  await browser.close();
}

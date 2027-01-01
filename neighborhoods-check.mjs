// Start Vite on port 5173. Run with SHOTS=1 for visual review.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readdirSync } from "node:fs";
const dir = "qa-output/city";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 900, height: 510 },
    deviceScaleFactor: 1,
  });
  page.setDefaultTimeout(125000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("Unable to load")) {
      console.error(m.text().slice(0, 170));
      errors.push(m.text());
    }
  });
  await page.addInitScript(() => {
    localStorage.setItem("graphicsTier", "Lite");
    localStorage.setItem("character", "classic");
  });
  await page.goto("http://localhost:5173/?test");
  await page.waitForFunction(
    () => window.inspectGame?.().ready && !window.inspectGame().pending,
  );
  const go = async (n = 0, tag = "") => {
    const v = await page.evaluate(
      ([n, draw]) => {
        window.advance(n, draw);
        return {
          ...window.inspectGame(),
          toast: document.querySelector("#toast").textContent,
        };
      },
      [n, !!tag],
    );
    if (tag && process.env.SHOTS)
      await page.screenshot({ path: dir + "/" + tag + ".jpg", quality: 92 });
    return v;
  };
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const key = (k) => page.keyboard.press(k);
  const pause = () => key("Escape");
  const ready = async () => {
    await page.waitForFunction(
      () => window.inspectGame().ready && !window.inspectGame().pending,
    );
    await page.waitForFunction(() => {
      window.streamFrame();
      return !window.inspectGame().scenery.pending.length;
    });
  };
  async function fall(name) {
    const before = await go();
    assert(before.ride);
    assert.equal(before.character, "bhattay");
    await page.evaluate(() => window.testFall());
    for (const [n, label] of [
      [49, "down"],
      [57, "kneel"],
      [61, "walk"],
      [56, "return"],
      [61, "lift"],
      [198, "ride"],
    ]) {
      const v = await go(n, name + "-" + label);
      assert.equal(v.character, before.character, name + " " + label);
      console.log(
        name,
        label,
        v.ride,
        v.fallen.toFixed(2),
        v.transfer,
        v.helmet,
        v.toast,
      );
      if (label === "walk") assert(!v.ride && v.transfer === "walk");
      if (label === "ride")
        assert(
          v.ride && before.fleet === v.fleet && before.helmet === v.helmet,
        );
    }
  }
  if (!process.env.SIGHTS_ONLY) {
    await fall("bullet");
    for (const name of ["My scooter", "Hero motorcycle"]) {
      await page.evaluate(() => window.trafficStart());
      await go(2);
      await pause();
      await click("Park a vehicle nearby");
      await click(name);
      await go(2);
      await key("Enter");
      await go(350, "on" + name);
      await fall(name);
    }
    const rider = await go();
    await page.evaluate(() => window.testFall());
    await go(163);
    await key("w");
    const standing = await go(210, "standing");
    assert(!standing.ride && !standing.transfer && !standing.fallen);
    assert.equal(standing.character, rider.character);
    console.log("Cancelled return");
  }
  const [sights, assets] = await page.evaluate(async () => {
    const mod = await import("/src/neighborhoods.ts");
    return [mod.sights, [...new Set(mod.places.map((p) => p.id))]];
  });
  assert.deepEqual(
    [
      ...new Set(
        assets.map((id) => (id === "guardian" ? "lion" : id) + ".glb"),
      ),
    ].sort(),
    readdirSync("public/local").sort(),
  );
  const used = new Set();
  for (const [i, [name, x, z]] of sights.entries()) {
    if (process.env.ONLY && !process.env.ONLY.split(",").includes(String(i)))
      continue;
    await pause();
    await click("City sights");
    await click(name);
    await ready();
    const v = await go(2, "site" + i);
    v.scenery.active.forEach((id) => used.add(id));
    console.log(
      i,
      name,
      "offset",
      Math.hypot(v.x - x, v.z - z).toFixed(2),
      "blocked",
      v.blocked,
      v.scenery.active.join(","),
    );
    assert(!v.blocked && !v.ride);
    if (name.startsWith("Narayanhiti")) {
      assert(v.scenery.active.includes("narayanhiti"));
      assert(v.scenery.active.includes("palace-garden"));
    }
    if (i >= 26 && i <= 28) {
      for (const id of [
        "signal",
        i === 27 ? "booth-b" : "booth-a",
        ...(i === 27 ? ["pole"] : ["divider", "cone"]),
      ])
        assert(v.scenery.active.includes(id), name + " missing " + id);
    }
    if ([0, 2, 3].includes(i)) {
      await page.keyboard.down("w");
      await go(i === 3 ? 122 : i === 0 ? 142 : 85, "food" + i);
      await page.keyboard.up("w");
      assert.match(await page.locator("#action").textContent(), /Order food/);
      await key("e");
      await click(
        [
          "Eat panipuri · Rs. 50",
          "",
          "Drink chiya · Rs. 30",
          "Eat momos · Rs. 100",
        ][i],
      );
      assert((await go(1)).money === v.money - [50, 0, 30, 100][i]);
    }
  }
  if (!process.env.ONLY) {
    for (const id of assets) {
      if (used.has(id)) continue;
      await page.evaluate(async (id) => {
        const { places } = await import("/src/neighborhoods.ts");
        const p = places.find((p) => p.id === id);
        window.testLocation(p.x + 7, p.z);
      }, id);
      await ready();
      const v = await go(1);
      assert(v.scenery.active.includes(id), id);
      v.scenery.active.forEach((name) => used.add(name));
    }
    assert.equal(used.size, assets.length);
    console.log("Visited", used.size, "unique scenery assets");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

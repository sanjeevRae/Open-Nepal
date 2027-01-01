// Start Vite first. Optional SHOTS=1 captures the dialogue and walk.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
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
  page.setDefaultTimeout(245000);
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
  await page.addInitScript(() => localStorage.setItem("graphicsTier", "Lite"));
  await page.goto((process.env.GAME_URL || "http://localhost:5173/") + "?test");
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
    page.locator("#content").getByText(name, { exact: true }).click();
  const key = (k) => page.keyboard.press(k);
  const ready = async () => {
    await page.waitForFunction(
      () => window.inspectGame().ready && !window.inspectGame().pending,
    );
    await page.waitForFunction(() => {
      window.streamFrame();
      return !window.inspectGame().scenery.pending.length;
    });
  };
  const move = async (k, n, tag) => {
    await page.keyboard.down(k);
    await go(n);
    await page.keyboard.up(k);
    const v = await go(20, tag);
    console.log(k, n, v.x.toFixed(2), v.z.toFixed(2), v.blocked);
    assert(!v.blocked && !v.ride);
    return v;
  };
  await key("p");
  await click("Sudeep · Shady regular");
  await ready();
  const initial = await go(10, "meet-sudeep");
  const sudeep = (v) => v.residents.find(([name]) => name === "Sudeep");
  assert.equal(sudeep(initial)[1], "sudeep");
  assert.match(await page.locator("#action").textContent(), /Sudeep/);
  await key("e");
  if (process.env.SHOTS)
    await page.screenshot({ path: dir + "/sudeep.jpg", quality: 95 });
  await click("Why all the secrecy?");
  await click("Walk to the bhatti with Sudeep");
  await go(188);
  const at = await move("w", 271, "jun-tara");
  console.log(
    "Sudeep",
    sudeep(initial),
    sudeep(at),
    await page.locator("#action").textContent(),
  );
  assert(sudeep(initial)[3][2] - sudeep(at)[3][2] > 7);
  await key("e");
  await click("Share some raksi");
  assert.match(await page.locator("dialog").innerText(), /fountain/);
  await click("Visit Narayanhiti garden · Ends job");
  await ready();
  const start = await go(3, "south-gate");
  assert(start.scenery.active.includes("palace-garden"));
  assert(start.scenery.active.includes("narayanhiti"));
  await page.keyboard.down("Shift");
  await move("w", 340, "garden");
  await move("a", 143);
  await move("w", 117);
  await move("a", 50);
  await move("w", 205, "garden-exit");
  await move("d", 184);
  const inside = await move("w", 310, "inner-court");
  await page.keyboard.up("Shift");
  assert(inside.z < -1653 && inside.z > -1663);
  // Enter the narrow stair lane just beyond the central fountain.
  await page.evaluate(() => {
    const yaw = -0.124,
      u = 2.74,
      v = -15;
    window.testLocation(
      -197.25 + Math.cos(yaw) * u + Math.sin(yaw) * v,
      -1585.5 - Math.sin(yaw) * u + Math.cos(yaw) * v,
      -yaw,
    );
  });
  await ready();
  const top = await move("w", 386, "terrace");
  assert(top.level > 2.1);
  const down = await move("w", 302, "north-path");
  assert(down.level < 0.2 && down.z < top.z - 8);
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [name, field] of [
    ["Patan Hospital", "Search map"],
    ["Narayanhiti Palace Museum", "Search map"],
    ["Ring Road", "Street name"],
  ]) {
    await page.locator("#radar").click();
    await page.getByLabel(field).fill(name);
    if (process.env.SHOTS)
      await page.screenshot({ path: dir + "/search-" + name + ".jpg" });
    await page
      .getByRole("button", { name: "Walk to " + name, exact: true })
      .first()
      .click();
    await ready();
    const v = await go(2);
    console.log(name, v.x, v.z, v.blocked, v.ride);
    assert(!v.blocked && !v.ride);
    if (name.startsWith("Narayanhiti")) {
      const crossing = await move("w", 901, "museum-interior");
      assert(crossing.z < -1654);
    }
  }
  assert.deepEqual(errors, []);
  console.log("PASS Sudeep, Jun Tara, garden, palace, map and street walks");
} finally {
  await browser.close();
}

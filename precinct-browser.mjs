// Run against npm run dev with Node 24+. Modes: walk, probe, shots,
// mobile, views, air. Inject instrumentation only into the local Vite
// test session. No production control hooks are required.
import { chromium } from "playwright";
import { arrivals, walk, trails } from "./src/precinct.ts";
import { mkdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const mode = process.argv[2] || "walk",
  shots = "qa-output/pashupati/",
  issues = [];
mkdirSync(shots, { recursive: true });
const inject = `
      obstructions:a=>a.filter(([x,z])=>world.blocked(x,z)).map(([x,z])=>[x,z,world.special(x,z,0),Array.from(world.blocks.get(Math.floor(x/32)*4096+Math.floor(z/32))||[]).filter(b=>x>=b.x&&x<=b.X&&z>=b.z&&z<=b.Z).map(b=>[b.x,b.z,b.X,b.Z])]),

      walkPoints: (points) => {
        let old=pavement(player), change=0, path=0, ticks=0
        for(const [x,z] of points){
          let k=0, previous=999,stuck=0
          while(Math.hypot(x-player.x,z-player.z)>.22){
            const before=player.clone()
            heading=Math.atan2(x-player.x,player.z-z)
            held.add('w');held.add('shift')
            tick(1/60);held.clear()
            ticks++
            const dh=Math.abs(pavement(player)-old)
            change=Math.max(dh,change)
            old=pavement(player)
            path+=groundDistance(player,before)
            const now=Math.hypot(x-player.x,z-player.z)
            if(previous-now<.001)stuck++;else stuck=0
            if(++k>5000||stuck>90)return {error:'stuck',p:player.toArray(),target:[x,z],k,path,change,paused,fallen,blocked:world.blocked(player.x+Math.sin(heading)*.2,player.z-Math.cos(heading)*.2)}
            previous=now
          }
        }
        return {p:player.toArray(),path,ticks,change}
      },

      goSight:(s)=>visitSight(s),
      bird:(x,z,w,d)=>{
       const view=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,.1,1400)
       view.position.set(x,480,z)
       view.up.set(0,0,-1)
       view.lookAt(x,0,z)
       const orig=scene.fog
       scene.fog=null
       renderer.render(scene,view)
       scene.fog=orig
       return renderer.domElement.toDataURL('image/jpeg',.95)
      },
      peek:(x,y,z,tx,ty,tz)=>{
       camera.position.set(x,y,z);camera.lookAt(tx,ty,tz);renderer.render(scene,camera)
       return renderer.domElement.toDataURL('image/jpeg',.95)
      },
`;
try {
  const mobile = mode === "mobile";
  const p = await b.newPage({
    viewport: mobile
      ? { width: 390, height: 812 }
      : mode === "air"
        ? { width: 550, height: 460 }
        : mode === "walk"
          ? { width: 620, height: 380 }
          : { width: 1160, height: 690 },
    isMobile: mobile,
    hasTouch: mobile,
  });
  p.setDefaultTimeout(220000);
  p.on("pageerror", (e) => {
    issues.push(e.message);
    console.log(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("Unable to load")) {
      console.log(m.text().slice(0, 450));
      issues.push(m.text());
    }
  });
  await p.addInitScript(
    (q) => localStorage.setItem("graphicsTier", q),
    mode === "walk" ? "Lite" : "Eco",
  );
  await p.route("**/src/main.ts*", async (r) => {
    const s = await r.fetch();
    const t = (await s.text()).replace(
      "inspectGame: () => ({",
      inject + "inspectGame: () => ({",
    );
    await r.fulfill({ response: s, body: t });
  });
  await p.goto((process.env.GAME_URL || "http://localhost:5173/") + "?test", {
    waitUntil: "domcontentloaded",
  });
  const wait = async (detailed = true) => {
    await p.waitForFunction(
      () => window.inspectGame?.().ready && !window.inspectGame().pending,
    );
    if (detailed)
      await p.waitForFunction(() => {
        window.streamFrame();
        return !window.inspectGame().scenery.pending.length;
      });
  };
  await wait();
  console.log("ready");
  const go = async (s) => {
    await p.evaluate((s) => window.goSight(s), s);
    await wait();
  };
  const shot = async (tag) => {
    const v = await p.evaluate(() => {
      window.advance(1, true);
      const s = window.inspectGame();
      return {
        x: s.x,
        z: s.z,
        y: s.level,
        draw: s.draw,
        tris: s.tris,
        models: s.scenery.active.filter((n) => n.startsWith("pas-")).length,
      };
    });
    assert(Number.isFinite(v.y));
    if (tag.startsWith("zone")) {
      const i = Number(tag.slice(4)) - 1;
      assert(Math.hypot(arrivals[i][1] - v.x, arrivals[i][2] - v.z) < 0.1);
      if (i !== 8 && i !== 9)
        assert(v.models > 0, "No source landmark visible for " + tag);
    }
    await p.screenshot({ path: shots + tag + ".jpg", quality: 93 });
    console.log(tag, JSON.stringify(v));
  };
  if (mode === "probe") {
    for (const t of trails) {
      const issues = [];
      for (let i = 1; i < t.length; i++) {
        const [x, z] = t[i - 1],
          dx = t[i][0] - x,
          dz = t[i][1] - z,
          n = Math.ceil(Math.hypot(dx, dz) / 0.2);
        for (let j = 0; j < n; j++)
          issues.push([x + (dx * j) / n, z + (dz * j) / n]);
      }
      let blocked = [];
      for (let i = 0; i < issues.length; i += 500) {
        const chunk = issues.slice(i, i + 500);
        await p.evaluate(
          ([x, z]) => window.testLocation(x, z, 0, false),
          chunk[0],
        );
        await wait(false);
        blocked.push(
          ...(await p.evaluate((a) => window.obstructions(a), chunk)),
        );
      }
      console.log(
        "blocked",
        blocked.length,
        JSON.stringify(
          blocked.filter(
            (v, i) =>
              i == 0 ||
              Math.hypot(v[0] - blocked[i - 1][0], v[1] - blocked[i - 1][1]) >
                1,
          ),
        ).slice(0, 1000),
      );
      assert.equal(blocked.length, 0, "Obstructed path");
    }
  } else if (mode === "walk") {
    const segments = [];
    for (let i = 1; i < walk.length; i++) {
      const [x, z] = walk[i - 1],
        dx = walk[i][0] - x,
        dz = walk[i][1] - z,
        n = Math.ceil(Math.hypot(dx, dz) / 38);
      for (let j = 1; j <= n; j++)
        segments.push([x + (dx * j) / n, z + (dz * j) / n]);
    }
    await go(arrivals[0]);
    let total = 0,
      peak = 0,
      ticks = 0;
    for (const [idx, a] of segments.entries()) {
      const v = await p.evaluate((a) => window.walkPoints([a]), a);
      if (v.error) {
        console.log(idx, v);
        throw Error("blocked");
      }
      total += v.path;
      ticks += v.ticks;
      peak = Math.max(v.change, peak);
      await p.evaluate(() => window.streamFrame());
      await p.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => r())),
      );
      await wait(false);
      if (idx % 12 === 0) console.log(idx, v.p, total.toFixed(1));
    }
    console.log("walked", JSON.stringify({ total, ticks, peak }));
    assert(peak < 0.23 && total > 1600);
    const [x, z] = walk.at(-1);
    const result = await p.evaluate(() => window.inspectGame());
    assert(Math.hypot(x - result.x, z - result.z) < 0.25);
  } else if (mode === "air") {
    const { writeFileSync } = await import("node:fs");
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 5; i++) {
        const x = 2390 + 375 * i,
          z = -1640 + 371 * j;
        await p.evaluate(
          ([x, z]) => window.testLocation(x, z, 0, false),
          [x, z],
        );
        await wait();
        const url = await p.evaluate(
          ([x, z]) => window.bird(x, z, 375, 371),
          [x, z],
        );
        writeFileSync(
          shots + "tile-" + j + "-" + i + ".jpg",
          Buffer.from(url.split(",")[1], "base64"),
        );
        console.log("tile", i, j);
      }
  } else if (mode === "views") {
    const { writeFileSync } = await import("node:fs");
    const pics = [
      ["front", 2710, 12, -1188, 2771, 16, -1186],
      ["quay", 2852, 7, -1081, 2804, 4, -1050],
      ["bridge", 2811, 4.2, -1102, 2863, 2, -1092],
      ["row", 2858, 4.1, -1100, 2882, 2.7, -1136],
      ["hill", 3108, 27, -1093, 3198, 17, -1116],
      ["forest", 3107, 1.5, -1346, 3115, 1, -1351],
      ["west", 2644, 4.4, -1185, 2670, 6, -1185],
      ["north", 3530, 3.5, -1480, 3540, 3, -1504],
      ["airport", 3843, 4, -877, 3820, 2, -850],
      ["ring", 2956, 4, -700, 2895, 2, -690],
    ];
    for (const [name, ...args] of pics) {
      await p.evaluate(
        ([x, y, z]) => window.testLocation(x, z, 0, false),
        args,
      );
      await wait();
      const url = await p.evaluate((a) => window.peek(...a), args);
      writeFileSync(
        shots + name + ".jpg",
        Buffer.from(url.split(",")[1], "base64"),
      );
      console.log(name);
    }
  } else {
    const picks = mobile
      ? [1, 3, 5]
      : process.argv.length > 3
        ? process.argv.slice(3).map(Number)
        : [1, 3, 4, 0, 5, 6, 7, 2, 8, 9, 10, 11];
    for (const i of picks) {
      await go(arrivals[i]);
      await shot((mobile ? "phone" : "zone") + (i + 1));
    }
  }
  assert.deepEqual(issues, []);
  console.log("PASS");
} finally {
  await b.close();
}

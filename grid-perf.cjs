const { chromium } = require("playwright"),
  { createServer } = require("node:http"),
  fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const root = path.resolve(process.argv[2] || "dist");
const label = process.env.BENCH_LABEL || "production";
const tile = process.env.TILE || "I19";
fs.mkdirSync("qa-output/grid", { recursive: true });
const server = createServer((req, res) => {
  const name = new URL(req.url, "http://127.0.0.1").pathname;
  const p = path.resolve(root, "." + (name === "/" ? "/index.html" : name));
  if (!p.startsWith(root + "/") || !fs.existsSync(p)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.setHeader(
    "Content-Type",
    {
      ".js": "application/javascript",
      ".css": "text/css",
      ".html": "text/html",
      ".webp": "image/webp",
      ".woff2": "font/woff2",
      ".svg": "image/svg+xml",
    }[path.extname(p)] || "application/octet-stream",
  );
  fs.createReadStream(p).pipe(res);
});
server.listen(0, "127.0.0.1", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 640, height: 430 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 180));
    });
    page.setDefaultTimeout(120000);
    await page.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype;
      const stats = (window.stats = { calls: 0, tris: 0 });
      for (const method of [
        "drawArrays",
        "drawElements",
        "drawArraysInstanced",
        "drawElementsInstanced",
      ]) {
        const fn = proto[method];
        proto[method] = function (...a) {
          stats.calls++;
          if (a[0] === this.TRIANGLES)
            stats.tris +=
              ((method.includes("Arrays") ? a[2] : a[1]) *
                (method.endsWith("Instanced") ? a.at(-1) : 1)) /
              3;
          return fn.apply(this, a);
        };
      }
    });
    await page.goto("http://127.0.0.1:" + server.address().port + "/");
    await page.waitForSelector("#loading", { state: "hidden" });
    await page.keyboard.press("g");
    await page.fill("#gridQuery", tile);
    await page.click("#gridRide");
    await page.waitForFunction(
      (id) => document.querySelector("#tileLabel").textContent === id,
      tile,
    );
    if (process.env.LITE) {
      await page.keyboard.press("Escape");
      await page.getByText("Graphics: Eco", { exact: true }).click();
      await page.keyboard.press("Escape");
    }
    const result = await page.evaluate(async () => {
      const gl = document.querySelector("#game").getContext("webgl2"),
        ext = gl.getExtension("WEBGL_debug_renderer_info");
      const runs = [];
      for (let n = 0; n < 3; n++) {
        const times = [];
        for (let i = 0; i <= 16; i++) {
          times.push(await new Promise(requestAnimationFrame));
          if (i === 4) {
            window.stats.calls = 0;
            window.stats.tris = 0;
          }
        }
        const ms = times
          .slice(5)
          .map((x, i) => x - times[i + 4])
          .sort((a, b) => a - b);
        runs.push({
          fps: 12000 / (times[16] - times[4]),
          median_ms: ms[6],
          slowest_ms: ms.at(-1),
          calls: window.stats.calls / 12,
          triangles: Math.round(window.stats.tris / 12),
        });
      }
      return {
        renderer: ext
          ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
          : gl.getParameter(gl.RENDERER),
        resolution: [gl.drawingBufferWidth, gl.drawingBufferHeight],
        area: document.querySelector("#place").textContent,
        runs,
      };
    });
    console.log(result);
    console.log(errors);
    assert.deepEqual(errors, []);
    fs.writeFileSync(
      "qa-output/grid/" + label + ".json",
      JSON.stringify(result, null, 2),
    );
    await page.screenshot({
      path: "qa-output/grid/" + label + ".jpg",
      quality: 90,
    });
  } finally {
    await browser.close();
    server.close();
  }
});

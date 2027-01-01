import { altitude } from "./relief";
import {
  districts,
  districtAt,
  searchGrid,
  rowName,
  xs,
  zs,
  type District,
} from "./grid";
import type { V } from "./art";
import type { MapView } from "./map";

export const explorePanel = `
<div id="gridLayout">
<div class="gridView">
<canvas id="gridCanvas" width="1120" height="1250" tabindex="0" aria-label="Kathmandu grid. Select a square or move with arrow keys."></canvas>
<div class="gridLegend"><span>● You</span><span>■ Destination</span><span>━ Ring Road</span><span>↑ N</span></div>
</div>
<div class="gridSide">
<div class="gridHead">Kathmandu valley &nbsp; / &nbsp; 1,024 tiles</div>
<label for="gridQuery">Find a tile or neighbourhood</label>
<input id="gridQuery" placeholder="O09, Thamel, Balaju…" autocomplete="off" spellcheck="false">
<div id="gridHits"></div>
<div id="gridCard" aria-live="polite"><strong id="gridCode"></strong><b id="gridPlace"></b><p id="gridNames"></p><div id="gridInfo"></div></div>
<div class="gridButtons"><button id="gridRide">Drive here</button><button id="gridWalk">Walk here</button></div>
<div class="gridButtons"><button id="gridRoute">Set route</button><button id="gridWest">West tour · L</button></div>
<p>Travel starts free roam and ends your current job. Your vehicle comes with you.</p>
<div class="gridButtons"><button id="gridBack">City map</button><button id="gridClose">Resume</button></div>
</div></div>`;

export function explore(
  map: MapView,
  player: V,
  go: (d: District, mode: "walk" | "ride" | "route") => void,
  back: () => void,
  close: () => void,
  riding: boolean,
) {
  const $ = (id: string) => document.getElementById(id)!;
  const cv = $("gridCanvas") as HTMLCanvasElement,
    ctx = cv.getContext("2d")!;
  const input = $("gridQuery") as HTMLInputElement;
  const here = districtAt(player.x, player.z);
  let selected = here ?? districts.find((d) => d.id === "O09")!;
  const left = 54,
    top = 46,
    w = 32,
    h = 36.5;
  const px = (x: number) => left + ((x - xs[0]) * 32 * w) / (xs[32] - xs[0]);
  const py = (z: number) => top + ((z - zs[0]) * 32 * h) / (zs[32] - zs[0]);
  const bg = document.createElement("canvas");
  bg.width = cv.width;
  bg.height = cv.height;
  const g = bg.getContext("2d")!;
  const factor = map.atlas.width / 26000;
  g.fillStyle = "#0c1620";
  g.fillRect(0, 0, cv.width, cv.height);
  g.drawImage(
    map.atlas,
    (xs[0] + 10500) * factor,
    (zs[0] + 11500) * factor,
    (xs[32] - xs[0]) * factor,
    (zs[32] - zs[0]) * factor,
    left,
    top,
    w * 32,
    h * 32,
  );
  g.strokeStyle = "#c3dad651";
  g.lineWidth = 1;
  g.font = "600 21px Barlow";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#d3e2eb";
  for (let i = 0; i <= 32; i++) {
    const x = left + w * i,
      y = top + h * i;
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x, top + 32 * h);
    g.moveTo(left, y);
    g.lineTo(left + 32 * w, y);
    g.stroke();
    if (i === 32) break;
    for (const side of [0, 1]) {
      g.fillText(
        String(i + 1).padStart(2, "0"),
        x + w / 2,
        side ? top + h * 32 + 18 : 23,
      );
      g.fillText(rowName(i), side ? left + 32 * w + 20 : 26, y + h / 2);
    }
  }
  g.font = "bold 24px Barlow";
  g.strokeStyle = "#0d1520";
  g.lineWidth = 6;
  g.lineJoin = "round";
  g.fillStyle = "#fff";
  for (const [id, name] of Object.entries({
    K12: "Balaju",
    O09: "Swayambhu",
    N28: "Boudha",
    Q25: "Pashupati",
    O15: "Thamel",
    T10: "Kalimati",
    Z19: "Patan",
    U28: "Airport",
    Z09: "Kirtipur",
    X10: "Balkhu",
    Z29: "Kaushaltar",
    AD19: "Satdobato",
    AC24: "Imadol",
  })) {
    const t = districts.find((d) => d.id === id)!;
    const x = left + (t.c + 0.5) * w,
      y = top + (t.r + 0.5) * h;
    g.strokeText(name, x, y);
    g.fillText(name, x, y);
  }
  function choose(d: District) {
    selected = d;
    ctx.drawImage(bg, 0, 0);
    if (here) {
      ctx.beginPath();
      ctx.arc(px(player.x), py(player.z), 11, 0, Math.PI * 2);
      ctx.fillStyle = "#3ae2ff";
      ctx.fill();
      ctx.strokeStyle = "#0f222f";
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    const x = left + d.c * w,
      y = top + d.r * h;
    ctx.fillStyle = "#ffbd3850";
    ctx.fillRect(x, y, w, h);
    ctx.lineWidth = 9;
    ctx.strokeStyle = "#10202a";
    ctx.strokeRect(x, y, w, h);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#ffca5d";
    ctx.strokeRect(x, y, w, h);
    $("gridCode").textContent = d.id;
    $("gridPlace").textContent = d.name;
    $("gridNames").textContent = d.names.split(" · ").slice(1, 4).join(" · ");
    $("gridInfo").textContent =
      (Math.hypot(d.x - player.x, d.z - player.z) / 1000).toFixed(1) +
      " km away · ~" +
      altitude(d.x, d.z).toLocaleString("en-US") +
      " m elevation · " +
      (d.width === 16
        ? "Ring Road"
        : d.connected
          ? "Road access"
          : d.width
            ? "Isolated road"
            : "Open ground");
    $("gridRide").textContent = d.width ? "Drive here" : "Off-road start";
    $("gridRoute").hidden = !d.width || (riding && !d.connected);
    $("gridRoute").textContent = riding ? "Set route" : "Walking route";
    if (riding && d.width && !d.connected)
      $("gridInfo").textContent += " · Get off for walking directions";
  }
  function pick(d: District) {
    input.value = "";
    input.dispatchEvent(new Event("input"));
    choose(d);
  }
  cv.onclick = (e) => {
    const b = cv.getBoundingClientRect();
    const c = Math.floor(
        (((e.clientX - b.left) * cv.width) / b.width - left) / w,
      ),
      r = Math.floor((((e.clientY - b.top) * cv.height) / b.height - top) / h);
    if (c >= 0 && c < 32 && r >= 0 && r < 32) pick(districts[r * 32 + c]);
  };
  cv.onkeydown = (e) => {
    const { r, c } = selected;
    const next: Record<string, number> = {
      ArrowUp: r > 0 ? -32 : 0,
      ArrowDown: r < 31 ? 32 : 0,
      ArrowLeft: c > 0 ? -1 : 0,
      ArrowRight: c < 31 ? 1 : 0,
    };
    if (e.key in next) {
      e.preventDefault();
      pick(districts[selected.index + next[e.key]]);
    }
  };
  input.oninput = () => {
    const hits = $("gridHits");
    hits.replaceChildren();
    const matches = searchGrid(input.value);
    if (matches.length) choose(matches[0]);
    if (!matches.length && input.value.trim())
      hits.textContent = "No matches. Try a tile ID from A01 to AF32.";
    for (const d of matches.slice(0, 12)) {
      const b = document.createElement("button");
      b.textContent = d.id + " · " + d.name;
      b.onclick = () => pick(d);
      hits.append(b);
    }
    for (const id of ["gridRide", "gridWalk", "gridRoute"])
      ($(id) as HTMLButtonElement).disabled =
        !!input.value.trim() && !matches.length;
  };
  input.onkeydown = (e) => {
    if (e.key === "Enter") {
      const match = searchGrid(input.value)[0];
      if (match) {
        pick(match);
        input.blur();
      }
    }
  };
  $("gridRide").onclick = () => go(selected, "ride");
  $("gridWalk").onclick = () => go(selected, "walk");
  $("gridRoute").onclick = () => go(selected, "route");
  $("gridBack").onclick = back;
  $("gridClose").onclick = close;
  choose(selected);
}

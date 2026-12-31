import type { MapView } from "./map";
import { districtAt } from "./grid";
import { westStops } from "./west";

export const westPanel = `
<div id="westTour">
 <div id="westMap">
 <canvas width="696" height="960" aria-hidden="true"></canvas>
 <span>↑ N</span><small>© OpenStreetMap contributors</small>
 </div>
 <div>
 <div class="westModes"><button id="westStart">Start 10-stop ride</button><button id="westSummit">Walk at the stupa</button></div>
 <p>Select a stop to explore. Travel ends your current job.</p>
 <div id="westList"></div>
 <div class="westModes"><button id="westBack">Valley grid</button><button id="westClose">Resume</button></div>
 </div>
</div>`;
export function showWest(
  map: MapView,
  visit: (index: number, walking: boolean) => void,
) {
  const list = document.getElementById("westList")!,
    view = document.getElementById("westMap")!;
  const canvas = view.querySelector("canvas")!,
    c = canvas.getContext("2d")!;
  // Local street geometry is in metres east/south. Keep the frame north-up.
  const u = (x: number) => (x + 4160) * 0.192,
    v = (z: number) => (z + 4320) * 0.192;
  c.fillStyle = "#192933";
  c.fillRect(0, 0, 696, 960);
  for (const wide of [false, true]) {
    c.beginPath();
    for (const l of map.links) {
      if (
        l.w >= 7 !== wide ||
        l.x < -4600 ||
        l.X > 0 ||
        l.z < -4950 ||
        l.Z > 1160
      )
        continue;
      c.moveTo(u(l.x), v(l.z));
      c.lineTo(u(l.X), v(l.Z));
    }
    c.strokeStyle = wide ? "#7b939b" : "#344954";
    c.lineWidth = wide ? 3.6 : 1.8;
    c.stroke();
  }
  c.textAlign = "center";
  c.font = "700 26px Barlow";
  c.fillStyle = "#b8d6dd";
  for (const [name, x, z] of [
    ["Balaju", -2880, -3590],
    ["Swayambhu", -2090, -1550],
    ["Kalimati", -1340, 180],
  ] as const)
    c.fillText(name, u(x), v(z));
  westStops.forEach(([name, x, z], i) => {
    const no = String(i + 1).padStart(2, "0");
    const row = document.createElement("div"),
      pin = document.createElement("button");
    row.innerHTML =
      "<span>" +
      no +
      "</span><strong>" +
      name +
      "</strong><small>" +
      districtAt(x, z)?.id +
      "</small><button>Walk</button><button>Drive</button>";
    list.append(row);
    pin.style.left = u(x) / 6.96 + "%";
    pin.style.top = v(z) / 9.6 + "%";
    pin.textContent = no;
    pin.setAttribute("aria-label", "Select " + name);
    view.append(pin);
    const buttons = row.querySelectorAll("button");
    buttons.forEach((b, j) => {
      b.onclick = () => visit(i, j === 0);
      b.setAttribute("aria-label", b.textContent + " at " + name);
    });
    pin.onclick = () => buttons[0].focus();
    const highlight = (on: boolean) => {
      pin.classList.toggle("active", on);
      row.classList.toggle("active", on);
    };
    for (const el of [pin, row]) {
      el.onmouseenter = () => highlight(true);
      el.addEventListener("focusin", () => highlight(true));
      el.onmouseleave = () => highlight(false);
      el.addEventListener("focusout", () => highlight(false));
    }
  });
}

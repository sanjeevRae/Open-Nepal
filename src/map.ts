import {
  arrivals,
  areas,
  bagmati,
  trails,
  walk,
  precinctSpan,
  pinOffset,
  type XZ,
} from "./precinct";
import { alignMarket } from "./street";
import { shadeTerrain } from "./relief";
import { xs, zs } from "./grid";
import { facilities, medical } from "./campus";
import { destinations } from "./heritage";
import { Routes } from "./route";
import { V, pi } from "./art";
import { places, Path } from "./world";
export type Link = {
  x: number;
  z: number;
  X: number;
  Z: number;
  w: number;
  len: number;
  angle: number;
};
export class MapView {
  links: Link[] = [];
  routes: Routes;
  ring: Link[] = [];
  main: Link[] = [];
  cells = new Map<number, Link[]>();
  center = new V(2500, 0, 1500);
  span = 26000;
  atlas = document.createElement("canvas");
  constructor(paths: Path[], boundary: number[]) {
    const c = this.atlas.getContext("2d")!;
    const n = (this.atlas.width = this.atlas.height = 3072);
    c.fillStyle = "#101922";
    c.fillRect(0, 0, n, n);
    c.translate(n / 2, n / 2);
    c.scale(n / 26000, n / 26000);
    c.translate(-2500, -1500);
    c.beginPath();
    for (let i = 0; i < boundary.length; i += 2)
      c.lineTo(boundary[i], boundary[i + 1]);
    c.closePath();
    c.fillStyle = "#252927";
    c.fill();
    shadeTerrain(c);
    c.strokeStyle = "#859992";
    c.lineWidth = 10;
    c.setLineDash([45, 30]);
    c.stroke();
    c.setLineDash([]);
    c.lineCap = "round";
    c.lineJoin = "round";
    for (let [w, ...a] of paths.sort((a, b) =>
      b[0] === 22 ? 1 : a[0] === 22 ? -1 : a[0] - b[0],
    )) {
      if (w !== 22) alignMarket(a);
      c.strokeStyle =
        w === 22
          ? "#3d8ba9"
          : w == 16
            ? "#e4e6dc"
            : w >= 7
              ? "#a79d84"
              : "#655e56";
      c.lineWidth = w === 22 ? 39 : w === 16 ? 35 : w > 6 ? 17 : 7;
      c.beginPath();
      c.moveTo(a[0] / 2, a[1] / 2);
      for (let i = 2; i < a.length; i += 2) {
        let [x, z, X, Z] = a.slice(i - 2, i + 2).map((t) => t / 2);
        c.lineTo(X, Z);
        if (w >= 2 && w < 22 && Math.hypot(X - x, Z - z) > 0.4)
          this.links.push({
            x,
            z,
            X,
            Z,
            w,
            len: Math.hypot(X - x, Z - z),
            angle: Math.atan2(X - x, z - Z),
          });
      }
      c.stroke();
    }
    this.routes = new Routes(this.links);
    for (let l of this.links) {
      if (l.w === 16) this.ring.push(l);
      for (
        let x = Math.floor(Math.min(l.x, l.X) / 200);
        x <= Math.floor(Math.max(l.x, l.X) / 200);
        x++
      )
        for (
          let z = Math.floor(Math.min(l.z, l.Z) / 200);
          z <= Math.floor(Math.max(l.z, l.Z) / 200);
          z++
        ) {
          const id = x * 1024 + z;
          if (!this.cells.has(id)) this.cells.set(id, []);
          this.cells.get(id)!.push(l);
        }
    }
    this.main = this.links.filter((l) => l.w >= 7);
  }
  near(p: V, ring = false, major = false, walking = false) {
    let best = Infinity,
      t = 0,
      link = this.links[0];
    const nearby: Link[] = [];
    if (!ring) {
      for (let x = -1; x <= 1; x++)
        for (let z = -1; z <= 1; z++) {
          let cell = this.cells.get(
            (Math.floor(p.x / 200) + x) * 1024 + Math.floor(p.z / 200) + z,
          );
          if (cell)
            for (const l of cell) if (walking || l.w > 2) nearby.push(l);
        }
    }
    const candidates = major ? nearby.filter((l) => l.w >= 7) : nearby;
    for (let l of ring
      ? this.ring
      : candidates.length
        ? candidates
        : major
          ? this.main
          : this.links) {
      if (!walking && l.w === 2) continue;
      let dx = l.X - l.x,
        dz = l.Z - l.z,
        u = Math.max(
          0,
          Math.min(1, ((p.x - l.x) * dx + (p.z - l.z) * dz) / l.len ** 2),
        );
      let d = (p.x - l.x - u * dx) ** 2 + (p.z - l.z - u * dz) ** 2;
      if (d < best) {
        best = d;
        t = u;
        link = l;
      }
    }
    return {
      p: new V(
        link.x + (link.X - link.x) * t,
        0,
        link.z + (link.Z - link.z) * t,
      ),
      link,
    };
  }
  draw(
    el: HTMLCanvasElement,
    p: V,
    dir: number,
    target: V,
    big = false,
    bike?: V,
    guided = true,
    trail?: V[],
    walking = false,
  ) {
    const detail = big && this.span === precinctSpan;
    let atStop = false;
    const n = big ? 880 : 440;
    if (el.width !== n) el.width = el.height = n;
    const c = el.getContext("2d")!,
      s = big ? n / this.span : 0.61,
      h = n / 2;
    c.save();
    c.translate(h, h);
    c.rotate(-dir);
    const origin = big ? this.center : p;
    c.translate(-origin.x * s, -origin.z * s);
    c.fillStyle = "#262322";
    c.fillRect(origin.x * s - h, origin.z * s - h, n, n);
    if (big && this.span > 2000)
      c.drawImage(this.atlas, -10500 * s, -11500 * s, 26000 * s, 26000 * s);
    else {
      const r = big ? 960 : 530;
      for (
        let i = Math.floor((origin.x - r) / 200);
        i <= Math.floor((origin.x + r) / 200);
        i++
      )
        for (
          let j = Math.floor((origin.z - r) / 200);
          j <= Math.floor((origin.z + r) / 200);
          j++
        ) {
          const cell = this.cells.get(i * 1024 + j);
          if (!cell) continue;
          for (const l of cell) {
            if (!walking && l.w === 2) continue;
            c.strokeStyle =
              l.w === 2
                ? "#61a08f"
                : l.w === 16
                  ? "#ece5d7"
                  : l.w >= 7
                    ? "#b5a58d"
                    : "#786e65";
            c.lineWidth = Math.max(2.2, l.w * s);
            c.beginPath();
            c.moveTo(l.x * s, l.z * s);
            c.lineTo(l.X * s, l.Z * s);
            c.stroke();
          }
        }
    }
    if (!big || this.span <= 2000) {
      // Keep the grid georeferenced as the radar rotates and crosses cell edges.
      c.save();
      c.strokeStyle = "#a9edf780";
      c.lineWidth = 2;
      c.setLineDash([8, 9]);
      c.beginPath();
      for (const x of xs)
        if (Math.abs(x - origin.x) * s < n) {
          c.moveTo(x * s, zs[0] * s);
          c.lineTo(x * s, zs[32] * s);
        }
      for (const z of zs)
        if (Math.abs(z - origin.z) * s < n) {
          c.moveTo(xs[0] * s, z * s);
          c.lineTo(xs[32] * s, z * s);
        }
      c.stroke();
      c.restore();
    }
    if (big && this.span < 7000) {
      for (const [kind, , x, z, poly] of facilities) {
        if (
          Math.abs(x - origin.x) > this.span / 2 ||
          Math.abs(z - origin.z) > this.span / 2
        )
          continue;
        c.fillStyle = medical(kind) ? "#62dfb3" : "#8ab9ed";
        if (poly.length) {
          c.globalAlpha = 0.42;
          c.beginPath();
          for (let i = 0; i < poly.length; i += 2)
            c.lineTo((poly[i] * s) / 2, (poly[i + 1] * s) / 2);
          c.closePath();
          c.fill();
          c.globalAlpha = 1;
        }
        c.fillRect(x * s - 3, z * s - 3, 6, 6);
      }
    }
    if (
      (!big || this.span < 4000) &&
      Math.abs(origin.x - 3040) < 1900 &&
      Math.abs(origin.z + 1050) < 1800
    ) {
      c.save();
      c.lineCap = "round";
      c.lineJoin = "round";
      const line = (t: XZ[], color: string, width: number) => {
        c.beginPath();
        for (const [x, z] of t) c.lineTo(x * s, z * s);
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke();
      };
      line(bagmati, "#418aa5", Math.max(5, 18 * s));
      for (const t of trails) line(t, "#7a9987", Math.max(1.8, 3 * s));
      c.setLineDash(big ? [5, 5] : [4, 8]);
      line(walk, "#ffce71", big ? 3.8 : 4.5);
      c.setLineDash([]);
      c.font = "bold " + (detail ? 20 : big ? 15 : 21) + "px Barlow";
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (const zone of areas) {
        const [, x, z] = arrivals[zone.n - 1];
        if (big) {
          c.fillStyle = zone.n % 2 ? "#fcd77916" : "#51c6d212";
          c.fillRect(
            (zone.x - zone.w / 2) * s,
            (zone.z - zone.d / 2) * s,
            zone.w * s,
            zone.d * s,
          );
          c.strokeStyle = "#decda959";
          c.lineWidth = 1;
          c.strokeRect(
            (zone.x - zone.w / 2) * s,
            (zone.z - zone.d / 2) * s,
            zone.w * s,
            zone.d * s,
          );
        }
        if (
          (!big && Math.hypot(x - p.x, z - p.z) < 42) ||
          Math.abs(x - origin.x) * s > n * 0.58 ||
          Math.abs(z - origin.z) * s > n * 0.58
        )
          continue;
        c.save();
        c.translate(x * s, z * s);
        c.rotate(dir);
        const [du, dv] = pinOffset(zone.n, big);
        if (du || dv) {
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(du, dv);
          c.lineWidth = 3;
          c.strokeStyle = "#fce5ac";
          c.stroke();
          c.translate(du, dv);
        }
        const current = detail && Math.hypot(x - p.x, z - p.z) * s < 17;
        if (current) atStop = true;
        c.beginPath();
        c.arc(0, 0, detail ? 17 : big ? 13 : 18, 0, 2 * pi);
        c.fillStyle = current ? "#005678" : "#7b3024";
        c.fill();
        c.strokeStyle = current ? "#5ae6ff" : "#ffdc94";
        c.lineWidth = current ? 5 : 2;
        c.stroke();
        c.fillStyle = "#ffefd2";
        c.fillText(String(zone.n), 0, 0.5);
        c.restore();
      }
      c.restore();
    }
    const path =
      trail ??
      (guided
        ? this.routes.route(
            p,
            target,
            (t) => this.near(t, false, false, walking),
            walking,
          )
        : []);
    c.beginPath();
    c.moveTo(p.x * s, p.z * s);
    for (let node of path) c.lineTo(node.x * s, node.z * s);
    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = big ? 14 : 18;
    c.strokeStyle = "#3a2a1c";
    c.stroke();
    c.lineWidth = big ? 8 : 11;
    c.strokeStyle = "#ffb739";
    c.stroke();
    if (big && this.span === precinctSpan) {
      c.font = "bold 21px Barlow";
      c.textBaseline = "middle";
      c.lineWidth = 6;
      c.strokeStyle = "#161716";
      c.fillStyle = "#f6ead1";
      const short: Record<number, string> = {
        1: "Gaushala",
        3: "West court",
        5: "East bank",
        7: "Mrigasthali",
        8: "Sleshmantak",
        10: "Airport Rd",
      };
      for (const { n, name } of areas) {
        const [, x, z] = arrivals[n - 1],
          [du, dv] = pinOffset(n, true);
        const side = [1, 2, 3, 4, 7, 11, 12].includes(n) ? -1 : 1;
        const u = x * s + du + side * 24,
          v = z * s + dv + (n === 3 ? 16 : 0);
        c.textAlign = side === 1 ? "left" : "right";
        c.strokeText(short[n] ?? name, u, v);
        c.fillText(short[n] ?? name, u, v);
      }
    } else if (big) {
      c.font = "600 21px Barlow";
      c.lineWidth = 6;
      c.strokeStyle = "#202632";
      c.fillStyle = "#fff";
      c.textAlign = "center";
      const labels: number[][] = [];
      for (let [name, x, z] of places) {
        const w = c.measureText(name).width / 2 + 12;
        if (
          labels.some(
            ([a, b, d]) =>
              Math.abs(a - x * s) < w + d && Math.abs(b - z * s) < 43,
          )
        )
          continue;
        labels.push([x * s, z * s, w]);
        c.beginPath();
        c.arc(x * s, z * s, 7, 0, pi * 2);
        c.stroke();
        c.fill();
        c.strokeText(name, x * s, z * s - 14);
        c.fillText(name, x * s, z * s - 14);
      }
    }
    c.fillStyle = "#ffcb63";
    c.strokeStyle = "#191514";
    c.lineWidth = 3;
    const size = big ? 7 : 13;
    for (const site of destinations) {
      if (big && this.span === precinctSpan && site.name === "Pashupatinath")
        continue;
      const x = site.x * s,
        y = site.z * s;
      if (!big && Math.hypot(x - p.x * s, y - p.z * s) > 230) continue;
      c.beginPath();
      c.moveTo(x, y - size);
      c.lineTo(x + size, y);
      c.lineTo(x, y + size);
      c.lineTo(x - size, y);
      c.closePath();
      c.stroke();
      c.fill();
    }
    c.translate(p.x * s, p.z * s);
    function point(x: number, y: number, r: number, col: string) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(x, y, r, 0, 2 * pi);
      c.fill();
      c.lineWidth = 4;
      c.strokeStyle = "#141921";
      c.stroke();
    }
    let dx = (target.x - p.x) * s,
      dz = (target.z - p.z) * s,
      k = big ? 1 : Math.min(1, 190 / Math.hypot(dx, dz));
    if (!big) {
      point(0, -176, 25, "#17232e");
      c.save();
      c.translate(0, -176);
      c.rotate(dir);
      c.fillStyle = "white";
      c.font = "800 32px Barlow";
      c.textAlign = "center";
      c.fillText("N", 0, 11);
      c.restore();
    }
    if (bike) point((bike.x - p.x) * s, (bike.z - p.z) * s, 13, "#ee4343");
    if (guided) point(dx * k, dz * k, 17, "#ffbf2c");
    if (atStop) {
      c.restore();
      return;
    }
    if (detail) c.scale(0.52, 0.52);
    c.rotate(dir);
    c.beginPath();
    c.moveTo(0, -30);
    c.lineTo(23, 24);
    c.lineTo(0, 15);
    c.lineTo(-23, 24);
    c.closePath();
    c.fillStyle = "#33d7ff";
    c.strokeStyle = "#112f41";
    c.lineWidth = 12;
    c.stroke();
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = "white";
    c.stroke();
    c.restore();
  }
}
export function speedometer(el: HTMLCanvasElement, v: number) {
  const c = el.getContext("2d")!;
  c.save();
  c.clearRect(0, 0, 400, 400);
  c.translate(200, 200);
  const start = pi * 0.75,
    sweep = pi * 1.5;
  function arc(r: number, end: number, col: string, w: number, s = start) {
    c.beginPath();
    c.strokeStyle = col;
    c.lineWidth = w;
    c.arc(0, 0, r, s, end);
    c.stroke();
  }
  let g = c.createRadialGradient(0, 0, 15, 0, 0, 200);
  g.addColorStop(0, "#0e151ed9");
  g.addColorStop(0.8, "#0e151ec9");
  g.addColorStop(1, "#0e151e00");
  c.fillStyle = g;
  c.fillRect(-200, -200, 400, 400);
  arc(174, start + sweep, "#fff5", 8);
  arc(174, start + sweep, "#ff3546", 9, start + sweep * 0.79);
  for (let i = 0; i <= 50; i++) {
    let a = start + (i * sweep) / 50;
    c.save();
    c.rotate(a);
    c.fillStyle = i >= 40 ? "#ff4453" : "white";
    c.fillRect(160, i % 5 ? -1.3 : -2.5, i % 5 ? -10 : -20, i % 5 ? 2.6 : 5);
    c.restore();
  }
  if (v) arc(174, start + (sweep * v) / 120, "#fff", 9);
  c.rotate(start + (sweep * v) / 120);
  c.fillStyle = "#ff3647";
  c.beginPath();
  c.moveTo(112, 0);
  c.lineTo(183, -9);
  c.lineTo(183, 9);
  c.fill();
  c.restore();
}

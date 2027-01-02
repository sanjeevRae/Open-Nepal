import { arrivals } from "./precinct";
import { Camera, Vector3, MathUtils } from "three";
import {
  createElement,
  Landmark,
  MapPin,
  Store,
  Trees,
  Milestone,
} from "lucide";
import { directory, sites } from "./valley";
import { elevation } from "./heritage";

const glyphs = {
  heritage: Landmark,
  market: Store,
  park: Trees,
  district: MapPin,
  crossing: Milestone,
};
type Kind = keyof typeof glyphs;
type Spot = {
  name: string;
  x: number;
  z: number;
  y: number;
  kind: Kind;
  priority: number;
};

export function placeLabels(
  container: HTMLElement,
  crossings: [string, number, number][],
) {
  const all: Spot[] = [];
  const measureText = document.createElement("canvas").getContext("2d")!;
  const widths = new Map<string, number>();
  const add = (
    name: string,
    x: number,
    z: number,
    kind: Kind,
    priority: number,
    height = 9,
  ) => {
    all.push({ name, x, z, y: elevation(x, z) + height, kind, priority });
  };
  for (const [name, x, z, r, type] of sites)
    add(
      name,
      x,
      z,
      type === "park" ? "park" : "heritage",
      2,
      Math.min(22, 8 + r * 0.62),
    );
  for (const [i, [name, x, z]] of arrivals.entries()) {
    if (i !== 1)
      add(
        name.split(" · ")[1],
        x,
        z,
        i === 6 || i === 7 ? "park" : i === 9 ? "district" : "heritage",
        2,
        7,
      );
  }
  for (const [name, x, z] of crossings) add(name, x, z, "crossing", 2, 10);
  for (const [
    x,
    z,
    ,
    label,
    building,
    historic,
    ,
    leisure,
    amenity,
    tourism,
    place,
  ] of directory) {
    if (
      !label ||
      (/^pashupatinath( temple)?$/i.test(label) &&
        Math.hypot(x - 2771, z + 1186) < 180) ||
      /^(small |big |old |new |the )?(temple|shrine|stupa|mandir|school|statue|gate|entrance gate to temple)s?$/i.test(
        label,
      ) ||
      // The game font covers Latin and Devanagari only.
      /[^\u0000-\u024f\u0900-\u097f\u2000-\u206f]/.test(label)
    )
      continue;
    const name =
      label === "Maru Ganesh"
        ? "Ashok Binayak"
        : label === "seto machendra bahal"
          ? "Seto Machendra"
          : label;
    const kind: Kind | undefined = /bazar|bazaar|market/i.test(name)
      ? "market"
      : leisure === "park"
        ? "park"
        : amenity === "place_of_worship" ||
            building === "temple" ||
            historic === "monument" ||
            ["museum", "attraction"].includes(tourism)
          ? "heritage"
          : ["square", "neighbourhood", "suburb"].includes(place)
            ? "district"
            : undefined;
    if (!kind || sites.some(([, a, b]) => Math.hypot(a - x, b - z) < 14))
      continue;
    const priority = [
      "Kumari Ghar",
      "Hanuman Dhoka",
      "Ashok Binayak",
      "Akash Bhairab Temple",
      "Seto Machhindranath",
    ].includes(name)
      ? 3
      : kind === "district"
        ? 0
        : 1;
    add(name, x, z, kind, priority);
  }
  // Only refresh the local shortlist after moving a block. Project that
  // shortlist every frame so anchors follow the camera through turns.
  let px = Infinity,
    pz = Infinity;
  let local: Spot[] = [];
  const at = new Vector3();
  const slots = Array.from({ length: 3 }, () => {
    const tag = document.createElement("div"),
      icon = document.createElement("span"),
      name = document.createElement("strong"),
      metres = document.createElement("small");
    tag.className = "poiLabel";
    tag.append(icon, name, metres);
    container.append(tag);
    return { tag, icon, name, metres, spot: undefined as Spot | undefined };
  });
  const panels = Array.from(
    document.querySelectorAll(
      "#job,#hud header,#hud nav,#journal,#travelMode,#toast",
    ),
  );
  let occupied: DOMRect[] = [];
  const measure = () => {
    occupied = panels
      .map((q) => q.getBoundingClientRect())
      .filter((r) => r.width > 0);
  };
  const observer = new ResizeObserver(measure);
  for (const panel of panels) observer.observe(panel);
  window.addEventListener("resize", measure);
  return (
    player: Vector3,
    camera: Camera,
    hide: boolean,
    avoidX: number,
    avoidY: number,
  ) => {
    container.hidden = hide;
    if (hide) return;
    const w = innerWidth,
      h = innerHeight,
      compact = w < 700 || h < 510;
    if (Math.abs(player.x - px) + Math.abs(player.z - pz) > 38) {
      px = player.x;
      pz = player.z;
      local = all.filter((p) => (p.x - px) ** 2 + (p.z - pz) ** 2 < 490 ** 2);
    }
    const choices = [];
    for (const p of local) {
      const d = Math.hypot(p.x - player.x, p.z - player.z);
      if (d < 7 || d > [90, 130, 320, 260][p.priority]) continue;
      at.set(p.x, p.y, p.z).project(camera);
      if (
        at.z >= 1 ||
        at.z <= -1 ||
        Math.abs(at.x) > 0.96 ||
        at.y < -0.21 ||
        at.y > 1.36
      )
        continue;
      const retained = slots.some((s) => s.spot === p);
      choices.push({
        p,
        d,
        x: w * (0.5 + 0.5 * at.x),
        y: h * (0.5 - 0.5 * at.y),
        score: d - 44 * p.priority - (retained ? 19 : 0),
      });
    }
    choices.sort((a, b) => a.score - b.score);
    const placed: { x: number; y: number; name: string; width: number }[] = [];
    const height = compact ? 44 : 52;
    for (const { p, d, x, y } of choices) {
      const key = (compact ? "m" : "d") + p.name;
      if (!widths.has(key)) {
        measureText.font = compact ? "800 12.5px Barlow" : "800 15px Barlow";
        widths.set(
          key,
          Math.ceil(measureText.measureText(p.name).width) +
            (compact ? 59 : 74),
        );
      }
      const width = Math.min(
        w - 20,
        MathUtils.clamp(
          widths.get(key)!,
          compact ? 118 : 135,
          compact ? 194 : 254,
        ),
      );
      const left = MathUtils.clamp(x - width / 2, 9, w - width - 9);
      let ceiling = 16;
      for (const r of occupied) {
        if (left < r.right + 8 && left + width > r.left - 8 && r.top < h * 0.32)
          ceiling = Math.max(ceiling, r.bottom + 9);
      }
      if (ceiling + height > h * 0.46) continue;
      let top = MathUtils.clamp(y - height - 15, ceiling, h * 0.41 - height);
      if (top < ceiling || placed.some((q) => q.name === p.name)) continue;
      const overlaps = () =>
        placed.some(
          (q) =>
            q.x < left + width + 28 &&
            left < q.x + q.width + 28 &&
            Math.abs(q.y - top) < height + 24,
        ) ||
        (Math.abs(avoidX - left - width / 2) < width / 2 + 42 &&
          top < avoidY &&
          top + height + 14 > avoidY - 118);
      if (overlaps()) top -= height + 26;
      if (top < ceiling || top + height > h * 0.46 || overlaps()) continue;
      const slot = slots[placed.length],
        { tag, name, icon, metres } = slot;
      if (slot.spot !== p) {
        slot.spot = p;
        name.textContent = p.name;
        icon.replaceChildren(createElement(glyphs[p.kind]));
        tag.dataset.kind = p.kind;
      }
      const text = (d < 30 ? Math.round(d) : Math.round(d / 10) * 10) + " m";
      if (metres.textContent !== text) metres.textContent = text;
      tag.hidden = false;
      tag.classList.toggle("far", d > 150);
      tag.style.width = width + "px";
      tag.style.transform =
        "translate3d(" + Math.round(left) + "px," + Math.round(top) + "px,0)";
      tag.style.setProperty("--stem", Math.round(x - left) + "px");
      placed.push({ x: left, y: top, name: p.name, width });
      if (placed.length >= (compact ? 1 : 3)) break;
    }
    for (let i = placed.length; i < slots.length; i++) {
      slots[i].tag.hidden = true;
      slots[i].spot = undefined;
    }
  };
}

import data from "./grid.json";

export const { xs, zs } = data;
export const districts = data.tiles.map((row, index) => {
  const [x, z, angle, width, names, connected] = row as [
    number,
    number,
    number,
    number,
    string,
    boolean,
  ];
  const r = index >> 5,
    c = index % 32;
  const id = rowName(r) + String(c + 1).padStart(2, "0");
  // Preserve both landmark names and the secondary streets on this tile.
  const labels = id === "AA19" ? names + " · Yala Mula · Hakha Marg" : names;
  return {
    x,
    z,
    angle,
    width,
    connected,
    names: labels,
    id,
    index,
    r,
    c,
    name: names.split(" · ")[0],
  };
});
export type District = (typeof districts)[number];
export function rowName(r: number) {
  return (r < 26 ? "" : "A") + String.fromCharCode(65 + (r % 26));
}
function locate(edges: number[], v: number) {
  if (v < edges[0] || v >= edges[32]) return -1;
  let lo = 0,
    hi = 32;
  while (hi - lo > 1) {
    const m = (hi + lo) >> 1;
    if (v >= edges[m]) lo = m;
    else hi = m;
  }
  return lo;
}
export function districtAt(x: number, z: number): District | undefined {
  const r = locate(zs, z),
    c = locate(xs, x);
  if (c >= 0 && r >= 0) return districts[32 * r + c];
}
// Edge cells stay owned by the existing 240 m cache across district changes.
export function districtKeys(d: District) {
  const keys: string[] = [];
  for (let i = Math.floor(xs[d.c] / 240); i < Math.ceil(xs[d.c + 1] / 240); i++)
    for (
      let j = Math.floor(zs[d.r] / 240);
      j < Math.ceil(zs[d.r + 1] / 240);
      j++
    )
      keys.push(i + "_" + j);
  return keys;
}
export const coverage = new Set(districts.flatMap(districtKeys));
export function searchGrid(text: string) {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  const id = query.replace(
    /^([a-z]{1,2})[ -]?(\d{1,2})$/,
    (_, a, b) => a + b.padStart(2, "0"),
  );
  const exact = districts.find((d) => d.id.toLowerCase() === id);
  if (exact) return [exact];
  return districts
    .filter((d) => d.names.toLowerCase().includes(query))
    .sort(
      (a, b) =>
        a.names.toLowerCase().indexOf(query) -
        b.names.toLowerCase().indexOf(query),
    );
}

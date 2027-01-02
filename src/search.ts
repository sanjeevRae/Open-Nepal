// Names people type that differ from the map, and well known places that the
// map only holds under another name. Positions come from OpenStreetMap.
export type Found = [name: string, x: number, z: number, kind?: string];
export const wellKnown: Found[] = [
  ["Indra Chowk", -1024, -667],
  ["Asan", -789, -831],
  ["Kathmandu Durbar Square", -1401, -443],
  ["Patan Durbar Square", 490, 2923],
  ["Bhaktapur Durbar Square", 10777, 3185],
  ["New Baneshwor", 1480, 1290],
];
const meanings: [RegExp, string][] = [
  [/hanuman\s*dhoka|basantapur/, "kathmandudurbarsquare"],
  [/lalitpur/, "patan"],
  [/monkey\s*temple/, "swayambhu"],
  [/bouddha|boudhanath/, "boudha"],
  [/pashupati\s*nath/, "pashupatinath"],
  [/(sky|over\s*head|foot|akashe)\s*(bridge|pul|walk)|akashepul/, "skybridge"],
  [/ason/, "asan"],
  [/baneshwar/, "baneshwor"],
  [/koteshwar/, "koteshwor"],
];
// Spaces, hyphens and accents never decide whether a place is found.
export const plain = (text: string) =>
  text
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s\-_.,'’·()/]+/g, "");
function queries(text: string) {
  const q = text.toLowerCase().trim();
  const out = [plain(q)];
  for (const [pattern, name] of meanings)
    if (pattern.test(q)) out.push(plain(q.replace(pattern, name)), name);
  return [...new Set(out)].filter(Boolean);
}
// Exact names first, then names that start with the words, then the rest.
// Famous places win within a rank. Distance decides what remains.
export function searchPlaces(
  all: Found[],
  text: string,
  x: number,
  z: number,
  // How many entries at the head of the list are main districts.
  prominent = 0,
): Found[] {
  const asked = queries(text);
  if (!asked.length) return [];
  const famous = new Set(wellKnown);
  const found: { item: Found; rank: number; d: number; key: string }[] = [];
  const main = new Set(all.slice(0, prominent));
  for (const item of [...wellKnown, ...all]) {
    const key = plain(item[0]);
    let rank = Infinity;
    asked.forEach((q, alias) => {
      const match =
        key === q ? 0 : key.startsWith(q) ? 2 : key.includes(q) ? 4 : Infinity;
      rank = Math.min(rank, match + (alias ? 0.5 : 0));
    });
    if (item[3] && plain(item[3]) === asked[0]) rank = Math.min(rank, 3);
    if (rank === Infinity) continue;
    if (famous.has(item)) rank -= 4.5;
    else if (main.has(item) && rank < 3) rank -= 2.1;
    found.push({ item, rank, key, d: Math.hypot(item[1] - x, item[2] - z) });
  }
  found.sort((a, b) => a.rank - b.rank || a.d - b.d);
  // The same place can arrive from four lists with slightly different points.
  const kept: typeof found = [];
  const byName = new Map<string, Found[]>();
  for (const f of found) {
    const same = byName.get(f.key) ?? [];
    if (
      same.some((o) => Math.hypot(o[1] - f.item[1], o[2] - f.item[2]) < 160)
    )
      continue;
    byName.set(f.key, [...same, f.item]);
    kept.push(f);
  }
  return kept.map((f) => f.item);
}

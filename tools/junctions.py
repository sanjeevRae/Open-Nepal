"""Find where road surfaces meet, so kerbs and paint can open there.

Writes junctions.bin: for each cell and road index, the spans along the road
(decimetres) where the centre, the + side and the - side lie on another road,
then the positions of added zebra crossings. Footbridges over a road are
listed too, because they must not be drawn flat across the traffic.
Run from the project root after any change to roads or widths.
"""

import gzip
import json
from collections import defaultdict
import numpy as np
import shapely as geo
from open_buildings import read, root

survey, _ = read("detail")
keys, A, B, W, C, bridge, zebra = [], [], [], [], [], [], []
water = []
for file in sorted(root.glob("*_*.bin")):
    for k, tile in read(file.stem).items():
        ways, _, _, fixtures = survey.get(k, [{}, {}, [], []])
        water += [((a / 2, b / 2), (c / 2, d / 2)) for _, a, b, c, d in tile[2] if (a, b) != (c, d)]
        for i, (w, a, b, c, d) in enumerate(tile[0]):
            if (a, b) == (c, d):
                continue
            tag = ways.get(str(i), [0] * 6)
            plain = tag[4] or w not in (2, 3) or (4240 < a < 8840 and -3820 < b < -200)
            keys.append((k, i))
            A.append((a / 2, b / 2))
            B.append((c / 2, d / 2))
            C.append(w)
            W.append(tag[0] / 10 if tag[0] else w if plain else {2: 3.3, 3: 4.35}[w])
            bridge.append(bool(tag[4]))
        for i, end, kind in fixtures:
            if kind != 2:
                _, a, b, c, d = tile[0][i]
                zebra.append((c / 2, d / 2) if end else (a / 2, b / 2))
A, B, W, C, bridge = map(np.array, (A, B, W, C, bridge))
L = np.hypot(*(B - A).T)
U = (B - A) / L[:, None]
N = np.stack([-U[:, 1], U[:, 0]], 1)
lines = geo.linestrings(np.stack([A, B], 1))
car = C >= 3

# Legs at each shared node. Two legs are only a bend in one road.
nodes = defaultdict(list)
for i in np.where(car)[0]:
    nodes[tuple(A[i])].append((i, 0))
    nodes[tuple(B[i])].append((i, 1))
bend = set()
through = np.zeros((len(W), 2), bool)
major = []
for p, legs in nodes.items():
    if len(legs) == 2:
        a, b = legs[0][0], legs[1][0]
        bend |= {(a, b), (b, a)}
    broad = [q for q in legs if W[q[0]] >= 5]
    if len(broad) >= 4 or (len(broad) == 3 and sum(W[q[0]] >= 6.9 for q in broad) == 3):
        for i, e in broad:
            through[i, e] = True
    if sum(W[q[0]] >= 6.9 for q in legs) >= 3:
        major.append(p)

ids = np.where(car)[0]
tree = geo.STRtree(lines[ids])
sel = ids[W[ids] >= 2.8]
i, j = tree.query(lines[sel], predicate="dwithin", distance=W[sel] / 2 + 10)
i, j = sel[i], ids[j]
ok = (i != j) & (geo.distance(lines[i], lines[j]) < (W[i] + W[j]) / 2 + 0.4)
ok &= np.fromiter(((a, b) not in bend for a, b in zip(i, j)), bool, len(i))
touch = (geo.distance(lines[i], lines[j]) < 0.01)
ok &= (bridge[i] == bridge[j]) | touch
i, j = i[ok], j[ok]
turn = np.abs(U[i, 0] * U[j, 1] - U[i, 1] * U[j, 0])


def spans(offset, half, low, high):
    """Clip a line parallel to road i against the strip of road j."""
    p = A[i] + N[i] * offset[:, None] - A[j]
    a, b = np.zeros(len(i)), L[i].copy()
    for axis, lo, hi in ((N[j], -half, half), (U[j], low, high)):
        start = (p * axis).sum(1)
        rate = (U[i] * axis).sum(1)
        flat = np.abs(rate) < 1e-6
        rate = np.where(flat, 1, rate)
        s, t = (lo - start) / rate, (hi - start) / rate
        out = flat & ((start < lo) | (start > hi))
        a = np.where(flat, a, np.maximum(a, np.minimum(s, t)))
        b = np.where(flat, b, np.minimum(b, np.maximum(s, t)))
        b = np.where(out, -1, b)
    return a, b


gaps = defaultdict(lambda: [[], [], [], []])
wide = W[j] >= 5
pull = np.where(through[j], -W[j, None] * 0.12, 0.45)
for slot, offset in enumerate((np.zeros(len(i)), W[i] / 2 + 0.25, -W[i] / 2 - 0.25)):
    if slot:
        low, high, keep = -W[j] * 0.12, L[j] + W[j] * 0.12, np.ones(len(i), bool)
    else:
        low, high, keep = pull[:, 0], L[j] - pull[:, 1], wide & (turn > 0.34)
    a, b = spans(offset, W[j] / 2 + (0.1 if slot else 0), low, high)
    for n in np.where(keep & (b - a > 0.15))[0]:
        gaps[i[n]][slot].append((a[n], b[n]))


def merge(items, length):
    out = []
    for a, b in sorted(items):
        if out and a < out[-1][1] + 0.9:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    # Ends closer than a metre join the junction.
    for s in out:
        s[0] = 0 if s[0] < 0.9 else s[0]
        s[1] = length if s[1] > length - 0.9 else s[1]
    return out


for n, g in gaps.items():
    for slot in range(3):
        g[slot] = merge(g[slot], L[n])

# One crossing on every broad leg of a junction of broad roads.
nodeTree = geo.STRtree(geo.points(major))
placed = geo.STRtree(geo.points(zebra))
added = []
for p in major:
    for i0, e0 in nodes[p]:
        n, e, walked = i0, e0, 0
        for _ in range(5):
            if W[n] < 6.9 or bridge[n]:
                break
            g = gaps[n] if n in gaps else [[], [], [], []]
            edge = 0
            for s in g[0] + g[1] + g[2]:
                from_end = (L[n] - s[1], L[n] - s[0]) if e else s
                if from_end[0] <= edge + 3:
                    edge = max(edge, from_end[1])
            t = edge + 2.2
            if t + 1.8 > L[n]:
                far = tuple(A[n] if e else B[n])
                walked += L[n]
                nxt = [q for q in nodes[far] if q[0] != n]
                if len(nxt) != 1 or walked > 30:
                    break
                n, e = nxt[0]
                continue
            s = L[n] - t if e else t
            q = geo.Point(A[n] + U[n] * s)
            near = [m for m in nodeTree.query(q, predicate="dwithin", distance=13) if major[m] != p]
            if near or len(placed.query(q, predicate="dwithin", distance=22)):
                break
            if any(q.distance(o) < 15 and abs(U[n] @ U[m]) > 0.8 for m, o in added):
                break
            gaps[n][3].append(s)
            added.append((n, q))
            break

river = geo.STRtree(geo.linestrings(water))
over = defaultdict(list)
# Footbridges come in short pieces. Judge each connected bridge as a whole.
foot = np.where(bridge & (C <= 2))[0]
for part in geo.get_parts(geo.union_all(geo.buffer(lines[foot], 2.5))):
    if len(river.query(part, predicate="intersects")):
        continue
    hit = ids[tree.query(part, predicate="intersects")]
    if np.any(~bridge[hit] & (C[hit] >= 5)):
        for n in foot[geo.intersects(lines[foot], part)]:
            over[keys[n][0]].append(keys[n][1])

out = defaultdict(dict)
total = 0
for n, g in gaps.items():
    row = [[round(float(v) * 10) for s in g[slot] for v in s] for slot in range(3)]
    row.append([round(float(v) * 10) for v in g[3]])
    if any(row):
        k, w = keys[n]
        out[k][w] = row
        total += 1
print("roads with openings", total, "added crossings", len(added), "mapped", len(zebra))
print("major junctions", len(major), "footbridge pieces over roads", sum(map(len, over.values())))
data = json.dumps([out, over], separators=(",", ":")).encode()
(root / "junctions.bin").write_bytes(gzip.compress(data, mtime=0))

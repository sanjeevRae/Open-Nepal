"""Prepare the supplied static Bhattay mesh for Open Nepal. From a work directory
with numpy, scipy and npm packages gltfpack 1.3 and sharp installed, run:
npx gltfpack -i Bhattay.glb -o slim.glb -noq -si 0.019 -sa
python bhattay.py slim.glb path/to/public/bhattay.glb
Only intended for this particular rest pose and UV set.
"""

import json, struct, sys, subprocess
from pathlib import Path
import numpy as np
from scipy.sparse import coo_matrix, csgraph

raw = Path(sys.argv[1]).read_bytes()
n = struct.unpack_from("<I", raw, 12)[0]
g = json.loads(raw[20 : n + 20])
data = raw[28 + n :]


def accessor(i):
    a = g["accessors"][i]
    v = g["bufferViews"][a["bufferView"]]
    return np.frombuffer(
        data,
        dtype={5126: "<f4", 5123: "<u2", 5125: "<u4"}[a["componentType"]],
        offset=v.get("byteOffset", 0) + a.get("byteOffset", 0),
        count=a["count"] * {"VEC3": 3, "SCALAR": 1, "VEC2": 2}[a["type"]],
    ).copy()


prim = g["meshes"][0]["primitives"][0]
faces = accessor(prim["indices"]).reshape(-1, 3)
xyz = accessor(prim["attributes"]["POSITION"]).reshape(-1, 3)
normal = accessor(prim["attributes"]["NORMAL"]).reshape(-1, 3)
uv = accessor(prim["attributes"]["TEXCOORD_0"]).reshape(-1, 2)
assert np.allclose(xyz.max(0), [0.20, 1.137, 0.115], atol=0.004)


# The original sleeves are fused to the jacket. Separate the two surfaces
# along the underarm and close both sides of the new seam before weighting.
def sleeve(pos):
    x, y, z = pos.T
    boundary = np.interp(
        y,
        [0.49, 0.585, 0.635, 0.695, 0.76, 0.8, 0.85, 0.9],
        [0.129, 0.134, 0.128, 0.118, 0.109, 0.108, 0.107, 0.108],
    )
    return (y > 0.485) & (y < 0.823) & (abs(x) > boundary) & (z > -0.065) & (z < 0.073)


arm = sleeve(xyz[faces].mean(axis=1))
welded, inv = np.unique(xyz.round(6), axis=0, return_inverse=True)
inv = inv.ravel()
# Hands are very close to the trousers. Follow the two actual connected
# hand components below the cuffs so fingers never pull on the pant leg.
a = inv[faces].ravel()
b = inv[faces[:, [1, 2, 0]]].ravel()
ok = (welded[a, 1] < 0.61) & (welded[b, 1] < 0.61)
graph = coo_matrix((np.ones(ok.sum()), (a[ok], b[ok])), shape=(len(welded),) * 2)
_, labels = csgraph.connected_components(graph, directed=False)
# bincount is indexed by connected-component ID, not mesh vertex ID.
# Locate each hand by its fingers instead of relying on component size.
hands = []
for side in (1, -1):
    fingers = (
        (welded[:, 0] * side > 0.15) & (welded[:, 1] < 0.535) & (welded[:, 1] > 0.49)
    )
    ids = np.unique(labels[fingers])
    assert len(ids) == 1, "Expected a single hand below the cuff"
    part = welded[labels == ids[0]]
    assert np.all(part[:, 0] * side > 0.12) and part[:, 1].max() > 0.606
    hands.append(ids[0])
assert hands[0] != hands[1]
mask = xyz[faces, 1].max(axis=1) < 0.61
arm[mask] = np.isin(labels[inv[faces[mask, 0]]], hands)
indices = []
vertex = {}
edges = {}
for tri, is_arm in zip(faces, arm):
    for a, b in zip(tri, tri[[1, 2, 0]]):
        indices.append(vertex.setdefault((a, is_arm), len(vertex)))
        key = tuple(sorted([inv[a], inv[b]]))
        edges.setdefault(key, []).append((a, b, is_arm))
positions = []
normals = []
tex = []
armset = []
for i, flag in vertex:
    positions.append(xyz[i])
    normals.append(normal[i])
    tex.append(uv[i])
    armset.append(flag)
# Seal each cut to a corresponding line inside the garment. Keep the uv
# from the same side of the cloth, including vertices spanning UV islands.
caps = {}


def seal(i, flag):
    key = (i, flag)
    if key in caps:
        return caps[key]
    caps[key] = len(positions)
    x, y, z = xyz[i]
    side = np.sign(x)
    positions.append([side * (0.13 if flag else 0.105), y, -0.007])
    normals.append([side * (-1 if flag else 1), 0, 0])
    tex.append(uv[i])
    armset.append(flag)
    return caps[key]


for pair in edges.values():
    if len(pair) != 2 or pair[0][2] == pair[1][2]:
        continue
    for a, b, flag in pair:
        A, B = vertex[a, flag], vertex[b, flag]
        C, D = seal(a, flag), seal(b, flag)
        indices.extend([B, A, C, B, C, D])

positions = np.array(positions)
x, y, z = positions.T
assert len(positions) < 65535
# Bone positions in metres (+Y up, travel along -Z), in the same order as
# figure.ts. All bind rotations are identity.
bones = [
    ("Spine", None, [0, 0.92, 0]),
    ("ShoulderL", 0, [-0.212, 1.454, -0.006]),
    ("ElbowL", 1, [-0.258, 1.138, 0.004]),
    ("HipL", None, [-0.108, 0.91, 0]),
    ("KneeL", 3, [-0.132, 0.518, -0.016]),
    ("ShoulderR", 0, [0.212, 1.454, -0.006]),
    ("ElbowR", 5, [0.258, 1.138, 0.004]),
    ("HipR", None, [0.108, 0.91, 0]),
    ("KneeR", 7, [0.132, 0.518, -0.016]),
    ("AnkleL", 4, [-0.15, 0.088, 0.006]),
    ("AnkleR", 8, [0.15, 0.088, 0.006]),
    ("Neck", 0, [0, 1.574, -0.045]),
]


def smooth(lo, hi, value):
    u = np.clip((value - lo) / (hi - lo), 0, 1)
    return u * u * (3 - 2 * u)


# Blend to the shoulder across the top of the sleeve, taper at actual
# elbow/knee creases. Restrict the neck to avoid dragging the backpack.
W = np.zeros((len(y), len(bones)))
arm = np.where(
    y > 0.755,
    smooth(0.082, 0.146, np.abs(x))
    * (1 - smooth(0.861, 0.915, y))
    * (1 - smooth(0.059, 0.089, abs(z))),
    np.array(armset, dtype=float),
)
arm = np.where(
    y > 0.755,
    np.array(armset) * (1 - smooth(0.755, 0.812, y)) + arm * smooth(0.755, 0.812, y),
    arm,
)
leg = (1 - arm) * (1 - smooth(0.443, 0.555, y))
neck = (
    smooth(0.927, 0.989, y)
    * (1 - smooth(0.057, 0.094, abs(x)))
    * (smooth(-0.071, -0.029, z))
)
W[:, 11] = neck
W[:, 0] = np.maximum(0, 1 - arm - leg - neck)
knee = 1 - smooth(0.268, 0.356, y)
ankle = 1 - smooth(0.043, 0.096, y)
elbow = 1 - smooth(0.646, 0.73, y)
for offset, mask in [(0, x > 0), (4, x <= 0)]:
    W[:, offset + 1] = arm * (1 - elbow) * mask
    W[:, offset + 2] = arm * elbow * mask
    W[:, offset + 3] = leg * (1 - knee) * mask
    W[:, offset + 4] = leg * knee * (1 - ankle) * mask
    W[:, 9 + offset // 4] = leg * ankle * mask
ids = np.argsort(-W, axis=1)[:, :4]
weights = np.take_along_axis(W, ids, axis=1)
weights /= weights.sum(axis=1)[:, None]
assert np.isfinite(weights).all()
# Every UV copy of every fingertip, wrist and cuff must follow its forearm.
for component, joint in zip(hands, (2, 6)):
    rows = [v for (i, flag), v in vertex.items() if labels[inv[i]] == component]
    assert len(rows) > 400 and np.all(ids[rows, 0] == joint)
    assert np.allclose(weights[rows, 0], 1.0)
# Rebuild the GLB with no external URIs. Keep all three material channels.
buffer = bytearray()
views, accessors = [], []


def write(blob, target=0):
    view = dict(buffer=0, byteOffset=len(buffer), byteLength=len(blob))
    if target:
        view["target"] = target
    views.append(view)
    buffer.extend(blob)
    buffer.extend(bytes(-len(buffer) % 4))
    return len(views) - 1


def array(values, width=3, kind=5126):
    a = np.array(values, dtype={5126: "<f4", 5123: "<u2", 5121: "u1"}[kind]).reshape(
        -1, width
    )
    v = write(a.tobytes(), 0 if width == 16 else (34963 if width == 1 else 34962))
    ac = dict(
        bufferView=v,
        componentType=kind,
        count=len(a),
        type={1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4", 16: "MAT4"}[width],
    )
    if not accessors:
        ac.update(min=a.min(axis=0).tolist(), max=a.max(axis=0).tolist())
    accessors.append(ac)
    return len(accessors) - 1


for i, image in enumerate(g["images"]):
    view = g["bufferViews"][image["bufferView"]]
    k = view["byteOffset"]
    source = data[k : k + view["byteLength"]]
    size = [2048, 1024, 2048][i]
    code = f"""require("sharp")(require("fs").readFileSync(0)).resize({size}).jpeg({{quality:91,chromaSubsampling:"4:4:4"}}).toBuffer().then(b=>process.stdout.write(b));"""
    image["bufferView"] = write(
        subprocess.run(
            ["node", "-e", code], input=source, stdout=subprocess.PIPE, check=True
        ).stdout
    )

# Accumulate per-vertex tangents for the normal map. The imported mesh has
# one invalid normal and the sealed inner sleeve has collapsed UV edges.
ids[weights < 1e-7] = 0
weights[weights < 1e-7] = 0
weights /= weights.sum(axis=1)[:, None]
tri = np.array(indices).reshape(-1, 3).T
a, b, c = tri


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=1)[:, None], 1e-12)


ab, ac = positions[b] - positions[a], positions[c] - positions[a]
normals = np.array(normals, dtype=float)
fallback = np.zeros_like(normals)
for idx in tri:
    np.add.at(fallback, idx, np.cross(ab, ac))
bad = np.linalg.norm(normals, axis=1) < 0.5
normals[bad] = fallback[bad]
normals[np.linalg.norm(normals, axis=1) < 1e-9] = [0, 1, 0]
normals = unit(normals)
uvs = np.array(tex, dtype=float)
du, dv = (uvs[b] - uvs[a]).T
eu, ev = (uvs[c] - uvs[a]).T
sign = np.sign(du * ev - dv * eu)[:, None]
U = unit((ab * ev[:, None] - ac * dv[:, None]) * sign)
V = unit((ac * du[:, None] - ab * eu[:, None]) * sign)
t = np.zeros_like(normals)
v = np.zeros_like(normals)
for idx in tri:
    np.add.at(t, idx, U)
    np.add.at(v, idx, V)
t -= normals * np.sum(t * normals, axis=1)[:, None]
bad = np.linalg.norm(t, axis=1) < 1e-7
axes = np.eye(3)[np.argmin(abs(normals[bad]), axis=1)]
t[bad] = np.cross(axes, normals[bad])
t = unit(t)
flip = np.where(np.sum(np.cross(normals, t) * v, axis=1) < 0, -1, 1)
scale = np.array([-1, 1, -1])
prim["attributes"] = dict(
    POSITION=array(positions * scale * 1.66 + [0, 0, -0.019]),
    NORMAL=array(normals * scale),
    TANGENT=array(np.column_stack((t * scale, flip)), 4),
    TEXCOORD_0=array(tex, 2),
    JOINTS_0=array(ids, 4, 5121),
    WEIGHTS_0=array(weights, 4),
)
prim["indices"] = array(indices, 1, 5123)
nodes = [dict(name="Bhattay", mesh=0, skin=0)]
roots = [0]
bind = []
for i, (name, parent, pos) in enumerate(bones):
    offset = np.array(pos)
    if parent is None:
        roots.append(i + 1)
    else:
        nodes[parent + 1].setdefault("children", []).append(i + 1)
        offset -= bones[parent][2]
    nodes.append(dict(name=name, translation=offset.tolist()))
    m = np.eye(4)
    m[3, :3] = -np.array(pos)
    bind.append(m)
nodes.append(dict(name="Root", children=roots[1:]))
roots = [0, len(nodes) - 1]
skin = dict(
    skeleton=len(nodes) - 1,
    name="BhattayRig",
    joints=list(range(1, len(bones) + 1)),
    inverseBindMatrices=array(bind, 16),
)
g.update(
    nodes=nodes,
    skins=[skin],
    accessors=accessors,
    bufferViews=views,
    buffers=[dict(byteLength=len(buffer))],
    scenes=[dict(nodes=roots)],
)
g["materials"][0]["doubleSided"] = True
g["asset"]["generator"] = "Open Nepal / Bhattay rig"
head = json.dumps(g, separators=(",", ":")).encode()
head += b" " * (-len(head) % 4)
total = 28 + len(head) + len(buffer)
Path(sys.argv[2]).write_bytes(
    struct.pack("<4sIII4s", b"glTF", 2, total, len(head), b"JSON")
    + head
    + struct.pack("<I4s", len(buffer), b"BIN\x00")
    + buffer
)
print(total, "bytes", len(indices) // 3, "triangles", len(bones), "bones")

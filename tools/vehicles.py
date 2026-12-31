"""Prepare the two user-supplied, single-piece models for Three.js.
Requires NumPy, SciPy, Node with sharp, and gltfpack 1.3. In a work directory:
npx gltfpack -i bullet_bike.glb -o bike-slim.glb -si 0.031 -sa -noq
npx gltfpack -i taxi.glb -o taxi-slim.glb -si 0.018 -sa -noq
npx gltfpack -i taxi.glb -o fleet-slim.glb -si 0.0025 -sa -noq
python vehicles.py bike
python vehicles.py taxi
python vehicles.py fleet
Copy bike-ready.glb, taxi-ready.glb and fleet-ready.glb to public/ as
bullet.glb, taxi.glb and taxi-traffic.glb. Preserve the originals.
The measurements and material layout are specific to these two GLBs.
"""

import json
import struct
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.spatial.transform import Rotation


def get(name):
    data = Path(name + ".glb").read_bytes()
    size = struct.unpack_from("<I", data, 12)[0]
    g = json.loads(data[20 : 20 + size])
    data = data[28 + size :]
    p = g["meshes"][0]["primitives"][0]
    att = p["attributes"]

    def attr(i):
        a = g["accessors"][i]
        v = g["bufferViews"][a["bufferView"]]
        return np.frombuffer(
            data,
            dtype={5126: "<f4", 5123: "<u2", 5125: "<u4"}[a["componentType"]],
            offset=v.get("byteOffset", 0) + a.get("byteOffset", 0),
            count=a["count"] * {"VEC3": 3, "SCALAR": 1, "VEC2": 2}[a["type"]],
        ).copy()

    return (
        attr(att["POSITION"]).reshape(-1, 3),
        attr(att["NORMAL"]).reshape(-1, 3),
        attr(att["TEXCOORD_0"]).reshape(-1, 2),
        attr(p["indices"]).reshape(-1, 3),
        g,
        data,
    )


name = sys.argv[1]
assert name in ["bike", "taxi", "fleet"]
bike = name == "bike"
fleet = name == "fleet"
pos, norm, uv, faces, g, data = get(name + "-slim")
# Correct the bike's parked lean and axle alignment before setting out
# the wheel pivots. The bike and taxi face opposite ways in their sources.
if bike:
    R = Rotation.from_euler("xyz", [0.216, -0.046, -0.017]).as_matrix()
    pos = pos @ R.T
    pos[:, 2] -= 0.05
    norm = norm @ R.T
    scale = 2.03
    origin = 0.028
    hubs = [(0.382, 0.167, 0, 0.166), (-0.333, 0.166, 0, 0.171)]
    names = ["FrontWheel", "RearWheel"]
else:
    scale = 3.56
    origin = -0.020
    hubs = [(X, 0.08, S * 0.193, 0.081) for X in [-0.378, 0.308] for S in [-1, 1]]
    names = ["FrontRight", "FrontLeft", "RearRight", "RearLeft"]
# Work in the original long axis for separating the castings.
centres = pos[faces].mean(axis=1)
x, y, z = centres.T
labels = np.zeros(len(x), dtype=int)
for i, (X, Y, Z, r) in enumerate(hubs):
    radius = np.hypot(x - X, y - Y)
    side = abs(z - Z)
    if bike:
        # Leave telescopes, fenders, swingarm, silencer and springs attached.
        half = 0.033 if i == 0 else 0.042
        # The tyre is fused into the mudguard. Spin the spokes and
        # rim inside the rubber, keeping the tread continuous.
        mask = (radius < r * 0.79) & (side < half)
        if i == 0:
            mask &= ~(
                (side > 0.020) & (y > 0.142) & (abs(x - X + 0.43 * (y - Y)) < 0.022)
            )
        else:
            mask &= ~((side > 0.026) & (abs(y - 0.163) < 0.021) & (x > X - 0.04))
            mask &= ~((side > 0.029) & (abs(y - 0.148) < 0.022) & (z > 0))
    else:
        mask = (radius < r + 0.002) & (side < 0.044)
        mask |= (y < 0.035) & (abs(x - X) < 0.1) & (side < 0.052)
    labels[mask] = i + 1
if bike:
    # Steer the entire fork assembly with the front tyre.
    fork = (np.hypot(x - 0.382, y - 0.167) < 0.195) & (abs(z) < 0.079)
    fork |= (x > 0.30 - 0.36 * (y - 0.24)) & (y < 0.50) & (abs(z) < 0.08)
    labels[fork & (labels == 0)] = 3
    names.append("Fork")
    pos[:, 1] = np.maximum(pos[:, 1], 0)
    # Retract the side stand.
    labels[(abs(x + 0.031) < 0.036) & (y < 0.107) & (abs(z) < 0.048)] = -1


def to_world(v):
    a, b, c = v.T
    return np.column_stack((c if bike else -c, b, -a if bike else a))


pos = to_world(pos - [origin, 0, 0]) * scale
norm = to_world(norm)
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
    a = np.array(values, dtype={5126: "<f4", 5123: "<u2"}[kind]).reshape(-1, width)
    v = write(a.tobytes(), 34963 if width == 1 else 34962)
    ac = dict(
        bufferView=v,
        componentType=kind,
        count=len(a),
        type={1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4"}[width],
    )
    if width == 3:
        ac.update(min=a.min(axis=0).tolist(), max=a.max(axis=0).tolist())
    accessors.append(ac)
    return len(accessors) - 1


if fleet:
    # The distant proxy crosses UV seams. Transfer colour from the detailed
    # taxi by position and surface direction, never interpolate its broken UVs.
    from scipy.spatial import cKDTree

    vertices, normals, tex, _, source, blob = get("taxi-slim")
    view = source["bufferViews"][source["images"][0]["bufferView"]]
    start = view.get("byteOffset", 0)
    code = """require("sharp")(require("fs").readFileSync(0)).resize(2048,2048)
        .removeAlpha().raw().toBuffer().then(b=>process.stdout.write(b));"""
    pixels = subprocess.run(
        ["node", "-e", code],
        input=blob[start : start + view["byteLength"]],
        capture_output=True,
        check=True,
    ).stdout
    atlas = np.frombuffer(pixels, np.uint8).reshape(2048, 2048, 3)
    raw = to_world(vertices - [origin, 0, 0]) * scale
    tree = cKDTree(np.column_stack((raw, 0.055 * to_world(normals))))
    _, samples = tree.query(np.column_stack((pos, 0.055 * norm)), k=5)
    u, v = (np.floor(tex * 2048).astype(int) % 2048).T
    rgb = np.median(atlas[v, u][samples], axis=1) / 255
    colours = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    for key in ("samplers", "images", "materials", "textures"):
        g.pop(key, None)
else:
    for i, image in enumerate(g["images"]):
        view = g["bufferViews"][image["bufferView"]]
        k = view["byteOffset"]
        source = data[k : k + view["byteLength"]]
        size = [2048, 1024, 1024][i]
        code = f"""require("sharp")(require("fs").readFileSync(0)).resize({size}).jpeg({{quality:88,chromaSubsampling:"4:4:4"}}).toBuffer().then(b=>process.stdout.write(b));"""
        image["mimeType"] = "image/jpeg"
        image["bufferView"] = write(
            subprocess.run(
                ["node", "-e", code], input=source, stdout=subprocess.PIPE, check=True
            ).stdout
        )
    # Small openings at hub-to-frame intersections expose both sides.
    g["materials"][0]["doubleSided"] = True
    g["materials"][0]["name"] = "Bullet" if bike else "Taxi"
    g["materials"][0]["normalTexture"]["scale"] = 0.73


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=1)[:, None], 1e-12)


def attributes(positions, normals, tex, indices):
    tri = np.array(indices).reshape(-1, 3).T
    a, b, c = tri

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
    return dict(
        POSITION=array(positions),
        NORMAL=array(normals),
        TANGENT=array(np.column_stack((t, flip)), 4),
        TEXCOORD_0=array(tex, 2),
    )


nodes = []
meshes = []
for i, title in enumerate(["Body", *names]):
    vertices, idx = np.unique(faces[labels == i], return_inverse=True)
    assert 0 < len(vertices) < 65535
    idx = idx.flatten()
    P, N = pos[vertices], norm[vertices]
    pivot = np.zeros(3)
    if title == "Fork":
        pivot = to_world(np.array([[hubs[0][0] - origin, hubs[0][3], 0]]))[0] * scale
        P = P - pivot
    elif i:
        X, Y, Z, r = hubs[i - 1]
        pivot = to_world(np.array([[X - origin, Y, Z]]))[0] * scale
        P = P - pivot
        # Round the contact patch so the scans roll without a flat spot.
        if not bike:
            P[:, 0] = P[:, 0].clip(-0.118, 0.118)
        length = np.hypot(P[:, 1], P[:, 2])
        edge = r * scale
        factor = np.clip((length / edge - 0.84) / 0.12, 0, 1)
        size = length + (edge - length) * factor
        P[:, 1:] *= (size / np.maximum(length, 0.00001))[:, None]
        pivot[1] = edge
        if bike:
            pivot[0] = 0
    if fleet:
        attrs = dict(
            POSITION=array(P), NORMAL=array(unit(N)), COLOR_0=array(colours[vertices])
        )
    else:
        attrs = attributes(P, N, uv[vertices], idx)
    primitive = dict(attributes=attrs, indices=array(idx, 1, 5123))
    if not fleet:
        primitive["material"] = 0
    nodes.append(dict(name=title, mesh=i, translation=pivot.tolist()))
    meshes.append(dict(name=title, primitives=[primitive]))
    print(
        title,
        len(idx) // 3,
        np.round(pivot, 3),
        np.round(P.min(0), 3),
        np.round(P.max(0), 3),
    )
g.update(
    nodes=nodes,
    meshes=meshes,
    accessors=accessors,
    bufferViews=views,
    buffers=[dict(byteLength=len(buffer))],
    scenes=[dict(nodes=list(range(len(nodes))))],
)
g["asset"]["generator"] = "Open Nepal / vehicle pivots"
head = json.dumps(g, separators=(",", ":")).encode()
head += b" " * (-len(head) % 4)
total = 28 + len(head) + len(buffer)
Path(name + "-ready.glb").write_bytes(
    struct.pack("<4sIII4s", b"glTF", 2, total, len(head), b"JSON")
    + head
    + struct.pack("<I4s", len(buffer), b"BIN\x00")
    + buffer
)
print(total, "bytes")

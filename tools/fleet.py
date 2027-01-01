"""Run from a work directory with the user GLBs named as below.
Install gltfpack 1.3 and sharp locally. Prepare each with gltfpack -i NAME.glb
-o NAME-fine.glb -si 0.014 -noq (0.017 for local bus, police, truck, rickshaw).
Use -si 0.019 for scooter and 0.010 for hero. Keep UV seams. Run python /path/to/tools/fleet.py NAME to write public/fleet.
"""

import json
import struct
import subprocess
import sys
from pathlib import Path

import numpy as np
from pedal import pedal_wheel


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


names = [
    "ambulance",
    "black-suv",
    "cycle",
    "local-bus",
    "micro",
    "police-car",
    "red-bus",
    "ricksha",
    "safa-tempo",
    "suv-white",
    "svu-red",
    "truck",
    "scooter",
    "hero",
]
lengths = [4.68, 4.74, 1.83, 8.5, 5.03, 4.47, 9.15, 2.58, 3.44, 4.78, 4.71, 7.6, 1.9, 2.13]
# Front/rear axle Z, wheel radius, tyre centre X, half tread width (metres).
axles = [
    (-1.56, 1.44, 0.315, 0.77, 0.155),
    (-1.45, 1.25, 0.395, 0.86, 0.18),
    (-0.574, 0.544, 0.338, 0, 0.05),
    (-2.72, 1.58, 0.466, 0.97, 0.24),
    (-1.38, 1.49, 0.34, 0.82, 0.154),
    (-1.61, 1.03, 0.316, 0.67, 0.14),
    (-2.53, 2.11, 0.443, 0.91, 0.26),
    (-1, 0.91, 0.317, 0.50, 0.07),
    (-1.44, 0.765, 0.293, 0.636, 0.24),
    (-1.4, 1.33, 0.403, 0.85, 0.17),
    (-1.41, 1.28, 0.403, 0.85, 0.17),
    (-2.47, 1.61, 0.559, 1.09, 0.30),
    (-0.714, 0.628, 0.237, 0, 0.056),
    (-0.746, 0.598, 0.318, 0, 0.053),
]
turns = [2, 2, -1, 2, 2, -1, 2, 1, 2, 2, 2, 2, -1, -1]


def orient(name, detail="-fine"):
    idx = names.index(name)
    p, n, uv, f, g, b = get(name + detail)
    a = turns[idx] * np.pi / 2
    c, s = np.cos(a), np.sin(a)
    M = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    valid = np.ones(len(p), bool)
    if name == "black-suv":
        valid = p[:, 0] < 0.18
    if name == "safa-tempo":
        valid = (
            (p[:, 1] > 0.067)
            & (p[:, 0] < 0.161)
            & (p[:, 2] < 0.414)
            & (p[:, 2] > -0.36)
        )
    f = f[valid[f].all(axis=1)]
    vertices, idxs = np.unique(f, return_inverse=True)
    p = p[vertices] @ M
    n = n[vertices] @ M
    p -= p.min(0)
    p -= p.max(0) * [0.5, 0, 0.5]
    scale = lengths[idx] / np.ptp(p[:, 2])
    p *= scale
    if name == "scooter":
        # Level the contact patches. The rear tyre sits 11 mm above the front.
        p[:, 1] -= 0.0082 * (p[:, 2] + 0.714)
    return p, n, uv[vertices], idxs.reshape(-1, 3), g, b


name = sys.argv[1]
p, n, tex, faces, g, data = orient(name)
front, rear, r, w, tread = axles[names.index(name)]
pedal = name in ("cycle", "ricksha")
pivot = {"Body": np.zeros(3)}
lab = np.zeros(len(faces), int)
x, y, z = p[faces].mean(axis=1).T
for label, axle in [("Front", front), ("Rear", rear)]:
    if name == "scooter" and label == "Rear":
        r = 0.22
    single = name in ("cycle", "scooter", "hero") or (
        label == "Front" and name in ["ricksha", "safa-tempo"]
    )
    for side in ([0] if single else [-1, 1]):
        # On open cycles keep the fork and mudguards fixed.
        offset = side * w
        radius = np.hypot(z - axle, y - r)
        mask = (radius < r * 1.015) & (abs(x - offset) < tread)
        mask &= (y < r * 0.77) | (
            radius < r * (0.955 if name in ["cycle", "ricksha", "hero"] else 0.86)
        )
        if name == "scooter":
            # Do not spin the brake housing, kickstand or engine with the tyres.
            mask = (radius < r * 1.015) & (abs(x) < tread)
        if pedal:
            # A single scan welds spokes, tyres and mudguards together.
            # Clear the entire old tyre, not just its exposed lower half.
            mask = (radius < r + 0.044) & (abs(x - offset) < 0.098)
            if name == "ricksha":
                mask = (radius < r + (0.124 if single else 0.076)) & (abs(x - offset) < (0.32 if single else 0.19))
                if not single:
                    mask &= y < 0.708
            if name == "cycle" and label == "Rear":
                mask |= (abs(z - rear) < 0.105) & (y < 0.36)
        lab[mask] = len(pivot)
        pivot[label + ("Right" if side == 1 else "Left" if side else "Wheel")] = (
            np.array([offset, r, axle])
        )
if name == "scooter":
    # Handle assembly including both mirrors. The steering column remains fixed.
    lab[(z < -0.22) & (y > 0.936)] = len(pivot)
    pivot["Fork"] = np.array([0, 0.937, -0.446])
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


# Keep colour detail, share the same textures across every instance.
for i, image in enumerate(g["images"]):
    view = g["bufferViews"][image["bufferView"]]
    k = view.get("byteOffset", 0)
    blob = data[k : k + view["byteLength"]]
    width = [1280, 384, 512][i]
    code = f"""require("sharp")(require("fs").readFileSync(0)).resize({width}).jpeg({{quality:86}}).toBuffer().then(b=>process.stdout.write(b))"""
    image["mimeType"] = "image/jpeg"
    image["bufferView"] = write(
        subprocess.run(
            ["node", "-e", code], input=blob, stdout=subprocess.PIPE, check=True
        ).stdout
    )
g["materials"][0]["doubleSided"] = True
g["materials"][0]["normalTexture"]["scale"] = 0.58
g["materials"][0]["name"] = name
if pedal:
    g["materials"].append(dict(name="Spokes and tread", doubleSided=True,
        pbrMetallicRoughness=dict(metallicFactor=0.26, roughnessFactor=0.54)))
nodes, meshes = [], []
for i, (title, centre) in enumerate(pivot.items()):
    vertices, idx = np.unique(faces[lab == i], return_inverse=True)
    assert 0 < len(vertices) < 65535
    normals = n[vertices]
    normals /= np.maximum(np.linalg.norm(normals, axis=1)[:, None], 1e-8)
    xyz = p[vertices] - centre
    if title.startswith(("Front", "Rear")):
        if name == "scooter":
            r = centre[1]
        d = np.linalg.norm(xyz[:, 1:], axis=1)
        xyz[:, 1:] *= np.minimum(1, r / np.maximum(d, 0.001))[:, None]
    uvs = tex[vertices]
    if name == "scooter" and title == "FrontWheel":
        # The hidden portion under the mudguard is fused into the body.
        # Continue the supplied lower tread around the missing arc so
        # rotating the wheel cannot reveal a flat spot on the road.
        idx = idx.reshape(-1, 3)
        patch = idx[
            (xyz[idx, 1].mean(axis=1) < -0.79 * r) & (d[idx].mean(axis=1) > 0.905 * r)
        ]
        points, remap = np.unique(patch, return_inverse=True)
        idx = np.concatenate((idx, remap.reshape(-1, 3) + len(xyz)))
        xyz = np.vstack([xyz, xyz[points] * [1, -1, -1]])
        normals = np.vstack([normals, normals[points] * [1, -1, -1]])
        uvs = np.vstack([uvs, uvs[points]])
    attrs = dict(POSITION=array(xyz), NORMAL=array(normals), TEXCOORD_0=array(uvs, 2))
    primitive = dict(
        attributes=attrs, indices=array(idx.flatten(), 1, 5123), material=0
    )
    if pedal and i:
        xyz, normals, colors, triangles = pedal_wheel(centre[1])
        primitive = dict(attributes=dict(POSITION=array(xyz), NORMAL=array(normals),
                         COLOR_0=array(colors)), indices=array(triangles.flatten(),1,5123), material=1)
    nodes.append(dict(name=title, mesh=i, translation=centre.tolist()))
    meshes.append(dict(name=title, primitives=[primitive]))
if pedal:
    xyz, normals, colors, triangles = pedal_wheel(r, (front, rear, w))
    primitive = dict(attributes=dict(POSITION=array(xyz), NORMAL=array(normals),
                     COLOR_0=array(colors)), indices=array(triangles.flatten(),1,5123), material=1)
    nodes.append(dict(name="Stays", mesh=len(meshes)))
    meshes.append(dict(name="Stays", primitives=[primitive]))
if name == "scooter":
    # A single draw per street batch. Bake vertex colours before displaying
    # the coarse mesh, whose UV seams cannot survive aggressive decimation.
    subprocess.run(
        [
            "node_modules/.bin/gltfpack",
            "-i",
            "scooter-fine.glb",
            "-o",
            "scooter-park.glb",
            "-si",
            "0.15",
            "-sa",
            "-noq",
        ],
        check=True,
    )
    pts, norms, uv, triangles, *_ = orient(name, "-park")
    image = views[g["images"][0]["bufferView"]]
    start = image["byteOffset"]
    rgb = subprocess.run(
        [
            "node",
            "-e",
            'require("sharp")(require("fs").readFileSync(0)).resize(1024,1024).raw().toBuffer().then(b=>process.stdout.write(b))',
        ],
        input=buffer[start : start + image["byteLength"]],
        stdout=subprocess.PIPE,
        check=True,
    ).stdout
    u, v = np.clip(uv * 1024, 0, 1023).astype(int).T
    colours = np.frombuffer(rgb, np.uint8).reshape(1024, 1024, 3)[v, u] / 255
    linear = np.where(
        colours <= 0.04045, colours / 12.92, ((colours + 0.055) / 1.055) ** 2.4
    )
    attrs = dict(POSITION=array(pts), NORMAL=array(norms), COLOR_0=array(linear))
    g["materials"].append(
        dict(
            name="Street paint",
            doubleSided=True,
            pbrMetallicRoughness=dict(metallicFactor=0.08, roughnessFactor=0.61),
        )
    )
    nodes.append(dict(name="Parked", mesh=len(meshes)))
    meshes.append(
        dict(
            name="Parked",
            primitives=[
                dict(
                    attributes=attrs,
                    indices=array(triangles.flatten(), 1, 5123),
                    material=1,
                )
            ],
        )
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

out = Path(__file__).resolve().parents[1] / "public" / "fleet"
out.mkdir(exist_ok=True)
subprocess.run(
    [
        "node_modules/.bin/gltfpack",
        "-i",
        name + "-ready.glb",
        "-o",
        str(out / (name + ".glb")),
        "-kn",
        "-km",
        "-c",
        "-noq",
    ],
    check=True,
)

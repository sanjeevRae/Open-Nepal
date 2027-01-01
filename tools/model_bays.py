"""Author the repeatable parts of an Open Nepal street in metres.
blender -b --factory-startup --python tools/model_bays.py
X spans the lot. Faces look along +Z in the game. Store finish ID and baked
cavity light in UV0. The runtime projects masonry at constant world scale.
"""

from pathlib import Path
from math import sin, cos, tau
import bpy

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
verts, faces, data = [], [], []
# 0 mineral trim, 1 local plaster/brick, 2 iron, 3 window, 4 shutter,
# 5 display/recess, 6 sign, 7 wood, 8 plain render
wall = ("fffdf7", 1)
trim = ("e2dac8", 0)
rock = ("85776b", 0)
iron = ("373838", 2)
cream = ("dad3bc", 2)
glass = ("526776", 3)
teak = ("704734", 7)
brass = ("d5a65d", 2)
W = 1.8


def face(points, finish, ao=1):
    off = len(verts)
    verts.extend((x, -z, y) for x, y, z in points)
    faces.append(tuple(range(off, off + len(points))))
    data.append((finish, ao))


def panel(l, r, b, t, z, finish, ao=1):
    face([(l, b, z), (r, b, z), (r, t, z), (l, t, z)], finish, ao)


def box(l, r, b, t, back, z, f, ao=1, closed=True):
    panel(l, r, b, t, z, f, ao)
    face([(l, t, z), (r, t, z), (r, t, back), (l, t, back)], f)
    face([(l, b, back), (r, b, back), (r, b, z), (l, b, z)], f, 0.51)
    for x in [l, r]:
        pts = [(x, b, z), (x, b, back), (x, t, back), (x, t, z)]
        face(pts if x == r else pts[::-1], f, 0.81)
    if closed:
        face([(r, b, back), (l, b, back), (l, t, back), (r, t, back)], f, 0.72)


def rod(x, z, b, t, r, f, n=12):
    def at(i, y):
        return (x + r * cos(i * tau / n), y, z + r * sin(i * tau / n))

    for i in range(n):
        face([at(i + 1, b), at(i, b), at(i, t), at(i + 1, t)], f, [0.69, 0.69, 1, 1])
    face([at(i, t) for i in reversed(range(n))], f)


def save(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(ob)
    mesh.uv_layers.new(name="Finish")
    col = mesh.color_attributes.new(name="Tint", type="BYTE_COLOR", domain="CORNER")
    uv = mesh.uv_layers["Finish"]
    for p, ((hexcode, finish), ao) in zip(mesh.polygons, data):
        rgb = tuple(c / 255 for c in bytes.fromhex(hexcode))
        for j, i in enumerate(p.loop_indices):
            col.data[i].color_srgb = (*rgb, 1)
            shade = ao[j] if isinstance(ao, list) else ao
            uv.data[i].uv = (finish, 1 - shade)
    mesh.color_attributes.active_color = col
    verts.clear()
    faces.clear()
    data.clear()


def opening(w, b, t):
    # Through opening in the plaster. Recessed glazing sits behind four reveals.
    for l, r in [(-W, -w), (w, W)]:
        panel(l, r, 0, 3.08, 0.161, wall, [0.78, 0.78, 0.56, 0.56])
    panel(-w, w, 0, b, 0.161, wall, [0.77, 0.77, 0.92, 0.92])
    panel(-w, w, t, 3.08, 0.161, wall, [0.98, 0.98, 0.50, 0.50])
    for x in [-w, w]:
        pts = [(x, b, 0.033), (x, b, 0.161), (x, t, 0.161), (x, t, 0.033)]
        face(pts if x == w else pts[::-1], trim, [0.26, 0.7, 0.61, 0.19])
    face([(-w, t, 0.03), (w, t, 0.03), (w, t, 0.161), (-w, t, 0.161)], rock, 0.58)
    face([(-w, b, 0.161), (w, b, 0.161), (w, b, 0.03), (-w, b, 0.03)], trim, 0.72)
    # Edge returns meet the original footprint at corners.
    for x in [-W, W]:
        pts = [(x, 0, 0.005), (x, 0, 0.161), (x, 3.08, 0.161), (x, 3.08, 0.005)]
        face(pts if x == -W else pts[::-1], wall, 0.74)
    box(-W, W, 2.94, 3.08, 0.01, 0.203, trim, 0.87, False)


def frame(w, b, t, count, f):
    panel(-w, w, b, t, 0.036, glass, [0.66, 0.66, 0.86, 0.86])
    for i in range(count + 1):
        x = (2 * i / count - 1) * (w - 0.036)
        box(x - 0.035, x + 0.035, b, t, 0.038, 0.098, f, 1, False)
    for y in [b + 0.039, t - 0.42, t - 0.04]:
        box(-w, w, y - 0.036, y + 0.036, 0.099, 0.111, f, 0.91, False)


for name, w, b, n, f in [
    ("Casement", 0.89, 0.88, 3, teak),
    ("Slider", 1.31, 0.68, 4, iron),
    ("StairLight", 0.45, 1.19, 2, iron),
    ("French", 1.16, 0.13, 3, teak),
]:
    opening(w, b, 2.52)
    frame(w, b, 2.52, n, f)
    box(-w - 0.09, w + 0.09, b - 0.085, b + 0.014, 0.018, 0.249, trim, 0.95, False)
    if name in ("Casement", "Slider"):
        box(-w - 0.15, w + 0.15, 2.565, 2.65, 0.115, 0.428, trim, 0.97, False)
        for x in [-w, w]:
            box(x - 0.047, x + 0.047, 2.39, 2.58, 0.163, 0.309, rock, 0.9, False)
    if name == "French":
        box(-0.42, 0.42, 0.18, 0.71, 0.108, 0.123, teak)
        box(-0.345, -0.32, 0.94, 1.27, 0.109, 0.158, brass)
    save(name)
opening(1.36, 0.083, 2.59)
panel(-1.36, 1.36, 0.083, 2.59, 0.038, ("201f20", 0))
for side in [-1, 1]:
    x = side * 0.668
    box(x - 0.64, x + 0.64, 0.1, 2.03, 0.04, 0.075, ("456262", 2))
    for j in range(7):
        u = x - 0.54 + 0.18 * j
        box(u - 0.012, u + 0.012, 2.03, 2.56, 0.07, 0.107, iron)
    for y in [0.27, 1.75, 1.99, 2.52]:
        box(x - 0.66, x + 0.66, y - 0.026, y + 0.026, 0.078, 0.122, iron)
    for u in [x - 0.58, x + 0.58]:
        box(u - 0.022, u + 0.022, 0.139, 2.01, 0.078, 0.126, iron)
    box(x - 0.47, x + 0.47, 0.39, 1.63, 0.078, 0.096, ("375450", 2))
    box(side * 0.117 - 0.02, side * 0.117 + 0.02, 0.82, 1.21, 0.10, 0.155, brass)
    for i in range(4):

        def pt(j, r):
            return (x + r * cos(j * tau / 4), 1 + r * sin(j * tau / 4), 0.101)

        face([pt(i, 0.395), pt(i + 1, 0.395), pt(i + 1, 0.356), pt(i, 0.356)], brass)
box(-1.54, 1.54, 2.62, 2.77, 0.15, 0.52, trim)
save("Gate")
for name in ["Store", "Shutter"]:
    opening(1.58, 0.115, 2.54)
    if name == "Store":
        panel(-1.58, 1.58, 0.115, 2.54, 0.045, ("ffffff", 5), [0.92, 0.92, 0.68, 0.68])
        for x in [-1.48, -0.46, 0.54, 1.48]:
            box(x - 0.039, x + 0.039, 0.115, 2.54, 0.05, 0.133, iron)
        box(-1.56, 1.56, 2.17, 2.23, 0.053, 0.14, iron)
        box(-0.31, -0.28, 0.87, 1.21, 0.055, 0.15, brass)
        box(-1.72, 1.72, 2.49, 3.026, 0.204, 0.351, iron)
        panel(-1.68, 1.68, 2.53, 2.99, 0.355, ("ffffff", 6))
        face(
            [
                (-1.67, 2.21, 0.73),
                (1.67, 2.21, 0.73),
                (1.67, 2.48, 0.154),
                (-1.67, 2.48, 0.154),
            ],
            ("386560", 0),
        )
        box(-1.67, 1.67, 2.145, 2.22, 0.68, 0.74, ("30524b", 0))
    else:
        panel(-1.58, 1.58, 0.115, 2.54, 0.056, ("867c72", 4), [0.67, 0.67, 0.82, 0.82])
        for x in [-1.51, 1.51]:
            box(x - 0.049, x + 0.049, 0.115, 2.54, 0.058, 0.131, iron)
        box(-1.57, 1.57, 0.122, 0.206, 0.06, 0.14, iron)
        box(-1.62, 1.62, 2.54, 2.79, 0.087, 0.24, rock)
        box(-0.13, 0.13, 0.23, 0.32, 0.059, 0.12, iron)
    save(name)
# Stone plinth and landing.
box(-W, W, -0.31, 0.118, 0.001, 0.194, rock, 0.79, False)
save("Base")
box(-1.61, 1.61, -0.16, 0.103, 0.15, 0.43, trim)
box(-1.65, 1.65, -0.19, 0.048, 0.431, 0.65, rock)
save("Steps")
# Railings have open returns, balusters and a contrasting cap.
for name in ["Gallery", "Terrace"]:
    box(-1.785, 1.785, -0.19, 0.012, 0.152, 1.087, trim)
    box(-1.788, 1.788, -0.134, -0.09, 1.083, 1.105, rock)
    for x in [-1.71, 1.71]:
        box(x - 0.053, x + 0.053, 0.012, 1.015, 0.91, 1.036, iron)
        for y in [0.34, 0.65, 0.995]:
            box(x - 0.023, x + 0.023, y, y + 0.04, 0.164, 1.025, iron)
    if name == "Gallery":
        for x in range(-8, 9):
            u = x * 0.19
            box(u - 0.012, u + 0.012, 0.086, 0.989, 0.98, 1.013, iron)
    else:
        box(-1.674, 1.674, 0.019, 0.61, 0.876, 1.053, wall)
    for y in ([0.081, 0.84, 0.99] if name == "Gallery" else [0.62, 0.8, 0.99]):
        box(-1.753, 1.753, y, y + 0.047, 0.943, 1.057, iron)
    save(name)
box(-W, W, 0.002, 0.495, -0.062, 0.147, wall, 0.78)
box(-W, W, 0.495, 0.568, -0.092, 0.195, trim)
box(-W, W, -0.067, 0.038, -0.06, 0.305, trim)
save("Parapet")
box(-W, W, -0.097, -0.006, 0.001, 0.362, teak)
box(-W, W, -0.012, 0.062, 0.001, 0.431, ("764434", 0))
save("Eaves")
box(-1.8, 1.8, -0.32, 0.83, -0.09, 0.09, wall, 0.8)
box(-1.81, 1.81, 0.831, 0.94, -0.13, 0.13, trim)
for x in [-1.66, 1.66]:
    box(x - 0.123, x + 0.123, -0.2, 1.24, -0.14, 0.16, rock)
    box(x - 0.152, x + 0.152, 1.24, 1.327, -0.167, 0.188, trim)
for i in range(-7, 8):
    x = i * 0.2
    box(x - 0.015, x + 0.015, 0.94, 1.203, -0.025, 0.025, iron)
box(-1.68, 1.68, 1.195, 1.237, -0.04, 0.04, iron)
save("Boundary")
tank = ("292d32", 0)
box(-0.78, 0.78, -0.31, 0.35, -0.78, 0.78, rock)
rod(0, 0, 0.35, 1.81, 0.675, tank, 16)
for y in [0.42, 0.57, 0.97, 1.37, 1.67]:
    rod(0, 0, y, y + 0.059, 0.695, ("37393e", 0), 16)
rod(0, 0, 1.81, 1.94, 0.39, iron)
rod(0.74, 0, 0.3, 1.88, 0.034, cream, 6)
box(0.31, 0.78, 1.84, 1.9, -0.03, 0.03, cream)
save("Tank")
# Roof access room, service stair and guard rail.
box(-1.43, 0.56, -0.24, 2.21, -1.17, 1.17, ("e8ded1", 8))
box(-1.57, 0.69, 2.21, 2.39, -1.29, 1.39, trim)
box(-1.11, -0.12, 0.02, 2.005, 1.17, 1.228, teak)
for i in range(12):
    u = 1.25 - i * 0.215
    box(0.56, 1.45, i * 0.198 - 0.19, (i + 1) * 0.198, u - 0.215, u, rock)
    if i % 2 == 0:
        box(1.39, 1.432, i * 0.198 + 0.15, i * 0.198 + 1.05, u - 0.05, u, iron)
for x in (1.4, 1.43):
    face([(x, 1, 1.23), (x, 1.06, 1.23), (x, 3.34, -1.245), (x, 3.28, -1.245)], iron)
save("RoofRoom")
path = Path(__file__).resolve().parents[1] / "public" / "street-bays.glb"
bpy.ops.export_scene.gltf(
    filepath=str(path),
    export_format="GLB",
    export_materials="NONE",
    export_vertex_color="ACTIVE",
    export_active_vertex_color_when_no_material=True,
    export_animations=False,
    export_yup=True,
)

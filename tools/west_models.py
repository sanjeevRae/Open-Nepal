"""Build original, metre-scale, vertex-painted street models. blender -b -t 2 -P tools/west_models.py"""

import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from math import sin, cos, pi
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
rng = random.Random(92)


def paint(hex):
    return tuple(
        ((int(hex[i : i + 2], 16) / 255 + 0.055) / 1.055) ** 2.4 for i in (0, 2, 4)
    ) + (1,)


def start():
    global bm, layer
    bm = bmesh.new()
    layer = bm.loops.layers.float_color.new("Color")


def color(f, c, smooth=False):
    for l in f.loops:
        l[layer] = paint(c)
    f.smooth = smooth


def finish(n):
    mesh = bpy.data.meshes.new(n)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(n, mesh)
    bpy.context.scene.collection.objects.link(obj)
    mesh.color_attributes.active_color = mesh.color_attributes["Color"]
    mat = bpy.data.materials.new(n + " enamel")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.52 if n == "Scooter" else 0.79
    col = mat.node_tree.nodes.new("ShaderNodeVertexColor")
    col.layer_name = "Color"
    mat.node_tree.links.new(col.outputs["Color"], bsdf.inputs["Base Color"])
    mesh.materials.append(mat)
    print(n, len(mesh.vertices), len(mesh.polygons))


def tint(verts, c, s=False):
    for f in {f for v in verts for f in v.link_faces}:
        color(f, c, s)


def box(c, p, size, angle=0):
    m = (
        Matrix.Translation(p)
        @ Matrix.Rotation(angle, 4, "Y")
        @ Matrix.Diagonal((*size, 1))
    )
    tint(bmesh.ops.create_cube(bm, size=1, matrix=m)["verts"], c)


def rod(c, a, b, r, n=6):
    v = Vector(b) - Vector(a)
    m = (
        Matrix.Translation((Vector(a) + Vector(b)) * 0.5)
        @ v.to_track_quat("Z", "X").to_matrix().to_4x4()
    )
    tint(
        bmesh.ops.create_cone(
            bm,
            cap_ends=True,
            cap_tris=False,
            segments=n,
            radius1=r,
            radius2=r,
            depth=v.length,
            matrix=m,
        )["verts"],
        c,
        True,
    )


def ell(c, p, scale, sub=1):
    tint(
        bmesh.ops.create_icosphere(
            bm,
            subdivisions=sub,
            radius=1,
            matrix=Matrix.Translation(p) @ Matrix.Diagonal((*scale, 1)),
        )["verts"],
        c,
        True,
    )


def loop(c, x, y, z, rad, r, n=24):
    prev = None
    for i in range(n + 1):
        a = i * pi * 2 / n
        vs = [
            bm.verts.new(
                (
                    x + cos(a) * (rad + cos(b) * r),
                    y + sin(b) * r,
                    z + sin(a) * (rad + cos(b) * r),
                )
            )
            for b in [pi * j / 3 for j in range(6)]
        ]
        if prev:
            for j in range(6):
                color(bm.faces.new([prev[j - 1], prev[j], vs[j], vs[j - 1]]), c, True)
        prev = vs


def fairing(c, rings):
    prev = None
    for z, x, w, d in rings:
        vs = [
            bm.verts.new((x + w * cos(j * pi / 7), d * sin(j * pi / 7), z))
            for j in range(14)
        ]
        if prev:
            for j in range(14):
                color(bm.faces.new([prev[j - 1], prev[j], vs[j], vs[j - 1]]), c, True)
        else:
            color(bm.faces.new(vs), c)
        prev = vs
    color(bm.faces.new(vs), c)


metal = "adb3ae"
black = "17181e"
red = "ab271c"
dark = "363038"
cream = "f8e5b7"
start()
for x in [-0.62, 0.62]:
    loop(black, x, 0, 0.272, 0.207, 0.065)
    loop(metal, x, 0, 0.272, 0.145, 0.018, 16)
    rod(dark, (x, -0.09, 0.272), (x, 0.09, 0.272), 0.079, 12)
    for s in [-1, 1]:
        for j in range(5):
            a = j * pi * 0.4
            rod(
                metal,
                (x, s * 0.07, 0.272),
                (x + 0.14 * cos(a), s * 0.035, 0.272 + 0.14 * sin(a)),
                0.016,
                5,
            )
        rod(metal, (x, s * 0.102, 0.26), (x - 0.11, s * 0.102, 0.56), 0.025)
fairing(
    red,
    [
        (0.31, -0.45, 0.25, 0.12),
        (0.46, -0.44, 0.44, 0.21),
        (0.63, -0.432, 0.464, 0.236),
        (0.74, -0.428, 0.41, 0.195),
    ],
)
fairing(
    black,
    [
        (0.74, -0.40, 0.439, 0.214),
        (0.8, -0.428, 0.46, 0.23),
        (0.855, -0.45, 0.43, 0.19),
    ],
)
fairing(
    "d54b33",
    [
        (0.17, 0.26, 0.178, 0.165),
        (0.27, 0.31, 0.157, 0.227),
        (0.68, 0.43, 0.106, 0.272),
        (0.9, 0.403, 0.134, 0.204),
        (0.952, 0.419, 0.089, 0.083),
    ],
)
fairing(black, [(0.23, -0.05, 0.46, 0.145), (0.282, -0.05, 0.473, 0.192)])
fairing(
    red,
    [
        (0.472, 0.642, 0.247, 0.083),
        (0.55, 0.626, 0.194, 0.106),
        (0.581, 0.618, 0.123, 0.057),
    ],
)
rod(metal, (0.397, 0, 0.9), (0.353, 0, 1.123), 0.043)
rod(black, (0.35, -0.38, 1.077), (0.35, 0.38, 1.077), 0.026)
ell(red, (0.404, 0, 1.084), (0.154, 0.195, 0.128), 2)
ell(cream, (0.529, 0, 1.081), (0.046, 0.13, 0.074), 2)
ell("e43419", (-0.855, 0, 0.68), (0.068, 0.135, 0.052), 2)
box("85211b", (-0.917, 0, 0.55), (0.04, 0.23, 0.116), -0.22)
for s in [-1, 1]:
    rod(metal, (0.35, 0.201 * s, 1.1), (0.329, 0.336 * s, 1.302), 0.01)
    ell(black, (0.33, 0.34 * s, 1.31), (0.034, 0.075, 0.048), 2)
    ell("f79432", (0.466, 0.17 * s, 0.86), (0.037, 0.031, 0.074))
    rod(dark, (-0.34, 0.094 * s, 0.31), (-0.444, 0.155 * s, 0.005), 0.019)
rod("47444a", (-0.4, 0.16, 0.296), (-0.861, 0.179, 0.366), 0.066, 10)
finish("Scooter")
start()
wood = "af7347"
rim = "73614c"
turq = "227275"
for s in [-1, 1]:
    y = 0.49 * s
    loop(black, 0, y, 0.377, 0.351, 0.028)
    loop(metal, 0, y, 0.377, 0.318, 0.014)
    for j in range(12):
        a = j * pi / 6
        rod(metal, (0, y, 0.377), (0.317 * cos(a), y, 0.377 + 0.317 * sin(a)), 0.006, 4)
    for x in [-0.76, 0.76]:
        rod(turq, (x, y * 0.855, 0.786), (x, y * 0.855, 2.22), 0.019)
    box(turq, (-0.13, y * 0.85, 0.743), (2.24, 0.056, 0.09))
rod(black, (0, -0.53, 0.377), (0, 0.53, 0.377), 0.039)
box(turq, (0, 0, 0.567), (0.105, 0.18, 0.38))
box(wood, (0, 0, 0.814), (1.78, 1.01, 0.097))
rod(dark, (0.56, 0, 0.775), (0.628, 0, 0.014), 0.031)
for a in range(3):
    for b in range(2):
        x, y = (a - 1) * 0.566, (b - 0.5) * 0.441
        box(["447358", "716141", "835137"][a], (x, y, 0.946), (0.536, 0.417, 0.17))
        for s in [-1, 1]:
            for j in [0, 1]:
                box(
                    wood if j else rim,
                    (x, y + s * 0.21, 0.914 + j * 0.096),
                    (0.553, 0.026, 0.068),
                )
        for col in range(4):
            for row in range(3):
                h = 0.068 + rng.random() * 0.019
                ell(
                    [["b83822", "de4b2a"], ["fda02c", "e7af2d"], ["709533", "8fb52d"]][
                        a
                    ][rng.randrange(2)],
                    (
                        x + (col - 1.5) * 0.123,
                        y + (row - 1) * 0.123,
                        1.05 + rng.random() * 0.04,
                    ),
                    (h, h, h * 0.89),
                )
# Soft scalloped canopy supported on a pitched wooden frame.
for j in range(13):
    a = -1.03 + j * 2.06 / 13
    b = a + 2.06 / 13
    c = cream if j % 2 else turq
    for s in (-1, 1):

        def pt(x, t):
            return bm.verts.new(
                (x, s * t * 0.693, 2.36 - 0.245 * t * t - 0.023 * cos(9 * x))
            )

        for k in range(4):
            t = k / 4
            color(
                bm.faces.new([pt(a, t), pt(b, t), pt(b, t + 0.25), pt(a, t + 0.25)]), c
            )
        color(
            bm.faces.new(
                [
                    pt(a, 1),
                    pt(b, 1),
                    bm.verts.new((b, s * 0.693, 2.026)),
                    bm.verts.new(((a + b) / 2, s * 0.693, 1.98)),
                    bm.verts.new((a, s * 0.693, 2.026)),
                ]
            ),
            c,
        )
for s in [-1, 1]:
    rod(wood, (-0.97, 0.44 * s, 2.228), (0.97, 0.44 * s, 2.228), 0.026)
finish("ProduceCart")
out = str(Path("public/west.glb").resolve())
bpy.ops.export_scene.gltf(
    filepath=out,
    export_format="GLB",
    export_animations=False,
    export_yup=True,
    export_vertex_color="ACTIVE",
)

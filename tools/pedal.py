"""Make round, independently rotating bicycle wheels in axle-local metres."""

import math
import numpy as np


def pedal_wheel(radius, frame=None):
    points, normals, colors, faces = [], [], [], []
    steel, rubber, chrome = (0.22, 0.24, 0.25), (0.019, 0.018, 0.017), (0.6, 0.62, 0.64)
    tau = math.tau

    def vertex(point, normal, color):
        points.append(point)
        normals.append(normal)
        colors.append(color)

    def quad(a, b, c, d):
        faces.extend(([a, b, c], [c, d, a]))

    def tube(start, end, width, color, steps=6):
        axis = np.subtract(end, start)
        axis /= np.linalg.norm(axis)
        right = np.cross(axis, (1, 0, 0) if abs(axis[0]) < 0.99 else (0, 1, 0))
        right /= np.linalg.norm(right)
        up = np.cross(axis, right)
        k = len(points)
        for i in range(steps):
            t = tau * i / steps
            n = right * math.cos(t) + up * math.sin(t)
            vertex(start + width * n, n, color)
            vertex(end + width * n, n, color)
            a, b = k + 2 * i, k + 2 * ((i + 1) % steps)
            quad(a, b, b + 1, a + 1)

    def ring(outer, width, color):
        k = len(points)
        for i in range(64):
            a = tau * i / 64
            for j in range(10):
                b = tau * j / 10
                u, v = math.cos(a), math.sin(a)
                c, s = math.cos(b), math.sin(b)
                d = outer - width + width * c
                vertex((width * s, u * d, v * d), (s, u * c, v * c), color)
                p, q = k + 10 * i, k + 10 * ((i + 1) % 64)
                l = (j + 1) % 10
                quad(p + j, q + j, q + l, p + l)

    if frame:
        # Fork blades, seat stays and chain stays are fixed to the frame.
        front, rear, width = frame
        tube((-0.08, radius, front), (0.08, radius, front), 0.015, steel)
        tube(
            (-width - 0.064, radius, rear), (width + 0.064, radius, rear), 0.019, steel
        )
        for side in [-1, 1]:
            fork = (side * 0.053, radius, front)
            top = (side * 0.03, 0.78, front + (0.21 if width else 0.226))
            tube(fork, top, 0.016, rubber, 9)
            tube(
                (side * 0.054, radius, front),
                (side * 0.05, radius + 0.06, front + 0.024),
                0.018,
                chrome,
            )
            back = (side * (width if width else 0.052), radius, rear)
            if width:
                tube(back, (side * 0.37, 0.55, 0.78), 0.021, (0.05, 0.15, 0.06))
            else:
                tube(back, (side * 0.026, 0.86, 0.246), 0.011, rubber)
                tube(back, (side * 0.046, 0.312, 0.048), 0.014, rubber)
                tube(back, (side * 0.072, 0.815, 0.68), 0.006, steel)
        return np.array(points), np.array(normals), np.array(colors), np.array(faces)

    ring(radius, 0.022, rubber)
    ring(radius - 0.036, 0.011, chrome)
    tube((-0.064, 0.0, 0.0), (0.064, 0.0, 0.0), 0.025, steel, 16)
    for i in range(32):
        a = i * tau / 32
        side = 1 if i % 2 else -1
        b = a + (0.49 if i % 4 < 2 else -0.49)
        tube(
            (side * 0.032, 0.019 * math.cos(b), 0.019 * math.sin(b)),
            (0.0, (radius - 0.038) * math.cos(a), (radius - 0.038) * math.sin(a)),
            0.002,
            steel,
            4,
        )
    # A short amber reflector provides a readable cue for slow rolling.
    tube(
        (0.0, radius - 0.158, 0.0),
        (0.0, radius - 0.083, 0.0),
        0.008,
        (1.0, 0.36, 0.018),
    )
    return np.array(points), np.array(normals), np.array(colors), np.array(faces)

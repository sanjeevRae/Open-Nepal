import { V } from "./art";
import type { Link } from "./map";
type Node = {
  x: number;
  z: number;
  edges: Map<Node, number>;
  paths?: Map<Node, number>;
  next?: Node;
  distance: number;
};
export class Routes {
  nodes = new Map<number, Node>();
  walking = false;
  goal?: Link;
  end?: V;
  start?: V;
  line: V[] = [];
  private node(x: number, z: number) {
    const id = x * 65536 + z;
    if (!this.nodes.has(id))
      this.nodes.set(id, { x, z, edges: new Map(), distance: Infinity });
    return this.nodes.get(id)!;
  }
  constructor(paths: Link[]) {
    for (const { x, z, X, Z, len, w } of paths) {
      const a = this.node(x, z),
        b = this.node(X, Z);
      if (w === 2) {
        (a.paths ??= new Map()).set(b, len);
        (b.paths ??= new Map()).set(a, len);
        continue;
      }
      a.edges.set(b, len);
      b.edges.set(a, len);
    }
  }
  // Compute a shortest-path tree once per destination, following the road network in both directions.
  private solve(l: Link, p: V) {
    this.goal = l;
    this.end = p.clone();
    const heap: [number, Node][] = [];
    const push = (a: Node, d: number, next?: Node) => {
      if (d >= a.distance) return;
      a.next = next;
      a.distance = d;
      let i = heap.length;
      while (i > 0 && heap[(i - 1) >> 1][0] > d) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = [d, a];
    };
    for (const n of this.nodes.values()) {
      n.distance = Infinity;
      n.next = undefined;
    }
    push(this.node(l.x, l.z), Math.hypot(l.x - p.x, l.z - p.z));
    push(this.node(l.X, l.Z), Math.hypot(l.X - p.x, l.Z - p.z));
    while (heap.length) {
      const [cost, n] = heap[0],
        last = heap.pop()!;
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let j = 2 * i + 1;
          if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
          if (last[0] <= heap[j][0]) break;
          heap[i] = heap[j];
          i = j;
        }
        heap[i] = last;
      }
      if (cost !== n.distance) continue;
      for (const [neighbor, w] of n.edges) push(neighbor, cost + w, n);
      if (this.walking && n.paths)
        for (const [neighbor, w] of n.paths) push(neighbor, cost + w, n);
    }
  }
  route(p: V, to: V, near: (p: V) => { p: V; link: Link }, walking = false) {
    if (walking !== this.walking) {
      this.end = undefined;
      this.walking = walking;
    }
    if (this.end?.equals(to) && this.start && this.start.distanceTo(p) < 6)
      return this.line;
    this.start = p.clone();
    if (!this.end?.equals(to)) this.solve(near(to).link, to);
    const { link: l } = near(p);
    this.line = [];
    if (l !== this.goal) {
      let a: Node | undefined = this.node(l.x, l.z),
        b = this.node(l.X, l.Z);
      if (
        a.distance + Math.hypot(a.x - p.x, a.z - p.z) >
        b.distance + Math.hypot(b.x - p.x, b.z - p.z)
      )
        a = b;
      if (!isFinite(a.distance)) return this.line;
      while (a) {
        this.line.push(new V(a.x, 0, a.z));
        a = a.next;
      }
    }
    this.line.push(to.clone());
    return this.line;
  }
}

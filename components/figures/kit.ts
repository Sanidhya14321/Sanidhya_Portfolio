/**
 * A small isometric line-drawing kit, in the style of the Hairline figures this site also uses.
 * A drawing is a pure function of some sprung numbers: `aim` turns the pointer into targets and
 * `draw` paints the scene back to front. Solids are filled with the paper colour, so nearer ones cover.
 */
export type V2 = [number, number];
export type V3 = [number, number, number];
/** Puts a flat outline into the world: u and v on the surface, w out of it. */
export type Plane = (u: number, v: number, w: number) => V3;

export type Pointer = {
  /** The pointer in view units. */
  at: V2;
  down: boolean;
  /** The world x/y under the pointer on the floor at height z. */
  floor(z?: number): V2;
  /** The world x/z under the pointer on the upright plane at y. */
  wall(y?: number): V2;
};

export type Drawing = {
  /** View size, 400 × 320 unless set. */
  view?: V2;
  /** Camera turn in degrees, 45 unless set. */
  turn?: number;
  /** The boxes the scene is fitted to: x0, y0, z0, x1, y1, z1. */
  bounds: [number, number, number, number, number, number][];
  rest: number[];
  aim(p: Pointer): number[];
  draw(pen: Pen, v: number[]): void;
  /** Where an unseen pointer goes while the figure plays by itself, in view units. */
  stops?: V2[];
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** 1 at the point, 0 from `radius` away. */
export const near = (d: number, radius: number) => clamp(1 - Math.abs(d) / radius);
export const range = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

/* ── Surfaces ── */
export const flat = (z = 0, x = 0, y = 0): Plane => (u, v, w) => [x + u, y + v, z + w];
/** Flat, with v pointing away from the viewer, so that text reads the right way up. */
export const page = (z = 0, x = 0, y = 0): Plane => (u, v, w) => [x + u, y - v, z + w];
export const upright = (y = 0, x = 0, z = 0): Plane => (u, v, w) => [x + u, y + w, z + v];
/** Turns a plane about the vertical line through x, y. */
export const spin = (plane: Plane, deg: number, x: number, y: number): Plane => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  return (u, v, w) => {
    const [px, py, pz] = plane(u, v, w);
    return [x + (px - x) * c - (py - y) * s, y + (px - x) * s + (py - y) * c, pz];
  };
};

/* ── Outlines, all convex and in the same winding ── */
export function rect(u0: number, v0: number, u1: number, v1: number, r = 3): V2[] {
  const q = Math.max(0.01, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2));
  const corners: [number, number, number][] = [[u1 - q, v1 - q, 0], [u0 + q, v1 - q, 90], [u0 + q, v0 + q, 180], [u1 - q, v0 + q, 270]];
  return corners.flatMap(([cu, cv, a]) => range(5, (k): V2 => {
    const t = ((a + k * 22.5) * Math.PI) / 180;
    return [cu + q * Math.cos(t), cv + q * Math.sin(t)];
  }));
}
export const oval = (cu: number, cv: number, ru: number, rv = ru, n = 40): V2[] =>
  range(n, (k) => [cu + ru * Math.cos((k / n) * 2 * Math.PI), cv + rv * Math.sin((k / n) * 2 * Math.PI)]);

function normals(ring: V2[]): V2[] {
  return ring.map((_, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const u = b[1] - a[1], v = a[0] - b[0], l = Math.hypot(u, v) || 1;
    return [u / l, v / l];
  });
}

function hull(input: V2[]): V2[] {
  const pts = [...input].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: V2[]) => {
    const out: V2[] = [];
    for (const p of list) { while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop(); out.push(p); }
    out.pop();
    return out;
  };
  return [...half(pts), ...half(pts.reverse())];
}

const NS = "http://www.w3.org/2000/svg";
const r2 = (n: number) => Math.round(n * 100) / 100;
const join = (pts: V2[]) => "M" + pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L");

/** Paints one frame at a time into a pool of svg elements, touching only what changed. */
export class Pen {
  private i = 0;
  constructor(private svg: SVGSVGElement, private P: (p: V3) => V2, private eye: V3) {}

  begin() { this.i = 0; }
  end() { while (this.svg.childNodes.length > this.i) this.svg.lastChild!.remove(); }

  private put(tag: "path" | "text", attrs: Record<string, string>, text?: string) {
    let el = this.svg.childNodes[this.i++] as SVGElement | undefined;
    if (el?.tagName !== tag) {
      const made = document.createElementNS(NS, tag);
      if (el) el.replaceWith(made); else this.svg.append(made);
      el = made;
    }
    for (const k in attrs) if (el.getAttribute(k) !== attrs[k]) el.setAttribute(k, attrs[k]);
    if (text !== undefined && el.textContent !== text) el.textContent = text;
  }

  /** The silhouette of a cloud of points: any convex solid. */
  shell(pts: V3[], cls = "sil") { this.put("path", { class: cls, d: join(hull(pts.map(this.P))) + "Z" }); }

  /** An outline extruded from w0 to w1, with the lit edge drawn just inside its near face. */
  solid(plane: Plane, ring: V2[], w0: number, w1: number, cls = "sil", bevel = 1.6) {
    this.shell(ring.flatMap(([u, v]) => [plane(u, v, w0), plane(u, v, w1)]), cls);
    if (!bevel) return;
    const o = plane(0, 0, 0), toward = (u: number, v: number, w: number) => {
      const q = plane(u, v, w);
      return (q[0] - o[0]) * this.eye[0] + (q[1] - o[1]) * this.eye[1] + (q[2] - o[2]) * this.eye[2];
    };
    const w = toward(0, 0, 1) >= 0 ? w1 : w0, ns = normals(ring), lit = ns.map(([u, v]) => toward(u, v, 0) > -1e-6);
    const n = ring.length, start = lit.findIndex((on, i) => on && !lit[(i + n - 1) % n]);
    if (start < 0) return;
    const run: V2[] = [];
    for (let k = 0; k < n && lit[(start + k) % n]; k++) {
      const j = (start + k) % n;
      run.push([ring[j][0] - ns[j][0] * bevel, ring[j][1] - ns[j][1] * bevel]);
    }
    this.line(plane, run, w, "nf lo");
  }

  line(plane: Plane, pts: V2[], w = 0, cls = "nf") { this.put("path", { class: cls, d: join(pts.map(([u, v]) => this.P(plane(u, v, w)))) }); }
  shape(plane: Plane, pts: V2[], w = 0, cls = "nf") { this.put("path", { class: cls, d: join(pts.map(([u, v]) => this.P(plane(u, v, w)))) + "Z" }); }
  path3(pts: V3[], cls = "nf") { this.put("path", { class: cls, d: join(pts.map(this.P)) }); }

  /** Text lying on a surface. */
  text(plane: Plane, u: number, v: number, w: number, size: number, text: string, cls = "ink", anchor = "start") {
    const o = this.P(plane(u, v, w)), a = this.P(plane(u + 1, v, w)), b = this.P(plane(u, v + 1, w));
    const m = [a[0] - o[0], a[1] - o[1], o[0] - b[0], o[1] - b[1], o[0], o[1]].map((n) => Math.round(n * 1e4) / 1e4);
    this.put("text", { class: cls, transform: `matrix(${m.join(" ")})`, "font-size": String(size), "text-anchor": anchor }, text);
  }
}

/* ── Running a drawing ── */
type Spring = { x: number; v: number; t: number };

export function mount(svg: SVGSVGElement, make: () => Drawing) {
  const d = make(), [W, H] = d.view ?? [400, 320], pad = 10;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  // The camera: turned about the vertical, looking down at 30 degrees, no perspective.
  const a = ((d.turn ?? 45) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), k = 0.5, up = Math.sqrt(0.75);
  const raw = ([x, y, z]: V3): V2 => [x * c - y * s, (x * s + y * c) * k - z * up];
  const box = d.bounds.flatMap(([x0, y0, z0, x1, y1, z1]) => [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => raw([x, y, z])))));
  const xs = box.map((p) => p[0]), ys = box.map((p) => p[1]);
  const l = Math.min(...xs), r = Math.max(...xs), t = Math.min(...ys), b = Math.max(...ys);
  const S = Math.min((W - 2 * pad) / (r - l), (H - 2 * pad) / (b - t));
  const ox = W / 2 - (S * (l + r)) / 2, oy = H / 2 - (S * (t + b)) / 2;
  const pen = new Pen(svg, (p) => { const q = raw(p); return [ox + S * q[0], oy + S * q[1]]; }, [s * up, c * up, k]);

  const pointer = (at: V2, down = false): Pointer => {
    const X = (at[0] - ox) / S, Y = (at[1] - oy) / S;
    return {
      at, down,
      floor: (z = 0) => { const G = (Y + z * up) / k; return [X * c + G * s, -X * s + G * c]; },
      wall: (y = 0) => { const x = (X + y * s) / c; return [x, ((x * s + y * c) * k - Y) / up]; },
    };
  };

  const springs: Spring[] = d.rest.map((x) => ({ x, v: 0, t: x }));
  const paint = () => { pen.begin(); d.draw(pen, springs.map((q) => q.x)); pen.end(); };
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const stops: (V2 | null)[] = [...(d.stops ?? [[W * 0.32, H * 0.47], [W / 2, H * 0.36], [W * 0.68, H * 0.47], [W / 2, H * 0.64]]), null];
  let raf = 0, last = 0, seen = false, playing = false, hand = false;
  let stop = 0, wait = 0, ghost: V2 | null = null;

  const aim = (p: Pointer | null) => { const to = p ? d.aim(p) : d.rest; springs.forEach((q, i) => { q.t = to[i]; }); };

  function frame(now: number) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const touring = playing && !hand && !still.matches;
    if (touring) {
      wait -= dt;
      const to = stops[stop];
      if (wait <= 0) { stop = (stop + 1) % stops.length; wait = 1.7; }
      if (to) {
        ghost ??= [W / 2, H];
        ghost = [ghost[0] + (to[0] - ghost[0]) * Math.min(1, dt * 4), ghost[1] + (to[1] - ghost[1]) * Math.min(1, dt * 4)];
        aim(pointer(ghost));
      } else if (ghost) { ghost = null; aim(null); }
    }
    let moving = false;
    for (const q of springs) {
      if (still.matches) { q.x = q.t; q.v = 0; continue; }
      const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
      for (let i = 0; i < n; i++) { q.v += (110 * (q.t - q.x) - 18 * q.v) * h; q.x += q.v * h; }
      if (Math.abs(q.t - q.x) < 0.01 && Math.abs(q.v) < 0.1) { q.x = q.t; q.v = 0; } else moving = true;
    }
    paint();
    raf = seen && (moving || touring) ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  const place = (e: PointerEvent): V2 => {
    const q = svg.getBoundingClientRect();
    return [((e.clientX - q.left) / q.width) * W, ((e.clientY - q.top) / q.height) * H];
  };
  let letGo = 0;
  const onMove = (e: PointerEvent) => { clearTimeout(letGo); hand = true; aim(pointer(place(e), e.buttons > 0)); wake(); };
  // A lifted finger holds the pose for a moment, so a tap reads as a look.
  const onLeave = (e: PointerEvent) => {
    letGo = window.setTimeout(() => { hand = false; ghost = null; stop = 0; wait = 1.7; aim(null); wake(); }, e.pointerType === "mouse" ? 0 : 1400);
  };
  const events = { pointermove: onMove, pointerdown: onMove, pointerup: onMove, pointerleave: onLeave };
  for (const [type, fn] of Object.entries(events)) svg.addEventListener(type, fn as EventListener);
  const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, { rootMargin: "80px" });
  watch.observe(svg);
  paint();

  return {
    play(on: boolean) {
      if (on === playing) return;
      playing = on; stop = 0; wait = 1.7;
      if (!on && ghost) { ghost = null; if (!hand) aim(null); }
      wake();
    },
    destroy() {
      clearTimeout(letGo);
      cancelAnimationFrame(raf);
      watch.disconnect();
      for (const [type, fn] of Object.entries(events)) svg.removeEventListener(type, fn as EventListener);
      svg.replaceChildren();
    },
  };
}

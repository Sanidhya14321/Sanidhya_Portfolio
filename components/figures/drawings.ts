import { clamp, flat, near, oval, page, range, rect, spin, upright, type Drawing, type V2, type V3 } from "./kit";

/** One drawing per project, each showing the thing the project is about. */

/** LinkIQ: a database, a file, an API and a table, all wired to one question. */
const sources = (): Drawing => {
  const at: V2[] = [[-78, 0], [0, -78], [78, 0], [0, 78]];
  let lit = 0;
  return {
    bounds: [[-104, -26, -6, -52, 26, 50], [-26, -104, -6, 26, -52, 24], [52, -26, -6, 104, 26, 20], [-26, 52, -6, 26, 104, 20]],
    rest: [10, 0, 0, 0, 1, 0, 0, 0],
    aim(p) {
      const [x, y] = p.floor(10), d = at.map((q) => Math.hypot(x - q[0], y - q[1]));
      lit = d.indexOf(Math.min(...d));
      return [...d.map((_, i) => (i === lit ? 20 : 0)), ...d.map((_, i) => (i === lit ? 1 : 0))];
    },
    draw(pen, v) {
      const base = flat(0);
      const link = (i: number) => {
        const [x, y] = at[i], t = 0.34 + 0.3 * (1 - v[4 + i]);
        pen.line(base, [[x * 0.72, y * 0.72], [x * 0.3, y * 0.3]], -5, i === lit ? "nf hi" : "nf dash");
        if (v[4 + i] > 0.02) pen.solid(base, oval(x * t, y * t, 4), -5, -1, "sil hi", 0);
      };
      const tile = (i: number) => pen.solid(flat(0, at[i][0], at[i][1]), rect(-26, -26, 26, 26, 7), -5, v[i], i === lit ? "sil hi" : "sil");
      const drum = (i: number) => {
        for (const k of [0, 1, 2]) pen.solid(flat(v[i] + k * 9, at[i][0], at[i][1]), oval(0, 0, 16), 0, 7, "sil", 1.4);
      };
      link(0); link(1);
      tile(1);
      const sheet = page(v[1], ...at[1]);
      pen.solid(sheet, rect(-13, -17, 13, 17, 2), 0, 3, "sil", 0);
      for (const k of [0, 1, 2, 3]) pen.line(sheet, [[-8, 10 - k * 6], [k === 3 ? 1 : 8, 10 - k * 6]], 3);
      tile(0); drum(0);
      pen.solid(base, rect(-28, -28, 28, 28, 8), -5, 12, "sil hi");
      pen.text(page(12), 0, -11, 0, 32, "?", "ink", "middle");
      link(2); link(3);
      tile(2);
      pen.text(page(v[2], ...at[2]), 0, -8, 0, 25, "{ }", "ink", "middle");
      tile(3);
      const table = page(v[3], ...at[3]);
      pen.shape(table, rect(-17, -15, 17, 15, 2), 0, "nf");
      for (const k of [-5, 5]) { pen.line(table, [[k, -15], [k, 15]], 0); pen.line(table, [[-17, k], [17, k]], 0); }
    },
  };
};

/** GoHarness: every run ends with a verdict, stamped on the work. */
const stamp = (): Drawing => {
  let inked = false;
  return {
    bounds: [[-76, -58, -6, 76, 58, 0], [34, -75, 30, 122, -37, 86]],
    rest: [30, 78, -56],
    stops: [[200, 215], [200, 90]],
    aim(p) {
      const down = p.at[1] > 130;
      inked ||= down;
      return down ? [0, 26, 6] : [40, 78, -56];
    },
    draw(pen, v) {
      const sheet = page(0);
      pen.solid(flat(0), rect(-76, -58, 76, 58, 8), -6, 0);
      pen.text(sheet, -64, 36, 0, 14, "$ goh run");
      [70, 54, 62].forEach((len, i) => pen.line(sheet, [[-64, 24 - i * 10], [-64 + len, 24 - i * 10]], 0, "nf"));
      pen.line(sheet, [[-64, -14], [-26, -14]], 0, "nf lo");
      pen.shape(sheet, rect(-18, -46, 70, -8, 5), 0, inked ? "nf hi" : "nf");
      pen.text(sheet, 26, -33, 0, 18, "VERIFIED", inked ? "ink" : "ink faint", "middle");
      const [z, x, y] = [v[0], v[1], v[2] + 21];
      pen.solid(flat(z), rect(x - 44, y - 19, x + 44, y + 19, 5), 1, 13, "sil hi");
      const neck = (r: number, h: number): V3[] => oval(x, y, r).map(([a, b]) => [a, b, z + h]);
      pen.shell([...neck(13, 13), ...neck(7, 22)]);
      pen.shell([...neck(6, 21), ...neck(6, 34)]);
      pen.shell([...neck(9, 34), ...neck(14, 42), ...neck(13, 50), ...neck(6, 55)], "sil hi");
    },
  };
};

/** EvalCore: one core, with a plugin seated for each kind of app. */
const plugins = (): Drawing => {
  const x = [-52, 0, 52], names = ["RAG", "ML", "BOT"];
  let lit = 0;
  return {
    bounds: [[-84, -36, 0, 84, 36, 44], [-70, -6, 44, 70, 6, 96]],
    rest: [16, 34, 46],
    stops: [[120, 110], [200, 140], [280, 190]],
    aim(p) {
      const d = x.map((q) => Math.abs(p.wall(0)[0] - q));
      lit = d.indexOf(Math.min(...d));
      return d.map((_, i) => (i === lit ? 14 : 46));
    },
    draw(pen, v) {
      const top = 44;
      pen.solid(flat(0), rect(-84, -36, 84, 36, 9), 0, top, "sil", 2.4);
      x.forEach((q, i) => {
        pen.shape(flat(top), rect(q - 22, -9, q + 22, 9, 3));
        const card = upright(5, q, top);
        pen.solid(card, rect(-18, 0, 18, v[i] + 6, 3), -10, 0, i === lit ? "sil hi" : "sil", 1.8);
        pen.text(card, 0, v[i] - 9, 0, 13, names[i], "ink", "middle");
      });
      const front = upright(36);
      x.forEach((q, i) => {
        const on = near(v[i] - 14, 14) > 0.4;
        pen.shape(front, rect(q - 14, 11, q + 14, 31, 10), 0, on ? "nf hi" : "nf");
        if (on) pen.line(front, [[q - 6, 21], [q - 1.5, 16], [q + 7, 26]], 0, "nf hi");
        else pen.line(front, [[q - 5, 21], [q + 5, 21]], 0, "nf");
      });
    },
  };
};

/** SynapseIQ: a question put to a database, answered as a chart. */
const answer = (): Drawing => {
  const rest = [30, 52, 40, 66, 48], bx = (i: number) => -8 + i * 24;
  return {
    bounds: [[-108, -34, -6, 108, 34, 62]],
    rest: [...rest, 0],
    aim(p) {
      const x = p.wall(0)[0];
      return [...rest.map((h, i) => h * 0.55 + 46 * near(x - bx(i), 46)), 7];
    },
    draw(pen, v) {
      pen.solid(flat(0), rect(-108, -34, 108, 34, 9), -6, 0);
      for (const k of [0, 1, 2]) pen.solid(flat(k * (15 + v[5]), -70), oval(0, 0, 26), 0, 13, k === 2 ? "sil hi" : "sil");
      pen.text(page(2 * (15 + v[5]) + 13, -70), 0, -11, 0, 32, "?", "ink", "middle");
      pen.line(flat(0), [[-42, 0], [-24, 0]], 0, "nf hi");
      pen.line(flat(0), [[-29, -4], [-24, 0], [-29, 4]], 0, "nf hi");
      const best = v.indexOf(Math.max(...v.slice(0, 5)));
      rest.forEach((_, i) => pen.solid(flat(0, bx(i)), rect(-8.5, -12, 8.5, 12, 2.5), 0, Math.max(2, v[i]), i === best ? "sil hi" : "sil"));
    },
  };
};

/** Undertone: a studio microphone and the voice it hears. */
const microphone = (): Drawing => {
  const bars = 15, x = (i: number) => (i - 7) * 13, rest = range(bars, (i) => 7 + 15 * Math.abs(Math.sin(i * 1.15)) * near(i - 7, 9));
  return {
    bounds: [[-96, 44, -5, 96, 52, 30], [-20, -20, -5, 20, 20, 107]],
    rest,
    aim(p) {
      const at = p.wall(44)[0];
      return range(bars, (i) => 5 + (14 + 24 * Math.abs(Math.sin(i * 1.7))) * near(x(i) - at, 62));
    },
    draw(pen, v) {
      const ring = (r: number, z: number): V3[] => oval(0, 0, r).map(([a, b]) => [a, b, z]);
      pen.solid(flat(0), oval(0, 0, 32), -5, 0);
      pen.shell([...ring(3, 0), ...ring(3, 30)]);
      pen.shell([...ring(9, 26), ...ring(19, 34), ...ring(20, 62)], "sil");
      pen.shell([...ring(20, 62), ...ring(21, 66), ...ring(21, 88), ...ring(17, 100), ...ring(9, 107)], "sil hi");
      // The near half of each hoop of the grille.
      for (const [r, z] of [[21, 66], [21, 73], [21, 80], [21, 87], [18.5, 96]]) pen.path3(range(17, (i): V3 => { const a = ((-45 + i * 11.25) * Math.PI) / 180; return [r * Math.cos(a), r * Math.sin(a), z]; }));
      for (const deg of [0, 30, 60, 90]) { const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180); pen.path3([[21 * c, 21 * s, 66], [21 * c, 21 * s, 88], [17 * c, 17 * s, 100], [9 * c, 9 * s, 107]], "nf lo"); }
      pen.shape(upright(20.5), oval(0, 47, 4.5), 0);
      const loud = Math.max(...v);
      v.forEach((h, i) => pen.solid(flat(0, x(i), 48), rect(-3.6, -3.6, 3.6, 3.6, 3), -5, h, h > loud * 0.75 ? "sil hi" : "sil", 0));
    },
  };
};

/** Cueframe: a preview above a multi-track timeline; the playhead follows the pointer. */
const timeline = (): Drawing => {
  const clips: [number, number, number][] = [[0, -88, -30], [0, -24, 44], [0, 50, 88], [1, -70, 10], [1, 18, 74], [2, -88, -50], [2, -40, 60]];
  return {
    bounds: [[-96, -28, -6, 96, 56, 8], [-62, -48, 8, 62, -44, 84]],
    rest: [-6],
    aim: (p) => [clamp(p.floor(6)[0], -88, 88)],
    draw(pen, [head]) {
      pen.solid(flat(0), rect(-34, -56, 34, -36, 5), -6, -2);
      const view = upright(-44, -62, 8);
      pen.solid(view, rect(0, 0, 124, 76, 5), -5, 0, "sil hi", 0);
      pen.shape(view, rect(5, 5, 119, 71, 3), 0, "nf");
      const t = (head + 88) / 176;
      pen.line(view, range(25, (i): V2 => [16 + i * 3.83, 20 + 34 * Math.sin((i / 24) * Math.PI)]), 0, "nf dash");
      pen.shape(view, oval(16 + t * 92, 20 + 34 * Math.sin(t * Math.PI), 9), 0, "sil hi");
      pen.solid(flat(0), rect(-96, -28, 96, 56, 8), -6, 0);
      for (const k of range(17, (i) => -88 + i * 11)) pen.line(flat(0), [[k, -23], [k, -19]], 0, "nf lo");
      clips.forEach(([row, x0, x1]) => {
        const y = -14 + row * 22, on = head >= x0 && head <= x1;
        pen.solid(flat(0), rect(x0, y, x1, y + 17, 3), 0, on ? 9 : 4, on ? "sil hi" : "sil");
      });
      pen.path3([[head, -20, 13], [head, 54, 13], [head, 54, 0], [head, -20, 0], [head, -20, 13]], "nf hi");
      pen.shell([[head - 5, -26, 13], [head + 5, -26, 13], [head + 5, -20, 13], [head, -14, 13], [head - 5, -20, 13]], "sil hi");
    },
  };
};

/** Video Forge: a clapperboard; the pointer's height opens it. */
const clapper = (): Drawing => ({
  bounds: [[-66, -4, 0, 66, 10, 118], [-66, -4, 0, 30, 4, 152]],
  rest: [24],
  stops: [[200, 60], [200, 230], [200, 70]],
  aim: (p) => [clamp((225 - p.at[1]) / 3.6, 0, 40)],
  draw(pen, [open]) {
    pen.solid(flat(0), rect(-52, -14, 52, 14, 5), 0, 4);
    const slate = upright(4, -66, 4);
    pen.solid(slate, rect(0, 0, 132, 84, 4), -7, 0, "sil hi", 1.8);
    pen.line(slate, [[6, 52], [126, 52]], 0); pen.line(slate, [[6, 28], [126, 28]], 0); pen.line(slate, [[66, 28], [66, 6]], 0);
    pen.text(slate, 10, 60, 0, 17, "VIDEO FORGE");
    pen.text(slate, 10, 34, 0, 13, "scene.tsx");
    pen.text(slate, 10, 11, 0, 13, "TAKE 7"); pen.text(slate, 74, 11, 0, 13, "30 FPS");
    const stick = (deg: number, z: number, cls: string) => {
      const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
      const arm = (u: number, v: number, w: number): V3 => [-66 + u * c - v * s, 4 + w, z + u * s + v * c];
      pen.solid(arm, rect(0, 0, 132, 15, 3), -7, 0, cls, 0);
      const lean = deg ? 9 : -9;
      for (const i of range(5, (k) => 12 + k * 24)) pen.shape(arm, [[i, 0], [i + 11, 0], [i + 11 + lean, 15], [i + lean, 15]], 0, "fill");
    };
    stick(0, 88, "sil hi");
    stick(Math.max(0.01, open), 103.5, "sil hi");
    pen.shape(upright(4.2, -66, 88), oval(6, 15, 2.6), 0, "sil hi");
  },
});

/** Battle Golf: everyone plays the hole at the same time. */
const green = (): Drawing => {
  const share = [1, 0.75, 0.55, 0.4], home: V2[] = [[-10, 40], [-62, 34], [52, 48], [-70, -14]], hole: V2 = [34, -30];
  return {
    bounds: [[-88, -58, -10, 88, 58, 0], [34, -30, 0, 60, -30, 80]],
    rest: home.flat(),
    aim(p) {
      const [x, y] = p.floor(4), to: V2 = [clamp(x, -84, 84), clamp(y, -54, 54)];
      return home.flatMap(([a, b], i) => [a + (to[0] - a) * share[i], b + (to[1] - b) * share[i]]);
    },
    draw(pen, v) {
      const turf = flat(0);
      pen.solid(turf, rect(-98, -68, 98, 68, 34), -10, 0, "sil", 2.6);
      pen.shape(turf, oval(28, -20, 56, 36), 0, "nf");
      pen.shape(turf, oval(-54, 2, 20, 12), 0, "nf dash");
      for (const [x, y] of [[-60, 0], [-52, 5], [-46, -1], [-56, -5]]) pen.shape(turf, oval(x, y, 0.8, 0.8, 8), 0, "nf");
      pen.shape(turf, oval(hole[0], hole[1], 7), 0, "fill");
      pen.path3([[...hole, 0], [...hole, 80]], "nf hi");
      pen.shell([[hole[0], hole[1], 80], [hole[0] + 34, hole[1], 69], [hole[0], hole[1], 58]], "sil hi");
      pen.line(turf, [[v[0], v[1]], hole], 0, "nf dash");
      const balls = home.map((_, i) => ({ x: v[2 * i], y: v[2 * i + 1], i })).sort((a, b) => a.x + a.y - b.x - b.y);
      // A sphere seen from anywhere is a circle: hoops at several heights give its outline.
      for (const b of balls) pen.shell(range(9, (k) => (k / 8) * Math.PI).flatMap((t) => oval(b.x, b.y, 6 * Math.sin(t) + 0.01, undefined, 20).map(([q, w]): V3 => [q, w, 6 - 6 * Math.cos(t)])), b.i ? "sil" : "sil hi");
    },
  };
};

/** Oasis: a wall of resources, and the one that was changed to see if a test notices. */
const mutants = (): Drawing => {
  const cells = range(12, (i): V2 => [(i % 4) * 44 - 66, Math.floor(i / 4) * 44 - 44]), rest = cells.map((_, i) => (i === 6 ? 1 : 0));
  return {
    bounds: [[-92, -70, -6, 92, 70, 24]],
    rest,
    aim(p) {
      const [x, y] = p.floor(18), d = cells.map((q) => Math.hypot(x - q[0], y - q[1])), i = d.indexOf(Math.min(...d));
      return d.map((_, k) => (k === i ? 1 : 0));
    },
    draw(pen, v) {
      pen.solid(flat(0), rect(-92, -70, 92, 70, 9), -6, 0);
      const order = cells.map((q, i) => ({ q, i })).sort((a, b) => a.q[0] + a.q[1] - b.q[0] - b.q[1]);
      for (const { q: [x, y], i } of order) {
        const hot = v[i] > 0.5, z = v[i] * 22;
        const plane = spin(flat(z, x, y), v[i] * 45, x, y);
        pen.shape(flat(0, x, y), rect(-17, -17, 17, 17, 4), 0, "nf lo");
        pen.solid(plane, rect(-15, -15, 15, 15, 3), 0, 20, hot ? "sil hi" : "sil");
        const lid = spin(page(z + 20, x, y), -45, x, y);
        if (hot) { pen.line(lid, [[-6, -6], [6, 6]], 0, "nf hi"); pen.line(lid, [[-6, 6], [6, -6]], 0, "nf hi"); }
        else pen.line(lid, [[-5, 0], [-1, -5], [6, 5]], 0, "nf");
      }
    },
  };
};

/** QuestionFlow: a question and its options; the one under the pointer steps forward. */
const quiz = (): Drawing => {
  let pick = 1;
  return {
    bounds: [[-62, -38, 0, 62, 12, 150]],
    rest: [0, 10, 0, 0],
    stops: [[200, 150], [200, 185], [200, 220], [200, 255]],
    aim(p) {
      pick = clamp(Math.floor((98 - p.wall(0)[1]) / 22), 0, 3);
      return range(4, (i) => (i === pick ? 14 : 0));
    },
    draw(pen, v) {
      for (const y of [-34, -17]) pen.solid(upright(y, -62, 0), rect(0, 0, 124, 150, 7), -4, 0);
      const card = upright(0, -62, 0);
      pen.solid(card, rect(0, 0, 124, 150, 7), -4, 0, "sil hi", 2);
      pen.text(card, 12, 117, 0, 30, "?");
      pen.line(card, [[34, 135], [108, 135]], 0, "nf hi"); pen.line(card, [[34, 124], [88, 124]], 0);
      for (const i of [3, 2, 1, 0]) {
        const z = 80 - i * 22, w = v[i], on = i === pick;
        pen.solid(card, rect(10, z, 114, z + 17, 4), 0, w + 2, on ? "sil hi" : "sil", 0);
        pen.shape(card, oval(21, z + 8.5, 4, 4, 20), w + 2, on ? "fill" : "nf");
        pen.line(card, [[33, z + 8.5], [[84, 98, 72, 90][i], z + 8.5]], w + 2, on ? "nf hi" : "nf");
      }
    },
  };
};

/** Debate App: two lecterns, two speech bubbles, and the floor goes to the nearer one. */
const debate = (): Drawing => {
  const at: V2[] = [[-52, 52], [52, -52]];
  return {
    bounds: [[-78, 26, -6, -26, 78, 106], [26, -78, -6, 78, -26, 106]],
    rest: [1, 0.25],
    stops: [[110, 150], [290, 150]],
    aim: (p) => (p.at[0] < 200 ? [1, 0] : [0, 1]),
    draw(pen, v) {
      const tip = (v[1] - v[0]) * 9;
      pen.solid(spin(flat(0), 45, 0, 0), rect(-26, -92, 26, 92, 14), -6, 0);
      const stand = (i: number) => {
        const [x, y] = at[i], on = v[i] > 0.5, face = i ? -1 : 1;
        // Lecterns look at each other along the diagonal: f forward, s sideways.
        const put = (f: number, s: number, z: number): V3 => [x + face * (f - s) * 0.707, y - face * (f + s) * 0.707, z];
        pen.shell([put(-11, -13, 0), put(11, -13, 0), put(11, 13, 0), put(-11, 13, 0), put(-9, -11, 36), put(9, -11, 42), put(9, 11, 42), put(-9, 11, 36)]);
        pen.shell([put(-15, -17, 34), put(13, -17, 43), put(13, 17, 43), put(-15, 17, 34), put(-15, -17, 38), put(13, -17, 47), put(13, 17, 47), put(-15, 17, 38)], on ? "sil hi" : "sil");
        // Bubbles face the viewer, across the diagonal.
        const z = 62 + v[i] * 12, k = 0.72 + 0.28 * v[i];
        const bubble = (u: number, q: number, w: number): V3 => [x + (u * k + w) * 0.707, y + (w - u * k) * 0.707, z + q * k];
        pen.solid(bubble, rect(-33, 0, 33, 36, 9), -5, 0, on ? "sil hi" : "sil", 0);
        pen.line(bubble, [[-6 * face, 0.4], [-19 * face, -10], [-17 * face, 0.4]], 0, on ? "tail hi" : "tail");
        [40, 46, 26].forEach((len, n) => pen.line(bubble, [[-23, 27 - n * 9], [-23 + len, 27 - n * 9]], 0, on ? "nf hi" : "nf"));
      };
      stand(1);
      // The judge's balance between them leans toward whoever has the floor.
      const beam = (u: number, z: number): V3 => [u * 0.707, -u * 0.707, z];
      pen.shell(oval(0, 0, 9).flatMap(([a, b]): V3[] => [[a, b, 0], [a, b, 4]]));
      pen.path3([[0, 0, 4], [0, 0, 34]], "nf hi");
      pen.path3([beam(-20, 34 + tip), beam(20, 34 - tip)], "nf hi");
      for (const e of [-20, 20]) { const z = 34 + (e < 0 ? tip : -tip); pen.path3([beam(e - 7, z - 14), beam(e, z), beam(e + 7, z - 14), beam(e - 7, z - 14)], "nf"); }
      stand(0);
    },
  };
};

/** CareerCompass: the needle finds the pointer. */
const compass = (): Drawing => {
  let angle = -60;
  return {
    bounds: [[-62, -62, -14, 62, 62, 8]],
    rest: [-60, 0],
    aim(p) {
      const [x, y] = p.floor(12), to = (Math.atan2(y, x) * 180) / Math.PI;
      // Take the short way round.
      angle += ((((to - angle) % 360) + 540) % 360) - 180;
      return [angle, 6];
    },
    draw(pen, v) {
      const dial = flat(0), letters = page(0);
      pen.solid(dial, oval(0, 0, 86, 86, 72), -14, 0, "sil hi", 5);
      pen.shape(dial, oval(0, 0, 76, 76, 72), 0, "nf");
      for (const i of range(48, (k) => k)) {
        const a = (i / 48) * 2 * Math.PI, r = i % 12 === 0 ? 62 : i % 4 === 0 ? 66 : 71;
        pen.line(dial, [[74 * Math.cos(a), 74 * Math.sin(a)], [r * Math.cos(a), r * Math.sin(a)]], 0, i % 12 === 0 ? "nf hi" : "nf");
      }
      ([["N", 0, 43], ["E", 50, -6], ["S", 0, -56], ["W", -50, -6]] as const).forEach(([t, u, w]) => pen.text(letters, u, w, 0, 18, t, "ink", "middle"));
      pen.solid(dial, oval(0, 0, 6), 0, 6 + v[1]);
      const needle = spin(flat(7 + v[1]), v[0], 0, 0);
      pen.shape(needle, [[0, -9], [0, 9], [-54, 0]], 0, "sil hi");
      pen.shape(needle, [[0, -9], [0, 9], [58, 0]], 0, "fill");
      pen.shape(needle, oval(0, 0, 3.4), 0, "sil hi");
    },
  };
};

/** CS-Assessment: a paper being marked; the pencil ticks every row it passes. */
const paper = (): Drawing => ({
  bounds: [[-58, -80, -6, 58, 80, 6]],
  rest: [2.4, 0],
  stops: [[250, 80], [220, 130], [180, 190], [140, 240]],
  aim(p) { const [x, y] = p.floor(0); return [clamp((y + 46) / 24, 0, 4.9), clamp(x, -20, 40)]; },
  draw(pen, v) {
    pen.solid(flat(0), rect(-58, -80, 58, 80, 8), -6, 0);
    pen.solid(flat(0), rect(-50, -70, 50, 74, 3), 0, 2, "sil", 0);
    pen.solid(flat(2), rect(-22, -84, 22, -66, 4), 0, 7, "sil hi");
    const row = (i: number) => -42 + i * 24, sheet = flat(2);
    for (const i of range(5, (k) => k)) {
      const y = row(i), done = v[0] > i + 0.25;
      pen.shape(sheet, rect(-42, y - 7, -28, y + 7, 2.5), 0, done ? "nf hi" : "nf");
      if (done) pen.line(sheet, [[-39, y], [-36, y + 4], [-29, y - 7]], 0, "nf hi");
      pen.line(sheet, [[-19, y - 3.5], [[34, 26, 38, 20, 30][i], y - 3.5]], 0, done ? "nf hi" : "nf");
      pen.line(sheet, [[-19, y + 4], [[12, 20, 4, 24, 8][i], y + 4]], 0, "nf lo");
    }
    // Pencil: tip on the current row, leaning back to the right.
    const tip: V3 = [-24 + v[1] * 0.3, row(v[0] - 0.4), 3], dir: V3 = [0.62, -0.3, 0.72];
    const along = (d: number, r: number): V3[] => range(12, (k) => {
      const a = (k / 12) * 2 * Math.PI, c = Math.cos(a) * r, s = Math.sin(a) * r;
      return [tip[0] + dir[0] * d + c * 0.44 - s * 0.65, tip[1] + dir[1] * d + c * 0.9 + s * 0.31, tip[2] + dir[2] * d + s * 0.69];
    });
    pen.shell([tip, ...along(13, 5)]);
    pen.shell([...along(13, 5), ...along(62, 5)], "sil hi");
    pen.shell([...along(62, 5), ...along(70, 5)]);
  },
});

/** SPARK: an event ticket whose stub tears away. */
const ticket = (): Drawing => ({
  bounds: [[-92, -42, -4, 104, 42, 16]],
  rest: [3],
  stops: [[150, 120], [300, 210]],
  aim: (p) => [4 + 22 * clamp((p.floor(8)[0] + 60) / 110)],
  draw(pen, [tear]) {
    for (const z of [0, 6]) pen.solid(flat(z), rect(-92, -42, 92, 42, 7), -3, 0);
    const main = page(12), z = 12 + tear * 0.35;
    pen.solid(flat(12), rect(-92, -42, 40, 42, 7), -3, 0, "sil hi");
    pen.text(main, -80, -2, 0, 38, "SPARK");
    pen.line(main, [[-80, 32], [26, 32]], 0, "nf lo");
    pen.text(main, -80, -20, 0, 12, "ADMIT ONE");
    pen.line(main, [[-80, -30], [-10, -30]], 0, "nf"); pen.line(main, [[8, -30], [26, -30]], 0, "nf");
    pen.line(main, [[36, 36], [36, -36]], 0, "nf dash");
    const stub = spin(flat(z, tear), tear * 0.5, 42, 0);
    pen.solid(stub, rect(42, -42, 92, 42, 7), -3, 0, "sil hi");
    [0, 4, 6, 11, 15, 17, 22, 26, 31, 33, 38, 43, 45, 50].forEach((y, i) => pen.line(stub, [[56, y - 25], [80, y - 25]], 0, i % 3 ? "nf hi" : "nf"));
  },
});

/** CRMind: the pages a search returned; the one that is cited steps up, and the answer marks it. */
const citations = (): Drawing => {
  const at = range(4, (i): V2 => [-84 + i * 32, -i * 14]);
  let cited = 1;
  return {
    bounds: [[-84, -42, 0, 68, 0, 104], [-88, 14, -5, 62, 74, 0]],
    rest: [0, 18, 0, 0],
    aim(p) {
      const d = at.map(([x, y]) => Math.abs(p.wall(y)[0] - x - 28));
      cited = d.indexOf(Math.min(...d));
      return d.map((_, i) => (i === cited ? 28 : 0));
    },
    draw(pen, v) {
      for (const i of [3, 2, 1, 0]) {
        const on = i === cited, sheet = upright(at[i][1], at[i][0], v[i]);
        pen.solid(sheet, rect(0, 0, 56, 74, 4), -3, 0, on ? "sil hi" : "sil", 0);
        pen.text(sheet, 7, 55, 0, 15, `[${i + 1}]`, on ? "ink" : "ink faint");
        [42, 36, 42, 26].forEach((len, k) => pen.line(sheet, [[7, 44 - k * 10], [7 + len, 44 - k * 10]], 0, on && k === 1 ? "nf hi" : "nf"));
      }
      pen.solid(flat(0), rect(-88, 14, 62, 74, 7), -5, 0, "sil hi");
      const answer = page(0, 0, 44);
      [84, 98, 72, 90].forEach((len, k) => {
        const y = 19 - k * 13, on = k === cited;
        pen.line(answer, [[-78, y], [-78 + len, y]], 0, on ? "nf hi" : "nf");
        pen.text(answer, 36, y - 3, 0, 9, `[${k + 1}]`, on ? "ink" : "ink faint");
      });
    },
  };
};

/** AI Mastery Hub: a small neural network; the unit under the pointer fires through its weights. */
const network = (): Drawing => {
  const nodes = [3, 5, 5, 2].flatMap((n, layer) => range(n, (i) => ({ layer, x: layer * 52 - 78, y: (i - (n - 1) / 2) * 27 })));
  const weight = (a: number, b: number) => 0.25 + 0.75 * Math.abs(Math.sin(a * 2.3 + b * 1.7));
  const edges = nodes.flatMap((p, a) => nodes.flatMap((q, b) => (q.layer === p.layer + 1 ? [[a, b]] : [])));
  const order = nodes.map((_, i) => i).sort((a, b) => nodes[a].x + nodes[a].y - nodes[b].x - nodes[b].y);
  let lit = 5;
  const fire = () => nodes.map((q, i) => (i === lit ? 26 : Math.abs(q.layer - nodes[lit].layer) === 1 ? 16 * weight(Math.min(i, lit), Math.max(i, lit)) : 0));
  return {
    bounds: [[-96, -70, -6, 96, 70, 24]],
    rest: fire(),
    aim(p) {
      const [x, y] = p.floor(12), d = nodes.map((q) => Math.hypot(x - q.x, y - q.y));
      lit = d.indexOf(Math.min(...d));
      return fire();
    },
    draw(pen, v) {
      pen.solid(flat(0), rect(-96, -70, 96, 70, 10), -6, 0);
      const at = (i: number): V3 => [nodes[i].x, nodes[i].y, v[i] + 8];
      const live = ([a, b]: number[]) => a === lit || b === lit;
      for (const edge of [...edges.filter((e) => !live(e)), ...edges.filter(live)]) pen.path3(edge.map(at), live(edge) ? "nf hi" : "nf lo");
      for (const i of order) {
        const { x, y } = nodes[i];
        pen.path3([[x, y, 0], [x, y, v[i]]], "nf");
        pen.shell(range(9, (k) => (k / 8) * Math.PI).flatMap((t) => oval(x, y, 8 * Math.sin(t) + 0.01, undefined, 20).map(([a, b]): V3 => [a, b, v[i] + 8 - 8 * Math.cos(t)])), i === lit ? "fill" : v[i] > 1 ? "sil hi" : "sil");
      }
    },
  };
};

export const drawings = { citations, network, sources, stamp, plugins, answer, microphone, timeline, clapper, green, mutants, quiz, debate, compass, paper, ticket };

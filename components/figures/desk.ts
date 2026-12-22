import { clamp, flat, near, oval, range, rect, spin, upright, type Drawing, type V2, type V3 } from "./kit";

/**
 * The hero scene: a monitor, a keyboard and a mouse that work together. A key under the pointer
 * sinks and types the next letter on the screen; moving over the mouse mat or the screen moves both the mouse
 * and the cursor; the monitor turns a little toward the pointer.
 */
const U = 14, KEY_H = 11, BOARD: V2 = [15 * U, 5 * U];
const letters = (s: string): [number, string][] => [...s].map((c) => [1, c]);
const ROWS: [number, string][][] = [
  [[1, "`"], ...letters("1234567890-="), [2, "\b"]],
  [[1.5, " "], ...letters("qwertyuiop[]"), [1.5, "\\"]],
  [[1.75, ""], ...letters("asdfghjkl;'"), [2.25, "\n"]],
  [[2.25, ""], ...letters("zxcvbnm,./"), [2.75, ""]],
  [[1.5, ""], [1, ""], [1.5, ""], [7, " "], [1.5, ""], [1, ""], [1.5, ""]],
];
const KEYS = ROWS.flatMap((row, r) => {
  let x = 0;
  return row.map(([w, char]) => { const key = { x0: x * U, x1: (x + w) * U, y0: r * U, y1: (r + 1) * U, char }; x += w; return key; });
});
const ENTER = KEYS.findIndex((key) => key.char === "\n");
const N = KEYS.length;

const SCREEN = { w: 206, h: 122, x: 2, y: -58, z: 25 };
const MAT = { x0: 236, y0: -8, x1: 306, y1: 78 };
const LINES = ["hello, world", "ask your data", "ship the agent", "test the agent"];

const TURN = N, CX = N + 1, CY = N + 2, CLICK = N + 3;

function sunk(at: V2, pressed: number, radius: number, depth: number) {
  return KEYS.map((key, i) => {
    const dx = Math.max(key.x0 - at[0], 0, at[0] - key.x1), dy = Math.max(key.y0 - at[1], 0, at[1] - key.y1);
    return KEY_H - depth * (i === pressed ? 1 : near(Math.hypot(dx, dy), radius));
  });
}

export function desk(): Drawing {
  let line = 0, typed = LINES[0].length, last = -1, lit = ENTER;
  const idle = [0, 0.78, 0.86, 0];
  const rest = [...sunk([KEYS[ENTER].x0 + 14, KEYS[ENTER].y0 + 7], ENTER, 22, 5), ...idle];

  return {
    view: [380, 330],
    turn: 32,
    bounds: [[-6, -8, -4, 306, 80, 11], [0, -66, 0, 210, -56, 147]],
    rest,
    stops: [[125, 95], [80, 190], [172, 225], [240, 245], [320, 280]],
    aim(p) {
      const [sx, sz] = p.wall(SCREEN.y), [kx, ky] = p.floor(KEY_H), [mx, my] = p.floor(6);
      const turn = clamp((p.at[0] - 145) / 200, -1, 1) * 11;
      const still = KEYS.map(() => KEY_H);
      lit = -1;
      if (kx > -8 && kx < BOARD[0] + 8 && ky > -8 && ky < BOARD[1] + 8) {
        const at: V2 = [clamp(kx, 0, BOARD[0] - 0.1), clamp(ky, 0, BOARD[1] - 0.1)];
        const i = KEYS.findIndex((key) => at[0] >= key.x0 && at[0] < key.x1 && at[1] >= key.y0 && at[1] < key.y1);
        lit = i;
        if (i !== last) {
          const { char } = KEYS[i];
          if (char === "\b") typed = Math.max(0, typed - 1);
          else if (char === "\n" || typed === LINES[line].length) { line = (line + 1) % LINES.length; typed = 1; }
          else typed++;
          last = i;
        }
        return [...sunk(at, i, 30, 8), turn, idle[1], idle[2], 0];
      }
      last = -1;
      if (mx > MAT.x0 - 14 && my > MAT.y0 - 14)
        return [...still, turn, clamp((mx - MAT.x0 - 18) / 34), clamp((my - MAT.y0 - 24) / 38), p.down ? 1 : 0];
      const u = (sx - SCREEN.x) / SCREEN.w, v = 1 - (sz - SCREEN.z) / SCREEN.h;
      return [...still, turn, clamp((u - 0.05) / 0.86), clamp((v - 0.1) / 0.74), p.down ? 1 : 0];
    },
    draw(pen, v) {
      const { w, h, x, y, z } = SCREEN, mid = x + w / 2, floor = flat(0);

      // Monitor: foot, neck, then the panel, which turns on the neck.
      pen.solid(floor, rect(mid - 36, y - 26, mid + 36, y + 16, 8), -4, 0);
      pen.solid(floor, rect(mid - 9, y - 12, mid + 9, y - 6, 2), 0, z + 20, "sil", 0);
      const panel = spin(upright(y, x, z), -v[TURN], mid, y - 4);
      pen.solid(panel, rect(0, 0, w, h, 7), -7, 0, "sil hi", 0);
      pen.shape(panel, rect(5, 11, w - 5, h - 5, 3), 0, "nf");
      pen.shape(panel, oval(w / 2, 5.6, 1.4), 0, "nf");
      // On the screen: an editor beside a preview that echoes the typing.
      pen.line(panel, [[5, h - 15], [w - 5, h - 15]], 0, "nf lo");
      for (const i of [0, 1, 2]) pen.shape(panel, oval(12 + i * 6, h - 10, 1.5, 1.5, 12), 0, "nf");
      const code: [number, number][] = [[0, 34], [6, 46], [12, 30], [12, 40], [6, 18], [0, 10]];
      code.forEach(([indent, len], i) => pen.line(panel, [[14 + indent, h - 27 - i * 8], [14 + indent + len, h - 27 - i * 8]], 0, i === 1 ? "nf hi" : "nf"));
      pen.line(panel, [[84, h - 15], [84, 11]], 0, "nf lo");
      pen.shape(panel, rect(94, 46, w - 15, h - 25, 3), 0, "nf");
      pen.text(panel, 102, 63, 0, 14, `${LINES[line].slice(0, typed)}_`);
      pen.shape(panel, rect(94, 22, 130, 36, 7), 0, "nf");
      pen.shape(panel, rect(136, 22, w - 15, 36, 7), 0, "nf lo");
      const cu = 10 + v[CX] * (w - 30), cv = h - 14 - v[CY] * (h - 40);
      pen.shape(panel, [[cu, cv], [cu, cv - 14], [cu + 3.6, cv - 10.6], [cu + 9.4, cv - 10.2]], 0, "sil hi");

      // Keyboard, back row first.
      pen.solid(floor, rect(-6, -6, BOARD[0] + 6, BOARD[1] + 6, 9), -4, 3, "sil", 2.2);
      KEYS.forEach((key, i) => {
        const ring = (inset: number, z0: number): V3[] => rect(key.x0 + inset, key.y0 + inset, key.x1 - inset, key.y1 - inset, 2.4).map(([a, b]) => [a, b, z0]);
        pen.shell([...ring(0.8, 3), ...ring(2.6, v[i])], i === lit ? "sil hi" : "sil");
        pen.line(flat(v[i]), [[key.x0 + 4.4, key.y1 - 3.6], [key.x1 - 3.6, key.y1 - 3.6], [key.x1 - 3.6, key.y0 + 4.4]], 0, "nf lo");
      });

      // Mouse on its mat, with its cable running back behind the monitor.
      pen.solid(floor, rect(MAT.x0, MAT.y0, MAT.x1, MAT.y1, 8), -4, -1, "sil", 2.2);
      const mx = MAT.x0 + 18 + v[CX] * 34, my = MAT.y0 + 26 + v[CY] * 34;
      pen.path3(range(21, (i): V3 => {
        const t = i / 20, s = 1 - t;
        return [s * s * mx + 2 * s * t * (MAT.x0 + 40) + t * t * (mid + 40), s * s * (my - 20) + 2 * s * t * -50 + t * t * -50, -1];
      }), "nf");
      const body = (scale: number, z0: number, lean = 0): V3[] => oval(mx, my + lean, 12.5 * scale, 20 * scale, 32).map(([a, b]) => [a, b, z0]);
      pen.shell([...body(0.94, -1), ...body(1, 4), ...body(0.86, 10, 1), ...body(0.5, 13, 3)], "sil hi");
      const top = (dy: number) => 13.2 - 0.022 * (dy - 3) ** 2;
      const ridge = (dx: number, from: number, to: number): V3[] => range(9, (i) => { const dy = from + ((to - from) * i) / 8; return [mx + dx, my + dy, top(dy) - dx * dx * 0.05]; });
      pen.path3(range(9, (i): V3 => { const dx = -11 + (i * 22) / 8; return [mx + dx, my - 2, top(-2) - dx * dx * 0.05]; }), v[CLICK] > 0.4 ? "nf hi" : "nf");
      pen.path3(ridge(0, -18, -2), "nf");
      pen.shell(oval(mx, my - 9, 1.8, 3.8, 14).flatMap(([a, b]): V3[] => [[a, b, 8.5 - v[CLICK]], [a, b, 11 - v[CLICK]]]), "sil hi");
    },
  };
}

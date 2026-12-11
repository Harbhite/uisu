
export const H = 12.5;
export const ROOF_Y = H + 1.0;
export const TARGET_Y = 8.6;

// Plan view (x, z). Faces 0,1 carry clocks; the rest are louvred, like the real tower.
export const PLAN: [number, number][] = [
  [-3.0, 0.1],
  [-1.7, 0.9],
  [1.4, 1.2],
  [3.0, 0.2],
  [1.6, -1.7],
  [-2.0, -1.6],
];
export type FaceKind = "clock" | "louvre";
export const KINDS: FaceKind[] = ["clock", "clock", "louvre", "louvre", "louvre", "louvre"];

export const CENTROID: [number, number] = [
  PLAN.reduce((a, p) => a + p[0], 0) / PLAN.length,
  PLAN.reduce((a, p) => a + p[1], 0) / PLAN.length,
];

export interface Face {
  i: number;
  len: number;
  mx: number;
  mz: number;
  rotY: number;
  kind: FaceKind;
  wallH: number;
}

export const FACES: Face[] = PLAN.map((p, i) => {
  const q = PLAN[(i + 1) % PLAN.length];
  const dx = q[0] - p[0];
  const dz = q[1] - p[1];
  const len = Math.hypot(dx, dz);
  let nx = dz / len;
  let nz = -dx / len;
  const mx = (p[0] + q[0]) / 2;
  const mz = (p[1] + q[1]) / 2;
  if ((mx - CENTROID[0]) * nx + (mz - CENTROID[1]) * nz < 0) {
    nx = -nx;
    nz = -nz;
  }
  return { i, len, mx, mz, rotY: Math.atan2(nx, nz), kind: KINDS[i], wallH: i <= 1 ? H : H + 1 };
});

export function mulberry32(seed: number) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface LouvreData {
  // [x, y, width, height]
  backs: number[][];
  // [x, y, width, height, paletteIndex, brightnessSeed]
  slats: number[][];
}

export function buildLouvres(len: number, yBottom: number, yTop: number, seed: number): LouvreData {
  const rnd = mulberry32(seed);
  const margin = 0.2;
  const gap = 0.07;
  const unit = 0.58;
  const usable = len - margin * 2;
  const cols = Math.max(2, Math.round(usable / 0.62));
  const raw = Array.from({ length: cols }, () => 0.92 + rnd() * 0.16);
  const sum = raw.reduce((a, b) => a + b, 0);
  const backs: number[][] = [];
  const slats: number[][] = [];
  let x = -usable / 2;
  for (let c = 0; c < cols; c++) {
    const cw = (usable * raw[c]) / sum;
    const cx0 = x;
    const cx1 = x + cw;
    x = cx1;
    let y = yBottom;
    while (y < yTop - 0.2) {
      const span = rnd() < 0.28 ? 2 : 1;
      let ch = unit * span;
      if (y + ch > yTop) ch = yTop - y;
      if (ch < 0.3) break;
      const innerW = cw - gap;
      const innerH = ch - gap;
      const cxm = (cx0 + cx1) / 2;
      const cym = y + ch / 2;
      backs.push([cxm, cym, innerW, innerH]);
      const n = Math.max(3, Math.floor(innerW / 0.042));
      const pitch = innerW / n;
      for (let k = 0; k < n; k++) {
        slats.push([cxm - innerW / 2 + pitch * (k + 0.5), cym, pitch * 0.62, innerH - 0.02, k % 2, rnd()]);
      }
      y += ch;
    }
  }
  return { backs, slats };
}

let lagosFmt: Intl.DateTimeFormat | null = null;
try {
  lagosFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  });
} catch {
  lagosFmt = null;
}

/** Current time in Ibadan (WAT, UTC+1) so every visitor sees the same tower time. */
export function lagosTime() {
  const d = new Date();
  if (!lagosFmt) return { h: d.getHours(), m: d.getMinutes(), s: d.getSeconds() };
  const parts = lagosFmt.formatToParts(d);
  const get = (t: string) => Number(parts.find((x) => x.type === t)?.value ?? 0);
  return { h: get("hour"), m: get("minute"), s: get("second") };
}

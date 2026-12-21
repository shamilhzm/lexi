// The Heftskizze kit: the parts every picture shares, so hundreds of pictures read as
// one sketchbook (docs/PICTOGRAMS.md, Part II §H6). Reuse a part exactly; never draw a
// second figure, hanger or table by hand.
//
// Everything here returns stored markup, the language `src/lib/heft.ts` validates:
// layers of `g`, `path`, `circle`, `ellipse` and `rect`, pencils from the box, the
// paper token, numbers with at most one decimal. A layer is ink or pencil by what it
// names (`pen` and `pencil` below are the same `<g>`; the names say what you meant).
import { PENCILS } from '../../src/lib/heft.ts';

export const P = PENCILS;
export type Pt = [number, number];

/** A number as stored: at most one decimal, no `-0`. */
export const n = (v: number): string => {
  const r = Math.round(v * 10) / 10;
  return Object.is(r, -0) ? '0' : String(r);
};
type Attrs = Record<string, string | number | undefined>;
const attrs = (a: Attrs) => Object.entries(a)
  .filter(([, v]) => v !== undefined)
  .map(([k, v]) => ` ${k}="${typeof v === 'number' ? n(v) : v}"`).join('');

export const path = (dd: string, a: Attrs = {}) => `<path d="${dd}"${attrs(a)}/>`;
export const circle = (cx: number, cy: number, r: number, a: Attrs = {}) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"${attrs(a)}/>`;
export const ellipse = (cx: number, cy: number, rx: number, ry: number, a: Attrs = {}) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}"${attrs(a)}/>`;
export const rect = (x: number, y: number, w: number, h: number, a: Attrs = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${attrs(a)}/>`;
export const g = (a: Attrs, ...kids: string[]) => `<g${attrs(a)}>${kids.join('')}</g>`;
/** Move a part without redrawing it. */
export const at = (dx: number, dy: number, ...kids: string[]) => g({ transform: `translate(${n(dx)} ${n(dy)})` }, ...kids);

/** An ink layer: the pen. */
export const pen = (...kids: string[]) => `<g>${kids.filter(Boolean).join('')}</g>`;
/** A pencil layer: flat fills under the ink. */
export const pencil = (...kids: string[]) => `<g>${kids.filter(Boolean).join('')}</g>`;
/** A picture is its layers, back to front: each object its pencil, then its ink. */
export const picture = (...layers: string[]) => layers.filter((l) => l && l !== '<g></g>').join('');

/** Path data from numbers: d`M${x} ${y}` rounds every interpolated value. */
export const d = (s: TemplateStringsArray, ...v: number[]) => s.reduce((out, part, i) => out + part + (i < v.length ? n(v[i]) : ''), '');

const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
const unit = (a: Pt): Pt => mul(a, 1 / (Math.hypot(a[0], a[1]) || 1));
const perp = (a: Pt): Pt => [-a[1], a[0]];
const P2 = (p: Pt) => `${n(p[0])} ${n(p[1])}`;
export const line = (...pts: Pt[]) => `M${pts.map(P2).join(' L')}`;

const ARGC: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, Z: 0 };
/** Move every point of a path through f (H and V become L). The board allows only a
 *  translate, so a turned part is turned here, in its coordinates. */
export function mapPath(dd: string, f: (p: Pt) => Pt): string {
  const tok = dd.match(/[MLHVCSQTZ]|-?\d+(?:\.\d+)?/g) ?? [];
  const out: string[] = []; let cmd = ''; let x = 0; let y = 0; let i = 0;
  while (i < tok.length) {
    if (/^[A-Z]$/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') { out.push('Z'); continue; } }
    const k = ARGC[cmd]; const v = tok.slice(i, i + k).map(Number); i += k;
    if (cmd === 'H') { x = v[0]; out.push(`L${P2(f([x, y]))}`); continue; }
    if (cmd === 'V') { y = v[0]; out.push(`L${P2(f([x, y]))}`); continue; }
    const pts: string[] = [];
    for (let j = 0; j < k; j += 2) pts.push(P2(f([v[j], v[j + 1]])));
    out.push(`${cmd}${pts.join(' ')}`);
    x = v[k - 2]; y = v[k - 1];
  }
  return out.join(' ');
}
/** Turn about c by deg (clockwise on screen). */
export const turn = (c: Pt, deg: number) => (p: Pt): Pt => {
  const a = (deg * Math.PI) / 180; const dx = p[0] - c[0]; const dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
/** A circle as a path (four Béziers), for rings and holes: `ccw` reverses it, so it
 *  cuts a hole out of the shape it follows. */
export function circlePath(cx: number, cy: number, r: number, ccw = false): string {
  const k = 0.5523 * r;
  return ccw
    ? d`M${cx + r} ${cy} C${cx + r} ${cy - k} ${cx + k} ${cy - r} ${cx} ${cy - r} C${cx - k} ${cy - r} ${cx - r} ${cy - k} ${cx - r} ${cy} C${cx - r} ${cy + k} ${cx - k} ${cy + r} ${cx} ${cy + r} C${cx + k} ${cy + r} ${cx + r} ${cy + k} ${cx + r} ${cy} Z`
    : d`M${cx + r} ${cy} C${cx + r} ${cy + k} ${cx + k} ${cy + r} ${cx} ${cy + r} C${cx - k} ${cy + r} ${cx - r} ${cy + k} ${cx - r} ${cy} C${cx - r} ${cy - k} ${cx - k} ${cy - r} ${cx} ${cy - r} C${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy} Z`;
}
/** A rounded rectangle as a path, so it can be turned. */
export function roundRect(x: number, y: number, w: number, h: number, r: number): string {
  const k = r * 0.45;
  return d`M${x + r} ${y} H${x + w - r} C${x + w - k} ${y} ${x + w} ${y + k} ${x + w} ${y + r} V${y + h - r} C${x + w} ${y + h - k} ${x + w - k} ${y + h} ${x + w - r} ${y + h} H${x + r} C${x + k} ${y + h} ${x} ${y + h - k} ${x} ${y + h - r} V${y + r} C${x} ${y + k} ${x + k} ${y} ${x + r} ${y} Z`;
}

// ---------------------------------------------------------------------------------
// The ground and the shadow.

/** The baseline everything stands on. */
export const GROUND_Y = 176;

/** **Figures stand on the ground line** (ink, 1.6): one gentle stroke, wider than the
 *  feet by about 20 units each side. */
export function ground(x0: number, x1: number, y = GROUND_Y): string {
  const w = x1 - x0;
  return path(d`M${x0} ${y} C${x0 + w / 3} ${y - 2.2} ${x0 + (2 * w) / 3} ${y + 2} ${x1} ${y - 1}`, { 'stroke-width': 1.6 });
}

/** **Objects stand on their shadow** (graphite pencil): a flat ellipse under the
 *  footprint, 4.5 deep. A figure never gets one; it has the ground line. */
export function shadow(cx: number, rx: number, y = GROUND_Y): string {
  return ellipse(cx, y, rx, 4.5, { fill: P.graphite });
}

/** **The tree** (der Baum and the seasons): a broad-leaved tree standing on the ground
 *  line, its trunk forking under a crown with a scalloped edge. Paint the trunk first;
 *  the crown masks the fork. */
export const TREE = {
  trunk: 'M106 176 C110 160 110 142 106 128 C100 120 88 116 80 108 L86 103 C94 110 104 114 110 119 C112 111 112 103 110 95 L119 95 C119 105 119 113 121 119 C129 113 139 109 147 99 L153 104 C145 114 133 122 125 128 C121 142 121 160 125 176 Z',
  crown: 'M70 104 C56 100 50 84 58 72 C56 56 70 44 86 46 C92 32 110 26 124 32 C138 24 160 32 162 48 C178 50 188 66 180 80 C188 94 178 110 162 108 C154 118 136 118 128 110 C118 118 98 118 92 110 C84 114 74 112 70 104 Z',
};

// ---------------------------------------------------------------------------------
// People. Simple figures with hair and no faces. Two views share one set of
// proportions: head r 13 (12 in profile), shoulders 32 wide, an adult's hair at y≈29
// and soles on the ground line. Limbs are ink: arms 5, legs 5.5. Hands are skin dots.

export type Hair = 'short' | 'bun' | 'long' | 'curly' | 'none';
export interface Person {
  /** One of skin1–skin4; rotate through a batch. */
  skin: string;
  hair: Hair;
  /** The hair's pencil; omit for ink-only hair over paper. */
  hairPencil?: string;
  /** The garment's pencil; omit for paper. */
  top?: string;
  /** What the torso wears. `coat` and `dress` reach the knee. */
  garment?: 'shirt' | 'coat' | 'dress';
  /** The legs' pencil (the picture's third, after skin and garment); omit for ink. */
  trousers?: string;
  /** With `trousers`: cover the thigh only. */
  shorts?: boolean;
  /** Profile only: 1 faces right (the default), -1 left. */
  face?: 1 | -1;
}
export interface FigureParts {
  /** Ink behind the body: legs, shoes, the hair behind the head, then the body's
   *  paper, which hides whatever the body stands in front of. */
  back: string;
  /** The pencils: hair behind, garment, skin, hair. */
  fill: string;
  /** Ink in front: the body's outline, the head, the hair, the arms and hands. */
  front: string;
}

/** A shoe at the ankle: ink over paper, 17 long, its toe pointing `dir` (1 right). */
export function shoe(a: Pt, dir: number, length = 17): string {
  if (!dir) return '';
  const [x, y] = a; const f = dir > 0 ? 1 : -1; const k = length / 17;
  const X = (dx: number) => x + dx * f * k;
  return path(d`M${X(-4)} ${y - 2} C${X(1)} ${y - 1} ${X(7)} ${y - 1} ${X(12)} ${y} C${X(16)} ${y + 1} ${X(16)} ${y + 6} ${X(12)} ${y + 6} L${X(-4)} ${y + 6} C${X(-6)} ${y + 6} ${X(-6)} ${y - 2} ${X(-4)} ${y - 2} Z`, { fill: 'paper', 'stroke-width': 2.2 });
}

const HAND_R = 4;
/** Trousers follow the leg to the ankle; shorts stop at the knee. */
const legWear = (leg: [Pt, Pt, Pt], shorts?: boolean) => shorts ? line(leg[0], leg[1]) : line(...leg);
const handFill = (p: Pt, skin: string) => circle(p[0], p[1], HAND_R, { fill: skin });
const handInk = (p: Pt) => circle(p[0], p[1], HAND_R, { fill: 'paper', 'stroke-width': 2.2 });

// --- Front view ----------------------------------------------------------------

export const FRONT = {
  head: 46, headR: 13, neckTop: 57, shoulder: 63, hem: 110, hip: 107, ankle: 167,
} as const;

/** Hair seen from the front, around a head at (x, y), r 13. `cap` sits over the head,
 *  `behind` falls behind it (long hair, a bun), `strands` are the ink hatching that
 *  draws hair without a pencil. */
function frontHair(x: number, y: number, style: Hair): { cap: string; behind: string; strands: string } {
  const none = { cap: '', behind: '', strands: '' };
  if (style === 'none') return none;
  const cap = style === 'curly'
    ? d`M${x - 14} ${y + 3} C${x - 19} ${y - 1} ${x - 18} ${y - 10} ${x - 12} ${y - 12} C${x - 12} ${y - 19} ${x - 4} ${y - 22} ${x + 1} ${y - 18} C${x + 6} ${y - 22} ${x + 14} ${y - 19} ${x + 13} ${y - 12} C${x + 18} ${y - 10} ${x + 19} ${y - 1} ${x + 14} ${y + 3} C${x + 12} ${y - 4} ${x + 7} ${y - 9} ${x + 1} ${y - 9} C${x - 5} ${y - 9} ${x - 11} ${y - 4} ${x - 14} ${y + 3} Z`
    : d`M${x - 13.6} ${y + 1} C${x - 15} ${y - 12} ${x - 6} ${y - 17.5} ${x + 1} ${y - 16.8} C${x + 10} ${y - 16} ${x + 15} ${y - 10} ${x + 13.6} ${y + 1} C${x + 12} ${y - 5} ${x + 8} ${y - 9.5} ${x + 3} ${y - 10} C${x + 1} ${y - 6} ${x - 4} ${y - 5} ${x - 8} ${y - 6} C${x - 11} ${y - 5} ${x - 13} ${y - 2} ${x - 13.6} ${y + 1} Z`;
  const strands = style === 'curly'
    ? d`M${x - 9} ${y - 12} C${x - 7} ${y - 15} ${x - 3} ${y - 15} ${x - 2} ${y - 12} M${x + 3} ${y - 13} C${x + 5} ${y - 16} ${x + 9} ${y - 15} ${x + 9} ${y - 12} M${x - 13} ${y - 4} C${x - 12} ${y - 7} ${x - 9} ${y - 8} ${x - 8} ${y - 6}`
    : d`M${x + 3} ${y - 15.5} C${x + 1} ${y - 13} ${x} ${y - 9} ${x + 3} ${y - 10} M${x - 3} ${y - 15} C${x - 7} ${y - 13} ${x - 9} ${y - 9} ${x - 10} ${y - 5} M${x + 8} ${y - 14} C${x + 11} ${y - 11} ${x + 12} ${y - 7} ${x + 12.5} ${y - 4}`;
  if (style === 'bun') return { cap, strands, behind: d`M${x - 6} ${y - 15} C${x - 10} ${y - 27} ${x + 10} ${y - 27} ${x + 6} ${y - 15} Z` };
  if (style === 'long') {
    return { cap, strands, behind: d`M${x - 14} ${y - 4} C${x - 18} ${y + 8} ${x - 18} ${y + 17} ${x - 19} ${y + 23} C${x - 9} ${y + 26} ${x + 9} ${y + 26} ${x + 19} ${y + 23} C${x + 18} ${y + 17} ${x + 18} ${y + 8} ${x + 14} ${y - 4} Z` };
  }
  return { cap, strands, behind: '' };
}

export interface FrontPose {
  /** elbow, wrist — the viewer's left arm, then the right. */
  left?: [Pt, Pt];
  right?: [Pt, Pt];
  /** knee, ankle. Straight legs by default. */
  leftLeg?: [Pt, Pt];
  rightLeg?: [Pt, Pt];
  /** Shift the default body (sitting lowers it). Arm and leg points given here are
   *  absolute and do not move with it (LESSONS, 2026-12-21). */
  dy?: number;
  /** Draw a skin dot for a hand that holds something. */
  hands?: { left?: boolean; right?: boolean };
  /** Sleeves to the elbow (`short`) or the wrist (`long`, the default). */
  sleeves?: 'short' | 'long';
}

function frontTorso(x: number, y0: number, garment: Person['garment']): string {
  const s = y0 + FRONT.shoulder;
  const hem = garment === 'coat' ? y0 + 146 : garment === 'dress' ? y0 + 140 : y0 + FRONT.hem;
  const half = garment === 'dress' ? 22 : garment === 'coat' ? 18 : 14;
  const waist = garment === 'dress' ? 12 : 13;
  return d`M${x - 6} ${s - 1} C${x - 3} ${s + 2} ${x + 3} ${s + 2} ${x + 6} ${s - 1} C${x + 11} ${s - 1} ${x + 16} ${s + 1} ${x + 16} ${s + 7} C${x + 15} ${s + 18} ${x + waist} ${s + 26} ${x + waist} ${s + 33} L${x + half} ${hem - 2} C${x + half - 8} ${hem + 2} ${x - half + 8} ${hem + 2} ${x - half} ${hem - 2} L${x - waist} ${s + 33} C${x - waist} ${s + 26} ${x - 15} ${s + 18} ${x - 16} ${s + 7} C${x - 16} ${s + 1} ${x - 11} ${s - 1} ${x - 6} ${s - 1} Z`;
}

/** A person facing us, centred at x, standing on the ground line. */
export function person(x: number, who: Person, pose: FrontPose = {}): FigureParts {
  const y0 = pose.dy ?? 0;
  const hy = y0 + FRONT.head; const r = FRONT.headR;
  const torso = frontTorso(x, y0, who.garment);
  const hair = frontHair(x, hy, who.hair);
  const sh = y0 + FRONT.shoulder + 5;
  const lArm: [Pt, Pt, Pt] = [[x - 13.5, sh], ...(pose.left ?? [[x - 21, y0 + 88], [x - 23, y0 + 108]] as [Pt, Pt])];
  const rArm: [Pt, Pt, Pt] = [[x + 13.5, sh], ...(pose.right ?? [[x + 21, y0 + 88], [x + 23, y0 + 108]] as [Pt, Pt])];
  const lLeg: [Pt, Pt, Pt] = [[x - 7, y0 + FRONT.hip], ...(pose.leftLeg ?? [[x - 7.5, y0 + 138], [x - 8, y0 + FRONT.ankle]] as [Pt, Pt])];
  const rLeg: [Pt, Pt, Pt] = [[x + 7, y0 + FRONT.hip], ...(pose.rightLeg ?? [[x + 7.5, y0 + 138], [x + 8, y0 + FRONT.ankle]] as [Pt, Pt])];
  const sleeve = (a: [Pt, Pt, Pt]) => pose.sleeves === 'short' ? line(a[0], a[1]) : line(...a);
  const hold = pose.hands ?? {};
  const back = [
    path(line(...lLeg), { 'stroke-width': 5.5 }), path(line(...rLeg), { 'stroke-width': 5.5 }),
    shoe(lLeg[2], -1, 14), shoe(rLeg[2], 1, 14),
    hair.behind ? path(hair.behind, { fill: who.hairPencil ? undefined : 'paper' }) : '',
    path(torso, { fill: 'paper' }), circle(x, hy, r, { fill: 'paper' }),
  ].join('');
  const fill = [
    who.trousers ? path(legWear(lLeg, who.shorts) + legWear(rLeg, who.shorts), { fill: 'none', stroke: who.trousers, 'stroke-width': 10 }) : '',
    hair.behind && who.hairPencil ? path(hair.behind, { fill: who.hairPencil }) : '',
    who.top ? path(sleeve(lArm) + sleeve(rArm), { fill: 'none', stroke: who.top, 'stroke-width': 10 }) : '',
    who.top ? path(torso, { fill: who.top }) : '',
    rect(x - 4.5, y0 + FRONT.neckTop - 2, 9, 8, { fill: who.skin }),
    circle(x, hy, r, { fill: who.skin }),
    hair.cap && who.hairPencil ? path(hair.cap, { fill: who.hairPencil }) : '',
    hold.left ? handFill(lArm[2], who.skin) : '', hold.right ? handFill(rArm[2], who.skin) : '',
  ].join('');
  const front = [
    path(d`M${x - 4.5} ${y0 + FRONT.neckTop} V${y0 + FRONT.shoulder} M${x + 4.5} ${y0 + FRONT.neckTop} V${y0 + FRONT.shoulder}`),
    path(torso),
    circle(x, hy, r),
    hair.cap ? path(hair.cap, { fill: who.hairPencil ? undefined : 'paper' }) : '',
    hair.cap && !who.hairPencil ? path(hair.strands, { 'stroke-width': 1.4 }) : '',
    path(line(...lArm), { 'stroke-width': 5 }), path(line(...rArm), { 'stroke-width': 5 }),
    hold.left ? handInk(lArm[2]) : '', hold.right ? handInk(rArm[2]) : '',
  ].join('');
  return { back, fill, front };
}

// --- Profile -------------------------------------------------------------------

export const HEAD_R = 12;
export interface Joints {
  head: Pt;
  neck: Pt;
  hip: Pt;
  /** shoulder, elbow, wrist — the arm behind the body, then the one in front. */
  farArm: [Pt, Pt, Pt];
  nearArm: [Pt, Pt, Pt];
  /** hip, knee, ankle. */
  farLeg: [Pt, Pt, Pt];
  nearLeg: [Pt, Pt, Pt];
  /** Shoe direction per foot (defaults to the facing); 0 draws no shoe. */
  farFoot?: number;
  nearFoot?: number;
  /** Hide a hand that holds something drawn over it. */
  hands?: { far?: boolean; near?: boolean };
  /** Tilt the head, in degrees clockwise on screen: a figure facing right looks down
   *  at a positive tilt (lesen) and up at a negative one (trinken). */
  tilt?: number;
}

/** The torso in profile, a closed shape around the spine: 24 wide at the shoulder. */
function sideTorso(j: Joints, garment: Person['garment']): string {
  const u = unit(sub(j.hip, j.neck));
  const w = perp(u);
  const sh = add(j.neck, mul(u, 2));
  const l1 = add(sh, mul(w, 12)); const r1 = add(sh, mul(w, -12));
  const long = garment === 'coat' || garment === 'dress';
  const hemC = add(j.hip, mul(u, long ? 32 : 2));
  const half = garment === 'dress' ? 17 : long ? 13.5 : 10.5;
  const l2 = add(hemC, mul(w, half)); const r2 = add(hemC, mul(w, -half));
  const up = mul(u, -5); const dn = mul(u, 3);
  return `M${P2(l1)} C${P2(add(l1, up))} ${P2(add(r1, up))} ${P2(r1)} L${P2(r2)} C${P2(add(r2, dn))} ${P2(add(l2, dn))} ${P2(l2)} Z`;
}

export function sideHair(h: Pt, style: Hair, face: 1 | -1): { cap: string; behind: string } {
  if (style === 'none') return { cap: '', behind: '' };
  const k = HEAD_R / 11; const [x, y] = h;
  const X = (dx: number) => x + dx * face * k;
  const Y = (dy: number) => y + dy * k;
  const cap = d`M${X(9.5)} ${Y(-4)} C${X(9)} ${Y(-15)} ${X(-9)} ${Y(-16)} ${X(-11.5)} ${Y(-3)} C${X(-12)} ${Y(3)} ${X(-10)} ${Y(8)} ${X(-6.5)} ${Y(9)} C${X(-6)} ${Y(3)} ${X(-3)} ${Y(-3)} ${X(1)} ${Y(-5)} C${X(4)} ${Y(-6)} ${X(7)} ${Y(-5)} ${X(9.5)} ${Y(-4)} Z`;
  if (style === 'short') return { cap, behind: '' };
  if (style === 'curly') {
    return { cap: d`M${X(10)} ${Y(-4)} C${X(13)} ${Y(-9)} ${X(8)} ${Y(-15)} ${X(4)} ${Y(-13)} C${X(2)} ${Y(-18)} ${X(-5)} ${Y(-18)} ${X(-6)} ${Y(-13)} C${X(-11)} ${Y(-15)} ${X(-15)} ${Y(-9)} ${X(-12)} ${Y(-4)} C${X(-16)} ${Y(0)} ${X(-14)} ${Y(7)} ${X(-9)} ${Y(8)} C${X(-7)} ${Y(2)} ${X(-3)} ${Y(-3)} ${X(1)} ${Y(-5)} C${X(4)} ${Y(-6)} ${X(7)} ${Y(-5)} ${X(10)} ${Y(-4)} Z`, behind: '' };
  }
  if (style === 'bun') return { cap, behind: d`M${X(-6)} ${Y(-10)} C${X(-9)} ${Y(-20)} ${X(-19)} ${Y(-16)} ${X(-16)} ${Y(-8)} C${X(-14)} ${Y(-4)} ${X(-9)} ${Y(-5)} ${X(-6)} ${Y(-10)} Z` };
  return { cap, behind: d`M${X(-6)} ${Y(-11)} C${X(-14)} ${Y(-10)} ${X(-15)} ${Y(6)} ${X(-14)} ${Y(20)} C${X(-10)} ${Y(22)} ${X(-5)} ${Y(21)} ${X(-2)} ${Y(18)} C${X(-4)} ${Y(8)} ${X(-3)} ${Y(-2)} ${X(-6)} ${Y(-11)} Z` };
}

/** A person in profile, posed by joints — for actions (gehen, laufen, trinken). */
export function figure(j: Joints, who: Person): FigureParts {
  const face = who.face ?? 1;
  const torso = sideTorso(j, who.garment);
  const hair = sideHair(j.head, who.hair, face);
  if (j.tilt) {
    const t = turn(j.head, j.tilt);
    hair.cap = hair.cap && mapPath(hair.cap, t);
    hair.behind = hair.behind && mapPath(hair.behind, t);
  }
  const neckTop = add(j.head, mul(unit(sub(j.neck, j.head)), HEAD_R - 1));
  const showFar = j.hands?.far !== false; const showNear = j.hands?.near !== false;
  const back = [
    path(line(...j.farArm), { 'stroke-width': 5 }),
    showFar ? handInk(j.farArm[2]) : '',
    path(line(...j.farLeg), { 'stroke-width': 5.5 }),
    shoe(j.farLeg[2], j.farFoot ?? face),
    hair.behind ? path(hair.behind, { fill: who.hairPencil ? undefined : 'paper' }) : '',
    path(torso, { fill: 'paper' }),
    circle(j.head[0], j.head[1], HEAD_R, { fill: 'paper' }),
  ].join('');
  const fill = [
    showFar ? handFill(j.farArm[2], who.skin) : '',
    who.trousers ? path(legWear(j.farLeg, who.shorts) + legWear(j.nearLeg, who.shorts), { fill: 'none', stroke: who.trousers, 'stroke-width': 10 }) : '',
    hair.behind && who.hairPencil ? path(hair.behind, { fill: who.hairPencil }) : '',
    who.top ? path(torso, { fill: who.top }) : '',
    circle(j.head[0], j.head[1], HEAD_R, { fill: who.skin }),
    hair.cap && who.hairPencil ? path(hair.cap, { fill: who.hairPencil }) : '',
    showNear ? handFill(j.nearArm[2], who.skin) : '',
  ].join('');
  const front = [
    path(line(neckTop, j.neck)),
    path(torso),
    circle(j.head[0], j.head[1], HEAD_R),
    hair.cap ? path(hair.cap, { fill: who.hairPencil ? undefined : 'paper' }) : '',
    path(line(...j.nearLeg), { 'stroke-width': 5.5 }),
    shoe(j.nearLeg[2], j.nearFoot ?? face),
    path(line(...j.nearArm), { 'stroke-width': 5 }),
    showNear ? handInk(j.nearArm[2]) : '',
  ].join('');
  return { back, fill, front };
}

/** Stack a figure's parts into its three layers. */
/** **Warp a part**: every point of its markup goes through f, and each element's radii
 *  and stroke width scale by k at its first point (never below the ink's 1.3, never above
 *  what they were). The board
 *  allows no scale transform, so the numbers themselves change. Strokes left at the
 *  pen's default keep it: one pen draws the whole picture. */
export function warp(markup: string, f: (p: Pt) => Pt, k: (p: Pt) => number): string {
  const num = (a: string, name: string) => Number((a.match(new RegExp(` ${name}="(-?[\\d.]+)"`)) ?? [])[1]);
  const put = (a: string, name: string, v: number) => a.replace(new RegExp(` ${name}="-?[\\d.]+"`), ` ${name}="${n(v)}"`);
  const width = (a: string, s: number) => a.replace(/ stroke-width="([\d.]+)"/, (_, w: string) => ` stroke-width="${n(Math.min(Number(w), Math.max(1.3, Number(w) * s)))}"`);
  return markup.replace(/<(path|circle|ellipse|rect)([^>]*)\/>/g, (_, tag: string, a: string) => {
    if (tag === 'path') {
      const first = (a.match(/ d="M(-?[\d.]+) (-?[\d.]+)/) ?? []).slice(1).map(Number) as Pt;
      a = width(a.replace(/ d="([^"]*)"/, (__, dd: string) => ` d="${mapPath(dd, f)}"`), k(first));
    } else if (tag === 'rect') {
      const p: Pt = [num(a, 'x'), num(a, 'y')]; const s2 = k(p); const [x, y] = f(p);
      a = width(put(put(put(put(a, 'x', x), 'y', y), 'width', num(a, 'width') * s2), 'height', num(a, 'height') * s2), s2);
    } else {
      const p: Pt = [num(a, 'cx'), num(a, 'cy')]; const s2 = k(p); const [cx, cy] = f(p);
      a = put(put(a, 'cx', cx), 'cy', cy);
      for (const r of ['r', 'rx', 'ry']) if (a.includes(` ${r}="`)) a = put(a, r, num(a, r) * s2);
      a = width(a, s2);
    }
    return `<${tag}${a}/>`;
  });
}
/** **A smaller part**: every point moves toward o by k. */
export const scaled = (k: number, o: Pt, markup: string) =>
  warp(markup, (p) => [o[0] + (p[0] - o[0]) * k, o[1] + (p[1] - o[1]) * k], () => k);
const warpParts = (fp: FigureParts, f: (p: Pt) => Pt, k: (p: Pt) => number): FigureParts =>
  ({ back: warp(fp.back, f, k), fill: warp(fp.fill, f, k), front: warp(fp.front, f, k) });

/** Heights on the grown-up figure (`person`) and where a child has them: the head stays
 *  large and the body and legs shorten, so a child reads as a child even alone. */
const CHILD_Y: Pt[] = [[0, 64], [33, 86], [59, 108], [63, 112], [107, 138], [138, 155], [167, 170], [176, 176], [200, 196]];
const childY = (y: number) => {
  for (let i = 1; i < CHILD_Y.length; i++) {
    const [a0, b0] = CHILD_Y[i - 1]; const [a1, b1] = CHILD_Y[i];
    if (y <= a1 || i === CHILD_Y.length - 1) return b0 + ((y - a0) * (b1 - b0)) / (a1 - a0);
  }
  return y;
};
/** **A child**, facing us at x: `person`'s figure with a child's proportions, about 90
 *  tall, or `size` times that (a child alone is drawn at 1.4). Poses are given as for a
 *  grown-up, in its coordinates. Points round to whole numbers, which keeps two or three
 *  figures inside the byte cap. */
export function child(x: number, who: Person, pose: FrontPose = {}, size = 1): FigureParts {
  const kx = (y: number) => (y < 60 ? 0.86 : 0.7);
  const f = ([px, py]: Pt): Pt => {
    const p: Pt = [x + (px - x) * kx(py), childY(py)];
    return [Math.round(x + (p[0] - x) * size), Math.round(GROUND_Y + (p[1] - GROUND_Y) * size)];
  };
  return warpParts(person(x, who, pose), f, ([, py]) => kx(py) * size);
}
/** A figure at k of its size, standing where it stood. */
export const smaller = (k: number, x: number, fp: FigureParts): FigureParts =>
  warpParts(fp, (p) => [x + (p[0] - x) * k, GROUND_Y + (p[1] - GROUND_Y) * k], () => k);

export const layers3 = (f: FigureParts, extra: { back?: string; fill?: string; front?: string } = {}) =>
  [pen(extra.back ?? '', f.back), pencil(f.fill, extra.fill ?? ''), pen(f.front, extra.front ?? '')];

// ---------------------------------------------------------------------------------
// The hand, for an object shown held: a fist seen from the side, knuckles up, the
// thumb over the grip. 26 wide and 20 tall; (x, y) is the middle of the grip.

export function hand(x: number, y: number, skin: string, face: 1 | -1 = 1): { mask: string; fill: string; ink: string } {
  const X = (dx: number) => x + dx * face;
  const fist = d`M${X(-13)} ${y - 4} C${X(-12)} ${y - 11} ${X(-4)} ${y - 12} ${X(2)} ${y - 11} C${X(8)} ${y - 11} ${X(13)} ${y - 8} ${X(13)} ${y - 2} C${X(13)} ${y + 5} ${X(9)} ${y + 9} ${X(2)} ${y + 9} C${X(-5)} ${y + 9} ${X(-11)} ${y + 6} ${X(-13)} ${y + 2} Z`;
  const cuff = d`M${X(-13)} ${y - 4} C${X(-18)} ${y - 4} ${X(-24)} ${y - 3} ${X(-28)} ${y - 2} M${X(-13)} ${y + 2} C${X(-18)} ${y + 3} ${X(-24)} ${y + 4} ${X(-28)} ${y + 5}`;
  const fingers = d`M${X(3)} ${y - 11} C${X(1)} ${y - 6} ${X(1)} ${y - 2} ${X(3)} ${y + 1} M${X(8)} ${y - 9} C${X(6)} ${y - 5} ${X(6)} ${y - 1} ${X(8)} ${y + 2}`;
  const thumb = d`M${X(-7)} ${y - 3} C${X(-2)} ${y - 5} ${X(5)} ${y - 4} ${X(8)} ${y - 1}`;
  return {
    mask: path(fist, { fill: 'paper', stroke: 'none' }),
    fill: path(fist, { fill: skin }),
    ink: path(fist) + path(cuff) + path(fingers, { 'stroke-width': 1.6 }) + path(thumb, { 'stroke-width': 1.8 }),
  };
}

// ---------------------------------------------------------------------------------
// Furniture that holds other things.

/** The hanger: its hook above y, shoulders 44 wide. Clothes hang from y. */
export function hanger(cx: number, y = 38): string {
  return path(d`M${cx} ${y} V${y - 9} C${cx} ${y - 19} ${cx + 12} ${y - 19} ${cx + 12} ${y - 11}`)
    + path(d`M${cx} ${y} L${cx - 22} ${y + 14} M${cx} ${y} L${cx + 22} ${y + 14}`);
}

/** The table, side elevation: a top 8 thick at `top`, legs to the ground line. */
export function table(x0: number, x1: number, top = 120, wood: string = P.camel): { fill: string; ink: string } {
  const leg = (x: number) => rect(x - 3, top + 8, 6, GROUND_Y - top - 9);
  return {
    fill: rect(x0, top, x1 - x0, 8, { fill: wood }) + rect(x0 + 6, top + 8, 6, GROUND_Y - top - 9, { fill: wood }) + rect(x1 - 12, top + 8, 6, GROUND_Y - top - 9, { fill: wood }),
    ink: rect(x0, top, x1 - x0, 8, { rx: 1.5 }) + leg(x0 + 9) + leg(x1 - 9),
  };
}

/** The counter (Theke, Arbeitsplatte): a top 8 thick at `top` over a closed front that
 *  hides whatever stands behind it. `front` colours the front; omit it for paper. */
export function counter(x0: number, x1: number, top = 120, wood: string = P.camel, front?: string): { mask: string; fill: string; ink: string } {
  const h = GROUND_Y - top - 8;
  return {
    mask: rect(x0 + 3, top + 8, x1 - x0 - 6, h, { fill: 'paper', stroke: 'none' }),
    fill: rect(x0, top, x1 - x0, 8, { fill: wood }) + (front ? rect(x0 + 3, top + 8, x1 - x0 - 6, h, { fill: front }) : ''),
    ink: rect(x0 + 3, top + 8, x1 - x0 - 6, h) + rect(x0, top, x1 - x0, 8, { rx: 1.5 }),
  };
}

/** The wall shelf: a board 7 thick at y on two brackets. Things stand on y. */
export function shelf(x0: number, x1: number, y: number, wood: string = P.camel): { fill: string; ink: string } {
  const bracket = (x: number) => d`M${x} ${y + 7} L${x} ${y + 21} L${x + 12} ${y + 7}`;
  return {
    fill: rect(x0, y, x1 - x0, 7, { fill: wood }),
    ink: rect(x0, y, x1 - x0, 7, { rx: 1.5 }) + path(bracket(x0 + 10) + bracket(x1 - 22), { 'stroke-width': 2.2 }),
  };
}

/** Steam: three rising S-curves over a hot thing, centred at x, from y upwards. */
export function steam(x: number, y: number, spread = 13): string {
  return [-spread, 0, spread].map((dx, i) => {
    const sx = x + dx; const top = y - (i === 1 ? 32 : 26);
    return path(d`M${sx} ${y} C${sx - 7} ${y - 9} ${sx + 7} ${y - 15} ${sx} ${top}`);
  }).join('');
}

/** A drop of water: a teardrop 12 tall at scale 1. */
export function drop(x: number, y: number, s = 1, a: Attrs = {}): string {
  return path(d`M${x} ${y} C${x + 4 * s} ${y + 6 * s} ${x + 5 * s} ${y + 10 * s} ${x} ${y + 12 * s} C${x - 5 * s} ${y + 10 * s} ${x - 4 * s} ${y + 6 * s} ${x} ${y} Z`, a);
}

/** Motion: three speed lines trailing behind a moving thing, ending at x. */
export function speed(x: number, y: number, lens: [number, number, number] = [30, 36, 24]): string {
  return path(d`M${x - lens[0]} ${y} H${x} M${x - lens[1] - 8} ${y + 18} H${x - 6} M${x - lens[2]} ${y + 36} H${x - 2}`, { 'stroke-width': 2.2 });
}

// ---------------------------------------------------------------------------------
// The table top: what food sits on. Seen from the front and a little above.

/** A plate, rim ellipse centred at (cx, cy), rx wide: paper, with the far inner rim.
 *  Ink only; things on the plate sit at about cy - rx/10. */
export function plate(cx: number, cy: number, rx: number): string {
  const ry = rx * 0.24; const ix = rx * 0.74; const iy = ry * 0.62;
  return ellipse(cx, cy, rx, ry, { fill: 'paper' })
    + path(d`M${cx - ix} ${cy + 1} C${cx - ix} ${cy - iy} ${cx + ix} ${cy - iy} ${cx + ix} ${cy + 1}`, { 'stroke-width': 1.6 });
}

/** A bowl: its rim an ellipse at (cx, top), rx wide, h deep. `body` is the outside
 *  below the rim (fill it with a pencil), `rim` the opening, where the contents show. */
export function bowl(cx: number, top: number, rx: number, h: number): { body: string; rim: string; foot: string } {
  const ry = rx * 0.22;
  return {
    body: d`M${cx - rx} ${top} C${cx - rx} ${top + h * 0.75} ${cx - rx * 0.55} ${top + h} ${cx} ${top + h} C${cx + rx * 0.55} ${top + h} ${cx + rx} ${top + h * 0.75} ${cx + rx} ${top} C${cx + rx * 0.6} ${top + ry * 1.3} ${cx - rx * 0.6} ${top + ry * 1.3} ${cx - rx} ${top} Z`,
    rim: d`M${cx - rx} ${top} C${cx - rx} ${top - ry * 1.3} ${cx + rx} ${top - ry * 1.3} ${cx + rx} ${top} C${cx + rx} ${top + ry * 1.3} ${cx - rx} ${top + ry * 1.3} ${cx - rx} ${top} Z`,
    foot: d`M${cx - rx * 0.36} ${top + h - 2} L${cx - rx * 0.4} ${top + h + 6} L${cx + rx * 0.4} ${top + h + 6} L${cx + rx * 0.36} ${top + h - 2}`,
  };
}

/** A wooden board (Brettchen) lying on the table: top face at y, 10 deep, a handle
 *  with a hole at the right. */
export function board(x0: number, x1: number, y: number, h = 22, wood: string = P.camel): { fill: string; ink: string } {
  const face = roundRect(x0, y, x1 - x0, h, 8);
  return {
    fill: path(face, { fill: wood }),
    ink: path(face) + path(d`M${x0 + 6} ${y + h} V${y + h + 6} C${x0 + 6} ${y + h + 8} ${x0 + 8} ${y + h + 9} ${x0 + 12} ${y + h + 9} H${x1 - 12} C${x1 - 8} ${y + h + 9} ${x1 - 6} ${y + h + 8} ${x1 - 6} ${y + h + 6} V${y + h}`)
      + circle(x1 - 14, y + h / 2, 3.5),
  };
}

/** A table knife lying at angle deg (0 points right), its handle's end at (x, y),
 *  len long. `handle` colours the handle; the blade is graphite. */
export function knife(x: number, y: number, len: number, deg = 0, handle: string = P.brown): { fill: string; ink: string; mask: string } {
  const hl = len * 0.42; const t = turn([x, y], deg);
  const H = mapPath(d`M${x} ${y - 4} L${x + hl} ${y - 4} L${x + hl} ${y + 4} L${x} ${y + 4} C${x - 3} ${y + 4} ${x - 3} ${y - 4} ${x} ${y - 4} Z`, t);
  const B = mapPath(d`M${x + hl} ${y - 3} L${x + len - 12} ${y - 4.5} C${x + len - 4} ${y - 4.5} ${x + len} ${y - 2} ${x + len} ${y + 1} C${x + len - 8} ${y + 3} ${x + len * 0.7} ${y + 3.5} ${x + hl} ${y + 3.5} Z`, t);
  return {
    fill: path(H, { fill: handle }) + path(B, { fill: P.graphite }),
    ink: path(H) + path(B),
    /** Paper under the knife, for an ink layer, where it lies across something. */
    mask: path(`${H} ${B}`, { fill: 'paper' }),
  };
}

/** A highlight on a round thing: a paper lens, no outline, for an ink layer. */
export function gleam(x0: number, y0: number, x1: number, y1: number, w = 4): string {
  const mx = (x0 + x1) / 2 + w; const my = (y0 + y1) / 2;
  return path(d`M${x0} ${y0} C${mx} ${my - 4} ${mx} ${my + 4} ${x1} ${y1} C${mx - w * 1.6} ${my + 2} ${mx - w * 1.6} ${my - 2} ${x0} ${y0} Z`, { fill: 'paper', stroke: 'none' });
}

/** Place a part drawn about the origin: turn it by deg (clockwise on screen), then move
 *  it to c. For parts drawn once and laid at several angles (carrots, pods, pasta). */
export const place = (c: Pt, deg = 0, flip = false) => (p: Pt): Pt => {
  const a = (deg * Math.PI) / 180; const x = flip ? -p[0] : p[0];
  return [c[0] + x * Math.cos(a) - p[1] * Math.sin(a), c[1] + x * Math.sin(a) + p[1] * Math.cos(a)];
};

// ---------------------------------------------------------------------------------
// Round things seen a little from above: cylinders (a cake, a tin, a drum) are two
// ellipses and the arcs between them.

/** The point at angle a (degrees, clockwise on screen from three o'clock) on an ellipse. */
export const onEllipse = (cx: number, cy: number, rx: number, ry: number, a: number): Pt =>
  [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)];

/** An elliptical arc from angle a0 to a1 as cubic segments, continuing a path that
 *  already stands at the arc's start (onEllipse(…, a0)). a1 < a0 runs anticlockwise. */
export function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): string {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90));
  const da = ((a1 - a0) / n) * (Math.PI / 180); const k = (4 / 3) * Math.tan(da / 4);
  let s = '';
  for (let i = 0; i < n; i++) {
    const t0 = (a0 * Math.PI) / 180 + i * da; const t1 = t0 + da;
    const x0 = cx + rx * Math.cos(t0); const y0 = cy + ry * Math.sin(t0);
    const x1 = cx + rx * Math.cos(t1); const y1 = cy + ry * Math.sin(t1);
    s += d` C${x0 - k * rx * Math.sin(t0)} ${y0 + k * ry * Math.cos(t0)} ${x1 + k * rx * Math.sin(t1)} ${y1 - k * ry * Math.cos(t1)} ${x1} ${y1}`;
  }
  return s;
}

/** A tumbler (Wasserglas): rim at (cx, top) rt wide, base at bot rb wide. `level(y)`
 *  is the liquid from the surface at y down (a pencil shape), `surface(y)` its ink. */
export function tumbler(cx: number, top: number, bot: number, rt: number, rb: number) {
  const xl = (y: number) => cx - (rt + ((rb - rt) * (y - top)) / (bot - top));
  const xr = (y: number) => 2 * cx - xl(y);
  const by = rb * 0.29;
  const base = d`L${xl(bot)} ${bot} C${xl(bot)} ${bot + by} ${xr(bot)} ${bot + by} ${xr(bot)} ${bot}`;
  const sides = d`M${cx - rt} ${top} ` + base + d` L${cx + rt} ${top}`;
  const level = (y: number) => {
    const e = (xr(y) - xl(y)) * 0.15;
    return d`M${xl(y)} ${y} ` + base + d` L${xr(y)} ${y} C${xr(y)} ${y - e} ${xl(y)} ${y - e} ${xl(y)} ${y} Z`;
  };
  const surface = (y: number, a: Record<string, string | number> = { 'stroke-width': 1.8 }) =>
    ellipse(cx, y, (xr(y) - xl(y)) / 2, (xr(y) - xl(y)) * 0.11, a);
  return {
    xl, xr, level, surface,
    /** The whole glass as one closed shape, for a paper mask. */
    outline: sides + d` C${cx + rt} ${top - rt * 0.29} ${cx - rt} ${top - rt * 0.29} ${cx - rt} ${top} Z`,
    ink: path(sides) + ellipse(cx, top, rt, rt * 0.22),
  };
}

/** A cup on its saucer, a little from above: rim at (cx, top), rx wide. The saucer is
 *  a pencil shape and its ink; the cup's body masks it. */
export function cup(cx: number, top: number, rx: number) {
  const h = rx * 1.7; const bot = top + h; const sx = rx * 1.58; const sy = rx * 0.27; const st = bot + 3;
  const body = d`M${cx - rx} ${top} C${cx - rx} ${top + h * 0.78} ${cx - rx * 0.62} ${bot} ${cx} ${bot} C${cx + rx * 0.62} ${bot} ${cx + rx} ${top + h * 0.78} ${cx + rx} ${top}`;
  return {
    body: body + ' Z',
    saucer: (fill: string) => ellipse(cx, st + sy * 0.5, sx, sy, { fill }),
    ink: path(d`M${cx - sx} ${st} C${cx - sx} ${st - sy * 0.6} ${cx - sx * 0.55} ${st - sy * 0.9} ${cx - rx * 0.66} ${st - sy} M${cx + rx * 0.66} ${st - sy} C${cx + sx * 0.55} ${st - sy * 0.9} ${cx + sx} ${st - sy * 0.6} ${cx + sx} ${st} M${cx - sx} ${st} C${cx - sx * 0.94} ${st + sy * 1.5} ${cx + sx * 0.94} ${st + sy * 1.5} ${cx + sx} ${st}`)
      + path(body) + ellipse(cx, top, rx, rx * 0.24)
      + path(d`M${cx + rx * 0.98} ${top + h * 0.18} C${cx + rx * 1.7} ${top + h * 0.15} ${cx + rx * 1.7} ${top + h * 0.72} ${cx + rx * 0.8} ${top + h * 0.7} M${cx + rx * 0.96} ${top + h * 0.31} C${cx + rx * 1.38} ${top + h * 0.3} ${cx + rx * 1.38} ${top + h * 0.57} ${cx + rx * 0.86} ${top + h * 0.56}`),
    /** What the cup holds, inside the rim. */
    contents: (fill: string) => ellipse(cx, top + rx * 0.06, rx * 0.88, rx * 0.17, { fill }),
    contentsInk: ellipse(cx, top + rx * 0.06, rx * 0.88, rx * 0.17, { 'stroke-width': 1.6 }),
    bottom: st + sy * 1.2,
  };
}

/** Move whole layers: each stays a top-level layer, its content translated inside it. */
export const shift = (dx: number, dy: number, ...layers: string[]) =>
  layers.map((l) => (l.startsWith('<g>') ? `<g>${at(dx, dy, l.slice(3, -4))}</g>` : l));

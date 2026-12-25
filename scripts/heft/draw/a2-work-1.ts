// A2 work 1: jobs, the occasions of working life, the school, and a handful of verbs
// and states around them. A job is a person facing us, big, running off the lower edge,
// with the one or two things everybody knows them by; a verb is the hands and the thing.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, roundRect,
  mapPath, turn, speed, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const paper = (dd: string, w?: number) => path(dd, { fill: 'paper', 'stroke-width': w });
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });

// ------------------------------------------------------------------------------------
// The big person: a head, and shoulders that run off the lower edge.

interface Who { skin: string; hair?: 'short' | 'long' | 'bun' | 'curly' | 'none'; hp?: string; top?: string }

function hairOf(x: number, y: number, r: number, style: Who['hair']) {
  const k = r / 13;
  const X = (v: number) => x + v * k; const Y = (v: number) => y + v * k;
  const cap = style === 'curly'
    ? d`M${X(-14)} ${Y(3)} C${X(-19)} ${Y(-1)} ${X(-18)} ${Y(-10)} ${X(-12)} ${Y(-12)} C${X(-12)} ${Y(-19)} ${X(-4)} ${Y(-22)} ${X(1)} ${Y(-18)} C${X(6)} ${Y(-22)} ${X(14)} ${Y(-19)} ${X(13)} ${Y(-12)} C${X(18)} ${Y(-10)} ${X(19)} ${Y(-1)} ${X(14)} ${Y(3)} C${X(12)} ${Y(-4)} ${X(7)} ${Y(-9)} ${X(1)} ${Y(-9)} C${X(-5)} ${Y(-9)} ${X(-11)} ${Y(-4)} ${X(-14)} ${Y(3)} Z`
    : d`M${X(-13.6)} ${Y(1)} C${X(-15)} ${Y(-12)} ${X(-6)} ${Y(-17.5)} ${X(1)} ${Y(-16.8)} C${X(10)} ${Y(-16)} ${X(15)} ${Y(-10)} ${X(13.6)} ${Y(1)} C${X(12)} ${Y(-5)} ${X(8)} ${Y(-9.5)} ${X(3)} ${Y(-10)} C${X(1)} ${Y(-6)} ${X(-4)} ${Y(-5)} ${X(-8)} ${Y(-6)} C${X(-11)} ${Y(-5)} ${X(-13)} ${Y(-2)} ${X(-13.6)} ${Y(1)} Z`;
  const behind = style === 'long'
    ? d`M${X(-13)} ${Y(-5)} C${X(-18)} ${Y(6)} ${X(-15)} ${Y(16)} ${X(-19)} ${Y(22)} C${X(-8)} ${Y(26)} ${X(8)} ${Y(26)} ${X(19)} ${Y(22)} C${X(15)} ${Y(16)} ${X(18)} ${Y(6)} ${X(13)} ${Y(-5)} Z`
    : style === 'bun' ? d`M${X(-7)} ${Y(-14)} C${X(-12)} ${Y(-28)} ${X(12)} ${Y(-28)} ${X(7)} ${Y(-14)} Z` : '';
  return { cap: style === 'none' ? '' : cap, behind };
}

/** Head at (x, hy) with radius r; shoulders `half` wide each side, down to `bottom`. */
function big(x: number, hy: number, who: Who, r = 22, half = 42, bottom = 192) {
  const n0 = hy + r - 3; const s = hy + r + 8;
  const torso = d`M${x - 8} ${s - 1} C${x - 4} ${s + 4} ${x + 4} ${s + 4} ${x + 8} ${s - 1} C${x + half * 0.7} ${s} ${x + half} ${s + 8} ${x + half} ${s + 26} L${x + half - 2} ${bottom} L${x - half + 2} ${bottom} L${x - half} ${s + 26} C${x - half} ${s + 8} ${x - half * 0.7} ${s} ${x - 8} ${s - 1} Z`;
  const hair = hairOf(x, hy, r, who.hair ?? 'short');
  const neck = d`M${x - 8} ${n0} L${x + 8} ${n0} L${x + 8} ${s} C${x + 4} ${s + 5} ${x - 4} ${s + 5} ${x - 8} ${s} Z`;
  return {
    s, torso,
    back: (hair.behind ? paper(hair.behind) : '') + path(torso, { fill: 'paper', stroke: 'none' }),
    fill: (hair.behind && who.hp ? path(hair.behind, { fill: who.hp }) : '') + (who.top ? path(torso, { fill: who.top }) : '')
      + path(neck, { fill: who.skin }) + circle(x, hy, r, { fill: who.skin }) + (hair.cap && who.hp ? path(hair.cap, { fill: who.hp }) : ''),
    front: path(torso) + thin(d`M${x - 8} ${n0} V${s} M${x + 8} ${n0} V${s}`, 2.6) + circle(x, hy, r)
      + (hair.cap ? path(hair.cap, who.hp ? {} : { fill: 'paper' }) : ''),
  };
}

/** A sleeve: shoulder, elbow, wrist as one closed shape, w0 wide at the shoulder and
 *  w1 at the cuff. The inside of the elbow is mitred and the outside rounded, so a
 *  bent arm never crosses itself. */
function tube([a, b, e]: Pt[], w0: number, w1: number): string {
  const unit = (p: Pt, q: Pt): Pt => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const u = unit(a, b); const v = unit(b, e);
  const turnSign = Math.sign(u[0] * v[1] - u[1] * v[0]) || 1;
  const off = (p: Pt, dir: Pt, w: number, side: number): Pt => [p[0] - dir[1] * side * w / 2, p[1] + dir[0] * side * w / 2];
  const wm = (w0 + w1) / 2;
  const side = (sg: number) => {
    const a0 = off(a, u, w0, sg); const b1 = off(b, u, wm, sg); const b2 = off(b, v, wm, sg); const c = off(e, v, w1, sg);
    const den = (b1[0] - a0[0]) * (c[1] - b2[1]) - (b1[1] - a0[1]) * (c[0] - b2[0]);
    const t = den ? ((b2[0] - a0[0]) * (c[1] - b2[1]) - (b2[1] - a0[1]) * (c[0] - b2[0])) / den : 1;
    const x: Pt = [a0[0] + (b1[0] - a0[0]) * t, a0[1] + (b1[1] - a0[1]) * t];
    const inner = sg === turnSign;
    return inner ? { a0, b1: x, b2: x, c, inner } : { a0, b1, b2, c, inner };
  };
  const L = side(1); const R = side(-1);
  const bend = (s: ReturnType<typeof side>, from: Pt, to: Pt) => s.inner ? d` L${from[0]} ${from[1]}`
    : d` L${from[0]} ${from[1]} Q${from[0] + to[0] - b[0]} ${from[1] + to[1] - b[1]} ${to[0]} ${to[1]}`;
  return d`M${L.a0[0]} ${L.a0[1]}` + bend(L, L.b1, L.b2)
    + d` L${L.c[0]} ${L.c[1]} Q${e[0] + v[0] * 4} ${e[1] + v[1] * 4} ${R.c[0]} ${R.c[1]}`
    + bend(R, R.b2, R.b1)
    + d` L${R.a0[0]} ${R.a0[1]} C${R.a0[0] - u[0] * w0 * 0.6} ${R.a0[1] - u[1] * w0 * 0.6} ${L.a0[0] - u[0] * w0 * 0.6} ${L.a0[1] - u[1] * w0 * 0.6} ${L.a0[0]} ${L.a0[1]} Z`;
}
/** A fist: skin circle with a thumb crease. */
const fist = (x: number, y: number, skin: string, r = 9) => ({
  mask: circle(x, y, r, { fill: 'paper', stroke: 'none' }),
  fill: circle(x, y, r, { fill: skin }),
  ink: circle(x, y, r) + thin(d`M${x - r * 0.7} ${y - r * 0.15} C${x - r * 0.2} ${y - r * 0.55} ${x + r * 0.45} ${y - r * 0.45} ${x + r * 0.6} ${y}`),
});
/** A handheld microphone, its ball at (x, y), the handle running toward deg. */
function mic(x: number, y: number, deg: number, ball: string = P.graphite) {
  const t = turn([x, y], deg);
  const stem = mapPath(d`M${x + 9} ${y - 5} L${x + 34} ${y - 3} L${x + 34} ${y + 3} L${x + 9} ${y + 5} Z`, t);
  return {
    mask: paper(stem) + circle(x, y, 11, { fill: 'paper' }),
    fill: circle(x, y, 11, { fill: ball }),
    ink: path(stem) + circle(x, y, 11) + thin(mapPath(d`M${x - 8} ${y - 6} L${x + 4} ${y + 9} M${x - 4} ${y - 10} L${x + 9} ${y + 5} M${x - 8} ${y + 6} L${x + 6} ${y - 9}`, t), 1.3),
  };
}

// ====================================================================================
// Jobs.

{
  // The pilot: peaked cap with its wings, dark jacket with shoulder stripes and tie,
  // an airliner climbing behind.
  const x = 92; const b = big(x, 74, { skin: P.skin2, hair: 'short', top: P.graphite }, 23, 48);
  const CAP = d`M${x - 29} 56 C${x - 36} 36 ${x - 20} 26 ${x} 26 C${x + 20} 26 ${x + 36} 36 ${x + 29} 56 Z`;
  const BAND = d`M${x - 27} 50 H${x + 27} L${x + 26} 61 H${x - 26} Z`;
  const VISOR = d`M${x - 26} 61 C${x - 10} 58 ${x + 10} 58 ${x + 26} 61 C${x + 18} 70 ${x - 18} 70 ${x - 26} 61 Z`;
  const EPL = d`M${x - 43} 112 L${x - 18} 102 L${x - 14} 111 L${x - 39} 122 Z`;
  const EPR = d`M${x + 43} 112 L${x + 18} 102 L${x + 14} 111 L${x + 39} 122 Z`;
  const PLANE = 'M148 74 C148 70 152 68 157 66 L177 58 L170 30 L180 27 L197 50 L212 44 C221 41 228 42 228 46 C229 50 224 54 216 57 L201 63 L196 93 L187 96 L184 70 L166 77 L164 86 L158 88 L156 78 C151 79 148 77 148 74 Z';
  draw('der Pilot', picture(
    pen(paper(PLANE)), pencil(path(PLANE, { fill: P.sky })), pen(path(PLANE), b.back),
    pencil(b.fill, path(BAND, { fill: P.graphite }), path(VISOR, { fill: P.graphite })),
    pen(b.front, paper(`${d`M${x - 14} ${b.s} L${x} ${b.s + 22} L${x + 14} ${b.s} C${x + 6} ${b.s + 6} ${x - 6} ${b.s + 6} ${x - 14} ${b.s} Z`}`),
      path(d`M${x - 4} ${b.s + 6} H${x + 4} L${x + 7} ${b.s + 40} L${x} ${b.s + 48} L${x - 7} ${b.s + 40} Z`),
      path(d`M${x - 14} ${b.s} L${x - 20} ${b.s + 14} L${x} ${b.s + 50} L${x + 20} ${b.s + 14} L${x + 14} ${b.s} M${x} ${b.s + 50} V192`, { 'stroke-width': 1.8 }),
      paper(CAP), path(BAND), paper(VISOR), path(VISOR),
      paper(d`M${x - 16} 39 C${x - 10} 38 ${x - 6} 40 ${x - 4} 42 C${x - 3} 37 ${x + 3} 37 ${x + 4} 42 C${x + 6} 40 ${x + 10} 38 ${x + 16} 39 C${x + 12} 45 ${x + 6} 47 ${x} 47 C${x - 6} 47 ${x - 12} 45 ${x - 16} 39 Z`, 1.8),
      paper(EPL), paper(EPR),
      path(d`M${x - 36} 110 L${x - 32} 119 M${x - 30} 108 L${x - 26} 116 M${x - 24} 105 L${x - 21} 114 M${x + 36} 110 L${x + 32} 119 M${x + 30} 108 L${x + 26} 116 M${x + 24} 105 L${x + 21} 114`, { 'stroke-width': 2.2 }),
      circle(x + 26, 140, 2, { 'stroke-width': 1.8 })),
  ));
}

{
  // The building worker: hard hat, high-visibility vest with its bands, a shovel in
  // the fist, a half-built brick wall behind.
  const x = 96; const b = big(x, 68, { skin: P.skin3, hair: 'none', top: P.ochre }, 23, 46);
  const HAT = d`M${x - 27} 62 C${x - 27} 36 ${x - 14} 32 ${x} 32 C${x + 14} 32 ${x + 27} 36 ${x + 27} 62 Z`;
  const BRIM = roundRect(x - 33, 58, 66, 9, 4);
  const WALL = 'M148 192 V120 H178 V100 H208 V120 H228 V192 Z';
  const SHIRTL = d`M${x - 12} ${b.s} L${x} ${b.s + 26} L${x + 12} ${b.s}`;
  const BLADE = 'M164 32 H198 L196 62 C194 74 188 80 181 82 C174 80 168 74 166 62 Z';
  const h = fist(181, 138, P.skin3, 11);
  const ARM = tube([[x + 36, b.s + 12], [152, 160], [178, 140]], 24, 16);
  draw('der Arbeiter', picture(
    pen(paper(WALL)), pencil(path(WALL, { fill: P.brick })),
    pen(path(WALL), thin('M148 138 H228 M148 156 H228 M148 174 H228 M178 120 H208 M168 120 V138 M198 120 V138 M184 138 V156 M212 138 V156 M168 156 V174 M198 156 V174 M184 174 V192', 1.3), b.back),
    pencil(b.fill, path(HAT, { fill: P.ochre }), path(BRIM, { fill: P.ochre })),
    pen(b.front, path(SHIRTL, { fill: 'paper' }), path(d`M${x} ${b.s + 26} V192 M${x - 44} 154 H${x + 44} M${x - 44} 166 H${x + 44} M${x - 28} ${b.s + 4} V154 M${x + 28} ${b.s + 4} V154`, { 'stroke-width': 1.8 }),
      paper(HAT), paper(BRIM), thin(d`M${x - 7} 58 V34 M${x + 7} 58 V34`, 1.8),
      paper('M178 78 H184 V192 H178 Z'), paper(BLADE), thin('M181 48 V78', 1.8), paper(ARM), h.mask),
    pencil(path(ARM, { fill: P.ochre }), h.fill),
    pen(path(BLADE), path(ARM), h.ink),
  ));
}

{
  // The reporter: talking to us into a microphone, a press card round the neck, the
  // television camera with its lamp lit, looking on.
  const x = 150; const b = big(x, 62, { skin: P.skin1, hair: 'long', hp: P.brown, top: P.coral }, 22, 42);
  const m = mic(x - 14, 108, 62, P.brown);
  const h = fist(x - 2, 134, P.skin1, 11);
  const ARM = tube([[x + 32, b.s + 14], [x + 30, 166], [x + 4, 138]], 22, 15);
  const CAM = roundRect(16, 76, 54, 40, 6);
  const LENS = 'M70 84 L90 78 V112 L70 108 Z';
  draw('der Reporter', picture(
    pen(paper(CAM), paper(LENS), thin('M42 116 V130 M42 130 L20 190 M42 130 L64 190 M42 130 V190', 2.6), rect(34, 122, 16, 8, { fill: 'paper' })),
    pencil(path(LENS, { fill: P.brown }), circle(36, 96, 9, { fill: P.brown }), circle(30, 64, 9, { fill: P.coral })),
    pen(path(CAM), path(LENS), circle(30, 64, 9), thin('M30 73 V76 M16 56 L11 51 M30 50 V44 M44 56 L49 51', 2.2), circle(36, 96, 9), b.back),
    pencil(b.fill),
    pen(b.front, thin(d`M${x - 8} ${b.s + 2} L${x + 12} 146 M${x + 9} ${b.s + 2} L${x + 16} 146`, 1.8), paper(roundRect(x + 5, 146, 24, 30, 3)), thin(d`M${x + 10} 166 H${x + 24} M${x + 10} 171 H${x + 20}`), circle(x + 17, 155, 4, { 'stroke-width': 1.6 }),
      paper(ARM), m.mask, h.mask),
    pencil(path(ARM, { fill: P.coral }), m.fill, h.fill),
    pen(path(ARM), m.ink, h.ink),
  ));
}

{
  // The interview: a big microphone held in the clear between two faces turned to it;
  // the one asked answers, in a speech bubble.
  const head = (x: number, face: 1 | -1) => {
    const y = 90; const r = 20; const X = (v: number) => x + v * face;
    const skull = d`M${X(0)} ${y - r} C${X(12)} ${y - r} ${X(19)} ${y - 11} ${X(19)} ${y - 4} L${X(24)} ${y + 4} L${X(19)} ${y + 6} C${X(18)} ${y + 15} ${X(10)} ${y + r} ${X(0)} ${y + r} C${X(-12)} ${y + r} ${X(-r)} ${y + 11} ${X(-r)} ${y} C${X(-r)} ${y - 11} ${X(-12)} ${y - r} ${X(0)} ${y - r} Z`;
    const cap = d`M${X(17)} ${y - 9} C${X(14)} ${y - 27} ${X(-20)} ${y - 27} ${X(-22)} ${y - 4} C${X(-23)} ${y + 6} ${X(-19)} ${y + 13} ${X(-12)} ${y + 15} C${X(-11)} ${y + 6} ${X(-6)} ${y - 5} ${X(2)} ${y - 8} C${X(8)} ${y - 10} ${X(13)} ${y - 9} ${X(17)} ${y - 9} Z`;
    const torso = d`M${X(-7)} ${y + 24} C${X(12)} ${y + 24} ${X(23)} ${y + 34} ${X(23)} ${y + 54} L${X(23)} 192 L${X(-30)} 192 L${X(-30)} ${y + 54} C${X(-30)} ${y + 34} ${X(-22)} ${y + 24} ${X(-7)} ${y + 24} Z`;
    const neck = d`M${X(-8)} ${y + 17} L${X(6)} ${y + 18} L${X(7)} ${y + 26} L${X(-7)} ${y + 26} Z`;
    return { skull, cap, torso, neck };
  };
  const a = head(40, 1); const b = head(198, -1);
  const BUN = 'M26 76 C12 62 4 82 19 92 Z';
  const STEM = 'M108 102 L118 108 L99 148 L89 143 Z';
  const BUBBLE = 'M168 14 C192 14 208 24 208 37 C208 49 198 57 188 60 L193 68 L176 61 C173 62 171 62 168 62 C144 62 128 51 128 37 C128 24 144 14 168 14 Z';
  const h = fist(94, 140, P.skin3, 11);
  const ARM = tube([[36, 138], [58, 176], [88, 146]], 19, 14);
  draw('das Interview', picture(
    pen(paper(BUN), paper(a.torso), paper(b.torso), paper(a.neck), paper(b.neck), paper(a.skull), paper(b.skull)),
    pencil(path(BUN, { fill: P.brown }), path(a.torso, { fill: P.coral }), ...[a, b].map((p) => path(p.neck, { fill: P.skin3 }) + path(p.skull, { fill: P.skin3 }) + path(p.cap, { fill: P.brown }))),
    pen(path(BUN), ...[a, b].map((p) => path(p.torso) + path(p.neck) + path(p.skull) + path(p.cap)),
      paper(BUBBLE), ...[150, 168, 186].map((x) => circle(x, 38, 3.5) + circle(x, 38, 1.3)),
      paper(STEM), circle(120, 92, 18, { fill: 'paper' }), paper(ARM), h.mask),
    pencil(circle(120, 92, 18, { fill: P.brown }), path(ARM, { fill: P.coral }), h.fill),
    pen(path(STEM), circle(120, 92, 18), thin('M106 81 L131 106 M113 75 L137 99 M103 92 L120 109 M106 103 L131 78 M113 109 L137 85 M103 92 L120 75', 1.3), path(ARM), h.ink),
  ));
}

{
  // The job interview: across a desk, one reads the curriculum vitae with its photo;
  // the other sits upright in jacket and tie, hands folded.
  const a = big(54, 58, { skin: P.skin2, hair: 'curly', hp: P.brown, top: P.sky }, 19, 32, 130);
  const b = big(186, 58, { skin: P.skin2, hair: 'short', hp: P.brown }, 19, 32, 130);
  const DESK = 'M12 130 H228 V142 H12 Z';
  const CV = 'M80 68 L120 74 L112 130 L72 124 Z';
  const h1 = fist(78, 108, P.skin2, 8);
  const hands = [fist(178, 124, P.skin2, 8), fist(194, 124, P.skin2, 8)];
  draw('das Vorstellungsgespräch', picture(
    pen(a.back, b.back), pencil(a.fill, b.fill),
    pen(a.front, b.front, path(d`M${178} ${b.s} L${186} ${b.s + 8} L${194} ${b.s}`, { fill: 'paper' }), path(d`M183 ${b.s + 8} H189 L191 ${b.s + 28} L186 ${b.s + 33} L181 ${b.s + 28} Z`, { fill: 'paper', 'stroke-width': 1.8 }),
      paper(CV), paper('M86 75 L98 77 L96 92 L84 90 Z', 1.8), circle(91.5, 81, 3, { 'stroke-width': 1.6 }), thin('M87 89 C88 85 94 86 94 90'),
      thin('M101 80 L114 82 M100 87 L113 89 M84 98 L111 102 M82 106 L110 110 M81 114 L100 117'), h1.mask,
      paper(DESK), path('M24 142 V192 M216 142 V192', { 'stroke-width': 4 }), ...hands.map((h) => h.mask)),
    pencil(h1.fill, ...hands.map((h) => h.fill), path(DESK, { fill: P.brown })),
    pen(h1.ink, ...hands.map((h) => h.ink), path(DESK)),
  ));
}

{
  // The presentation: a chart on the screen, the speaker pointing at the tallest bar,
  // two listeners seen from behind.
  const SCREEN = 'M18 22 H156 V118 H18 Z';
  const BARS = 'M34 104 V82 H50 V104 Z M60 104 V68 H76 V104 Z M86 104 V46 H102 V104 Z';
  const s = big(192, 58, { skin: P.skin3, hair: 'bun', hp: P.coral, top: P.coral }, 18, 27, 176);
  const ARM = tube([[170, s.s + 12], [152, 86], [126, 60]], 15, 10);
  const h = fist(122, 57, P.skin3, 7);
  const HEAD = (x: number) => d`M${x - 30} 192 C${x - 30} 172 ${x - 18} 166 ${x} 166 C${x + 18} 166 ${x + 30} 172 ${x + 30} 192 Z`;
  draw('die Präsentation', picture(
    pen(paper(SCREEN), thin('M87 118 V152 M87 140 L64 176 M87 140 L110 176', 2.6), rect(14, 16, 146, 7, { rx: 2 })),
    pencil(path(BARS, { fill: P.sky }), circle(131, 90, 17, { fill: P.sky }), path('M131 90 V73 C141 73 148 81 148 90 Z', { fill: P.coral })),
    pen(path(SCREEN), path(BARS), thin('M28 104 H110', 2.2), circle(131, 90, 17), thin('M131 73 V90 H148'), thin('M34 62 L60 48 L68 52 L96 30', 2.2), thin('M87 30 H96 V39', 2.2), s.back),
    pencil(s.fill),
    pen(s.front, paper(ARM), h.mask),
    pencil(path(ARM, { fill: P.coral }), h.fill),
    pen(path(ARM), h.ink, paper(HEAD(46)), circle(46, 154, 15, { fill: 'paper' }), paper(HEAD(116)), circle(116, 156, 15, { fill: 'paper' }),
      thin('M38 146 C42 142 50 142 54 146 M108 148 C112 144 120 144 124 148', 2.2)),
  ));
}

{
  // The speech: at the lectern with its microphone, one hand raised, a curtain behind.
  const b = big(120, 48, { skin: P.skin4, hair: 'short', hp: P.camel, top: P.coral }, 19, 34, 118);
  const CURT = 'M14 12 H58 C54 60 62 110 52 170 H14 Z M226 12 H182 C186 60 178 110 188 170 H226 Z';
  const TOP = 'M62 108 H178 L172 122 H68 Z';
  const BODY = 'M76 122 H164 L156 188 H84 Z';
  const ARM = tube([[148, b.s + 10], [170, 96], [176, 62]], 17, 12);
  const h = 'M169 62 C166 54 166 44 169 40 C171 37 174 39 174 43 L174 38 C175 33 180 34 180 39 L180 42 C181 38 185 39 185 43 L184 52 C189 47 193 50 190 54 C187 60 184 64 182 64 C178 66 172 66 169 62 Z';
  draw('die Rede', picture(
    pen(paper(CURT)), pencil(path(CURT, { fill: P.coral })), pen(path(CURT), thin('M28 14 C26 70 32 120 26 168 M44 14 C42 60 46 110 40 168 M212 14 C214 70 208 120 214 168 M196 14 C198 60 194 110 200 168'), b.back),
    pencil(b.fill),
    pen(b.front, paper(ARM), paper(h), thin('M174 43 V52 M180 41 V52'),
      paper(TOP), paper(BODY), path('M82 108 C78 96 80 88 89 83', { 'stroke-width': 4 })),
    pencil(path(TOP, { fill: P.camel }), path(BODY, { fill: P.camel }), path(ARM, { fill: P.coral }), path(h, { fill: P.skin4 })),
    pen(path(TOP), path(BODY), rect(94, 132, 52, 44, { rx: 3, 'stroke-width': 1.8 }),
      paper(mapPath('M84 76 L95 74 L98 86 L88 90 Z', turn([91, 82], 6))), circle(99, 76, 11, { fill: 'paper' }),
      thin('M91 70 L105 83 M96 66 L109 78 M90 79 L99 86 M92 83 L106 69 M89 76 L101 66 M98 87 L109 75', 1.3),
      thin('M40 190 H200', 1.6)),
  ));
}

{
  // The scientist: white coat, safety goggles, a bubbling flask held up to look at.
  const x = 90; const b = big(x, 66, { skin: P.skin2, hair: 'curly', hp: P.brown }, 23, 46);
  const FLASK = 'M162 62 H178 V84 L198 122 C202 130 197 136 189 136 H151 C143 136 138 130 142 122 L162 84 Z';
  const LIQ = 'M151 105 H189 L198 122 C202 130 197 136 189 136 H151 C143 136 138 130 142 122 Z';
  const ARM = tube([[x + 34, b.s + 14], [144, 172], [168, 146]], 24, 17);
  const h = fist(170, 140, P.skin2, 12);
  const GOG = `${roundRect(x - 21, 62, 19, 14, 6)} ${roundRect(x + 2, 62, 19, 14, 6)}`;
  draw('der Wissenschaftler', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, thin(d`M${x - 11} ${b.s + 1} L${x - 22} ${b.s + 24} L${x - 12} ${b.s + 28} L${x} 180 L${x + 12} ${b.s + 28} L${x + 22} ${b.s + 24} L${x + 11} ${b.s + 1} M${x} 180 V192`, 2.2),
      rect(x - 36, 144, 19, 22, { rx: 2, 'stroke-width': 1.8 }), thin(d`M${x - 31} 144 V134 M${x - 24} 144 V136`, 2.2),
      paper(GOG), thin(d`M${x - 2} 68 H${x + 2} M${x - 21} 68 L${x - 23} 66 M${x + 21} 68 L${x + 23} 66`, 2.6),
      paper(FLASK), paper(ARM)),
    pencil(path(LIQ, { fill: P.leaf }), circle(172, 45, 7, { fill: P.leaf }), circle(161, 26, 5, { fill: P.leaf })),
    pen(path(FLASK), thin('M151 105 C160 101 176 109 189 105', 1.8), rect(158, 56, 24, 7, { rx: 2, fill: 'paper' }), circle(172, 45, 7), circle(161, 26, 5), circle(178, 18, 3.5),
      circle(160, 120, 3.5, { 'stroke-width': 1.6 }), circle(176, 116, 2.5, { 'stroke-width': 1.6 }), h.mask),
    pencil(h.fill),
    pen(h.ink, path(ARM)),
  ));
}

{
  // The laboratory: the bench with a microscope, a rack of test tubes and flasks, and
  // the reagent bottles on the shelf above.
  const BENCH = 'M10 138 H230 V150 H10 Z';
  const BOTTLES = [30, 62, 94, 148, 186].map((x) => d`M${x} 60 V38 C${x} 32 ${x + 6} 32 ${x + 7} 28 V22 H${x + 15} V28 C${x + 16} 32 ${x + 22} 32 ${x + 22} 38 V60 Z`).join(' ');
  const SCOPE = 'M38 138 V126 H94 V138 Z M76 126 C96 108 94 82 76 70 L68 80 C80 90 80 106 66 116 V126 Z M40 62 L53 53 L77 87 L64 96 Z M36 112 H66 V118 H36 Z M36 52 L47 44 L53 53 L40 62 Z';
  const TUBES = [118, 134, 150].map((x) => d`M${x} 92 H${x + 9} V128 C${x + 9} 134 ${x} 134 ${x} 128 Z`).join(' ');
  const LIQ = [118, 134, 150].map((x, i) => d`M${x} ${108 - i * 6} H${x + 9} V128 C${x + 9} 134 ${x} 134 ${x} 128 Z`).join(' ');
  const RACK = 'M110 112 H168 V119 H110 Z M112 119 V138 M166 119 V138';
  const FLASK = 'M190 86 H202 V102 L218 130 C221 135 218 138 213 138 H179 C174 138 171 135 174 130 L190 102 Z';
  const FL = 'M182 117 H210 L218 130 C221 135 218 138 213 138 H179 C174 138 171 135 174 130 Z';
  draw('das Labor', picture(
    pen(thin('M18 60 H222', 2.6), paper(BOTTLES), paper(BENCH), path('M22 150 V190 M218 150 V190', { 'stroke-width': 4 })),
    pencil(path(BOTTLES, { fill: P.camel }), path(SCOPE, { fill: P.graphite }), path(BENCH, { fill: P.graphite })),
    pen(path(BOTTLES), thin('M34 46 H48 M66 46 H80 M98 46 H112 M152 46 H166 M190 46 H204'), path(BENCH), paper(SCOPE), paper(TUBES), paper(FLASK)),
    pencil(path(SCOPE, { fill: P.graphite }), path(LIQ, { fill: P.leaf }), path(FL, { fill: P.leaf })),
    pen(path(SCOPE), path(TUBES), paper(RACK.split(' M112')[0]), path('M112 119 V138 M166 119 V138'), path(FLASK), circle(196, 77, 3.5), thin('M182 117 C192 114 200 120 210 117')),
  ));
}

{
  // The experiment: a flask on its tripod over the burner's flame, frothing over; a
  // hand's test tube has just tipped something in.
  const FLASK = 'M106 62 H134 V84 C152 90 160 102 160 112 C160 130 142 142 120 142 C98 142 80 130 80 112 C80 102 88 90 106 84 Z';
  const LIQ = 'M82 104 C96 98 144 110 158 104 C162 126 142 142 120 142 C98 142 78 126 82 104 Z';
  const FOAM = 'M108 66 C92 68 88 52 100 46 C94 30 114 24 122 34 C132 24 150 34 142 46 C156 52 148 70 134 64 C136 72 142 76 138 84 C132 90 130 78 128 70 C122 68 116 68 108 66 Z';
  const FLAME = 'M120 148 C132 156 132 166 120 168 C108 166 108 156 120 148 Z';
  const TUBE = mapPath('M164 20 H178 V58 C178 66 164 66 164 58 Z', turn([171, 40], 52));
  const h = fist(190, 24, P.skin2, 10);
  draw('das Experiment', picture(
    pen(thin('M84 146 L72 188 M156 146 L168 188', 2.6), paper('M110 170 H130 V184 H110 Z'), paper('M94 184 H146 V190 H94 Z'), thin('M146 186 C168 186 178 176 200 190', 2.6), paper(FLASK)),
    pencil(path(LIQ, { fill: P.leaf }), path(FLAME, { fill: P.coral }), ),
    pen(path(FLASK), thin('M82 104 C96 98 144 110 158 104', 1.8), path('M74 144 H166'), path(FLAME), paper(FOAM), paper(TUBE), h.mask),
    pencil(path(FOAM, { fill: P.leaf }), path(TUBE, { fill: P.coral }), h.fill, path('M198 19 L232 8 V34 L198 31 Z', { fill: P.skin2 })),
    pen(path(FOAM), path(TUBE), circle(100, 118, 5, { 'stroke-width': 1.8 }), circle(132, 126, 3.5, { 'stroke-width': 1.8 }), circle(70, 62, 6), circle(62, 38, 4), circle(166, 80, 4), h.ink, path('M198 19 L232 8 V34 L198 31'),
      thin('M84 34 L74 24 M122 18 V8 M76 84 L64 82', 2.2)),
  ));
}

// ====================================================================================
// School.

{
  // The classroom: blackboard on the far wall, a window, and the pupils' desks and
  // chairs in two rows, seen from behind.
  const WALL = 'M20 20 H220 V118 H20 Z';
  const BOARD = 'M54 38 H152 V92 H54 Z';
  const desk = (x: number, y: number, w: number) => d`M${x} ${y} H${x + w} L${x + w + 6} ${y + 9} H${x - 6} Z`;
  const DESKS = [desk(46, 122, 50), desk(144, 122, 50), desk(30, 154, 66), desk(144, 154, 66)].join(' ');
  const CHAIRS = [[50, 164, 26], [164, 164, 26]].map(([x, y, w]) => roundRect(x, y, w, 16, 4)).join(' ');
  draw('das Klassenzimmer', picture(
    pencil(rect(54, 38, 98, 54, { fill: P.leaf }), rect(172, 40, 34, 46, { fill: P.sky })),
    pen(path(WALL), thin('M20 118 L6 192 M220 118 L234 192', 2.6), path(BOARD), thin('M58 96 H148', 2.6), rect(172, 40, 34, 46), thin('M189 40 V86 M172 60 H206', 1.8),
      thin('M66 56 C74 50 82 62 90 56 C98 50 104 60 112 55 M66 72 C76 68 84 76 96 71', 2.2), circle(132, 66, 9, { 'stroke-width': 1.8 }),
      thin('M36 131 V148 M106 131 V148 M134 131 V148 M204 131 V148 M28 163 V190 M98 163 V190 M142 163 V190 M212 163 V190', 2.6), paper(DESKS)),
    pencil(path(DESKS, { fill: P.camel })),
    pen(path(DESKS), thin('M54 180 V192 M72 180 V192 M168 180 V192 M186 180 V192', 2.6), paper(CHAIRS)),
    pencil(path(CHAIRS, { fill: P.camel })),
    pen(path(CHAIRS)),
  ));
}

{
  // The school blackboard: green in its wooden frame, a chalk doodle of a house under
  // the sun, the ledge with chalk and sponge.
  const FRAME = 'M22 26 H218 V152 H22 Z';
  const FACE = 'M32 36 H208 V142 H32 Z';
  const LEDGE = 'M16 152 H224 V163 H16 Z';
  const rib = (a: Pt, b: Pt, w = 3.6) => {
    const dx = b[0] - a[0]; const dy = b[1] - a[1]; const l = Math.hypot(dx, dy); const nx = (-dy / l) * w / 2; const ny = (dx / l) * w / 2;
    return d`M${a[0] + nx} ${a[1] + ny} L${b[0] + nx} ${b[1] + ny} L${b[0] - nx} ${b[1] - ny} L${a[0] - nx} ${a[1] - ny} Z`;
  };
  const HOUSE: [Pt, Pt][] = [[[60, 122], [60, 88]], [[60, 88], [88, 64]], [[88, 64], [116, 88]], [[116, 88], [116, 122]], [[58, 121], [118, 121]], [[58, 89], [118, 89]], [[80, 121], [80, 101]], [[79, 101], [95, 101]], [[94, 101], [94, 121]]];
  const sun: [Pt, Pt][] = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return [[166 + 20 * Math.cos(r), 72 + 20 * Math.sin(r)], [166 + 28 * Math.cos(r), 72 + 28 * Math.sin(r)]] as [Pt, Pt]; });
  const chalk = [...HOUSE, ...sun].map(([a, b]) => rib(a, b)).join(' ');
  const RING = 'M166 59 C173 59 179 65 179 72 C179 79 173 85 166 85 C159 85 153 79 153 72 C153 65 159 59 166 59 Z M166 63 C161 63 157 67 157 72 C157 77 161 81 166 81 C171 81 175 77 175 72 C175 67 171 63 166 63 Z';
  draw('die Tafel', picture(
    pencil(path(FRAME, { fill: P.camel }), path(FACE, { fill: P.leaf }), path(LEDGE, { fill: P.camel })),
    pen(path(FRAME), path(FACE), path(chalk, { fill: 'paper', stroke: 'none' }), path('M166 58 C174 58 180 64 180 72 C180 80 174 86 166 86 C158 86 152 80 152 72 C152 64 158 58 166 58 Z', { fill: 'paper', stroke: 'none' }),
      path('M128 122 C142 112 150 130 164 120 C176 112 184 124 194 118 L195 123 C184 130 176 118 165 126 C150 136 142 118 130 127 Z', { fill: 'paper', stroke: 'none' }),
      paper(LEDGE)),
    pencil(path(LEDGE, { fill: P.camel }), path('M164 140 H198 V152 H164 Z', { fill: P.coral })),
    pen(path(LEDGE), paper(roundRect(46, 145, 28, 7, 3), 2.2), paper(roundRect(82, 145, 22, 7, 3), 2.2), rect(164, 140, 34, 12, { rx: 4 })),
  ));
}

{
  // The school satchel: the stiff, boxy German Ranzen with its big flap, two catches,
  // reflectors, side pockets, carrying handle, and a ruler poking out.
  const BODY = roundRect(62, 50, 116, 128, 14);
  const FLAP = 'M62 66 C62 54 68 50 78 50 H162 C172 50 178 54 178 66 V122 C178 132 172 136 162 136 H78 C68 136 62 132 62 122 Z';
  const POCKL = roundRect(40, 106, 22, 62, 8);
  const POCKR = roundRect(178, 106, 22, 62, 8);
  const FRONTP = roundRect(78, 144, 84, 28, 6);
  const RULER = 'M184 58 L196 58 L194 112 L182 112 Z';
  draw('der Schulranzen', picture(
    pen(thin('M96 50 C96 24 144 24 144 50 M106 50 C106 36 134 36 134 50', 2.6), paper(RULER), thin('M185 66 H190 M185 74 H192 M184 82 H189 M184 90 H191 M183 98 H188', 1.3), paper(POCKL), paper(POCKR), paper(BODY)),
    pencil(path(BODY, { fill: P.coral }), path(POCKL, { fill: P.coral }), path(POCKR, { fill: P.coral }), path(RULER, { fill: P.ochre })),
    pen(path(BODY), path(POCKL), path(POCKR), thin('M42 120 H60 M180 120 H198', 1.8), paper(FLAP), paper(FRONTP)),
    pencil(path(FLAP, { fill: P.coral }), path(FRONTP, { fill: P.sky })),
    pen(path(FLAP), path(FRONTP), paper(roundRect(88, 122, 14, 30, 3)), paper(roundRect(138, 122, 14, 30, 3)), thin('M90 142 H100 M140 142 H150', 2.6),
      circle(120, 90, 18, { fill: 'paper' }), path('M120 77 L124 85 L133 86 L126 92 L128 101 L120 96 L112 101 L114 92 L107 86 L116 85 Z', { 'stroke-width': 2.2 })),
    pencil(path('M120 77 L124 85 L133 86 L126 92 L128 101 L120 96 L112 101 L114 92 L107 86 L116 85 Z', { fill: P.ochre })),
    pen(thin('M36 180 C90 178 150 182 206 179')),
  ));
}

// ====================================================================================
// Things people do with their hands.

{
  // Drawing: a big hand with a pencil, a house half drawn on the sheet.
  const SHEET = 'M24 34 L188 22 L200 178 L36 190 Z';
  const HOUSE = 'M52 140 L50 96 L80 66 L112 92 L115 137 Z M50 96 L112 92 M68 140 L67 114 L84 113 L85 138';
  const PENCIL = 'M121 140 L133 123 L190 62 L204 74 L147 136 L128 148 Z';
  const HAND = 'M146 130 C140 122 146 112 156 112 C160 98 176 90 190 94 C206 92 224 108 234 124 L234 176 C214 178 196 172 184 160 C174 166 158 160 162 148 C154 146 148 138 146 130 Z';
  draw('zeichnen', picture(
    pen(paper(SHEET), thin('M52 164 C66 160 80 168 94 163', 1.6)),
    pencil(path('M180 70 L190 62 L204 74 L195 83 Z', { fill: P.coral })),
    pen(path(HOUSE, { 'stroke-width': 2.2 }), circle(146, 52, 10, { 'stroke-width': 2.2 }), thin('M146 36 V30 M160 42 L165 38 M164 54 H170 M132 42 L127 38', 2.2), paper(PENCIL), thin('M121 140 L133 123 L147 136 L128 148 M188 64 L202 76'), ),
    pencil(path('M133 123 L182 71 L196 83 L147 136 Z', { fill: P.ochre })),
    pen(path(PENCIL), paper(HAND)),
    pencil(path(HAND, { fill: P.skin2 })),
    pen(path(HAND), thin('M156 112 C166 114 174 122 174 130 M162 148 C170 142 182 144 188 150 M176 100 C184 102 192 110 194 118')),
  ));
}

{
  // Crafts: a paper chain in progress, scissors, glue stick and a folded star.
  const link = (cx: number, cy: number, rx: number, ry: number) => {
    const k = 0.55; const ov = (a: number, b: number) => d`M${cx - a} ${cy} C${cx - a} ${cy - b * k} ${cx - a * k} ${cy - b} ${cx} ${cy - b} C${cx + a * k} ${cy - b} ${cx + a} ${cy - b * k} ${cx + a} ${cy} C${cx + a} ${cy + b * k} ${cx + a * k} ${cy + b} ${cx} ${cy + b} C${cx - a * k} ${cy + b} ${cx - a} ${cy + b * k} ${cx - a} ${cy} Z`;
    return { outer: ov(rx, ry), inner: ov(rx - 7, ry - 7) };
  };
  const links = [link(36, 50, 25, 18), link(74, 60, 25, 18), link(112, 56, 25, 18), link(150, 46, 25, 18)];
  const fills = [P.coral, P.sky, P.coral, P.sky];
  const STAR = 'M188 58 L196 78 L218 80 L201 94 L207 116 L188 104 L169 116 L175 94 L158 80 L180 78 Z';
  const GLUE = roundRect(180, 132, 30, 52, 5);
  const CAP = 'M184 132 V120 C184 116 206 116 206 120 V132 Z';
  const SHEET = 'M20 110 L96 104 L102 182 L26 188 Z';
  const blades = 'M70 134 L152 110 L156 116 L88 146 Z M70 148 L152 176 L150 183 L66 162 Z';
  draw('basteln', picture(
    pencil(...links.map((l, i) => path(l.outer, { fill: fills[i] }))),
    pen(...links.flatMap((l) => [path(l.outer), paper(l.inner, 2.2)]), paper(SHEET)),
    pencil(path(SHEET, { fill: P.ochre }), path(STAR, { fill: P.ochre }), path(GLUE, { fill: P.sky }), path(CAP, { fill: P.coral })),
    pen(path(SHEET), thin('M24 148 L98 142', 1.6), paper(STAR), thin('M188 58 V104 M158 80 L201 94 M218 80 L175 94', 1.3), path(GLUE), path(CAP), rect(184, 146, 22, 22, { fill: 'paper' }),
      paper('M76 136 L164 106 C156 118 130 132 86 150 Z'), paper('M76 146 C110 150 146 164 166 182 L70 158 Z'),
      circle(52, 132, 15, { fill: 'paper' }), circle(52, 132, 8), circle(48, 164, 15, { fill: 'paper' }), circle(48, 164, 8), path('M65 140 L80 146 M62 156 L76 148', { 'stroke-width': 4 }), circle(84, 147, 2.5)),
  ));
}

{
  // Photographing: two hands hold up the camera; on its screen the squirrel that sits
  // on the stump beyond.
  const CAM = roundRect(42, 92, 130, 86, 10);
  const SCREEN = 'M54 104 H142 V166 H54 Z';
  const squirrel = (s: number, x: number, y: number) => {
    const m = (p: Pt): Pt => [x + p[0] * s, y + p[1] * s];
    return {
      tail: mapPath('M6 0 C30 4 36 -20 24 -32 C16 -42 4 -36 8 -28 C10 -24 16 -28 18 -22 C20 -14 14 -8 6 -8 Z', m),
      body: mapPath('M8 0 H-12 C-14 -8 -10 -16 -6 -20 C-14 -20 -18 -26 -16 -30 C-14 -34 -10 -34 -10 -36 L-7 -44 L-3 -35 C2 -34 4 -28 1 -23 C8 -18 10 -10 8 0 Z', m),
    };
  };
  const a = squirrel(1.2, 190, 62); const b = squirrel(1.3, 92, 162);
  const hand = (x: number, f: 1 | -1) => d`M${x} 192 C${x - 6 * f} 170 ${x - 4 * f} 144 ${x + 8 * f} 130 C${x + 14 * f} 122 ${x + 24 * f} 126 ${x + 20 * f} 136 L${x + 14 * f} 160 C${x + 26 * f} 160 ${x + 34 * f} 164 ${x + 32 * f} 171 C${x + 30 * f} 178 ${x + 20 * f} 176 ${x + 16 * f} 178 L${x + 22 * f} 192 Z`;
  const STUMP = 'M172 64 H214 V88 H172 Z';
  draw('fotografieren', picture(
    pen(paper(a.tail), paper(a.body), paper(STUMP), ellipse(193, 64, 21, 5, { fill: 'paper' })),
    pencil(path(a.tail, { fill: P.coral }), path(a.body, { fill: P.coral })),
    pen(path(a.tail), path(a.body), circle(181, 24, 1.6, { 'stroke-width': 2 }), paper(CAM), path('M62 92 V82 H90 V92'), ellipse(144, 90, 9, 4)),
    pencil(path(CAM, { fill: P.graphite })),
    pen(path(CAM), paper(SCREEN), circle(158, 118, 6), circle(158, 144, 4), paper(hand(30, 1)), paper(hand(186, -1))),
    pencil(path(b.tail, { fill: P.coral }), path(b.body, { fill: P.coral }), path(hand(30, 1), { fill: P.skin1 }), path(hand(186, -1), { fill: P.skin1 })),
    pen(path(b.tail), path(b.body), circle(79, 119, 1.6, { 'stroke-width': 2 }), thin('M58 108 H66 M58 108 V116 M138 108 H130 M138 108 V116 M58 162 H66 M58 162 V154', 1.8), path(hand(30, 1)), path(hand(186, -1)), thin('M208 100 L218 94 M212 116 H224', 2.2)),
  ));
}

{
  // The puzzle: a crossword with a pencil on it and a loose jigsaw piece beside.
  const S = 26; const x0 = 22; const y0 = 26;
  const open = ['11110', '01010', '11111', '01010', '01111'];
  const cells: string[] = []; const black: string[] = [];
  open.forEach((row, j) => [...row].forEach((v, i) => {
    const sq = d`M${x0 + i * S} ${y0 + j * S}` + d` H${x0 + i * S + S} V${y0 + j * S + S} H${x0 + i * S} Z`;
    (v === '1' ? cells : black).push(sq);
  }));
  const JIG = 'M168 126 H184 C180 116 184 108 192 108 C200 108 204 116 200 126 H218 V144 C228 140 234 146 234 152 C234 160 228 164 218 162 V180 H168 V162 C178 166 186 160 186 153 C186 146 178 140 168 144 Z';
  const PEN = 'M140 112 L150 92 L200 30 L214 41 L164 103 Z';
  draw('das Rätsel', picture(
    pen(paper(`${cells.join(' ')} ${black.join(' ')}`, 2.2)),
    pencil(path(black.join(' '), { fill: P.graphite })),
    pen(path(black.join(' ')), thin('M27 34 L31 34 M79 34 L83 34 M53 86 L57 86 M27 86 L31 86', 1.6), thin('M32 46 C36 36 38 50 44 40 M60 44 C62 34 66 52 70 40 M34 94 C38 86 40 100 46 90', 2.2), paper(PEN), paper(JIG)),
    pencil(path('M150 92 L200 30 L214 41 L164 103 Z', { fill: P.ochre }), path(JIG, { fill: P.coral })),
    pen(path(PEN), thin('M150 92 L164 103 M193 39 L207 50'), path(JIG)),
  ));
}

{
  // The poster: taped to the wall by its corners, one corner curling, a rocket on it;
  // stars around it.
  const SHEET = 'M54 20 H186 V156 L162 180 H54 Z';
  const CURL = 'M186 156 C174 156 164 160 162 180 C170 172 178 164 186 156 Z';
  const ROCKET = 'M120 34 C140 52 142 90 136 122 H104 C98 90 100 52 120 34 Z';
  const FINS = 'M104 98 L84 126 V138 L107 122 Z M136 98 L156 126 V138 L133 122 Z';
  const FIRE = 'M108 128 C104 146 116 150 120 170 C124 150 136 146 132 128 Z';
  const tape = (x: number, y: number, a: number) => mapPath(d`M${x - 15} ${y - 6} H${x + 15} V${y + 6} H${x - 15} Z`, turn([x, y], a));
  draw('das Poster', picture(
    pencil(path(SHEET, { fill: P.sky })),
    pen(path(SHEET), paper(CURL), paper(ROCKET), paper(FINS), paper(FIRE)),
    pencil(path(FINS, { fill: P.coral }), path(FIRE, { fill: P.coral })),
    pen(path(ROCKET), path(FINS), path(FIRE), circle(120, 72, 10), thin('M104 122 V128 H136 V122', 2.2),
      circle(74, 46, 2.2), circle(168, 62, 2.2), circle(78, 146, 2.2), circle(160, 36, 2.2), circle(68, 90, 2.2), circle(170, 116, 2.2),
      paper(tape(55, 21, -45), 1.8), paper(tape(185, 21, 45), 1.8), paper(tape(55, 179, 45), 1.8)),
  ));
}

{
  // Voting: someone at the ballot box, their hand letting the crossed ballot down
  // into its slot.
  const b = big(78, 48, { skin: P.skin3, hair: 'short', hp: P.brown, top: P.sky }, 23, 42);
  const LID = 'M46 140 L62 118 H202 L218 140 Z';
  const BOX = 'M46 140 H218 V190 H46 Z';
  const SLOT = 'M124 125 H202 L204 133 H122 Z';
  const BALLOT = 'M138 54 H190 V129 H138 Z';
  const h = fist(143, 60, P.skin3, 13);
  const ARM = tube([[106, b.s + 14], [128, 116], [138, 70]], 21, 15);
  draw('wählen', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, paper(LID), paper(BOX), paper(SLOT)),
    pencil(path(LID, { fill: P.brown }), path(BOX, { fill: P.brown }), path(SLOT, { fill: P.brown })),
    pen(path(LID), path(BOX), path(SLOT), paper(BALLOT),
      circle(152, 72, 7, { 'stroke-width': 1.8 }), circle(152, 93, 7, { 'stroke-width': 1.8 }), circle(152, 113, 7, { 'stroke-width': 1.8 }),
      path('M146 87 L158 99 M158 87 L146 99', { 'stroke-width': 3 }), thin('M166 72 H180 M166 93 H182 M166 113 H180'), paper(ARM), h.mask),
    pencil(path(ARM, { fill: P.sky }), h.fill),
    pen(path(ARM), h.ink),
  ));
}

{
  // Stressed: head clutched in both hands between two piles of paper, the telephone
  // ringing, a tangle overhead.
  const b = big(120, 80, { skin: P.skin1, hair: 'short', hp: P.brown, top: P.sky }, 22, 36, 150);
  const DESK = 'M8 150 H232 V162 H8 Z';
  const pile = (x: number, top: number) => Array.from({ length: Math.floor((150 - top) / 9) }, (_, i) => { const y = 141 - i * 9; const o = (i % 2 ? 4 : -2); return d`M${x + o} ${y} H${x + o + 40} V${y + 9} H${x + o} Z`; }).join(' ');
  const PILES = pile(18, 90) + ' ' + pile(178, 76);
  const AL = tube([[92, b.s + 14], [68, 146], [92, 100]], 18, 13);
  const AR = tube([[148, b.s + 14], [172, 146], [148, 100]], 18, 13);
  // Flat hands clamped to the temples, fingers running up into the hair.
  const HL = 'M86 100 C84 90 86 74 94 62 C97 58 102 60 101 65 C104 61 109 63 108 68 C111 66 114 70 111 74 C106 82 102 92 100 100 C96 104 88 104 86 100 Z';
  const HR = mapPath(HL, ([x, y]) => [240 - x, y]);
  const creases = 'M101 65 L95 76 M108 68 L101 79 M139 65 L145 76 M132 68 L139 79';
  draw('gestresst', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, path(DESK, { fill: 'paper' }), paper(PILES, 2.2), paper(AL), paper(AR), paper(HL), paper(HR)),
    pencil(path(AL, { fill: P.sky }), path(AR, { fill: P.sky }), path(HL, { fill: P.skin1 }), path(HR, { fill: P.skin1 })),
    pen(path(AL), path(AR), path(HL), path(HR), thin(creases)),
    pen(path(DESK), thin('M104 40 C92 26 112 14 120 28 C128 42 100 46 108 30 C116 14 148 18 138 34 C130 46 118 30 130 22', 2.2),
      thin('M74 56 L64 50 M76 40 L68 32 M166 56 L176 50 M164 40 L172 32', 2.6), path('M20 162 V190 M220 162 V190', { 'stroke-width': 4 })),
  ));
}

{
  // Noise: hands clapped over the ears, a pneumatic drill hammering on one side, a
  // trumpet blaring on the other.
  const b = big(116, 74, { skin: P.skin2, hair: 'long', hp: P.ochre, top: P.coral }, 23, 34);
  const hl = 'M94 62 C86 58 80 66 80 76 C80 88 86 96 94 92 C100 86 100 68 94 62 Z';
  const hr = 'M138 62 C146 58 152 66 152 76 C152 88 146 96 138 92 C132 86 132 68 138 62 Z';
  const AL = tube([[90, b.s + 14], [62, 140], [88, 94]], 19, 13);
  const AR = tube([[142, b.s + 14], [170, 140], [144, 94]], 19, 13);
  const DR = 'M8 92 H58 V102 H46 L44 146 H22 L20 102 H8 Z';
  const HORN = 'M226 40 C222 52 214 58 204 60 L178 60 V68 L204 68 C214 70 222 76 226 88 Z';
  draw('der Lärm', picture(
    pen(paper(DR), paper('M29 146 H37 V176 L33 184 L29 176 Z'), thin('M8 92 V84 M58 92 V84 M22 114 H44', 2.6), thin('M6 190 L20 184 L30 190 L40 182 L50 190 L62 186', 2.6), paper(HORN), thin('M178 64 H168 M186 60 V52 M194 60 V52', 2.6), b.back),
    pencil(path(HORN, { fill: P.ochre }), b.fill),
    pen(path(DR), path(HORN), b.front, paper(AL), paper(AR), paper(hl), paper(hr)),
    pencil(path(AL, { fill: P.coral }), path(AR, { fill: P.coral }), path(hl, { fill: P.skin2 }), path(hr, { fill: P.skin2 })),
    pen(path(AL), path(AR), path(hl), path(hr), thin('M86 68 L92 66 M84 76 H92 M84 84 L92 82 M146 68 L140 66 M148 76 H140 M148 84 L140 82'),
      path('M56 62 L68 68 L60 76 L72 82 M52 120 L66 118 L60 128 L74 128 M168 20 L174 32 L184 24 L188 40 M170 90 L182 98 L174 106 L188 112', { 'stroke-width': 2.6 })),
  ));
}

// ====================================================================================
// At the door.

{
  // Ringing: a finger presses the bell button beside the door; the bell rings.
  const PLATE = roundRect(34, 40, 74, 136, 10);
  const DOOR = 'M148 14 H224 V188 H148 Z';
  const HAND = 'M78 94 C78 86 86 84 94 87 L126 96 C136 92 152 90 164 96 C180 92 212 100 234 108 L234 160 C204 164 176 160 164 150 C150 154 138 148 138 140 C128 140 122 130 128 122 L130 112 L90 103 C82 102 78 100 78 94 Z';
  draw('klingeln', picture(
    pencil(path(DOOR, { fill: P.brick }), ),
    pen(path(DOOR), thin('M162 30 H210 V90 H162 Z', 1.8), path(PLATE), circle(72, 94, 19, { fill: 'paper' }), circle(72, 94, 11),
      rect(50, 128, 44, 14, { fill: 'paper' }), rect(50, 150, 44, 14, { fill: 'paper' })),
    pencil(circle(72, 94, 11, { fill: P.ochre })),
    pen(paper(HAND)),
    pencil(path(HAND, { fill: P.skin3 })),
    pen(path(HAND), thin('M88 90 C90 92 90 98 88 100 M128 122 C138 118 150 120 154 126 M138 140 C146 136 158 138 162 142 M126 96 C132 100 134 106 130 112'),
      path('M50 74 C42 84 42 104 50 114 M26 66 C14 82 14 108 26 124 M58 26 C66 18 82 18 90 26', { 'stroke-width': 2.6 })),
  ));
}

{
  // Knocking: a fist raised to a wooden door, the knocks ringing out from the knuckles.
  const DOOR = 'M26 12 H146 V188 H26 Z';
  const PANELS = 'M42 28 H130 V92 H42 Z M42 108 H130 V172 H42 Z';
  const HAND = 'M112 66 C112 56 122 52 132 54 C136 48 148 46 154 52 C168 52 182 62 188 72 L234 108 L212 148 L170 114 C158 118 140 118 130 110 C120 112 112 106 116 98 C108 96 106 86 114 82 C106 78 106 68 112 66 Z';
  draw('klopfen', picture(
    pencil(path(DOOR, { fill: P.camel })),
    pen(path(DOOR), path(PANELS), circle(44, 100, 5, { fill: 'paper' }), thin('M14 188 H166', 2.6), paper(HAND)),
    pencil(path(HAND, { fill: P.skin2 })),
    pen(path(HAND), thin('M114 82 H136 M116 98 H136 M112 66 C120 68 128 68 136 66 M132 54 C142 60 144 70 138 78 M138 92 C150 82 166 84 170 92', 2.2),
      path('M96 62 L76 52 M94 84 H70 M96 106 L76 118', { 'stroke-width': 4 })),
  ));
}

{
  // The bike courier: riding hard, a great square box on the back with a parcel's
  // tape, the helmet on.
  const BOX = roundRect(26, 40, 62, 62, 6);
  const HELM = 'M130 40 C128 22 160 18 164 38 Z';
  const TORSO = 'M86 100 C92 80 112 58 134 50 C144 48 154 56 150 66 C148 72 140 74 132 76 C122 84 114 96 108 108 C102 118 84 112 86 100 Z';
  const LEG = tube([[98, 102], [134, 112], [116, 146]], 17, 10);
  const ARM = tube([[134, 66], [146, 90], [172, 100]], 13, 9);
  const h = fist(175, 101, P.skin3, 6);
  draw('der Kurier', picture(
    pen(circle(58, 150, 32), circle(188, 150, 32), circle(58, 150, 3), circle(188, 150, 3),
      path('M58 150 L96 108 L116 148 Z M96 108 L170 108 L116 148 M188 150 L170 108 L167 96 H182 M96 108 L93 101', { 'stroke-width': 3 }),
      path('M82 103 H108', { 'stroke-width': 5 }), circle(116, 148, 7), thin('M116 148 L110 162 M106 163 H118', 2.6)),
    pen(paper(BOX), paper(TORSO), circle(148, 46, 15, { fill: 'paper' })),
    pencil(path(BOX, { fill: P.coral }), path(TORSO, { fill: P.sky }), circle(148, 46, 15, { fill: P.skin3 }), path(HELM, { fill: P.coral })),
    pen(path(BOX), path('M26 56 H88', { 'stroke-width': 1.8 }), rect(46, 64, 24, 24, { fill: 'paper' }), thin('M58 64 V88 M46 76 H70', 1.8), path(TORSO), circle(148, 46, 15), paper(HELM), paper(LEG), paper(ARM), h.mask),
    pencil(path(HELM, { fill: P.coral }), path(LEG, { fill: P.sky }), path(ARM, { fill: P.sky }), h.fill),
    pen(path(HELM), path(LEG), path(ARM), h.ink, path('M112 146 C118 143 126 145 126 150 H112 Z', { fill: 'paper' }),
      speed(22, 52, [12, 10, 12]), thin('M8 120 H24 M6 134 H18', 2.2)),
  ));
}

{
  // The driving licence: the pink card with the holder's photo and a car, the car key
  // lying across its corner.
  const CARD = roundRect(18, 40, 188, 118, 12);
  const PHOTO = roundRect(32, 62, 54, 68, 4);
  const HEAD = 'M59 74 C68 74 73 81 73 89 C73 97 67 103 59 103 C51 103 45 97 45 89 C45 81 50 74 59 74 Z';
  const SHO = 'M38 130 C38 114 48 108 59 108 C70 108 80 114 80 130 Z';
  const CAR = 'M100 112 C100 100 106 98 114 96 L124 78 C126 75 128 74 132 74 H160 C164 74 167 76 169 79 L180 96 C190 98 194 102 194 112 V118 H100 Z';
  const KEY = 'M170 158 C170 146 182 138 193 142 C202 134 222 140 224 155 C226 170 214 180 202 178 C192 182 176 174 174 168 L140 184 L132 184 L128 178 L134 174 L136 178 L142 176 L140 170 L146 168 L150 172 L170 158 Z';
  draw('der Führerschein', picture(
    pencil(path(CARD, { fill: P.coral })),
    pen(path(CARD), paper(PHOTO, 2.2), paper(HEAD), paper(SHO), paper(CAR), thin('M32 52 H108 M32 144 H112 M32 151 H86', 1.6)),
    pencil(path(HEAD, { fill: P.skin2 }), path(SHO, { fill: P.graphite }), path(CAR, { fill: P.graphite })),
    pen(path(HEAD), path(SHO), path(CAR), path('M128 94 L134 82 H144 V94 Z M151 94 V82 H161 L168 94 Z', { fill: 'paper', 'stroke-width': 2 }),
      circle(120, 119, 10, { fill: 'paper' }), circle(120, 119, 3), circle(174, 119, 10, { fill: 'paper' }), circle(174, 119, 3), paper(KEY), circle(205, 159, 6)),
    pencil(path(KEY, { fill: P.graphite })),
    pen(path(KEY), circle(205, 159, 6, { fill: 'paper' })),
  ));
}

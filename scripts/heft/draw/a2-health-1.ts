// A2 health 1: being ill and getting better, the things from the chemist, the body and its
// parts, and the two things a baby needs. A feeling is a gesture read as a silhouette, a
// part of the body is the only pencil in the body round it, a thing is drawn big.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, roundRect,
  mapPath, turn, place, gleam, steam, drop, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const paper = (dd: string, w?: number) => path(dd, { fill: 'paper', 'stroke-width': w });
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });

// ------------------------------------------------------------------------------------
// The big person, as in a2-work-1: a head, and shoulders that run off the lower edge.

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

/** A sleeve or a limb: three joints as one closed shape, w0 wide at the root and w1 at
 *  the end. The inside of the bend is mitred and the outside rounded. */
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
/** A fist: a skin circle with a thumb crease. */
const fist = (x: number, y: number, skin: string, r = 9) => ({
  mask: circle(x, y, r, { fill: 'paper', stroke: 'none' }),
  fill: circle(x, y, r, { fill: skin }),
  ink: circle(x, y, r) + thin(d`M${x - r * 0.7} ${y - r * 0.15} C${x - r * 0.2} ${y - r * 0.55} ${x + r * 0.45} ${y - r * 0.45} ${x + r * 0.6} ${y}`),
});

// ====================================================================================
// Being ill.

{
  // Coughing: seen from the side, bent forward, the fist to the mouth, the cough
  // bursting out past it.
  const H: Pt = [118, 70];
  const TORSO = 'M96 90 C62 98 38 136 34 192 L112 192 C114 160 126 130 124 104 C116 96 106 90 96 90 Z';
  const HAIR = mapPath('M146 62 C146 38 116 30 100 42 C86 52 86 78 98 94 C104 92 108 84 108 76 C112 62 128 56 146 62 Z', turn(H, 8));
  const ARM = tube([[86, 122], [128, 158], [160, 102]], 28, 17);
  const h = fist(161, 92, P.skin2, 13);
  draw('husten', picture(
    pen(paper(TORSO), circle(H[0], H[1], 30, { fill: 'paper' })),
    pencil(path(TORSO, { fill: P.leaf }), circle(H[0], H[1], 30, { fill: P.skin2 }), path(HAIR, { fill: P.brown })),
    pen(path(TORSO), circle(H[0], H[1], 30), path(HAIR), paper(ARM), h.mask),
    pencil(path(ARM, { fill: P.leaf }), h.fill),
    pen(path(ARM), h.ink,
      path('M182 78 C190 70 198 74 198 80 C208 76 216 86 208 92 C218 98 210 110 200 106 C198 114 186 112 186 104', { 'stroke-width': 2.2 }),
      path('M184 62 L192 50 M206 66 L220 58 M218 102 L232 106 M204 118 L214 130', { 'stroke-width': 3 })),
  ));
}

{
  // A cold: wrapped to the chin in a blanket, a scarf round the neck, a tissue to the
  // nose; a box of tissues and a mug of tea beside.
  const b = big(100, 68, { skin: P.skin1, hair: 'bun', hp: P.coral }, 26, 50);
  const WRAP = 'M82 96 C54 104 34 132 30 192 L172 192 C168 132 146 104 118 96 C112 112 90 112 82 96 Z';
  const SCARF = 'M76 94 C86 106 114 106 124 94 C128 100 126 108 122 110 C112 118 88 118 78 110 C74 108 72 100 76 94 Z';
  const TISSUE = 'M84 70 C92 66 98 72 104 68 C110 66 118 70 116 78 C122 86 114 98 104 94 C98 100 86 98 86 90 C78 86 78 74 84 70 Z';
  const h = fist(104, 97, P.skin1, 11);
  const MUG = 'M180 146 H214 V180 C214 192 180 192 180 180 Z';
  draw('die Erkältung', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, paper(WRAP), paper(SCARF)),
    pencil(path(WRAP, { fill: P.leaf }), path(SCARF, { fill: P.coral }), path(MUG, { fill: P.coral })),
    pen(path(WRAP), thin('M100 116 C92 140 98 164 90 192 M48 150 C62 146 70 152 80 146', 1.8), path(SCARF), thin('M86 104 L84 112 M96 108 L96 115 M106 108 L107 115 M115 105 L118 112'),
      paper(TISSUE), thin('M92 74 L98 84 L96 92 M108 72 L104 80'), h.mask),
    pencil(h.fill),
    pen(h.ink, path(MUG), path('M214 153 C229 150 229 175 213 175'), ellipse(197, 146, 17, 3.8), steam(197, 137, 10),
      paper('M34 178 C38 168 48 174 54 170 C62 174 58 182 64 186 C56 194 48 188 40 191 C34 188 28 182 34 178 Z', 2.2), thin('M40 180 L48 184 L54 177'),
      paper('M62 188 C64 180 72 184 76 180 C84 182 82 188 86 192 C80 196 70 195 64 194 Z', 2.2)),
  ));
}

{
  // Headache: the head between two hands, fingertips at the temples, the pain jagging
  // out all round the crown.
  const b = big(120, 82, { skin: P.skin3, hair: 'short', hp: P.brown }, 32, 50);
  const AL = tube([[82, b.s + 18], [46, 162], [76, 108]], 26, 16);
  const AR = tube([[158, b.s + 18], [194, 162], [164, 108]], 26, 16);
  const HL = 'M68 112 C62 100 64 84 72 74 C76 68 82 68 86 72 C92 70 96 76 92 82 C98 82 98 90 92 92 C88 100 90 110 84 116 C78 120 72 118 68 112 Z';
  const HR = mapPath(HL, ([x, y]) => [240 - x, y]);
  const BOLTS = 'M58 70 L36 62 L44 52 L18 38 L40 40 L36 30 L62 48 L52 54 Z M112 40 L102 24 L112 24 L106 6 L130 26 L120 28 L128 40 Z M182 70 L204 62 L196 52 L222 38 L200 40 L204 30 L178 48 L188 54 Z';
  draw('der Kopfschmerz', picture(
    pen(b.back), pencil(b.fill, path(BOLTS, { fill: P.coral })),
    pen(b.front, path(BOLTS, { 'stroke-width': 2.2 }), paper(AL), paper(AR), paper(HL), paper(HR)),
    pencil(path(HL, { fill: P.skin3 }), path(HR, { fill: P.skin3 })),
    pen(path(AL), path(AR), path(HL), path(HR), thin('M86 72 L78 84 M92 82 L82 92 M154 72 L162 84 M148 82 L158 92')),
  ));
}

// ====================================================================================
// From the chemist and the doctor.

{
  // The sticking plaster: one, big, lying aslant: the fabric strip with its rows of air
  // holes and the gauze pad in the middle.
  const C: Pt = [120, 100]; const t = turn(C, -28);
  const STRIP = mapPath(roundRect(24, 68, 192, 64, 31), t);
  const PAD = mapPath(roundRect(90, 74, 60, 52, 8), t);
  const holes = [46, 60, 74, 166, 180, 194].flatMap((x) => [84, 100, 116].map((y) => { const [px, py] = t([x, y]); return circle(px, py, 2.2, { 'stroke-width': 1.8 }); }));
  draw('das Pflaster', picture(
    pencil(path(STRIP, { fill: P.camel })),
    pen(path(STRIP), paper(PAD)),
    pen(...holes, thin(mapPath('M101 86 H139 M101 100 H139 M101 114 H139', t), 1.3)),
  ));
}

{
  // Injured: a bandage round the head, a plaster on the cheek, the arm in plaster and
  // slung from the neck in a cloth.
  const b = big(116, 62, { skin: P.skin2, hair: 'curly', hp: P.brown }, 29, 50);
  const BAND = 'M86 56 C100 44 132 40 144 46 L146 60 C132 54 104 58 87 70 Z';
  const SLING = 'M54 138 L168 134 C160 164 140 178 108 180 C80 180 62 164 54 138 Z';
  const CAST = 'M76 136 C100 134 140 132 160 124 C176 122 182 146 168 152 C140 162 100 164 76 160 C68 154 68 140 76 136 Z';
  const UPPER = tube([[154, b.s + 16], [180, 138], [162, 144]], 24, 20);
  const h = fist(64, 147, P.skin2, 13);
  draw('die Verletzung', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, paper(BAND), thin('M94 52 L100 62 M114 45 L118 56 M132 44 L134 54'), paper(UPPER),
      path('M106 99 L54 138 M126 99 L168 134', { 'stroke-width': 2.6 }), paper(SLING)),
    pencil(path(SLING, { fill: P.coral })),
    pen(path(SLING), paper(CAST), h.mask, thin('M96 136 L100 162 M120 134 L124 161 M144 130 L150 156'), path(CAST)),
    pencil(h.fill),
    pen(h.ink, paper(mapPath(roundRect(123, 75, 22, 9, 4), turn([134, 80], -35)), 2.2)),
  ));
}

{
  // Medicine: the brown bottle with its label, the carton it came with, and a spoonful.
  const BOTTLE = 'M56 176 V88 C56 76 70 74 76 68 V52 H108 V68 C114 74 128 76 128 88 V176 C128 180 56 180 56 176 Z';
  const CAPB = roundRect(72, 32, 40, 20, 4);
  const BOX = 'M140 74 H198 V176 H140 Z';
  const SIDE = 'M198 74 L212 64 V164 L198 176 Z M140 74 L154 64 H212 L198 74 Z';
  const SPOON = 'M20 174 C20 160 60 160 66 170 L118 169 C128 166 128 182 118 180 L66 177 C58 188 20 188 20 174 Z';
  draw('das Medikament', picture(
    pencil(path(BOTTLE, { fill: P.brown }), path(BOX, { fill: P.sky }), path(SIDE, { fill: P.sky })),
    pen(path(BOTTLE), paper(CAPB), thin('M82 36 V48 M92 36 V48 M102 36 V48'), paper(roundRect(62, 100, 60, 54, 3)),
      thin('M70 138 C76 132 80 144 86 138 C92 132 96 144 102 138 C106 134 110 138 114 138 M70 148 H104'),
      path(BOX), path(SIDE), rect(148, 92, 42, 48, { fill: 'paper', 'stroke-width': 1.8 }),
      paper(mapPath(roundRect(153, 108, 32, 14, 7), turn([169, 115], -35)), 2.2), thin('M164 109 L174 121'),
      thin('M148 154 H190 M148 163 H176')),
    pencil(path(mapPath(roundRect(153, 108, 16, 14, 7), turn([169, 115], -35)), { fill: P.coral })),
    pen(paper(SPOON)),
    pencil(ellipse(42, 172, 14, 5, { fill: P.brown })),
    pen(path(SPOON), ellipse(42, 172, 14, 5, { 'stroke-width': 1.6 })),
  ));
}

{
  // Tablets: two big round scored pills and a capsule-shaped one lying before their
  // blister strip, two of its pockets already empty.
  const STRIP = mapPath(roundRect(44, 30, 152, 94, 12), turn([120, 77], -9));
  const at = (x: number, y: number) => turn([120, 77], -9)([x, y]);
  const full = [[72, 56], [120, 56], [168, 56], [120, 98], [168, 98]].map(([x, y]) => at(x, y));
  const empty = at(72, 98);
  const pill = (x: number, y: number, r: number) => ({
    body: d`M${x - r} ${y} C${x - r} ${y - r * 0.8} ${x + r} ${y - r * 0.8} ${x + r} ${y} V${y + 9} C${x + r} ${y + 9 + r * 0.8} ${x - r} ${y + 9 + r * 0.8} ${x - r} ${y + 9} Z`,
    ink: path(d`M${x - r} ${y} C${x - r} ${y + r * 0.8} ${x + r} ${y + r * 0.8} ${x + r} ${y}`) + thin(d`M${x - r * 0.62} ${y + r * 0.22} L${x + r * 0.62} ${y - r * 0.22}`, 2.2),
  });
  const a = pill(72, 148, 30); const b = pill(166, 154, 30);
  draw('die Tablette', picture(
    pencil(path(STRIP, { fill: P.graphite })),
    pen(path(STRIP), ...full.map(([x, y]) => circle(x, y, 17, { fill: 'paper' })), circle(empty[0], empty[1], 17, { 'stroke-width': 1.6 }),
      circle(empty[0], empty[1], 10, { 'stroke-width': 1.3 })),
    pencil(...full.map(([x, y]) => circle(x, y, 17, { fill: P.coral }))),
    pen(...full.map(([x, y]) => gleam(x - 7, y + 4, x + 1, y - 10, 3)), paper(a.body), paper(b.body)),
    pencil(path(a.body, { fill: P.coral }), path(b.body, { fill: P.coral })),
    pen(path(a.body), a.ink, path(b.body), b.ink),
  ));
}

{
  // A drop: one, large, just fallen from the tip of a dropper, its rings below.
  const TIP: Pt = [122, 58];
  const t = turn(TIP, 64);
  const GLASS = mapPath('M119 58 L125 58 L132 40 V14 H112 V40 Z', t);
  const LIQ = mapPath('M119.5 56 L124.5 56 L130 40 V30 H114 V40 Z', t);
  const COLLAR = mapPath('M107 6 H137 V14 H107 Z', t);
  const BULB = mapPath('M110 6 C106 -26 138 -26 134 6 Z', t);
  const DROP = 'M116 76 C128 102 154 118 154 140 C154 160 138 172 116 172 C94 172 78 160 78 140 C78 118 104 102 116 76 Z';
  draw('der Tropfen', picture(
    pen(paper(GLASS)),
    pencil(path(LIQ, { fill: P.sky }), path(DROP, { fill: P.sky }), path(BULB, { fill: P.brown })),
    pen(path(GLASS), path(COLLAR, { fill: 'paper' }), path(BULB), path(DROP), gleam(94, 150, 102, 122, 5),
      thin('M66 108 C62 116 62 124 66 130 M166 108 C170 116 170 124 166 130', 2.2),
      path('M70 182 C88 192 144 192 162 182', { 'stroke-width': 2.2 })),
  ));
}

{
  // Blood: the pricked forefinger held up, one round red drop standing on its tip and one
  // on its way down.
  const HAND = 'M74 194 L74 164 C62 152 56 134 62 122 C68 114 78 120 84 134 L88 140 L88 74 C88 56 114 56 114 74 L114 112 C116 102 134 102 135 114 C139 106 155 108 156 120 C161 114 176 118 174 132 L170 160 C168 172 160 180 156 184 L156 194 Z';
  const DROP = 'M101 12 C108 26 118 34 118 45 C118 55 110 62 101 62 C92 62 84 55 84 45 C84 34 94 26 101 12 Z';
  draw('das Blut', picture(
    pencil(path(HAND, { fill: P.skin1 })),
    pen(path(HAND), thin('M114 112 V128 M135 114 L134 130 M156 120 L153 134 M84 134 C90 146 92 156 90 164 M92 100 C98 104 104 104 110 100 M92 72 C96 66 106 66 110 72', 2.2)),
    pen(paper(DROP)),
    pencil(path(DROP, { fill: P.brick }), drop(146, 62, 1.9, { fill: P.brick })),
    pen(path(DROP), gleam(92, 52, 97, 34, 3), drop(146, 62, 1.9)),
  ));
}

{
  // A vaccination: close on the shoulder, the T-shirt sleeve pushed up, the needle in
  // the bare upper arm, a white-gloved hand on the syringe.
  const b = big(68, 54, { skin: P.skin3, hair: 'short', hp: P.brown, top: P.sky }, 25, 42);
  const ARM = 'M96 100 C122 102 132 122 132 146 C132 164 130 178 132 192 L100 192 C100 170 94 160 94 146 C92 128 90 108 96 100 Z';
  const SLEEVE = 'M86 90 C116 90 136 108 138 130 C122 124 104 128 90 138 Z';
  const t = (p: Pt): Pt => { const [x, y] = turn([129, 152], -24)(p); return [x - 8, y + 2]; };
  const BARREL = mapPath(roundRect(146, 141, 52, 22, 3), t);
  const LIQ = mapPath('M148 143 H176 V161 H148 Z', t);
  const HUB = mapPath('M138 147 H146 V157 H138 Z', t);
  const ROD = mapPath('M198 149 H214 V155 H198 Z M214 140 H220 V164 H214 Z', t);
  const h = fist(...(t([188, 170]) as [number, number]), 'none', 14);
  const CUFFED = 'M181 154 L195 142 L233 175 L233 192 L207 192 Z';
  draw('die Impfung', picture(
    pencil(b.fill),
    pen(b.front, paper(ARM)),
    pencil(path(ARM, { fill: P.skin3 })),
    pen(path(ARM), paper(SLEEVE)),
    pencil(path(SLEEVE, { fill: P.sky })),
    pen(path(SLEEVE), thin('M90 132 C104 122 122 119 136 123', 1.8), path(mapPath('M128 152 H139', t), { 'stroke-width': 2.2 }),
      paper(BARREL), paper(HUB), paper(ROD), paper(CUFFED), h.mask),
    pencil(path(CUFFED, { fill: P.sky })),
    pen(path(LIQ, { 'stroke-width': 1.6 }), path(BARREL), thin(mapPath('M156 141 V150 M166 141 V150 M176 141 V150 M186 141 V150', t)), path(HUB), path(ROD), path(CUFFED), h.mask, h.ink),
  ));
}

{
  // Examining: the patient's bare back to us, the doctor at the side with the
  // stethoscope in her ears, its disc held to the back.
  const BACK = 'M62 88 C36 92 22 108 22 134 L28 192 L122 192 L128 134 C128 108 114 92 88 88 Z';
  const HAIR = 'M50 62 C44 30 62 24 76 24 C92 24 108 34 100 62 C98 74 92 80 86 80 L66 80 C58 80 52 72 50 62 Z';
  const b = big(184, 54, { skin: P.skin1, hair: 'bun', hp: P.brown }, 21, 34);
  const ARM = tube([[162, b.s + 14], [152, 148], [112, 132]], 22, 15);
  const h = fist(107, 130, P.skin1, 10);
  draw('untersuchen', picture(
    pen(paper(BACK), circle(75, 56, 26, { fill: 'paper' }), b.back),
    pencil(path(BACK, { fill: P.skin3 }), circle(75, 56, 26, { fill: P.skin3 }), b.fill, path(HAIR, { fill: P.brown })),
    pen(path(BACK), path(HAIR), thin('M58 80 V90 M92 80 V90', 2.6), thin('M75 100 V176 M46 112 C52 122 60 128 66 130 M104 112 C98 122 90 128 84 130', 1.8), b.front,
      paper(ARM), path('M167 52 C160 66 162 86 178 92 M201 52 C208 66 204 88 188 92 M178 92 C182 96 186 96 188 92', { 'stroke-width': 2.2 }),
      path('M183 95 C180 120 150 128 130 108 C118 96 96 98 96 116', { 'stroke-width': 3 }),
      circle(96, 126, 11, { fill: 'paper' }), circle(96, 126, 4)),
    pencil(h.fill),
    pen(path(ARM), h.ink),
  ));
}

{
  // An operation: the big theatre lamp, two surgeons in caps and masks over the table,
  // the patient asleep under the green drape.
  const surgeon = (x: number) => {
    const BODY = d`M${x - 34} 148 C${x - 34} 108 ${x - 18} 100 ${x} 100 C${x + 18} 100 ${x + 34} 108 ${x + 34} 148 Z`;
    const CAP = d`M${x - 20} 78 C${x - 24} 46 ${x + 24} 46 ${x + 20} 78 C${x + 10} 72 ${x - 10} 72 ${x - 20} 78 Z`;
    const MASK = d`M${x - 16} 85 C${x - 6} 81 ${x + 6} 81 ${x + 16} 85 L${x + 13} 98 C${x + 6} 104 ${x - 6} 104 ${x - 13} 98 Z`;
    return { BODY, CAP, MASK, head: { cx: x, cy: 82, r: 19 } };
  };
  const a = surgeon(58); const b = surgeon(182);
  const DRAPE = 'M64 154 C78 132 112 134 132 140 C160 128 196 138 222 154 L222 168 L64 168 Z';
  const LAMP = 'M80 32 C84 8 156 8 160 32 Z';
  draw('die Operation', picture(
    pencil(path('M84 36 L156 36 L176 112 L64 112 Z', { fill: P.ochre })),
    pen(path('M120 4 V14', { 'stroke-width': 4 }), paper(LAMP), ellipse(120, 33, 40, 6, { fill: 'paper' }), circle(104, 24, 4), circle(120, 20, 4), circle(136, 24, 4),
      paper(`${a.BODY} ${b.BODY}`), circle(a.head.cx, a.head.cy, a.head.r, { fill: 'paper' }), circle(b.head.cx, b.head.cy, b.head.r, { fill: 'paper' })),
    pencil(path(`${a.BODY} ${b.BODY} ${a.CAP} ${b.CAP}`, { fill: P.leaf }), circle(a.head.cx, a.head.cy, 19, { fill: P.skin2 }), circle(b.head.cx, b.head.cy, 19, { fill: P.skin2 })),
    pen(path(`${a.BODY} ${b.BODY}`), circle(a.head.cx, a.head.cy, 19), circle(b.head.cx, b.head.cy, 19), path(`${a.CAP} ${b.CAP}`), paper(`${a.MASK} ${b.MASK}`),
      thin('M42 85 L39 78 M74 85 L77 78 M166 85 L163 78 M198 85 L201 78'), paper(DRAPE), circle(44, 154, 14, { fill: 'paper' })),
    pencil(path(`${a.MASK} ${b.MASK} ${DRAPE}`, { fill: P.leaf }), circle(44, 154, 14, { fill: P.skin2 }), path('M30 152 C28 134 60 134 58 152 C50 146 38 146 30 152 Z', { fill: P.leaf })),
    pen(path(DRAPE), circle(44, 154, 14), paper('M30 152 C28 134 60 134 58 152 C50 146 38 146 30 152 Z'), rect(16, 168, 210, 9, { rx: 3 }), path('M48 177 V192 M196 177 V192', { 'stroke-width': 4 })),
  ));
}

{
  // An allergy: a sneeze that will not stop, and the cat that sets it off, sitting by.
  const H: Pt = [160, 64];
  const TORSO = 'M168 90 C204 96 218 130 216 192 L140 192 C140 160 134 128 144 100 C150 94 160 90 168 90 Z';
  const HAIR = 'M134 56 C136 30 170 24 184 40 C200 54 194 84 182 96 C174 92 170 82 170 74 C168 58 152 46 134 56 Z';
  const CAT = 'M22 176 C14 152 24 128 40 118 C32 108 30 96 32 80 L44 90 C50 88 58 88 64 90 L76 80 C78 96 76 108 68 118 C80 130 86 152 80 176 Z';
  const TAIL = 'M78 176 C98 178 108 164 102 146 C100 138 90 140 92 148 C96 160 88 166 80 164 Z';
  const ARM = tube([[186, 122], [152, 160], [126, 124]], 24, 15);
  const h = fist(122, 118, P.skin2, 11);
  const TISSUE = 'M104 108 C110 100 118 108 126 104 C134 108 130 116 134 122 C126 128 122 120 114 126 C108 122 100 116 104 108 Z';
  draw('die Allergie', picture(
    pen(paper(TORSO), circle(H[0], H[1], 28, { fill: 'paper' }), paper(TAIL), paper(CAT)),
    pencil(path(TORSO, { fill: P.coral }), circle(H[0], H[1], 28, { fill: P.skin2 }), path(HAIR, { fill: P.ochre }), path(`${CAT} ${TAIL}`, { fill: P.ochre })),
    pen(path(TORSO), circle(H[0], H[1], 28), path(HAIR), path(TAIL), path(CAT),
      thin('M36 100 L18 98 M36 106 L20 110 M72 100 L90 98 M72 106 L88 110 M46 100 V104 M62 100 V104 M38 140 C44 146 48 146 52 144 M46 176 V152 M62 176 V152', 1.8),
      paper(ARM), h.mask),
    pencil(path(ARM, { fill: P.coral }), h.fill),
    pen(path(ARM), h.ink, paper(TISSUE),
      path('M124 68 L106 58 M122 82 L98 82 M128 52 L116 36', { 'stroke-width': 3 }), circle(96, 62, 3), circle(104, 70, 2.4), circle(108, 42, 3), circle(94, 96, 2.4)),
  ));
}

{
  // A bone: the big one, two knobs at each end, lying aslant.
  const BONE = mapPath('M66 86 H174 C170 66 198 58 204 76 C220 74 228 94 212 100 C228 106 220 126 204 124 C198 142 170 134 174 114 H66 C70 134 42 142 36 124 C20 126 12 106 28 100 C12 94 20 74 36 76 C42 58 70 66 66 86 Z', turn([120, 100], -32));
  const SHADE = mapPath('M70 108 H170 C180 112 180 122 190 126 M28 108 C30 116 36 116 42 116', turn([120, 100], -32));
  draw('der Knochen', picture(
    pencil(shadow(120, 76, 180), path(BONE, { fill: P.camel })),
    pen(path(BONE), thin(SHADE, 1.6), thin(mapPath('M84 94 H104 M140 94 H148', turn([120, 100], -32)))),
  ));
}

{
  // A muscle: an arm flexed, seen with its shoulder, and only the biceps pencilled.
  const ARM = 'M24 192 L24 132 C24 110 38 98 58 100 C74 102 84 112 92 112 C102 86 142 82 156 108 C160 114 164 118 168 120 L174 74 C164 68 160 52 168 42 C174 28 204 26 212 40 C220 52 214 70 204 74 L206 138 C206 160 188 168 170 164 C140 160 110 172 86 164 C74 166 66 176 66 192 Z';
  const BICEPS = 'M90 118 C100 88 142 84 158 116 C142 132 108 136 90 118 Z';
  draw('der Muskel', picture(
    pen(paper(ARM)),
    pencil(path(BICEPS, { fill: P.coral })),
    pen(path(ARM), path(BICEPS), thin('M108 112 C118 102 132 102 142 108 M58 100 C68 120 66 146 50 160 M178 44 C184 52 196 52 204 46 M186 34 V44 M198 34 L196 45 M176 74 C186 78 196 78 204 74 M170 120 C176 126 178 134 176 142', 1.8),
      path('M82 78 L70 62 M122 70 V48 M152 78 L160 62', { 'stroke-width': 3 })),
  ));
}

// ====================================================================================
// Inside: a plain body in outline, head to hips, and the one organ pencilled.

const TRUNK = 'M108 46 V52 C108 58 88 58 70 66 C54 74 50 90 46 116 L38 190 H56 L68 118 C70 144 74 166 70 192 H170 C166 166 170 144 172 118 L184 190 H202 L194 116 C190 90 186 74 170 66 C152 58 132 58 132 52 V46';
const trunk = () => path(TRUNK) + circle(120, 29, 20);

{
  // The lungs: the windpipe forking into the two lobes.
  const L = 'M111 82 C96 74 80 98 78 124 C76 142 76 156 86 156 C96 148 110 146 114 142 C118 124 118 96 111 82 Z';
  const R = mapPath(L, ([x, y]) => [240 - x, y]);
  draw('die Lunge', picture(
    pen(trunk()),
    pencil(path(`${L} ${R}`, { fill: P.coral })),
    pen(path(L), path(R), path('M116 62 V94 L102 110 M124 62 V94 L138 110 M108 104 L97 106 M132 104 L143 106 M107 105 L106 120 M133 105 L134 120', { 'stroke-width': 2.2 }),
      thin('M116 68 H124 M116 76 H124 M116 84 H124')),
  ));
}

{
  // The stomach: the gullet running down into the curved bag, and its way out.
  const BAG = 'M124 94 C132 88 138 80 152 84 C170 90 170 122 156 140 C142 156 116 160 100 148 C94 144 92 152 92 164 L80 164 C78 144 84 130 98 132 C112 134 122 130 124 118 C126 110 122 102 116 96 Z';
  draw('der Magen', picture(
    pen(trunk()),
    pen(path('M115 50 C115 70 114 84 116 96 M125 50 C125 70 124 84 124 94', { 'stroke-width': 2.2 })),
    pencil(path(BAG, { fill: P.ochre })),
    pen(path(BAG), thin('M152 96 C160 106 158 124 148 134 M132 140 C124 144 116 144 110 142'), path('M115 96 L124 94', { fill: 'none', stroke: undefined, 'stroke-width': 1.3 })),
  ));
}

{
  // The intestine: the wide gut framing the belly, the narrow one looped back and forth
  // inside it.
  const BIG = 'M88 176 C74 176 74 162 78 156 C72 146 72 134 78 126 C72 108 82 92 98 96 C106 88 118 90 122 96 C130 88 144 90 148 98 C164 94 170 110 164 122 C172 134 170 150 162 156 C168 172 154 180 142 174 C136 180 130 178 128 172 L128 160 C136 158 146 166 148 154 C158 146 150 136 152 130 C160 120 152 106 142 114 C134 104 126 108 122 112 C114 104 106 106 100 112 C86 108 88 122 92 128 C84 138 88 146 92 152 C86 160 94 164 100 160 Z';
  const COILS = 'M100 122 C104 112 114 116 120 118 C128 112 142 114 142 124 C152 128 150 140 142 144 C150 154 142 166 132 162 C128 170 114 170 110 162 C98 166 90 154 98 146 C90 138 92 124 100 122 Z';
  const FOLDS = 'M102 130 C110 122 116 138 126 130 C134 122 140 128 136 134 M100 146 C108 138 112 152 120 146 C128 138 132 154 140 148 M108 158 C114 152 120 162 128 156';
  draw('der Darm', picture(
    pen(trunk()),
    pencil(path(BIG, { fill: P.brick }), path(COILS, { fill: P.coral })),
    pen(path(BIG), path(COILS), path(FOLDS, { 'stroke-width': 2.2 })),
  ));
}

// ====================================================================================
// Outside: the body part pencilled, the body round it in ink.

{
  // A toe: a bare foot seen from above, the big toe pencilled and pointed at.
  const FOOT = 'M80 8 C82 40 80 58 74 76 C66 98 62 114 64 128 C50 126 46 138 52 146 C58 152 68 150 72 144 C68 160 76 166 86 160 C90 176 108 176 110 160 C114 176 134 176 136 156 C136 150 137 142 138 136 C140 150 140 186 164 186 C190 186 190 156 182 132 C176 114 164 96 160 74 C156 54 158 30 160 8';
  const TOE = 'M139 138 C146 128 172 126 181 134 C189 158 188 186 164 186 C142 186 138 162 139 138 Z';
  draw('der Zeh', picture(
    pencil(path(TOE, { fill: P.skin3 })),
    pen(path(FOOT), path(TOE), paper('M152 176 C152 164 174 164 174 176 C172 182 156 182 152 176 Z', 2.2), thin('M72 144 C76 138 76 132 74 128 M86 160 C92 154 92 146 90 142 M110 160 C114 152 114 144 112 138 M136 156 C138 150 138 140 136 136'),
      path('M214 176 L194 168 M194 168 L204 164 M194 168 L198 178', { 'stroke-width': 4 })),
  ));
}

{
  // A thumb: up, out of a closed hand; only the thumb pencilled.
  const HAND = 'M92 104 C108 98 122 102 124 100 C150 96 180 96 182 112 C192 114 192 132 180 136 C188 140 188 156 176 160 C182 166 178 180 166 180 C146 184 112 184 92 172 L92 104 M180 136 H142 M176 160 H142 M182 112 H142';
  const THUMB = 'M92 108 C92 90 98 72 100 56 C102 40 100 20 115 18 C132 16 134 34 132 50 C130 68 130 82 136 94 C142 108 132 124 120 130 C110 140 100 146 92 148 Z';
  const CUFF = 'M46 100 H92 V180 H46 Z';
  draw('der Daumen', picture(
    pen(path(HAND), path(CUFF)),
    pen(paper(THUMB)),
    pencil(path(THUMB, { fill: P.skin2 })),
    pen(path(THUMB), paper('M108 28 C110 22 122 22 124 28 V40 C122 46 110 46 108 40 Z', 2.2), thin('M106 64 C112 67 120 67 127 64 M76 100 V180'),
      path('M184 40 L150 50 M150 50 L162 37 M150 50 L167 54', { 'stroke-width': 4 })),
  ));
}

{
  // A shoulder: the upper body, one shoulder pencilled, the other hand laid on it.
  const BODY = 'M104 74 V82 C104 90 78 90 62 100 C46 110 44 128 40 152 L36 192 H64 L70 152 L74 192 H166 L170 152 L176 192 H204 L200 152 C196 128 194 110 178 100 C162 90 136 90 136 82 V74';
  const SH = 'M148 92 C160 93 170 95 178 100 C192 109 196 126 199 144 C190 152 178 152 170 146 C170 124 164 104 148 92 Z';
  draw('die Schulter', picture(
    pen(path(BODY), circle(120, 50, 27), thin('M70 152 L72 128 M170 152 L169 138 M108 100 C116 104 124 104 132 100', 2.2)),
    pencil(path(SH, { fill: P.skin2 })),
    pen(path(SH), path('M222 68 L190 96 M190 96 L196 78 M190 96 L209 93', { 'stroke-width': 4 })),
  ));
}

{
  // The sauna: a wood-lined cabin, one in a towel sitting on the bench, knees forward and
  // feet on the floor, a drop of sweat, the stove of hot stones steaming beside.
  const b = big(76, 52, { skin: P.skin2, hair: 'bun', hp: P.coral, top: P.skin2 }, 20, 32, 120);
  const TOWEL = 'M45 94 C62 100 90 100 107 94 L111 132 C122 140 122 158 108 162 C96 165 84 161 76 157 C68 161 56 165 44 162 C30 158 30 140 41 132 Z';
  const LEG = 'M48 161 C54 163 62 163 68 160 L67 180 C72 180 74 182 74 186 H48 C47 182 50 180 51 178 Z';
  const LEGS = `${LEG} ${mapPath(LEG, ([x, y]) => [152 - x, y])}`;
  const BENCH = 'M10 144 H142 V158 H10 Z';
  const STOVE = 'M156 140 H214 V186 H156 Z';
  const STONES = 'M156 140 L160 127 L174 125 L180 140 Z M180 140 L183 128 L198 126 L204 140 Z M200 140 L206 129 L214 132 L214 140 Z M166 126 L172 115 L187 114 L190 127 Z M190 126 L193 117 L204 118 L207 129 Z';
  draw('die Sauna', picture(
    pencil(rect(10, 12, 220, 174, { fill: P.camel })),
    pen(rect(10, 12, 220, 174), thin('M10 40 H230 M10 68 H230 M10 96 H36 M118 96 H230 M140 124 H146'), b.back),
    pencil(b.fill),
    pen(b.front, paper(BENCH), thin('M10 151 H142'), path('M20 158 V186 M132 158 V186', { 'stroke-width': 4 }), paper(TOWEL), paper(LEGS), paper(STOVE), paper(STONES, 2.2),
      thin('M164 152 H206 M164 162 H206 M164 172 H206', 2.2), steam(186, 104, 20)),
    pencil(path(TOWEL, { fill: P.coral }), path(LEGS, { fill: P.skin2 })),
    pen(path(TOWEL), path(LEGS), thin('M46 110 C62 115 90 115 106 110 M76 157 C76 148 74 142 70 138', 1.8), drop(110, 52, 1)),
  ));
}

{
  // Waking up: sitting up in bed, both arms stretched high, the sun rising in the window.
  const b = big(108, 80, { skin: P.skin1, hair: 'curly', hp: P.coral, top: P.sky }, 22, 30, 150);
  const AL = tube([[86, b.s + 14], [52, 98], [42, 56]], 18, 12);
  const AR = tube([[130, b.s + 14], [164, 98], [174, 56]], 18, 12);
  const h1 = fist(41, 46, P.skin1, 9); const h2 = fist(175, 46, P.skin1, 9);
  const COVER = 'M34 146 C60 132 82 146 108 140 C142 132 164 150 208 140 L212 180 H34 Z';
  const HEADB = 'M14 100 C14 90 32 90 32 100 V188 H14 Z';
  const WIN = 'M188 68 H228 V116 H188 Z';
  draw('aufwachen', picture(
    pen(path(HEADB), path(WIN), b.back),
    pencil(b.fill, path('M190 114 C190 90 226 90 226 114 Z', { fill: P.coral })),
    pen(b.front, path('M192 114 C192 92 224 92 224 114 M208 92 V76 M196 96 L191 86 M220 96 L225 86', { 'stroke-width': 2.2 }), paper(AL), paper(AR), h1.mask, h2.mask),
    pencil(path(AL, { fill: P.sky }), path(AR, { fill: P.sky }), h1.fill, h2.fill),
    pen(path(AL), path(AR), h1.ink, h2.ink, paper(COVER)),
    pencil(path(COVER, { fill: P.sky })),
    pen(path(COVER), thin('M60 152 C62 162 60 170 62 178 M160 152 C158 162 160 170 158 178'), rect(32, 180, 188, 8, { rx: 2 }), thin('M74 46 L68 36 M108 40 V28 M142 46 L148 36', 2.6)),
  ));
}

{
  // A nappy: waist band with its two sticky tabs, the pinched middle, the round seat.
  const BODY = 'M48 52 C84 62 156 62 192 52 L196 92 C168 102 160 122 160 140 C160 164 144 176 120 176 C96 176 80 164 80 140 C80 122 72 102 44 92 Z';
  const BAND = 'M48 52 C84 62 156 62 192 52 L193.5 68 C156 78 84 78 46.5 68 Z';
  const TABL = 'M28 64 L68 72 L66 92 L26 84 Z';
  const TABR = mapPath(TABL, ([x, y]) => [240 - x, y]);
  draw('die Windel', picture(
    pencil(shadow(120, 56, 180)),
    pen(paper(BODY)),
    pencil(path(BAND, { fill: P.sky })),
    pen(path(BODY), path(BAND), thin('M80 140 C84 120 76 104 62 96 M160 140 C156 120 164 104 178 96 M70 52 V72 M170 52 V72', 1.8), paper(TABL), paper(TABR)),
    pencil(path(TABL, { fill: P.coral }), path(TABR, { fill: P.coral })),
    pen(path(TABL), path(TABR), circle(120, 112, 17, { fill: 'paper', 'stroke-width': 2.2 }), circle(108, 98, 6, { fill: 'paper', 'stroke-width': 2.2 }), circle(132, 98, 6, { fill: 'paper', 'stroke-width': 2.2 })),
  ));
}

{
  // A changing table: the chest with the padded, high-sided mat on top, a baby lying on
  // it, nappies stacked on the open shelf below.
  const CHEST = 'M46 102 H194 V184 H46 Z';
  const MAT = 'M30 62 C36 56 46 60 46 72 C70 92 170 92 194 72 C194 60 204 56 210 62 L206 102 H34 Z';
  const BABY = 'M98 66 C108 62 116 62 122 64 L126 46 C126 38 138 38 137 47 L135 64 C140 64 146 64 150 66 L164 46 C170 40 180 46 174 54 L160 70 C164 82 150 88 136 86 C122 88 108 86 98 82 Z';
  const nappies = [0, 1, 2].map((i) => roundRect(62, 162 - i * 12, 48, 11, 5)).join(' ');
  draw('der Wickeltisch', picture(
    pencil(path(CHEST, { fill: P.camel })),
    pen(path(CHEST), rect(54, 112, 132, 64, { fill: 'paper' }), path('M120 112 V176', { 'stroke-width': 2.2 }), thin('M120 144 H186', 2.2), paper(nappies, 2.2),
      circle(153, 128, 3), circle(153, 160, 3), paper(MAT)),
    pencil(path(MAT, { fill: P.sky })),
    pen(path(MAT), paper(BABY), circle(84, 70, 15, { fill: 'paper' })),
    pencil(circle(84, 70, 15, { fill: P.skin1 })),
    pen(path(BABY), circle(84, 70, 15), thin('M82 56 C80 48 90 48 88 54 M108 74 C114 70 122 72 126 78 M140 72 C146 76 152 76 158 72', 2.2)),
  ));
}

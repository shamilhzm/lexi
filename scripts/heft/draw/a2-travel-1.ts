// A2 travel 1: boats and water, the air and the rails, ways and borders, places to stay
// and what you travel in. Where A1 drew the near neighbour (Schiff, rudern, Flugzeug,
// Straße, Autobahn, Koffer), and A2 the home's Schlafzimmer, the picture here is built
// to differ from it.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, roundRect,
  figure, layers3, mapPath, turn, circlePath, smaller, warp, table, type Pt,
  type FigureParts,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A box as a path. */
const box = (x: number, y: number, w: number, h: number) => d`M${x} ${y} H${x + w} V${y + h} H${x} Z`;
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const mask = (dd: string) => path(dd, { fill: 'paper' });
const fill = (dd: string, col: string) => path(dd, { fill: col });
/** A wheel: graphite tyre, paper hub. */
const tyres = (r: number, ...cs: Pt[]) => ({
  mask: cs.map(([x, y]) => circle(x, y, r, { fill: 'paper' })).join(''),
  fill: cs.map(([x, y]) => circle(x, y, r, { fill: P.graphite })).join(''),
  ink: cs.map(([x, y]) => circle(x, y, r) + circle(x, y, r * 0.42, { fill: 'paper', 'stroke-width': 1.8 })).join(''),
});

/** A figure's parts moved sideways, so `smaller` can shrink it where it should stand. */
const shifted = (dx: number, f: FigureParts): FigureParts => {
  const m = (s: string) => warp(s, ([x, y]) => [x + dx, y], () => 1);
  return { back: m(f.back), fill: m(f.fill), front: m(f.front) };
};

// ====================================================================================
// On the water.

/** A wave line from x0 to x1 at y, and the sea below it to `bottom`. */
const wave = (x0: number, x1: number, y: number, amp = 4) => {
  let s = d`M${x0} ${y}`;
  const step = (x1 - x0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = x0 + i * step;
    s += d` C${a + step * 0.3} ${y - amp} ${a + step * 0.7} ${y + amp} ${a + step} ${y}`;
  }
  return s;
};

{
  // A small boat with an outboard motor, floating empty, tied by its rope to a post:
  // no sail and nobody rowing.
  const HULL = 'M38 112 H206 C204 132 190 148 170 152 H70 C54 150 44 134 38 112 Z';
  const SEA = wave(8, 232, 146, 4) + ' V184 H8 Z';
  const MOTOR = 'M22 96 C22 88 28 86 36 86 C44 86 48 90 46 100 L44 108 H26 Z';
  draw('das Boot', picture(
    pencil(fill(HULL, P.coral), fill(MOTOR, P.graphite), fill(box(212, 74, 12, 74), P.graphite)),
    pen(path(HULL), path(MOTOR), path('M34 108 L40 150', { 'stroke-width': 3.6 }), path('M30 150 L52 156 M32 160 L50 148', { 'stroke-width': 2.2 }),
      rect(36, 105, 172, 9, { rx: 3, fill: 'paper' }), path('M52 126 H198 M62 140 H184', { 'stroke-width': 1.6 }),
      path(box(212, 74, 12, 74), { 'stroke-width': 2.4 }), thin('M212 82 H224', 2)),
    pen(path('M190 106 C196 120 204 112 214 94', { 'stroke-width': 2 }), circle(188, 105, 4, { 'stroke-width': 2 })),
    pen(mask(SEA)),
    pencil(fill(SEA, P.sky)),
    pen(thin(wave(8, 232, 146, 4), 2.2), thin('M30 166 C42 162 52 170 64 166 M104 172 C116 168 126 176 138 172 M172 164 C184 160 194 168 206 164')),
  ));
}

{
  // Sailing: someone in a small dinghy leaning out, the sheet in hand, the great sail
  // full of wind.
  const SAIL = 'M108 18 C140 44 158 84 164 126 C146 122 128 122 108 126 Z';
  const JIB = 'M100 34 C80 60 56 96 34 122 C56 120 78 122 100 124 Z';
  const HULL = 'M28 140 H212 C206 156 194 166 176 168 H66 C50 164 38 154 28 140 Z';
  const f = figure({
    head: [198, 84], neck: [192, 98], hip: [182, 136],
    farArm: [[190, 102], [176, 118], [164, 118]], nearArm: [[192, 104], [182, 124], [166, 120]],
    farLeg: [[180, 136], [154, 126], [144, 144]], nearLeg: [[184, 138], [160, 130], [150, 146]], farFoot: 0, nearFoot: 0,
  }, { skin: P.skin2, hair: 'short', hairPencil: P.brown, face: -1 });
  draw('segeln', picture(
    pencil(fill(SAIL, P.coral)),
    pen(path(SAIL), path(JIB), thin('M108 126 H168', 3), path('M106 12 V142', { 'stroke-width': 3.6 }),
      thin('M108 60 C124 62 136 62 144 60 M108 92 C128 96 146 94 157 92')),
    ...layers3(f, { front: thin('M164 126 L166 120', 1.8) }),
    pen(mask(HULL)),
    pencil(fill(HULL, P.brown)),
    pen(path(HULL), thin('M42 152 H198'), thin(wave(8, 232, 170, 4), 2.2), thin('M14 182 C26 178 36 186 48 182 M96 184 C108 180 118 188 130 184 M178 182 C190 178 200 186 212 182')),
  ));
}

{
  // Surfing: a surfer crouched on the board, arms out, riding the face of a curling wave.
  const WAVE = 'M8 176 C40 172 52 130 62 92 C74 46 114 22 158 30 C186 36 202 56 198 78 C190 62 170 56 154 62 C132 72 130 102 148 130 C166 156 196 164 232 164 V188 H8 Z';
  const FOAM = 'M158 30 C186 36 202 56 198 78 C194 74 190 80 186 74 C184 80 176 74 178 68 C172 72 166 66 168 60 C160 62 154 60 154 62 C146 52 148 36 158 30 Z';
  const BOARD = 'M88 146 C112 138 160 140 200 122 C212 118 214 124 204 130 C172 150 126 162 96 156 C84 154 82 148 88 146 Z';
  const f = figure({
    head: [150, 68], neck: [146, 82], hip: [136, 112],
    farArm: [[146, 88], [166, 92], [188, 84]], nearArm: [[142, 88], [120, 96], [102, 80]],
    farLeg: [[136, 112], [164, 118], [162, 140]], nearLeg: [[136, 114], [114, 126], [118, 148]], farFoot: 0, nearFoot: 0,
  }, { skin: P.skin4, hair: 'curly', hairPencil: P.skin4, top: P.coral });
  draw('surfen', picture(
    pencil(fill(WAVE, P.sky)),
    pen(thin(WAVE.replace(/ V188 H8 Z$/, ''), 2.6), mask(FOAM), thin('M34 172 C56 150 64 118 72 92 M58 176 C80 154 84 126 92 100 M84 62 C96 46 116 38 136 40', 1.8), mask(BOARD)),
    pencil(fill(BOARD, P.coral)),
    ...layers3(f, {
      back: path(BOARD) + thin('M96 151 C130 154 170 140 202 126'),
      front: thin('M120 172 C132 168 142 176 154 172 M184 176 C194 172 202 180 214 176') + circle(206, 140, 3, { 'stroke-width': 1.6 }) + circle(216, 150, 2.4, { 'stroke-width': 1.6 }),
    }),
  ));
}

{
  // A harbour: the stone quay with its bollard and ropes, a ship moored to it, a little
  // sailing boat beside, the tall crane over them all and the gulls.
  const QUAY = 'M156 132 H232 V186 H156 Z';
  const SEA = wave(6, 156, 152, 3) + ' V186 H6 Z';
  const SHIP = 'M50 122 H152 V152 C140 160 70 160 62 152 Z';
  const HOUSE = 'M106 122 V100 H142 V122 Z';
  const BOAT = 'M8 140 H46 C44 150 38 156 30 156 H20 C14 154 10 148 8 140 Z';
  const CRANE = 'M184 132 L192 28 H206 L214 132';
  draw('der Hafen', picture(
    pencil(fill(QUAY, P.graphite), fill(SHIP, P.brick), fill(CRANE + ' Z', P.brick)),
    pen(path(CRANE), thin('M186 108 L212 108 L188 78 L209 78 L190 52 L207 52', 2), path('M178 28 H216 V16 H178 Z', { fill: 'paper' }),
      path('M178 18 L92 30 L178 28', { 'stroke-width': 2.2 }), thin('M104 30 V58', 2), rect(92, 58, 26, 16, { fill: 'paper' }), thin('M100 58 V74 M109 58 V74')),
    pen(mask(HOUSE), path(SHIP), path(HOUSE), thin(box(112, 106, 7, 8) + ' ' + box(126, 106, 7, 8)), rect(128, 86, 10, 14, { fill: 'paper' }),
      circle(78, 136, 3, { fill: 'paper', 'stroke-width': 1.6 }), circle(94, 136, 3, { fill: 'paper', 'stroke-width': 1.6 }), circle(110, 136, 3, { fill: 'paper', 'stroke-width': 1.6 }), circle(126, 136, 3, { fill: 'paper', 'stroke-width': 1.6 })),
    pen(mask(BOAT), path(BOAT), path('M28 140 V76 L52 130 H28', { 'stroke-width': 2.2 })),
    pen(mask(SEA), mask(QUAY), path(QUAY), thin('M156 150 H232 M156 168 H232 M180 132 V150 M214 132 V150 M196 150 V168 M224 168 V186 M176 168 V186', 1.6)),
    pencil(fill(SEA, P.sky)),
    pen(thin(wave(6, 156, 152, 3), 2.2), path('M162 132 V122 C162 116 174 116 174 122 V132 Z', { fill: 'paper' }), thin('M150 134 C154 142 160 136 165 126', 2.2),
      thin('M20 170 C32 166 40 174 52 170 M84 176 C96 172 106 180 118 176 M128 166 C136 163 142 169 150 166 M48 42 C52 38 56 38 60 44 C64 38 68 38 72 42 M70 66 C73 63 76 63 79 68 C82 63 85 63 88 66')),
  ));
}

// ====================================================================================
// In the air. The airliner is travel-1's own, turned about its middle.

const PLANE = {
  body: 'M20 92 C30 88 40 87 52 87 H184 C202 87 216 93 226 102 C216 111 202 116 184 116 H58 C44 116 32 108 20 92 Z',
  fin: 'M26 90 L16 50 H30 L64 87 Z',
  tail: 'M34 100 L18 112 H30 L56 102 Z',
  farWing: 'M120 87 L100 66 H110 L148 87 Z',
  wing: 'M112 108 L78 150 H94 L156 110 Z',
  engine: 'M104 126 H130 C136 126 140 129 140 133 C140 137 136 140 130 140 H104 C100 140 98 137 98 133 C98 129 100 126 104 126 Z',
  lines: 'M200 95 L212 95 L217 100 H202 Z M184 91 H192 V110 H184 Z',
};
/** The plane at k of its size, nose up by deg, its middle at c. `gear` hangs the wheels. */
function plane(c0: Pt, k: number, deg: number, gear: boolean) {
  const t = turn(c0, -deg);
  const f = ([x, y]: Pt): Pt => t([c0[0] + (x - 122) * k, c0[1] + (y - 101) * k]);
  const m = (s: string) => mapPath(s, f);
  const wheels = gear ? [f([96, 144]), f([190, 134])] : [];
  const struts = gear ? m('M96 116 L96 140 M188 115 L190 130') : '';
  return [
    pencil(fill(m(PLANE.fin), P.coral)),
    pen(mask(m(PLANE.farWing)), path(m(PLANE.fin)), mask(m(PLANE.body)), path(m(PLANE.body)), struts ? thin(struts, 3.5) : '',
      ...wheels.map(([x, y]) => circle(x, y, 8 * k + 1, { fill: 'paper' }) + circle(x, y, 2, { 'stroke-width': 1.6 }))),
    pencil(fill(m(PLANE.tail), P.coral), fill(m(PLANE.wing), P.graphite)),
    pen(path(m(PLANE.tail)), ...Array.from({ length: 11 }, (_, i) => { const [x, y] = f([62 + 11 * i, 97]); return circle(x, y, 1.8, { 'stroke-width': 1.3 }); }),
      thin(m(PLANE.lines)), path(m(PLANE.wing)), mask(m(PLANE.engine)), path(m(PLANE.engine))),
  ];
}

{
  // The departure: the airliner just off the runway, climbing steeply, the wheels still
  // folding, the control tower behind.
  draw('der Abflug', picture(
    pencil(fill('M6 166 H234 V188 H6 Z', P.graphite), fill('M14 112 H48 L43 128 H19 Z', P.sky)),
    pen(thin('M6 166 H234 M6 188 H234', 2.2), thin('M18 177 H42 M66 177 H90 M114 177 H138 M162 177 H186 M210 177 H228', 2.6),
      path('M14 112 H48 L43 128 H19 Z M24 128 V166 M38 128 V166 M17 112 L21 105 H41 L45 112'), thin('M31 112 V128')),
    ...plane([140, 86], 0.78, 27, false),
    pen(thin('M62 140 L88 127 M80 154 L110 139 M54 124 L68 117', 2.2)),
  ));
}

{
  // Landing: the airliner coming down on its wheels, nose a little up, the back wheels
  // just touching the runway in a puff of smoke, the path it came down dashed behind.
  const PUFF = 'M72 160 C66 154 56 156 56 163 C47 161 42 170 50 173 H86 C92 168 86 161 80 164 C80 160 76 158 72 160 Z';
  draw('landen', picture(
    pencil(fill('M6 170 H234 V190 H6 Z', P.graphite)),
    pen(thin('M6 170 H234 M6 190 H234', 2.2), thin('M16 180 H36 M62 180 H82 M108 180 H128 M154 180 H174 M200 180 H220', 2.6)),
    ...plane([128, 122], 0.9, 9, true),
    pencil(fill(PUFF, P.graphite)),
    pen(path(PUFF), thin('M10 36 L22 44 M34 52 L46 60 M58 68 L70 76', 2.6), thin('M62 78 L74 78 L72 66', 2.6)),
  ));
}

// ====================================================================================
// Rails, ways, borders.

{
  // A platform and its track: two rails on their sleepers running away to the horizon,
  // the platform edge alongside with its line, a roof over a bench.
  const BED = 'M8 188 L88 56 H108 L160 188 Z';
  const PLAT = 'M160 188 L108 56 H122 L232 152 V188 Z';
  const rail = 'M38 188 L94 56 M128 188 L102 56';
  const lx = (y: number) => 38 + ((188 - y) * 56) / 132;
  const rx = (y: number) => 128 - ((188 - y) * 26) / 132;
  const sleepers = [178, 158, 138, 120, 104, 90, 78, 68].map((y) => d`M${lx(y) - (y - 40) * 0.11} ${y} H${rx(y) + (y - 40) * 0.11}`).join(' ');
  draw('das Gleis', picture(
    pencil(fill(BED, P.graphite), fill(PLAT, P.ochre), fill('M122 26 L232 12 V34 L126 40 Z', P.brick)),
    pen(thin('M6 56 H88 M122 56 H232', 2), thin(sleepers, 4.5), path(rail, { 'stroke-width': 3.6 })),
    pen(path(PLAT), thin('M170 188 L113 56', 2.2), path('M122 26 L232 12 V34 L126 40 Z'), path('M136 40 V70 M214 36 V136', { 'stroke-width': 3.6 }),
      mask('M164 98 H198 V106 H164 Z'), path('M164 98 H198 V106 H164 Z M168 106 V118 M194 106 V118 M164 98 V86 H198 V98'),
      thin('M14 40 C30 30 46 34 58 56 M58 56 C66 46 76 46 84 56')),
  ));
}

{
  // A path: a sandy way winding over the meadow to the horizon, a tree and a few
  // tufts beside it. No lines and no traffic.
  const WAY = 'M58 188 C70 158 160 156 158 130 C156 108 100 108 108 90 C112 80 128 76 138 70 H142 C132 78 124 82 126 90 C132 102 194 106 194 132 C194 164 130 166 150 188 Z';
  const MEADOW = 'M6 188 V78 C40 62 82 66 124 72 C160 58 204 62 234 76 V188 Z';
  draw('der Weg', picture(
    pencil(fill(MEADOW, P.leaf)),
    pen(thin('M6 78 C40 62 82 66 124 72 C160 58 204 62 234 76', 2.2), mask(WAY)),
    pencil(fill(WAY, P.camel)),
    pen(path(WAY.replace(/ H142/, ' M142 70').replace(/ Z$/, '')),
      thin('M108 168 H112 M122 146 C126 143 130 143 133 146 M150 130 C153 127 157 127 160 130 M112 98 C115 96 118 96 121 98 M104 178 C108 175 114 175 117 178')),
    pen(path('M42 122 V98', { 'stroke-width': 3.6 }), circle(42, 82, 18, { fill: 'paper' })),
    pencil(circle(42, 82, 18, { fill: P.leaf })),
    pen(circle(42, 82, 18), thin('M24 152 L28 142 L31 152 L36 144 L37 154 M200 150 L204 140 L208 150 L213 143 L214 152 M62 134 L65 127 L68 135 L72 130 M212 108 L215 101 L218 108 L222 104', 2),
      circle(188, 172, 3, { fill: 'paper', 'stroke-width': 1.8 }), circle(26, 172, 3, { fill: 'paper', 'stroke-width': 1.8 })),
  ));
}

{
  // A hiking trail: a narrow stony path with log steps, climbing in bends over the hills
  // to the peak; in front the tree with its white-red-white way-mark and the yellow
  // finger post with a boot on it, and two tiny walkers far up.
  const PEAK = 'M76 100 L150 22 L168 46 L180 38 L234 96 V106 H76 Z';
  const HILL = 'M6 188 V106 C40 90 76 104 112 94 C150 82 196 104 234 92 V188 Z';
  const TRAIL = 'M84 188 C92 166 150 164 156 150 C160 140 96 140 96 124 C96 110 146 108 144 94 H154 C160 112 114 116 114 124 C116 132 182 130 180 148 C178 170 132 170 138 188 Z';
  const UP = 'M146 94 C140 82 166 76 160 64 C156 54 144 48 150 24 M153 94 C150 84 174 78 168 64 C162 52 152 46 152 25';
  const walker = (x: number, y: number) => circle(x, y - 17, 3.2, { fill: 'paper', 'stroke-width': 2 })
    + path(d`M${x} ${y - 13} V${y - 6} L${x - 4} ${y} M${x} ${y - 6} L${x + 4} ${y} M${x - 5} ${y - 8} L${x} ${y - 12} L${x + 5} ${y - 8}`, { 'stroke-width': 2.2 });
  const TRUNK = 'M22 188 C28 150 28 96 24 62 H52 C48 96 48 150 56 188 Z';
  const CROWN = 'M8 62 C6 48 14 40 24 40 C24 22 48 16 58 28 C72 22 88 34 80 48 C90 60 76 74 62 68 C52 78 36 76 30 70 C20 76 8 72 8 62 Z';
  const SIGN = 'M182 108 H232 V136 H182 L170 122 Z';
  const BOOT = 'M196 112 H206 V122 C212 123 222 124 222 128 V132 H196 Z';
  draw('der Wanderweg', picture(
    pencil(fill(HILL, P.leaf)),
    pen(path(PEAK.replace(/ V106 H76 Z$/, '')), thin('M138 35 L146 42 L152 36 L158 42'), mask(HILL.replace(/ V188 H6 Z$/, ' V188 H6 Z'))),
    pencil(fill(HILL, P.leaf), fill(CROWN, P.leaf)),
    pen(mask(TRAIL), path('M84 188 C92 166 150 164 156 150 C160 140 96 140 96 124 C96 110 146 108 144 94 M154 94 C160 112 114 116 114 124 C116 132 182 130 180 148 C178 170 132 170 138 188'),
      thin('M95 176 L140 178 M112 165 L148 172 M122 140 L120 152 M100 118 L118 126 M126 108 L134 118', 3.5),
      thin('M108 182 C110 179 116 180 115 184 C112 186 108 185 108 182 Z M146 156 C149 153 154 155 152 158 Z M162 144 C165 141 170 143 168 146 Z M108 132 C110 130 115 131 113 134 Z', 1.8),
      thin(UP, 2), walker(166, 62), walker(180, 68),
      mask(TRUNK), path(TRUNK), mask(CROWN), path(CROWN), thin('M26 52 C32 46 40 48 42 54 M54 40 C60 36 68 40 68 46', 1.8)),
    pen(mask(box(22, 100, 34, 36)), path('M206 136 V180', { 'stroke-width': 5.5 }), mask(SIGN)),
    pencil(fill(CROWN, P.leaf), fill(box(22, 112, 34, 12), P.brick), fill(SIGN, P.ochre)),
    pen(path(box(22, 100, 34, 36)), thin('M22 112 H56 M22 124 H56'), path(SIGN), mask(BOOT), path(BOOT), thin('M196 128 H222 M200 116 H204 M200 120 H204'), thin('M194 182 H220 M8 184 L12 176 L15 184 M214 164 L218 156 L222 164', 2)),
  ));
}

{
  // A route: one thick red way winding from the start dot past two stops, a church and
  // a lake, to the pin; solid where the little car has already been, dashed ahead. The
  // land under it has no edge and no fold, so the line is the picture.
  type Seg = [Pt, Pt, Pt, Pt];
  const SEGS: Seg[] = [
    [[30, 166], [90, 184], [172, 170], [172, 140]],
    [[172, 140], [172, 108], [46, 130], [46, 98]],
    [[46, 98], [46, 62], [108, 66], [134, 80]],
    [[134, 80], [160, 94], [196, 98], [204, 74]],
  ];
  const at = (u: number): Pt => {
    const i = Math.min(SEGS.length - 1, Math.floor(u)); const t = u - i;
    const [p0, p1, p2, p3] = SEGS[i]; const m = 1 - t;
    return [0, 1].map((k) => m * m * m * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t * t * t * p3[k]) as Pt;
  };
  /** The way from u0 to u1 as a closed ribbon 13 wide. */
  const ribbon = (u0: number, u1: number) => {
    const N = Math.max(3, Math.round((u1 - u0) * 16));
    const side = (s: number) => Array.from({ length: N + 1 }, (_, j) => {
      const u = u0 + ((u1 - u0) * j) / N;
      const [ax, ay] = at(Math.max(0, u - 0.01)); const [bx, by] = at(Math.min(4, u + 0.01)); const [x, y] = at(u);
      const len = Math.hypot(bx - ax, by - ay) || 1;
      return d`${x - (s * 6.5 * (by - ay)) / len} ${y + (s * 6.5 * (bx - ax)) / len}`;
    });
    return `M${[...side(1), ...side(-1).reverse()].join(' L')} Z`;
  };
  const DONE = ribbon(0, 1.5);
  const AHEAD = [1.64, 2.06, 2.48, 2.9, 3.32, 3.72].map((u) => ribbon(u, u + 0.24)).join(' ');
  const LAKE = 'M62 44 C60 28 84 22 100 30 C118 24 132 38 118 48 C108 58 66 58 62 44 Z';
  const NAVE = 'M194 150 V132 L208 122 L222 132 V150 Z';
  const TOWER = 'M222 150 V112 L228 98 L234 112 V150 Z';
  const CAR = 'M86 110 V104 C86 101 89 100 94 99 L101 90 C102 89 104 88 106 88 H118 C121 88 123 90 124 92 L128 100 C131 101 132 103 132 106 V110 Z';
  const PIN = 'M204 72 C196 56 186 48 186 34 C186 24 194 16 204 16 C214 16 222 24 222 34 C222 48 212 56 204 72 Z';
  draw('die Route', picture(
    pencil(fill('M10 70 C8 46 40 40 48 58 C54 76 16 92 10 70 Z M54 148 C62 128 112 132 108 148 C104 160 58 164 54 148 Z M136 46 C146 28 178 34 172 52 C166 68 132 64 136 46 Z', P.leaf), fill(LAKE, P.sky)),
    pen(thin(LAKE, 2), thin('M76 40 C82 37 88 43 94 40 M92 48 C98 45 104 51 110 48', 1.6)),
    pencil(fill(DONE + ' ' + AHEAD, P.brick)),
    pen(path(DONE), path(AHEAD, { 'stroke-width': 2.2 }), circle(30, 166, 11, { fill: 'paper', 'stroke-width': 3.6 }), circle(30, 166, 3, { 'stroke-width': 3 }),
      circle(172, 140, 8, { fill: 'paper', 'stroke-width': 3 }), circle(46, 98, 8, { fill: 'paper', 'stroke-width': 3 }),
      mask(NAVE), path(NAVE), mask(TOWER), path(TOWER), thin('M228 98 V88 M224 92 H232 M204 150 V142 C204 137 212 137 212 142 V150 M228 120 V126', 2),
      mask(CAR), mask(PIN)),
    pencil(fill(CAR, P.sky), fill(PIN, P.brick)),
    pen(path(CAR), thin('M103 99 L108 92 H116 L121 99 Z M110 92 V99', 1.8), circle(97, 111, 6, { fill: 'paper' }), circle(121, 111, 6, { fill: 'paper' }), path(PIN), circle(204, 34, 7, { fill: 'paper' })),
  ));
}

{
  // A border: the barrier with its striped beam let down across the road, the guard's
  // booth beside it, the boundary stones and the dash-dot line running off over the land.
  const BOOTH = box(22, 86, 46, 90);
  const ROOF = 'M16 86 L45 66 L74 86 Z';
  const BEAM = box(76, 118, 146, 14);
  const STRIPES = [92, 124, 156, 188].map((x) => d`M${x} 118 H${x + 16} L${x + 8} 132 H${x - 8} Z`).join(' ');
  const LAND = 'M6 188 V112 C50 90 90 104 130 92 C170 78 206 88 234 96 V188 Z';
  const STONE = (x: number, y: number) => d`M${x} ${y} V${y - 20} C${x} ${y - 30} ${x + 16} ${y - 30} ${x + 16} ${y - 20} V${y} Z`;
  draw('die Grenze', picture(
    pencil(fill(LAND, P.leaf)),
    pen(thin('M6 112 C50 90 90 104 130 92 C170 78 206 88 234 96', 2.2), thin('M128 94 L134 104 M138 110 h0 M142 118 L152 140 M157 150 H158 M161 160 L172 186'.replace(' h0', ' H139'), 4.5), mask(BOOTH), mask(ROOF)),
    pencil(fill(BOOTH, P.ochre), fill(ROOF, P.brick)),
    pen(path(BOOTH), path(ROOF), mask(box(30, 98, 30, 30)), path(box(30, 98, 30, 30)), thin('M45 98 V128 M26 134 H64'),
      mask(box(76, 112, 16, 64)), path(box(76, 112, 16, 64)), mask(BEAM), mask(STONE(194, 176))),
    pencil(fill(STRIPES, P.brick), fill(STONE(194, 176), P.ochre)),
    pen(path(BEAM), thin(STRIPES), path(box(214, 132, 8, 44), { fill: 'paper' }), circle(84, 125, 4, { 'stroke-width': 2.2 }),
      path(STONE(194, 176)), thin('M194 160 H210', 2.2), ground(8, 232)),
  ));
}

{
  // A motorway exit seen from above the road: the carriageway running on, the slip road
  // peeling off to the right under its arrow, and the three striped count-down
  // posts that stand before every German exit.
  const ROAD = 'M26 188 L96 28 H120 L134 188 Z';
  const SLIP = 'M130 188 L122 118 C136 88 166 72 234 62 V98 C190 104 172 122 172 188 Z';
  const post = (x: number, y: number, k: number) => ({
    board: d`M${x - 10 * k} ${y} V${y - 34 * k} H${x + 10 * k} V${y} Z`,
    bars: (m: number) => Array.from({ length: m }, (_, i) => d`M${x - 8 * k} ${y - (6 + i * 10) * k} L${x + 8 * k} ${y - (14 + i * 10) * k}`).join(' '),
  });
  const P3 = post(214, 176, 1); const P2b = post(214, 130, 0.85);
  draw('die Ausfahrt', picture(
    pencil(fill(ROAD, P.graphite), fill(SLIP, P.graphite), fill('M8 188 V70 H70 L20 188 Z M178 188 C180 132 194 110 234 104 V188 Z M122 28 H234 V56 C180 60 146 74 122 104 Z', P.leaf)),
    pen(path('M26 188 L96 28 M120 28 L122 118 C136 88 166 72 234 62 M234 98 C190 104 172 122 172 188'), path('M122 118 L130 188'),
      thin('M108 40 L107 56 M105 72 L103 96 M100 114 L96 142 M92 160 L88 186', 3.5)),
    pen(path('M134 172 C136 130 164 104 206 90', { 'stroke-width': 5 }), path('M188 82 L210 89 L196 106', { 'stroke-width': 5 })),
    pen(mask(P3.board), mask(P2b.board), thin('M214 182 V176 M214 136 V130', 3.5), path(P3.board), path(P2b.board), thin(P3.bars(3), 4.5), thin(P2b.bars(2), 4)),
    pen(mask(box(34, 18, 56, 40)), path(box(34, 18, 56, 40)), path('M52 52 C52 40 56 34 66 30 M62 44 V24', { 'stroke-width': 3 })),
    pencil(fill(box(34, 18, 56, 40), P.sky)),
    pen(path('M50 52 C52 40 58 34 72 30 M50 52 V24 M62 28 L74 30 L68 40', { 'stroke-width': 3.6 }), thin('M62 58 V92', 3.5)),
  ));
}

// ====================================================================================
// Places to stay.

/** An A-frame tent standing on (x, y), k times 120 wide, its flap tied back. */
const tent = (x: number, y: number, k: number) => {
  const q = (dx: number, dy: number) => d`${x + dx * k} ${y + dy * k}`;
  return {
    front: `M${q(-44, 0)} L${q(0, -76)} L${q(44, 0)} Z`,
    side: `M${q(0, -76)} L${q(56, -88)} L${q(96, -12)} L${q(44, 0)} Z`,
    door: `M${q(0, -62)} L${q(-24, 0)} L${q(24, 0)} Z`,
    flap: `M${q(0, -62)} C${q(8, -34)} ${q(10, -20)} ${q(34, -8)} L${q(24, 0)} Z`,
  };
};

{
  // A tent: the ridge tent pitched on the grass, guy ropes to their pegs, the flap tied
  // back on the dark inside.
  const t = tent(92, 164, 1.45);
  draw('das Zelt', picture(
    pencil(fill('M10 164 C60 156 180 156 232 164 V180 H10 Z', P.leaf)),
    pen(mask(t.front + ' ' + t.side)),
    pencil(fill(t.front + ' ' + t.side, P.coral), fill(t.door, P.brown)),
    pen(path(t.side), path(t.front), path(t.door)),
    pen(mask(t.flap), path(t.flap)),
    pen(thin('M92 54 L14 170 M173 36 L226 172 M28 150 L14 170', 1.8), thin('M10 164 L18 176 M230 166 L222 178', 4), ground(8, 232)),
  ));
}

{
  // A campsite: tents and a caravan pitched among the firs by the lake, a washing line
  // between two posts, the campfire in front.
  const a = tent(56, 134, 0.55); const b = tent(70, 178, 0.6);
  const VAN = 'M138 128 V92 C138 82 146 78 156 78 H198 C214 78 222 90 222 106 V128 Z';
  const fir = (x: number, y: number) => d`M${x} ${y - 52} L${x + 13} ${y - 28} H${x + 7} L${x + 18} ${y - 6} H${x - 18} L${x - 7} ${y - 28} H${x - 13} Z`;
  const FIRS = fir(22, 92) + ' ' + fir(120, 82) + ' ' + fir(218, 72);
  draw('der Campingplatz', picture(
    pencil(fill('M6 72 H234 V188 H6 Z', P.leaf)),
    pen(thin(wave(6, 234, 40, 3), 2.2), thin(wave(6, 234, 64, 2), 2.2), thin('M46 50 C54 47 60 53 68 50 M150 54 C158 51 164 57 172 54')),
    pencil(fill(wave(6, 234, 40, 3) + ' V64 H6 Z', P.sky)),
    pen(thin('M22 86 V94 M120 76 V84 M218 66 V74', 3), mask(FIRS), path(FIRS), mask(a.front + ' ' + a.side), mask(b.front + ' ' + b.side), mask(VAN)),
    pencil(fill(a.front + ' ' + a.side, P.coral), fill(b.front + ' ' + b.side, P.coral), fill('M138 108 H222 V120 H138 Z', P.coral)),
    pen(path(a.front), path(a.side), path(a.door), path(b.front), path(b.side), path(b.door), path(VAN),
      thin(box(148, 88, 22, 16) + ' ' + box(194, 86, 18, 18) + ' M178 128 V88 H190 V128'), circle(166, 132, 10, { fill: 'paper' }), circle(166, 132, 3, { 'stroke-width': 1.6 }),
      path('M138 126 H120 M128 126 V136', { 'stroke-width': 2.2 })),
    pen(thin('M168 182 L196 172 M168 172 L196 182', 4), path('M182 144 C194 156 194 164 190 170 C186 174 176 174 172 168 C170 160 178 160 178 152 C182 156 184 156 182 144 Z', { fill: 'paper', 'stroke-width': 2.2 })),
  ));
}

{
  // A caravan: a rounded white trailer on its single axle, its drawbar with the jockey
  // wheel and coupling in front, a step under the door. No cab: something has to tow it.
  const BODY = 'M24 138 V80 C24 62 36 52 58 52 H148 C176 52 196 72 196 104 V138 C196 142 193 144 188 144 H32 C27 144 24 142 24 138 Z';
  const WIN = `${roundRect(38, 72, 40, 28, 6)} ${roundRect(142, 72, 34, 28, 6)}`;
  const DOOR = roundRect(94, 68, 32, 70, 5);
  const STRIPE = 'M24 112 H94 V126 H24 Z M126 112 H196 V126 H126 Z';
  const t = tyres(17, [70, 156]);
  draw('der Wohnwagen', picture(
    pencil(fill(STRIPE, P.coral)),
    pen(path(BODY), thin('M24 112 H94 M24 126 H94 M126 112 H196 M126 126 H196'), mask(WIN), mask(DOOR)),
    pencil(fill(WIN, P.sky), fill(DOOR, P.coral)),
    pen(path(WIN), path(DOOR), thin('M58 72 V100 M159 72 V100'), thin(box(100, 76, 20, 18)), circle(100, 108, 2.4, { 'stroke-width': 2 }),
      path('M96 150 H126 M100 144 V150 M122 144 V150', { 'stroke-width': 2.2 })),
    pen(path('M196 136 L228 144 M196 144 L228 144', { 'stroke-width': 3.6 }), circle(229, 144, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M212 144 V164', { 'stroke-width': 3 }), circle(212, 169, 6, { fill: 'paper', 'stroke-width': 2.2 }), mask(circlePath(70, 156, 19)), t.mask),
    pencil(t.fill),
    pen(t.ink, ground(8, 234), thin('M28 144 V172 M20 174 H36', 2.2)),
  ));
}

{
  // A campervan: the van's own cab and bonnet in front, the sleeping alcove over the
  // cab, the living box behind with its window, door and bicycles' ladder.
  const BOX = 'M16 144 V54 C16 48 20 44 28 44 H178 C200 44 214 52 214 68 C214 80 200 86 180 86 H160 V144 Z';
  const CAB = 'M160 86 H180 L204 114 C218 116 226 122 226 132 V144 H160 Z';
  const GLASS = 'M166 92 H178 L196 114 H166 Z';
  const WIN = `${roundRect(30, 62, 40, 28, 5)} ${roundRect(168, 52, 32, 18, 6)}`;
  const DOOR = roundRect(90, 62, 30, 80, 5);
  const t = tyres(16, [54, 152], [190, 152]);
  draw('das Wohnmobil', picture(
    pencil(fill(CAB, P.sky), fill('M16 108 H90 V124 H16 Z M120 108 H160 V124 H120 Z', P.sky)),
    pen(path(BOX), path(CAB), thin('M16 108 H90 M16 124 H90 M120 108 H160 M120 124 H160'), mask(GLASS), mask(WIN), mask(DOOR)),
    pencil(fill(GLASS + ' ' + WIN, P.sky), fill(DOOR, P.ochre)),
    pen(path(GLASS), path(WIN), path(DOOR), thin('M50 62 V90'), thin(box(96, 70, 18, 20)), circle(96, 108, 2.4, { 'stroke-width': 2 }),
      thin('M160 90 V140 M168 124 H176', 2), thin('M218 126 H225 V134 H218 Z'), mask(circlePath(54, 152, 19) + ' ' + circlePath(190, 152, 19))),
    pen(t.mask),
    pencil(t.fill, fill('M40 30 H120 L126 44 H34 Z', P.graphite)),
    pen(path('M40 30 H120 L126 44 H34 Z'), t.ink, ground(6, 234)),
  ));
}

{
  // A hotel room: the big bed in front, made up tight, a stack of fresh towels on it
  // and a wrapped sweet on the pillow, the sea in the window, and on the door handle
  // the big do-not-disturb hanger that only a hotel door wears.
  const HEAD = 'M8 82 C8 74 26 74 26 82 V176 H8 Z';
  const SHEET = roundRect(22, 122, 144, 32, 6);
  const PILLOW = 'M28 122 C22 100 36 102 50 104 C68 100 76 108 70 122 Z';
  const TOWELS = `${roundRect(94, 110, 46, 12, 5)} ${roundRect(98, 98, 38, 12, 5)}`;
  const SWEET = 'M42 106 L34 100 L36 110 L34 116 L42 112 C46 118 56 116 56 110 L64 114 L62 106 L64 100 L56 104 C54 98 44 100 42 106 Z';
  const RUNNER = 'M122 122 H152 V154 H122 Z';
  const WIN = box(40, 22, 80, 58);
  const DOOR = box(166, 10, 68, 166);
  const HANG = 'M175 78 C175 62 213 62 213 78 V152 C213 156 210 158 206 158 H182 C178 158 175 156 175 152 Z';
  draw('das Hotelzimmer', picture(
    pencil(fill(WIN, P.sky), fill(DOOR, P.brown)),
    pen(path(WIN), thin(wave(40, 120, 58, 2), 1.8), circle(98, 37, 8, { fill: 'paper', 'stroke-width': 1.8 }), thin('M80 22 V80'), path(box(34, 80, 92, 6), { fill: 'paper' }),
      path(DOOR), mask(HANG), circle(194, 79, 9, { fill: 'paper' }), path('M194 79 L220 79', { 'stroke-width': 5.5 }), circle(194, 79, 5, { fill: 'paper', 'stroke-width': 2.2 }),
      mask(HEAD), mask(SHEET), mask(PILLOW), mask(TOWELS), mask(SWEET)),
    pencil(fill(HEAD, P.brown), fill(RUNNER, P.coral), fill(HANG, P.coral), fill(TOWELS, P.sky), fill(SWEET, P.coral)),
    pen(path(HEAD), path(SHEET), path(RUNNER), path(PILLOW), path(TOWELS), path(SWEET), thin('M26 134 H122 M26 154 V176 M162 154 V176', 2.4),
      path(HANG), circle(194, 79, 9), thin('M183 108 H205 M183 120 H205 M188 132 H200', 2.4), ground(4, 236)),
  ));
}

{
  // A youth hostel: a room of bunk beds, two bunks side by side with their ladder, a
  // young traveller sitting up on one, rucksacks on the floor.
  const post = (x: number) => box(x, 36, 7, 140);
  const POSTS = [16, 96, 140, 220].map(post).join(' ');
  const BOARDS = [16, 140].flatMap((x) => [box(x + 7, 94, 73, 9), box(x + 7, 146, 73, 9)]).join(' ');
  const COVERS = [16, 140].flatMap((x) => [d`M${x + 34} 94 V84 C${x + 34} 80 ${x + 40} 78 ${x + 46} 78 H${x + 80} V94 Z`, d`M${x + 34} 146 V136 C${x + 34} 132 ${x + 40} 130 ${x + 46} 130 H${x + 80} V146 Z`]).join(' ');
  const PILLOWS = [16, 140].flatMap((x) => [94, 146].map((y) => d`M${x + 8} ${y} C${x + 6} ${y - 14} ${x + 14} ${y - 12} ${x + 20} ${y - 12} C${x + 32} ${y - 14} ${x + 34} ${y - 8} ${x + 30} ${y} Z`)).join(' ');
  const pack = (x: number) => d`M${x} 176 V144 C${x} 128 ${x + 30} 128 ${x + 30} 144 V176 Z`;
  const pocket = (x: number) => box(x + 6, 154, 18, 14);
  const g0 = figure({
    head: [60, -30], neck: [56, -14], hip: [54, 36],
    farArm: [[55, -8], [66, 16], [80, 28]], nearArm: [[55, -8], [46, 18], [44, 34]],
    farLeg: [[54, 36], [82, 40], [84, 82]], nearLeg: [[56, 36], [92, 44], [96, 88]],
  }, { skin: P.camel, hair: 'curly', hairPencil: P.coral, top: P.coral });
  const sitter = smaller(0.62, 58, g0);
  draw('die Jugendherberge', picture(
    pencil(fill(POSTS + ' ' + BOARDS, P.camel)),
    pen(path(POSTS), path(BOARDS), mask(PILLOWS), path(PILLOWS)),
    pencil(fill(COVERS, P.sky)),
    pen(path(COVERS), thin('M104 100 V176 M132 100 V176 M104 114 H132 M104 132 H132 M104 150 H132', 3), mask(pack(184) + ' ' + pack(108))),
    pencil(fill(pack(184), P.coral), fill(pack(108), P.camel)),
    pen(path(pack(184) + ' ' + pack(108)), thin(pocket(184) + ' ' + pocket(108)), thin('M192 134 C192 124 206 124 206 134 M116 134 C116 124 130 124 130 134', 2.6), ground(6, 234), sitter.back),
    pencil(sitter.fill),
    pen(sitter.front),
  ));
}

// ====================================================================================
// Setting off, and getting about.

{
  // Packing: someone laying a folded shirt into the open case on the table, more folded
  // clothes waiting beside them.
  const BASE = 'M102 112 H214 V138 C214 142 211 144 208 144 H108 C105 144 102 142 102 138 Z';
  const LID = 'M110 112 L120 48 C120 44 124 42 128 42 H212 C216 42 220 46 219 50 L214 112 Z';
  const SHIRT = 'M118 100 L134 94 C138 100 146 100 150 94 L166 100 L160 108 L156 106 V114 H128 V106 L124 108 Z';
  const HEAP = 'M112 112 C112 100 126 102 134 104 C150 98 170 100 182 104 C194 98 210 102 208 112 Z';
  const f = figure({
    head: [66, 56], neck: [60, 70], hip: [46, 124],
    farArm: [[62, 76], [94, 88], [122, 100]], nearArm: [[60, 78], [82, 106], [126, 108]],
    farLeg: [[46, 124], [40, 148], [34, 170]], nearLeg: [[46, 124], [58, 148], [60, 170]],
  }, { skin: P.skin2, hair: 'bun', hairPencil: P.coral, top: P.sky });
  const T = table(94, 228, 144, P.coral);
  draw('packen', picture(
    pencil(fill(LID, P.coral), fill(BASE, P.coral)),
    pen(path(LID), thin('M128 50 H210 L206 104 H121 Z'), mask(HEAP), path(HEAP), path(BASE), thin('M148 144 V138 M168 144 V138', 2), path('M146 42 V34 C146 30 150 30 154 30 H178 C182 30 186 30 186 34 V42', { 'stroke-width': 3 }), T.ink),
    ...layers3(f),
    pen(mask(SHIRT)),
    pencil(fill(SHIRT, P.sky)),
    pen(path(SHIRT), circle(123, 103, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(10, 232)),
  ));
}

{
  // Means of transport, three kinds together: the tram, the bus and the bicycle.
  const TRAM = 'M14 80 V36 C14 28 20 22 30 22 H182 C206 22 226 46 226 68 V80 C226 84 222 86 218 86 H20 C16 86 14 84 14 80 Z';
  const TWIN = `${box(26, 34, 30, 22)} ${box(64, 34, 30, 22)} ${box(140, 34, 30, 22)} M178 34 C196 36 208 44 214 58 H178 Z`;
  const TDOOR = box(104, 34, 26, 52);
  const BUS = 'M14 168 V112 C14 108 18 104 24 104 H110 C118 104 124 110 124 118 V168 Z';
  const BWIN = `${box(22, 114, 22, 22)} ${box(50, 114, 22, 22)} ${box(78, 114, 22, 22)} ${box(105, 114, 14, 40)}`;
  const t = tyres(11, [40, 168], [98, 168]);
  const BIKE = 'M156 158 L172 132 H208 L188 158 H156 M188 158 L166 122 M214 158 L204 120 H214';
  draw('das Verkehrsmittel', picture(
    pencil(fill(TRAM, P.ochre), fill(BUS, P.coral)),
    pen(path(TRAM), path(BUS), mask(TWIN), mask(TDOOR), mask(BWIN), thin('M100 8 H140 M120 8 L110 15 L122 22', 2.2)),
    pencil(fill(TWIN, P.sky), fill(TDOOR + ' ' + BWIN, P.sky)),
    pen(thin(TWIN), path(TDOOR), thin('M117 34 V86'), thin(BWIN), thin('M14 70 H104 M130 70 H226'), t.mask,
      circle(46, 90, 6, { fill: 'paper' }), circle(70, 90, 6, { fill: 'paper' }), circle(170, 90, 6, { fill: 'paper' }), circle(194, 90, 6, { fill: 'paper' }), thin('M8 97 H232', 2.2)),
    pen(t.ink, circle(156, 158, 19), circle(214, 158, 19), path(BIKE, { 'stroke-width': 3 }), path('M159 120 H173', { 'stroke-width': 4 }),
      ground(8, 236, 180)),
  ));
}

{
  // A motor scooter: the rounded body over the small back wheel, the flat floor you step
  // onto, the tall leg shield with its lamp and handlebar.
  const REAR = 'M24 140 C22 112 42 98 70 98 C92 98 104 108 106 124 L112 148 H86 C86 134 76 126 62 126 C48 126 40 134 38 146 L28 146 C25 146 24 144 24 140 Z';
  const FLOOR = 'M106 138 H160 L164 152 H108 Z';
  const SHIELD = 'M158 152 C160 126 164 96 172 74 L192 72 C186 96 182 122 184 134 C196 134 208 142 210 154 H194 C192 144 180 140 172 146 L164 154 Z';
  const SEAT = 'M50 98 C48 86 62 82 76 84 C90 86 100 82 108 88 C112 96 104 100 94 100 H56 Z';
  const t = tyres(20, [62, 156], [190, 156]);
  draw('der Motorroller', picture(
    pencil(fill(REAR, P.sky), fill(FLOOR, P.sky), fill(SHIELD, P.sky)),
    pen(path(REAR), path(FLOOR), path(SHIELD), thin('M46 112 C58 106 80 106 92 114 M70 120 H92', 2)),
    pencil(fill(SEAT, P.brown), t.fill),
    pen(path(SEAT), mask(circlePath(62, 156, 20) + ' ' + circlePath(190, 156, 20))),
    pencil(t.fill),
    pen(t.ink, path('M164 146 C168 126 196 120 214 138', { 'stroke-width': 5 }), path('M181 73 L176 54 M162 52 C170 54 182 54 196 50', { 'stroke-width': 4 }), circle(188, 66, 8, { fill: 'paper' }),
      path('M162 52 L152 50', { 'stroke-width': 5.5 }), thin('M164 46 L156 30 M150 30 C154 22 166 24 164 32 C160 36 152 36 150 30 Z', 2.2), ground(20, 226)),
  ));
}

{
  // An ambulance: the tall white box behind the van's cab, its broad orange stripe with
  // a heartbeat line, the blue lights flashing on the roof.
  const BODY = 'M14 152 V60 C14 54 18 50 24 50 H150 V68 H174 C180 68 184 70 187 74 L206 104 C220 108 228 114 228 124 V152 Z';
  const GLASS = 'M158 76 H174 L192 104 H158 Z';
  const STRIPE = 'M14 108 H228 V130 H14 Z';
  const LIGHTS = `${roundRect(30, 38, 24, 12, 4)} ${roundRect(128, 38, 24, 12, 4)}`;
  const ECG = 'M24 119 H52 L58 110 L66 128 L74 113 L78 119 H112';
  const t = tyres(17, [56, 154], [186, 154]);
  draw('der Krankenwagen', picture(
    pencil(fill(STRIPE, P.coral), fill(LIGHTS, P.sky)),
    pen(path(BODY), thin('M14 108 H228 M14 130 H228'), path(LIGHTS), mask(GLASS), mask(box(122, 62, 26, 34))),
    pencil(fill(GLASS + ' ' + box(122, 62, 26, 34), P.sky)),
    pen(path(GLASS), path(box(122, 62, 26, 34)), thin('M112 50 V150 M150 68 V150 M160 114 H170'), thin(ECG, 3),
      thin('M28 30 L20 24 M42 28 V18 M56 30 L64 24 M126 30 L118 24 M140 28 V18 M154 30 L162 24', 2.6),
      thin('M218 118 H228 V126 H218 Z'), mask(circlePath(56, 154, 19) + ' ' + circlePath(186, 154, 19))),
    pen(t.mask),
    pencil(t.fill),
    pen(t.ink, ground(6, 234)),
  ));
}

{
  // An accident: two cars run into each other nose to nose, both fronts crumpled and
  // the impact bursting over them, bits of glass on the road.
  const LEFT = 'M10 150 V124 C10 118 16 116 22 114 L38 92 C40 90 44 88 48 88 H74 C78 88 80 90 83 93 L94 110 L106 100 L118 112 L108 122 L118 134 L108 150 Z';
  const RIGHT = mapPath(LEFT, ([x, y]) => [240 - x, y]);
  const LWIN = 'M42 96 H74 L86 112 H32 Z';
  const RWIN = mapPath(LWIN, ([x, y]) => [240 - x, y]);
  const BURST = 'M120 98 L112 70 L126 80 L134 54 L136 80 L156 72 L140 94';
  const t = tyres(14, [38, 152], [88, 152], [152, 152], [202, 152]);
  draw('der Unfall', picture(
    pencil(fill(LEFT, P.coral), fill(RIGHT, P.sky)),
    pen(path(LEFT), path(RIGHT), mask(LWIN + ' ' + RWIN), thin('M58 96 V144 M182 96 V144')),
    pencil(fill(LWIN + ' ' + RWIN, P.graphite), t.fill),
    pen(path(LWIN + ' ' + RWIN), mask(circlePath(38, 152, 14) + ' ' + circlePath(88, 152, 14) + ' ' + circlePath(152, 152, 14) + ' ' + circlePath(202, 152, 14))),
    pencil(t.fill),
    pen(t.ink, path(BURST, { 'stroke-width': 3 }), thin('M106 66 L98 52 M146 58 L154 46 M162 96 L176 88 M80 70 L70 58 M100 172 L108 168 L106 176 Z M132 170 L142 174 L134 178 Z M120 160 L124 166 L116 166 Z', 2.2), ground(6, 234)),
  ));
}

{
  // A shipping container: the long corrugated steel box seen at an angle, its two end
  // doors with their locking bars, the corner fittings.
  const SIDE = 'M14 66 L164 54 V166 L14 150 Z';
  const END = 'M164 54 L222 70 V154 L164 166 Z';
  const TOP = 'M14 66 L72 54 L222 70 L164 54 Z';
  const ribs = Array.from({ length: 10 }, (_, i) => { const x = 28 + i * 13.5; const k = (x - 14) / 150; return d`M${x} ${66 - 12 * k + 8} V${150 + 16 * k - 8}`; }).join(' ');
  const corner = (x: number, y: number) => box(x - 4, y - 4, 8, 8);
  draw('der Container', picture(
    pencil(shadow(122, 104, 164), fill(SIDE, P.brick), fill(END, P.brick)),
    pen(path(SIDE), path(END), thin(ribs, 3.6), thin('M14 72 L164 60 M14 144 L164 159', 1.6)),
    pen(thin('M193 62 V160', 2.6), thin('M176 62 V160 M184 62 V162 M202 66 V160 M212 70 V156', 2.6), thin('M172 116 H188 M198 116 H216', 3.5),
      path([corner(18, 70), corner(18, 148), corner(160, 58), corner(160, 162), corner(218, 72), corner(218, 152)].join(' '), { fill: 'paper', 'stroke-width': 2.2 }),
    ),
  ));
}

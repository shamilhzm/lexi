// Pilot 01: 24 A1 words through every gate before the batch (docs/PICTOGRAMS.md,
// Part II). Nouns, people, places, verbs and adjectives, with the four confusable
// pairs drawn in the same hand so they can be told apart side by side: Mantel/Jacke,
// Tasse/Glas, Stuhl/Sessel, gehen/laufen. Five come from the mockup the owner chose
// (Mantel, Tasse, Fahrrad, laufen, nass), redrawn with the kit.
import {
  P, d, path, circle, ellipse, rect, at, pen, pencil, picture, line, ground, shadow,
  person, figure, layers3, hanger, counter, steam, drop, speed, mapPath, turn, circlePath,
  roundRect, sideHair, type Pt, type Person,
} from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
/** Why a picture looks the way it does, where a reviewer or a tester changed it. */
export const notes: Record<string, string> = {
  'voc:A1:die Tasse': 'Round 1 named the cup of coffee with steam "coffee". Redrawn empty, the spoon on its saucer, so the vessel is the subject.',
  'voc:A1:das Glas': 'Round 1 named the tumbler of bubbly water "water". Redrawn empty: a tinted base and light down its side.',
  'voc:A1:das Brötchen': 'On the sheet a cut half read as a pie, so it became one roll on a board with a knife; round 1 named that "bread". Two rolls on a breakfast plate give the size that makes a roll a roll.',
  'voc:A1:trinken': 'On the sheet a glass at the mouth read as a phone or a camera held to the face, at any size. A bottle tipped up, the head back, reads as drinking.',
  'voc:A1:das Fenster': 'On the sheet the bare frame read as a glass cabinet. Drawn from inside the room, with curtains, a sill and a cloud outside.',
  'voc:A1:gehen': 'On the sheet a bun of paper-white hair read as a beanie with a pompom. The hair is pencilled; the trousers went to ink to stay within three pencils.',
  'voc:A1:der Koch': 'His shoes showed under the counter; the legs now end behind it.',
  'voc:A1:die Uhr': 'Two glints on the glass read as extra ticks; removed.',
};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };

// --- Small parts this chunk uses more than once -------------------------------------

/** A line of handwriting: a wave, never a letter. */
function scribble(x0: number, x1: number, y: number, amp = 2.4, step = 9): string {
  let s = d`M${x0} ${y}`;
  for (let x = x0, k = 0; x < x1 - 0.5; x += step, k++) {
    const e = Math.min(x + step, x1); const a = k % 2 ? amp : -amp;
    s += d` C${x + (e - x) / 3} ${y + a} ${e - (e - x) / 3} ${y + a} ${e} ${y}`;
  }
  return s;
}
/** A snowflake: three strokes through a point. */
const flake = (x: number, y: number, r = 6) => path([0, 60, 120].map((a) => {
  const t = (a * Math.PI) / 180; const c = Math.cos(t) * r; const s = Math.sin(t) * r;
  return d`M${x - c} ${y - s} L${x + c} ${y + s}`;
}).join(' '), { 'stroke-width': 1.6 });
/** A star: four soft points. */
const sparkle = (x: number, y: number, r = 6) => path(d`M${x} ${y - r} C${x + 1} ${y - 1} ${x + 1} ${y - 1} ${x + r} ${y} C${x + 1} ${y + 1} ${x + 1} ${y + 1} ${x} ${y + r} C${x - 1} ${y + 1} ${x - 1} ${y + 1} ${x - r} ${y} C${x - 1} ${y - 1} ${x - 1} ${y - 1} ${x} ${y - r} Z`, { 'stroke-width': 1.6 });
/** Where a clock hand points: deg clockwise from twelve, k along it, s across it. */
const polar = (c: Pt, deg: number) => (k: number, s = 0): Pt => {
  const a = (deg * Math.PI) / 180; const u: Pt = [Math.sin(a), -Math.cos(a)];
  return [c[0] + u[0] * k - u[1] * s, c[1] + u[1] * k + u[0] * s];
};
/** A clock hand: a lozenge, outlined over paper. */
const clockHand = (c: Pt, deg: number, len: number, w: number) => {
  const p = polar(c, deg);
  return path(`${line(p(-len * 0.18), p(len * 0.2, w / 2), p(len), p(len * 0.2, -w / 2))} Z`, { fill: 'paper' });
};
/** Ticks round a dial: every `step` degrees, from r0 to r1. */
const ticks = (c: Pt, r0: number, r1: number, step: number, a: Record<string, number> = {}) => {
  let s = '';
  for (let deg = 0; deg < 360; deg += step) { const p = polar(c, deg); s += line(p(r0), p(r1)); }
  return path(s, a);
};

// ====================================================================================
// Clothing: one hanger, one width; the coat reaches the knee and buttons, the jacket
// stops at the waist and zips.

const MANTEL = 'M80 62 C74 90 71 120 70 150 L84 152 C85 128 87 108 90 88 C87 120 84 150 82 182 C104 185 136 185 158 182 C156 150 153 120 150 88 C153 108 155 128 156 152 L170 150 C169 120 166 90 160 62 C148 57 138 55 132 54 C126 50 114 50 108 54 C102 55 92 57 80 62 Z';
draw('der Mantel', picture(
  pencil(path(MANTEL, { fill: P.camel })),
  pen(hanger(120, 38), path(MANTEL),
    path('M108 54 L98 70 L112 96 L120 106 M132 54 L142 70 L128 96 L120 106'), path('M120 106 V183'),
    path('M88 124 C104 128 136 128 152 124 M88 132 C104 136 136 136 152 132'),
    ...[112, 128].flatMap((x) => [116, 146, 164].map((y) => circle(x, y, 2.6))),
    path('M92 156 L106 158 M134 158 L148 156')),
));

const JACKE = 'M80 62 C75 86 72 112 71 138 L85 140 C86 120 87 102 89 90 C89 104 89 118 90 130 C104 133 136 133 150 130 C151 118 151 104 151 90 C153 102 154 120 155 140 L169 138 C168 112 165 86 160 62 C148 57 138 55 132 54 C126 50 114 50 108 54 C102 55 92 57 80 62 Z';
const KRAGEN = 'M107 56 C105 51 107 47 111 46 C117 45 123 45 129 46 C133 47 135 51 133 56';
draw('die Jacke', picture(
  pencil(path(JACKE, { fill: P.leaf }), path(`${KRAGEN} Z`, { fill: P.leaf })),
  pen(hanger(120, 38), path(JACKE), path(KRAGEN),
    path('M120 47 V130'), path(roundRect(116.5, 58, 7, 12, 2.5)),
    path([...Array(12)].map((_, i) => d`M117.5 ${76 + i * 4.4} H122.5`).join(' '), { 'stroke-width': 1.3 }),
    path('M90 123 C104 126 136 126 150 123', { 'stroke-width': 1.8 }),
    path([96, 104, 112, 128, 136, 144].map((x) => d`M${x} ${124.5} V${130.5}`).join(' '), { 'stroke-width': 1.3 }),
    path('M72 131 L85 133 M155 133 L168 131', { 'stroke-width': 1.8 }),
    path('M98 98 L102 116 M142 98 L138 116', { 'stroke-width': 2.2 })),
));

// ====================================================================================
// Food and drink.

// The cup with coffee and steam read as *coffee* (blind test, 2026-12-16): the cup is
// drawn empty, the spoon on its saucer, so the vessel is the subject.
draw('die Tasse', picture(
  pencil(ellipse(114, 157, 60, 10, { fill: P.sky })),
  pen(path('M54 156 C54 151 68 148 88 147 M140 147 C160 148 174 151 174 156 M54 156 C57 167 171 167 174 156')),
  pencil(path('M77 100 C90 106 138 106 151 100 L149 114 C136 120 92 120 79 114 Z', { fill: P.coral }),
    path('M144 162 L166 152 C170 150 174 154 170 156 L147 166 Z', { fill: P.graphite })),
  pen(ellipse(114, 84, 38, 9), path('M80 86 C88 80 140 80 148 86', { 'stroke-width': 1.6 }),
    path('M76 84 C76 126 88 150 114 150 C140 150 152 126 152 84'),
    path('M151 96 C178 94 178 132 144 130 M150 105 C166 104 166 122 146 121'),
    path('M144 162 L162 154'), ellipse(168, 152, 6, 3.5, { fill: 'paper' })),
));

{
  // A tumbler, empty: full of water it read as *water* (blind test, 2026-12-16). The
  // far rim shows through, the thick base carries the glass's tint, light runs down it.
  const top = 46; const bot = 166; const rt = 34; const rb = 27;
  const xl = (y: number) => 120 - (rt + ((rb - rt) * (y - top)) / (bot - top));
  const b0 = bot - 12;
  draw('das Glas', picture(
    pencil(shadow(120, 40), path(d`M${xl(b0)} ${b0} C${xl(b0)} ${b0 + 7} ${240 - xl(b0)} ${b0 + 7} ${240 - xl(b0)} ${b0} L${240 - xl(bot)} ${bot} C${240 - xl(bot)} ${bot + 8} ${xl(bot)} ${bot + 8} ${xl(bot)} ${bot} Z`, { fill: P.sky })),
    pen(ellipse(120, top, rt, 8),
      path(d`M${120 - rt} ${top} L${xl(bot)} ${bot} C${xl(bot)} ${bot + 8} ${240 - xl(bot)} ${bot + 8} ${240 - xl(bot)} ${bot} L${120 + rt} ${top}`),
      path(d`M${xl(b0)} ${b0} C${xl(b0)} ${b0 + 7} ${240 - xl(b0)} ${b0 + 7} ${240 - xl(b0)} ${b0}`, { 'stroke-width': 1.8 }),
      path(d`M${xl(70)} ${70} C${xl(70) + 1} ${100} ${xl(130) + 2} ${120} ${xl(140) + 3} ${140} M${xl(64) + 8} ${64} L${xl(100) + 9} ${100}`, { 'stroke-width': 1.6 }),
      path(d`M${240 - xl(80) - 9} ${80} L${240 - xl(96) - 10} ${96}`, { 'stroke-width': 1.6 })),
  ));
}

{
  // Two Brötchen on a breakfast plate. One roll on a board read as *bread* (blind
  // test, 2026-12-16): the plate gives the size that makes a roll a roll.
  const PLATE = 'M36 140 C36 128 74 120 120 120 C166 120 204 128 204 140 C204 152 166 160 120 160 C74 160 36 152 36 140 Z';
  const BACK = 'M60 126 C56 104 72 84 96 84 C120 84 134 102 130 124 C128 131 116 134 96 134 C76 134 62 132 60 126 Z';
  const FRONT = 'M106 138 C102 118 118 100 142 100 C168 100 180 118 176 136 C174 144 160 148 140 148 C120 148 108 145 106 138 Z';
  const slit = (dx: number, dy: number) => d`M${72 + dx} ${110 + dy} C${82 + dx} ${96 + dy} ${108 + dx} ${92 + dy} ${124 + dx} ${100 + dy} C${116 + dx} ${102 + dy} ${110 + dx} ${105 + dy} ${102 + dx} ${105 + dy} C${94 + dx} ${105 + dy} ${88 + dx} ${104 + dy} ${82 + dx} ${107 + dy} C${78 + dx} ${109 + dy} ${75 + dx} ${109 + dy} ${72 + dx} ${110 + dy} Z`;
  draw('das Brötchen', picture(
    pencil(shadow(122, 80, 160)),
    pen(path(PLATE, { fill: 'paper' }), path('M56 139 C60 131 88 127 120 127 C152 127 180 131 184 139', { 'stroke-width': 1.6 })),
    pen(path(BACK, { fill: 'paper' })),
    pencil(path(BACK, { fill: P.camel })),
    pen(path(BACK), path(slit(-6, 0), { fill: 'paper' }), path(FRONT, { fill: 'paper' })),
    pencil(path(FRONT, { fill: P.camel })),
    pen(path(FRONT), path(slit(40, 14), { fill: 'paper' }),
      path('M120 134 L124 136 M146 138 L150 137 M84 122 L88 124', { 'stroke-width': 1.3 }),
      circle(186, 146, 1.6, { 'stroke-width': 1.3 }), circle(60, 146, 1.4, { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// Home.

{
  // A wooden kitchen chair, seen from the front and a little above: no arms, no cushion.
  const RAIL = 'M88 40 C104 35 136 35 152 40 L152 54 C136 49 104 49 88 54 Z';
  const SEAT = 'M90 108 L150 108 L162 122 L162 130 L78 130 L78 122 Z';
  const wood = { fill: P.brown };
  draw('der Stuhl', picture(
    pencil(shadow(120, 48, 171), rect(91, 53, 7, 115, wood), rect(142, 53, 7, 115, wood), path(RAIL, wood)),
    pen(rect(91, 53, 7, 115), rect(142, 53, 7, 115), path(RAIL), path('M108 51 V108 M120 50 V108 M132 51 V108')),
    pen(path(SEAT, { fill: 'paper' })),
    pencil(path(SEAT, wood), rect(80, 130, 7, 46, wood), rect(153, 130, 7, 46, wood)),
    pen(path(SEAT), path('M78 122 H162', { 'stroke-width': 1.8 }), rect(80, 130, 7, 46), rect(153, 130, 7, 46),
      path('M87 158 H153 M98 150 H142', { 'stroke-width': 2.2 })),
  ));
}

{
  // An upholstered armchair: a deep back, two rolled arms, a cushion, short legs.
  const BACK = 'M66 124 L66 72 C66 50 84 42 120 42 C156 42 174 50 174 72 L174 124 Z';
  const ARM = (m: 1 | -1) => { const X = (x: number) => (m > 0 ? x : 240 - x); return d`M${X(44)} ${150} L${X(44)} ${104} C${X(44)} ${92} ${X(52)} ${86} ${X(62)} ${86} C${X(72)} ${86} ${X(80)} ${92} ${X(80)} ${104} L${X(80)} ${150} Z`; };
  const SEAT = roundRect(78, 120, 84, 28, 6);
  const BASE = roundRect(44, 146, 152, 14, 3);
  const LEGS = 'M58 160 L60 171 L66 171 L66 160 Z M182 160 L180 171 L174 171 L174 160 Z';
  const front = `${ARM(1)} ${ARM(-1)} ${SEAT} ${BASE}`;
  draw('der Sessel', picture(
    pencil(shadow(120, 76, 174), path(BACK, { fill: P.coral }), path(LEGS, { fill: P.brown })),
    pen(path(BACK), path('M84 120 L84 78 C84 64 96 58 120 58 C144 58 156 64 156 78 L156 120', { 'stroke-width': 1.8 }), path(LEGS)),
    pen(path(front, { fill: 'paper' })),
    pencil(path(front, { fill: P.coral })),
    pen(path(ARM(1)), path(ARM(-1)), path(SEAT), path(BASE),
      path('M50 104 C50 96 74 96 74 104 M166 104 C166 96 190 96 190 104', { 'stroke-width': 1.6 }),
      path('M84 126 C100 123 140 123 156 126', { 'stroke-width': 1.6 })),
  ));
}

{
  // An Altbau window seen from the room: two casements under an Oberlicht, a cloud
  // outside, the curtains tied back. Alone, a window frame reads as a glass cabinet.
  const panes = [rect(86, 44, 31, 18), rect(123, 44, 31, 18), rect(86, 75, 27, 34), rect(86, 113, 27, 35), rect(127, 75, 27, 34), rect(127, 113, 27, 35)];
  const sky = (s: string) => s.replace('/>', ` fill="${P.sky}"/>`);
  const CURTAIN = (m: 1 | -1) => { const X = (x: number) => (m > 0 ? x : 240 - x); return d`M${X(50)} 30 H${X(96)} C${X(92)} 62 ${X(80)} 92 ${X(68)} 110 C${X(74)} 124 ${X(78)} 138 ${X(80)} 156 L${X(52)} 156 C${X(53)} 138 ${X(55)} 124 ${X(57)} 110 C${X(53)} 90 ${X(50)} 62 ${X(50)} 30 Z`; };
  const FOLDS = (m: 1 | -1) => { const X = (x: number) => (m > 0 ? x : 240 - x); return d`M${X(62)} 34 C${X(62)} 60 ${X(60)} 84 ${X(59)} 104 M${X(76)} 34 C${X(74)} 60 ${X(68)} 84 ${X(63)} 106 M${X(62)} 116 C${X(64)} 130 ${X(65)} 142 ${X(65)} 154`; };
  const TIE = (m: 1 | -1) => { const X = (x: number) => (m > 0 ? x : 240 - x); return d`M${X(54)} 106 C${X(58)} 113 ${X(66)} 114 ${X(71)} 107`; };
  const curtains = `${CURTAIN(1)} ${CURTAIN(-1)}`;
  draw('das Fenster', picture(
    pencil(...panes.map(sky)),
    pen(rect(74, 34, 92, 124), rect(82, 40, 76, 112), ...panes, rect(82, 62, 76, 9), rect(117, 71, 6, 81), path('M120 40 V62'),
      path('M134 96 C130 96 129 90 134 89 C134 84 141 83 143 87 C146 85 150 88 148 91 C151 92 150 96 147 96 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M93 54 L99 49 M131 122 L137 117 M131 129 L140 121', { 'stroke-width': 1.6 }),
      circle(125, 110, 2, { 'stroke-width': 1.6 }), path('M125 112 V119', { 'stroke-width': 1.8 }),
      path('M46 28 H194'), circle(43, 28, 3), circle(197, 28, 3)),
    pen(path(curtains, { fill: 'paper' })),
    pencil(path(curtains, { fill: P.coral }), rect(66, 156, 108, 8, { fill: P.graphite })),
    pen(path(curtains), path(`${FOLDS(1)} ${FOLDS(-1)}`, { 'stroke-width': 1.6 }), path(`${TIE(1)} ${TIE(-1)}`), rect(66, 156, 108, 8)),
  ));
}

{
  // A house key with a coloured cap, its ring through the hole; drawn level, then turned.
  const T = turn([112, 100], -28);
  const tp = (s: string) => mapPath(s, T);
  const tc = (x: number, y: number): Pt => T([x, y]);
  const CAP = 'M38 100 C38 80 52 70 68 72 C80 74 88 82 90 90 L90 110 C88 118 80 126 68 128 C52 130 38 120 38 100 Z';
  const METAL = 'M90 92 H98 V93 H176 L186 101 L180 108 L174 108 L170 115 L164 108 L158 114 L152 108 L146 116 L140 108 L134 113 L128 108 L122 115 L116 108 H98 V108 H90 Z';
  const hole = tc(52, 100);
  const ring = tc(34, 96);
  draw('der Schlüssel', picture(
    pen(circle(ring[0], ring[1], 20)),
    pen(path(`${tp(CAP)} ${circlePath(hole[0], hole[1], 6.5, true)}`, { fill: 'paper' }), path(tp(METAL), { fill: 'paper' })),
    pencil(path(`${tp(CAP)} ${circlePath(hole[0], hole[1], 6.5, true)}`, { fill: P.coral }), path(tp(METAL), { fill: P.ochre })),
    pen(path(tp(CAP)), path(tp(METAL)), circle(hole[0], hole[1], 6.5),
      path(tp('M102 100 H168'), { 'stroke-width': 1.6 }),
      path(tp('M76 82 C82 90 82 110 76 118'), { 'stroke-width': 1.8 })),
  ));
}

{
  // A wall clock at ten past ten: ticks, two hands, no numerals.
  const c: Pt = [120, 96];
  draw('die Uhr', picture(
    pencil(path(`${circlePath(120, 96, 62)} ${circlePath(120, 96, 52, true)}`, { fill: P.brick })),
    pen(circle(120, 96, 62), circle(120, 96, 52),
      ticks(c, 41, 47, 30, { 'stroke-width': 2.2 }), ticks(c, 36, 47, 90),
      clockHand(c, 305, 28, 8), clockHand(c, 60, 42, 6), circle(120, 96, 4.5, { fill: 'paper' })),
  ));
}

{
  // A bicycle, standing: the mockup's, on the kit's shadow.
  const spokes = (cx: number, cy: number, r = 29) => [0, 30, 60, 90, 120, 150].map((a) => {
    const t = ((a + 15) * Math.PI) / 180;
    return d`M${cx - r * Math.cos(t)} ${cy - r * Math.sin(t)} L${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`;
  }).join(' ');
  const wheel = (cx: number) => circle(cx, 132, 33, { fill: 'none', stroke: P.graphite, 'stroke-width': 6 });
  draw('das Fahrrad', picture(
    pencil(shadow(120, 84), at(0, 8, wheel(64), wheel(176),
      path('M64 132 L104 86 L160 88 L157 100 L116 134 Z M116 134 L102 80 M157 100 L176 132', { fill: 'none', stroke: P.coral, 'stroke-width': 7 }),
      path('M86 68 C92 63 110 63 114 68 C110 72 92 72 86 68 Z', { fill: P.brown }))),
    pen(at(0, 8, circle(64, 132, 36), circle(176, 132, 36), circle(64, 132, 30), circle(176, 132, 30),
      path(`${spokes(64, 132)} ${spokes(176, 132)}`, { 'stroke-width': 1.3 }), circle(64, 132, 3), circle(176, 132, 3),
      path('M64 132 L104 86 M64 132 L116 134 M116 134 L102 80 M104 88 L160 88 M157 100 L116 134 M160 84 L157 100 M157 100 L176 132'),
      path('M102 80 L100 70 M86 68 C92 63 110 63 114 68 C110 72 92 72 86 68 Z'), path('M160 84 L158 70 M146 72 C154 66 168 66 174 74'),
      circle(116, 134, 9), path('M116 134 L124 147 M118 148 L130 146'), path('M64 128 L116 125 M64 136 L116 143', { 'stroke-width': 1.4 }))),
  ));
}

// ====================================================================================
// Places.

{
  // A station hall: the glazed arch, a train at the platform, the platform clock.
  const OUT = 'M26 122 C26 66 68 24 120 24 C172 24 214 66 214 122';
  const IN = 'M38 122 C38 74 74 36 120 36 C166 36 202 74 202 122';
  const TRAIN = 'M88 172 L88 112 C88 98 100 92 120 92 C140 92 152 98 152 112 L152 172 Z';
  const SCREEN = 'M96 116 C96 106 106 101 120 101 C134 101 144 106 144 116 L144 130 L96 130 Z';
  const ck: Pt = [58, 98];
  draw('der Bahnhof', picture(
    pencil(path(`${OUT} L202 122 C202 74 166 36 120 36 C74 36 38 74 38 122 Z`, { fill: P.graphite }),
      rect(26, 122, 12, 52, { fill: P.graphite }), rect(202, 122, 12, 52, { fill: P.graphite }),
      path(`${IN} Z`, { fill: P.sky })),
    pen(rect(38, 90, 164, 32, { fill: 'paper', stroke: 'none' }), path(OUT), path(IN), rect(26, 122, 12, 52), rect(202, 122, 12, 52),
      path('M38 90 H202'),
      path('M120 36 V90 M95 40 V90 M145 40 V90 M71 52 V90 M169 52 V90', { 'stroke-width': 1.8 }),
      rect(38, 150, 50, 24), rect(152, 150, 50, 24),
      path('M58 150 V110'), circle(ck[0], ck[1], 11, { fill: 'paper' }), ticks(ck, 7, 10, 90, { 'stroke-width': 1.6 }),
      path(line(polar(ck, 305)(6), ck, polar(ck, 60)(8)), { 'stroke-width': 1.8 })),
    pen(path(TRAIN, { fill: 'paper' })),
    pencil(path(TRAIN, { fill: P.brick }), path(SCREEN, { fill: P.sky })),
    pen(path(TRAIN), path(SCREEN), circle(100, 150, 4.5, { fill: 'paper' }), circle(140, 150, 4.5, { fill: 'paper' }),
      path('M88 140 H152', { 'stroke-width': 1.8 }), rect(112, 162, 16, 8, { fill: 'paper' }), ground(30, 210)),
  ));
}

{
  // A kitchen: wall cupboards and a hood, the worktop, the oven with a pot, the tap.
  const top = 110;
  const cnt = counter(30, 210, top, P.camel);
  const POT = 'M104 92 L106 110 L134 110 L136 92 Z';
  draw('die Küche', picture(
    pencil(path('M100 28 H140 V50 L152 66 H88 L100 50 Z', { fill: P.graphite })),
    pen(rect(34, 28, 58, 44), rect(148, 28, 58, 44), path('M63 28 V72 M177 28 V72'),
      path('M57 60 V66 M69 60 V66 M171 60 V66 M183 60 V66', { 'stroke-width': 2.2 }),
      path('M100 28 H140 V50 L152 66 H88 L100 50 Z'), path('M100 50 H140', { 'stroke-width': 1.6 })),
    pen(cnt.mask),
    pencil(cnt.fill, rect(96, 124, 48, 40, { fill: P.graphite }), path(POT, { fill: P.coral })),
    pen(cnt.ink, rect(96, 124, 48, 40), rect(103, 136, 34, 20, { fill: 'paper' }), path('M102 130 H138', { 'stroke-width': 2.2 }),
      path('M92 118 V174 M148 118 V174'),
      path('M80 136 V146 M160 136 V146', { 'stroke-width': 2.2 }),
      path(POT), ellipse(120, 92, 16, 3.5), path('M104 96 C98 96 98 102 105 102 M136 96 C142 96 142 102 135 102', { 'stroke-width': 1.8 }),
      steam(120, 84, 8),
      path('M182 110 V88 C182 80 196 80 196 88 V94'), path('M178 104 H186', { 'stroke-width': 2.2 }),
      ground(24, 216)),
  ));
}

// ====================================================================================
// People: the person the noun names, at the thing that makes them themselves.

function atTheBoard(who: Person): string {
  const lines = [scribble(40, 116, 52), scribble(40, 108, 66), scribble(40, 98, 80), scribble(40, 76, 92)];
  const f = person(164, who, { left: [[130, 82], [113, 66]], hands: { left: true } });
  return picture(
    pencil(rect(32, 38, 98, 60, { fill: P.leaf })),
    pen(rect(26, 32, 110, 72, { rx: 2 }), rect(32, 38, 98, 60), rect(22, 104, 118, 5, { rx: 2 }),
      path(lines.join(' '), { 'stroke-width': 1.8 })),
    ...layers3(f, { front: ground(132, 198) }),
  );
}
draw('der Lehrer', atTheBoard({ skin: P.skin3, hair: 'short', top: P.ochre }));
draw('die Lehrerin', atTheBoard({ skin: P.skin1, hair: 'long', top: P.ochre }));

{
  // The cook, in the toque, stirring a pot at the counter.
  const x = 106; const dy = 12;
  const f = person(x, { skin: P.skin4, hair: 'none' }, {
    dy, right: [[136, 100], [152, 88]], hands: { right: true },
    leftLeg: [[x - 7.5, dy + 130], [x - 8, dy + 146]], rightLeg: [[x + 7.5, dy + 130], [x + 8, dy + 146]],
  });
  const cnt = counter(30, 210, 128, P.camel);
  const POT = 'M140 100 L144 128 L188 128 L192 100 Z';
  const BAND = roundRect(x - 13, 40, 26, 9, 2);
  const PUFF = d`M${x - 12} ${41} C${x - 21} ${39} ${x - 22} ${27} ${x - 14} ${22} C${x - 14} ${12} ${x - 2} ${8} ${x + 4} ${14} C${x + 10} ${8} ${x + 22} ${12} ${x + 20} ${22} C${x + 28} ${27} ${x + 24} ${40} ${x + 12} ${41} Z`;
  draw('der Koch', picture(
    pen(f.back),
    pencil(f.fill, path(d`M${x - 7} ${dy + 62} L${x + 7} ${dy + 62} L${x} ${dy + 72} Z`, { fill: P.brick })),
    pen(f.front, path(PUFF, { fill: 'paper' }), path(BAND, { fill: 'paper' }),
      path(d`M${x - 6} ${40} V${28} M${x + 1} ${40} V${24} M${x + 8} ${40} V${28}`, { 'stroke-width': 1.6 }),
      path(d`M${x - 7} ${dy + 62} L${x} ${dy + 72} L${x + 7} ${dy + 62}`, { 'stroke-width': 1.8 }),
      ...[x - 6, x + 6].flatMap((bx) => [dy + 84, dy + 96].map((by) => circle(bx, by, 2.2, { 'stroke-width': 1.8 }))),
      path('M150 86 L166 106')),
    pen(cnt.mask, path(POT, { fill: 'paper' })),
    pencil(cnt.fill, path(POT, { fill: P.brick })),
    pen(cnt.ink, path('M120 136 V176', { 'stroke-width': 1.8 }), path('M112 150 V160 M128 150 V160', { 'stroke-width': 2.2 }),
      path(POT), ellipse(166, 100, 26, 4.5), path('M140 106 C132 106 132 114 141 114 M192 106 C200 106 200 114 191 114', { 'stroke-width': 1.8 }),
      steam(166, 90, 11)),
  ));
}

// ====================================================================================
// Verbs: one figure at the most legible moment, one prop at most.

draw('gehen', picture(
  ...layers3(figure({
    head: [125, 41], neck: [121, 56], hip: [117, 104],
    farArm: [[119, 62], [111, 82], [106, 99]], nearArm: [[121, 62], [129, 81], [136, 96]],
    farLeg: [[115, 104], [106, 136], [97, 168]], nearLeg: [[119, 104], [130, 135], [140, 168]],
  }, { skin: P.skin2, hair: 'bun', hairPencil: P.brown, top: P.leaf }), { front: ground(70, 170) }),
));

draw('laufen', picture(
  ...layers3(figure({
    head: [154, 42], neck: [148, 56], hip: [136, 104],
    farArm: [[143, 62], [126, 80], [116, 68]], nearArm: [[149, 62], [168, 82], [182, 72]],
    farLeg: [[134, 106], [108, 124], [88, 112]], nearLeg: [[138, 106], [164, 124], [158, 150]],
    farFoot: -1,
  }, { skin: P.skin1, hair: 'short', top: P.coral, trousers: P.sky, shorts: true }), { front: speed(88, 66) + ground(40, 204) }),
));

{
  // Asleep under the blanket, the moon in the window of the night.
  const head: Pt = [72, 106];
  const hair = sideHair(head, 'short', 1);
  const BLANKET = 'M84 104 C92 98 104 98 112 104 C124 99 150 100 164 106 C176 103 188 106 194 116 L196 152 C170 155 110 155 84 152 Z';
  const HEADBOARD = 'M30 176 L30 92 C30 86 33 82 37 82 C41 82 44 86 44 92 L44 176 Z';
  const FOOTBOARD = 'M196 176 L196 114 C196 110 199 108 202 108 C205 108 208 110 208 114 L208 176 Z';
  const turned = mapPath(hair.cap, turn(head, -90));
  draw('schlafen', picture(
    pencil(path(HEADBOARD, { fill: P.brown }), path(FOOTBOARD, { fill: P.brown }), rect(44, 138, 152, 12, { fill: P.brown })),
    pen(path(HEADBOARD), path(FOOTBOARD), rect(44, 138, 152, 12), path(roundRect(44, 124, 152, 14, 4)), ground(20, 220),
      path('M162 28 C148 32 144 50 152 62 C160 72 178 72 184 60 C172 64 160 58 158 46 C156 38 158 32 162 28 Z'),
      sparkle(196, 38, 5), sparkle(132, 30, 4)),
    pen(path('M48 112 C46 102 56 99 74 100 C90 101 96 105 94 115 C92 123 84 125 70 125 C56 125 50 121 48 112 Z', { fill: 'paper' }), circle(head[0], head[1], 12, { fill: 'paper' }), path(BLANKET, { fill: 'paper' })),
    pencil(circle(head[0], head[1], 12, { fill: P.skin3 }), path(BLANKET, { fill: P.sky })),
    pen(circle(head[0], head[1], 12), path(turned, { fill: 'paper' }), path(BLANKET),
      path('M86 112 C112 108 150 108 194 121', { 'stroke-width': 1.8 }),
      path('M120 118 V150 M156 116 V150', { 'stroke-width': 1.3 })),
  ));
}

{
  // Drinking from a bottle tipped up, the head back. A tumbler large enough to read at
  // 96 px read as a phone held to the face; a bottle's neck cannot.
  const mouth: Pt = [137, 44];
  const T = (p: Pt): Pt => { const q = turn([0, 0], -125)(p); return [q[0] + mouth[0], q[1] + mouth[1]]; };
  const BOTTLE = 'M-3 0 L-3 9 C-3 13 -7 14 -7 19 L-7 42 C-7 44 -6 45 -4 45 L4 45 C6 45 7 44 7 42 L7 19 C7 14 3 13 3 9 L3 0 Z';
  const WATER = 'M-3 0 L-3 9 C-3 13 -7 14 -7 19 L-7 26 L7 26 L7 19 C7 14 3 13 3 9 L3 0 Z';
  const hand = T([0, 33]);
  const f = figure({
    head: [124, 43], neck: [120, 57], hip: [116, 104], tilt: -24,
    farArm: [[118, 62], [112, 84], [110, 104]], nearArm: [[122, 62], [151, 55], hand],
    farLeg: [[114, 104], [112, 136], [108, 168]], nearLeg: [[118, 104], [124, 136], [126, 168]],
    hands: { near: false },
  }, { skin: P.skin4, hair: 'curly', top: P.sky, trousers: P.graphite });
  draw('trinken', picture(
    ...layers3(f, { front: ground(84, 160) }),
    pen(path(mapPath(BOTTLE, T), { fill: 'paper' })),
    pencil(path(mapPath(WATER, T), { fill: P.sky }), circle(hand[0], hand[1], 4, { fill: P.skin4 })),
    pen(path(mapPath(BOTTLE, T)), path(mapPath('M-7 26 H7 M-3.4 3 H3.4', T), { 'stroke-width': 1.6 }), path(mapPath('M-4 22 L-4 38', T), { 'stroke-width': 1.3 }),
      circle(hand[0], hand[1], 4)),
  ));
}

{
  // Reading: head bowed over an open book, the pages turned to us.
  const PAGES = 'M148 94 C141 89 134 89 128 91 L126 67 C132 64 141 64 148 70 Z M148 94 C155 89 162 89 168 91 L170 67 C164 64 155 64 148 70 Z';
  const COVER = 'M123 94 L121 69 L126 67 L128 91 C134 89 141 89 148 94 C155 89 162 89 168 91 L170 67 L175 69 L173 94 C164 92 156 93 148 97 C140 93 132 92 123 94 Z';
  const near: [Pt, Pt, Pt] = [[122, 66], [128, 96], [148, 98]];
  const farHand: Pt = [124, 94];
  const f = figure({
    head: [137, 48], neck: [125, 60], hip: [116, 106], tilt: 25,
    farArm: [[120, 66], [113, 90], farHand], nearArm: near,
    farLeg: [[114, 106], [112, 138], [108, 168]], nearLeg: [[118, 106], [124, 138], [126, 168]],
    hands: { far: false, near: false },
  }, { skin: P.skin2, hair: 'long', top: P.coral });
  const lines = [72, 78, 84].map((y) => scribble(130, 145, y, 1.3, 5)).concat([71, 77, 83].map((y) => scribble(151, 166, y, 1.3, 5)));
  draw('lesen', picture(
    pen(f.back),
    pencil(f.fill),
    pen(f.front, path(COVER, { fill: 'paper' })),
    pencil(path(COVER, { fill: P.brick }), circle(farHand[0], farHand[1], 4, { fill: P.skin2 }), circle(near[2][0], near[2][1], 4, { fill: P.skin2 })),
    pen(path(COVER), path(PAGES, { fill: 'paper' }), path(lines.join(' '), { 'stroke-width': 1.3 }),
      path(line(near[1], near[2]), { 'stroke-width': 5 }), circle(farHand[0], farHand[1], 4, { 'stroke-width': 2.2 }), circle(near[2][0], near[2][1], 4, { 'stroke-width': 2.2 }),
      ground(84, 160)),
  ));
}

// ====================================================================================
// Adjectives: a small scene where the property is the point.

{
  const SHOE_UP = 'M42 146 V120 C42 112 50 112 56 117 C62 121 68 121 72 115 L78 106 C81 102 87 103 88 108 L90 113 C102 119 114 125 126 129 C136 132 142 138 140 146 Z';
  const SHOE_SOLE = 'M38 146 H142 C147 146 148 157 142 158 H40 C34 158 33 147 38 146 Z';
  const SHOE_DET = path('M93 110 L98 118 M101 114 L105 122 M109 118 L113 126') + path('M121 128 C117 134 117 140 120 146') + path('M46 118 C52 116 58 120 64 121');
  const drops = drop(150, 112, 0.8) + drop(196, 138, 0.9) + drop(30, 116, 0.9) + drop(98, 84, 0.7);
  draw('nass', picture(
    pencil(ellipse(120, 171, 86, 11, { fill: P.sky })),
    pen(path('M32 171 C34 158 206 158 208 171 C206 184 34 184 32 171')),
    pencil(at(62, -10, path(SHOE_UP, { fill: P.coral }))),
    pen(at(62, -10, path(SHOE_UP), path(SHOE_SOLE, { fill: 'paper' }), SHOE_DET), path(SHOE_UP, { fill: 'paper' }), path(SHOE_SOLE, { fill: 'paper' })),
    pencil(path(SHOE_UP, { fill: P.coral })),
    pen(path(SHOE_UP), path(SHOE_SOLE), SHOE_DET,
      path('M150 168 C156 165 168 165 174 168 M60 174 C70 177 86 177 94 174', { 'stroke-width': 1.6 }),
      drops, path('M64 158 V164 M126 158 V163', { 'stroke-width': 1.8 })),
    pencil(`<g fill="${P.sky}">${drops}</g>`),
  ));
}

{
  // Cold: hat and scarf, arms hugging the body, snow falling, the breath showing.
  const x = 120;
  const f = person(x, { skin: P.skin4, hair: 'none', top: P.sky, garment: 'coat' }, {
    left: [[98, 94], [129, 82]], right: [[142, 96], [111, 87]], hands: { left: true, right: true },
  });
  const DOME = d`M${x - 13} 39 C${x - 14} 27 ${x - 8} 22 ${x} 22 C${x + 8} 22 ${x + 14} 27 ${x + 13} 39 Z`;
  const BAND = roundRect(x - 15, 36, 30, 10, 3);
  const SCARF = d`M${x - 15} 58 C${x - 8} 62 ${x + 8} 62 ${x + 15} 58 L${x + 15} 66 C${x + 8} 70 ${x - 8} 70 ${x - 15} 66 Z M${x + 4} 66 L${x + 7} 80 L${x + 15} 79 L${x + 12} 65 Z`;
  draw('kalt', picture(
    ...layers3(f),
    pen(path(`${DOME} ${BAND} ${SCARF}`, { fill: 'paper' }), circle(x, 17, 6, { fill: 'paper' })),
    pencil(path(`${DOME} ${BAND} ${SCARF}`, { fill: P.brick }), circle(x, 17, 6, { fill: P.brick })),
    pen(path(DOME), path(BAND), path(SCARF), circle(x, 17, 6),
      path([...Array(6)].map((_, i) => d`M${x - 10 + i * 4} 38 V44`).join(' '), { 'stroke-width': 1.3 }),
      path(d`M${x + 8} 80 V84 M${x + 11} 80 V84 M${x + 14} 79 V83`, { 'stroke-width': 1.3 }),
      path('M146 46 C143 40 150 36 154 40 C156 35 164 36 164 42 C169 43 168 50 162 50 L150 50 C146 50 144 48 146 46 Z', { 'stroke-width': 1.6 }),
      path('M90 104 C86 108 86 114 90 118 M85 101 C80 107 80 115 85 121 M150 104 C154 108 154 114 150 118 M155 101 C160 107 160 115 155 121', { 'stroke-width': 1.6 }),
      flake(52, 42), flake(192, 30), flake(66, 96, 5), flake(186, 92, 5), flake(46, 146), flake(196, 150, 5),
      ground(80, 160)),
  ));
}

{
  // Broken: a phone that fell, its screen cracked from one blow, splinters by it.
  const T = (p: Pt): Pt => { const q = turn([120, 100], -9)(p); return [q[0], q[1] + 12]; };
  const tp = (s: string) => mapPath(s, T);
  const BODY = roundRect(88, 30, 64, 124, 11);
  const SCREEN = roundRect(95, 44, 50, 98, 4);
  const hit = T([130, 76]);
  const CRACKS = 'M130 76 L118 62 L106 50 M130 76 L138 60 L141 46 M130 76 L142 86 L145 98 M130 76 L114 84 L97 90 M130 76 L126 98 L132 118 L128 140 M126 98 L110 112 L98 120 M118 62 L104 66 M132 118 L144 126';
  draw('kaputt', picture(
    pencil(shadow(124, 50, 172), path(tp(BODY), { fill: P.graphite })),
    pen(path(tp(BODY))),
    pen(path(tp(SCREEN), { fill: 'paper' })),
    pencil(path(tp(SCREEN), { fill: P.sky }), path('M64 168 L72 160 L76 170 Z M170 166 L180 162 L178 171 Z', { fill: P.sky })),
    pen(path(tp(SCREEN)), path(tp('M112 37 H128'), { 'stroke-width': 2.2 }),
      path(tp(CRACKS), { 'stroke-width': 1.8 }), circle(hit[0], hit[1], 3.5, { 'stroke-width': 1.6 }),
      path('M64 168 L72 160 L76 170 Z M170 166 L180 162 L178 171 Z M186 158 L190 156 L189 161 Z', { 'stroke-width': 1.8 }),
      path('M86 168 L78 166 M88 160 L81 155 M92 152 L88 146', { 'stroke-width': 1.6 })),
  ));
}


// Objects 02: the desk, the post and what plays: what is written with, written on and
// sent. A word that is writing itself (a list, a note, a form, a name) is skipped: the
// style draws no letters, so its picture would be a blank page.
import { P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, person, smaller, mapPath, turn, roundRect } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** Rotate a path's points by deg about c. */
const rot = (c: Pt, deg: number) => (dd: string) => mapPath(dd, turn(c, deg));
/** Handwriting with no letters in it: a row of loops from x0 to x1 on the line y. */
function script(x0: number, x1: number, y: number): string {
  let s = d`M${x0} ${y}`;
  for (let x = x0; x + 8 <= x1; x += 8) s += d` C${x + 2} ${y - 6} ${x + 6} ${y - 6} ${x + 5} ${y - 1} C${x + 4} ${y + 2} ${x + 7} ${y + 2} ${x + 8} ${y}`;
  return s;
}
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ====================================================================================
// Written with.

{
  // The pencil: yellow, sharpened, its rubber on the end, the line it has just drawn.
  const R = rot([120, 100], 24);
  const BODY = 'M60 88 H170 V112 H60 Z';
  const WOOD = 'M170 88 L200 100 L170 112 Z';
  const BAND = 'M46 88 H60 V112 H46 Z';
  const RUBBER = 'M46 88 H34 C28 88 26 94 26 100 C26 106 28 112 34 112 H46 Z';
  draw('der Bleistift', picture(
    pencil(path(R(BODY), { fill: P.ochre }), path(R(WOOD), { fill: P.camel }), path(R(RUBBER), { fill: P.coral })),
    pen(path(R(BODY), { fill: 'none' }), path(R('M60 96 H170 M60 104 H170'), { 'stroke-width': 1.3 }), path(R(WOOD), { fill: 'none' }), path(R('M190 96 L190 104'), { 'stroke-width': 1.6 }),
      path(R(BAND), { fill: 'paper' }), path(R('M51 88 V112 M55 88 V112'), { 'stroke-width': 1.3 }), path(R(RUBBER), { fill: 'none' }),
      path('M194 134 C184 144 172 130 160 140 C148 150 138 136 126 144 C114 152 104 140 92 148', { 'stroke-width': 1.8 })),
  ));
}

{
  // The ballpoint pen: a click pen with its clip, writing.
  const R = rot([120, 100], -30);
  const BODY = 'M76 90 H176 C180 90 182 94 182 100 C182 106 180 110 176 110 H76 Z';
  const GRIP = 'M56 92 H76 V108 H56 Z';
  const CONE = 'M56 92 L40 98 L40 102 L56 108 Z';
  const KNOB = 'M182 95 H192 C195 95 196 97 196 100 C196 103 195 105 192 105 H182 Z';
  const CLIP = 'M178 84 H134 C130 84 130 92 134 92 H178 Z';
  const tip = turn([120, 100], -30)([38, 100]);
  draw('der Kugelschreiber', picture(
    pencil(path(R(BODY), { fill: P.sky }), path(R(KNOB), { fill: P.sky }), path(R(CONE), { fill: P.graphite })),
    pen(path(R(BODY), { fill: 'none' }), path(R(KNOB), { fill: 'none' }), path(R(GRIP), { fill: 'paper' }), path(R('M62 92 V108 M68 92 V108'), { 'stroke-width': 1.3 }),
      path(R(CONE), { fill: 'none' }), circle(tip[0], tip[1], 1.8, { 'stroke-width': 1.6 }), path(R(CLIP), { fill: 'paper', 'stroke-width': 2.2 }),
      path('M52 144 C62 154 74 140 86 148 C98 156 110 142 122 150 C134 158 146 144 158 152', { 'stroke-width': 1.8 })),
  ));
}

{
  // The rubber: red and blue, at the end of the pencil line it has rubbed out.
  const TOP_A = 'M70 96 L124 88.8 L154 108.8 L100 116 Z'; const TOP_B = 'M124 88.8 L160 84 L190 104 L154 108.8 Z';
  const SIDE_A = 'M100 116 L154 108.8 L154 132.8 L100 140 Z'; const SIDE_B = 'M154 108.8 L190 104 L190 128 L154 132.8 Z';
  const END = 'M70 96 L100 116 L100 140 L70 120 Z';
  draw('der Radiergummi', picture(
    pencil(path('M14 150 C30 140 46 156 62 146 C74 139 84 145 96 141', { fill: 'none', stroke: P.graphite, 'stroke-width': 4 }),
      path(`${TOP_A} ${SIDE_A} ${END}`, { fill: P.coral }), path(`${TOP_B} ${SIDE_B}`, { fill: P.sky })),
    pen(path(`${TOP_A} ${TOP_B} ${SIDE_A} ${SIDE_B} ${END}`, { fill: 'none' }),
      path('M112 150 C114 146 119 147 117 151 Z M132 148 C134 144 139 145 137 149 Z M152 144 C154 140 159 141 157 145 Z M124 158 C126 154 131 155 129 159 Z M170 150 C172 146 177 147 175 151 Z', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Written on, and sent.

{
  // The exercise book (drawing 2): two school Hefte on the desk, the near one shut, thin,
  // a soft cover and a blank name label on it, the far one open on squared paper. Drawing
  // 1 was one open ruled book, and alone it was named "book".
  const back = rot([110, 86], -6); const front = rot([150, 129], 8);
  const OPEN = back('M32 40 H188 V132 H32 Z');
  const PAGES = back('M36 44 H184 V128 H36 Z');
  const grid: string[] = [];
  for (let x = 44; x < 184; x += 8) if (x !== 108 && x !== 116) grid.push(d`M${x} 46 V126`);
  for (let y = 52; y < 128; y += 8) grid.push(d`M38 ${y} H108 M112 ${y} H182`);
  const BLOCK = front('M99 87 H207 V177 H99 Z');
  const COVER = front('M96 84 H204 V174 H96 Z');
  const LABEL = front('M122 100 H178 V128 H122 Z');
  draw('das Heft', picture(
    pencil(path(OPEN, { fill: P.coral })),
    pen(path(OPEN, { fill: 'none' }), path(PAGES, { fill: 'paper' }), path(back(grid.join(' ')), { 'stroke-width': 1.3 }), path(back('M110 44 V128'), { 'stroke-width': 2 })),
    pen(path(BLOCK, { fill: 'paper' }), path(COVER, { fill: 'paper', stroke: 'none' })),
    pencil(path(COVER, { fill: P.sky })),
    pen(path(COVER, { fill: 'none' }), path(LABEL, { fill: 'paper' }), path(front('M128 110 H172 M128 118 H164'), { 'stroke-width': 1.3 }), path(front('M101 92 V166'), { 'stroke-width': 1.3 })),
  ));
}

{
  // Paper: blank sheets fanned out, the corner of the top one turned down.
  const SHEET = 'M72 38 H168 V168 H72 Z';
  const s1 = rot([120, 104], -16)(SHEET); const s2 = rot([120, 104], -5)(SHEET);
  const TOP = rot([120, 104], 7)('M72 38 H150 L168 56 V168 H72 Z');
  const EAR = rot([120, 104], 7)('M150 38 L150 56 H168 Z');
  draw('das Papier', picture(
    pencil(shadow(124, 62, 178)),
    pen(path(s1, { fill: 'paper' }), path(s2, { fill: 'paper' }), path(TOP, { fill: 'paper' })),
    pencil(path(EAR, { fill: P.graphite })),
    pen(path(EAR, { fill: 'none', 'stroke-width': 2 })),
  ));
}

{
  // The letter: written, coming out of its envelope.
  const FLAP = 'M46 100 L120 54 L194 100 Z';
  const LETTER = 'M68 38 H172 V150 H68 Z';
  const BODY = 'M46 100 H194 V172 H46 Z';
  draw('der Brief', picture(
    pencil(path(FLAP, { fill: P.camel })),
    pen(path(FLAP, { fill: 'none' }), path(LETTER, { fill: 'paper' }), path(`${script(80, 152, 56)} ${script(80, 160, 70)} ${script(80, 136, 84)}`, { 'stroke-width': 1.3 })),
    pen(path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.camel })),
    pen(path(BODY, { fill: 'none' }), path('M46 172 L120 126 L194 172 M46 100 L106 140 M194 100 L134 140', { 'stroke-width': 2 })),
  ));
}

{
  // The stamp: a flower on it, the perforated edge, a postmark across its corner.
  const X0 = 66; const X1 = 174; const Y0 = 38; const Y1 = 162; const r = 3.5;
  let edge = d`M${X0} ${Y0}`;
  for (let x = X0 + 6; x <= X1 - 6; x += 12) edge += d` L${x - r} ${Y0} C${x - r} ${Y0 + 4.5} ${x + r} ${Y0 + 4.5} ${x + r} ${Y0}`;
  edge += d` L${X1} ${Y0}`;
  for (let y = Y0 + 6; y <= Y1 - 6; y += 12) edge += d` L${X1} ${y - r} C${X1 - 4.5} ${y - r} ${X1 - 4.5} ${y + r} ${X1} ${y + r}`;
  edge += d` L${X1} ${Y1}`;
  for (let x = X1 - 6; x >= X0 + 6; x -= 12) edge += d` L${x + r} ${Y1} C${x + r} ${Y1 - 4.5} ${x - r} ${Y1 - 4.5} ${x - r} ${Y1}`;
  edge += d` L${X0} ${Y1}`;
  for (let y = Y1 - 6; y >= Y0 + 6; y -= 12) edge += d` L${X0} ${y + r} C${X0 + 4.5} ${y + r} ${X0 + 4.5} ${y - r} ${X0} ${y - r}`;
  edge += ' Z';
  const FRAME = 'M80 52 H160 V148 H80 Z';
  const petals = [0, 72, 144, 216, 288].map((a) => turn([120, 86], a)([120, 74]));
  const LEAF = 'M120 124 C130 112 144 114 148 120 C140 128 128 128 120 124 Z';
  draw('die Briefmarke', picture(
    pen(path(edge, { fill: 'paper' })),
    pencil(path(FRAME, { fill: P.sky })),
    pen(path(FRAME, { fill: 'none', 'stroke-width': 1.6 }), ...petals.map(([x, y]) => circle(x, y, 9, { fill: 'paper' })), path(LEAF, { fill: 'paper' })),
    pencil(...petals.map(([x, y]) => circle(x, y, 9, { fill: P.coral })), path(LEAF, { fill: P.leaf })),
    pen(...petals.map(([x, y]) => circle(x, y, 9)), circle(120, 86, 6, { fill: 'paper' }), path('M120 98 C118 114 122 130 120 146', { 'stroke-width': 2.2 }), path(LEAF),
      circle(172, 44, 22, { 'stroke-width': 1.6 }), path('M144 72 C154 66 164 78 174 72 C184 66 194 78 204 72 C212 68 220 72 228 70 M150 84 C160 78 170 90 180 84 C190 78 200 90 210 84 C218 80 224 84 230 82', { 'stroke-width': 1.6 })),
  ));
}

{
  // The postcard: its picture side behind, the side you write on in front, stamped.
  const RB = rot([100, 92], -8); const RF = rot([150, 122], 6);
  const BACK = 'M34 48 H160 V136 H34 Z';
  const SEA = 'M34 106 C60 100 90 112 120 104 C140 99 150 104 160 102 V136 H34 Z';
  const SUN = 'M136 58 C144 58 150 64 150 72 C150 80 144 86 136 86 C128 86 122 80 122 72 C122 64 128 58 136 58 Z';
  const HILL = 'M34 106 C50 84 70 80 90 98 C100 90 110 92 120 104';
  const CARD = 'M88 76 H212 V168 H88 Z';
  const STAMP = 'M184 84 H204 V108 H184 Z';
  draw('die Postkarte', picture(
    pencil(path(RB(SEA), { fill: P.sky }), path(RB(SUN), { fill: P.ochre })),
    pen(path(RB(BACK), { fill: 'none' }), path(RB(SUN), { fill: 'none' }), path(RB(HILL), { 'stroke-width': 1.8 }), path(RB('M34 106 C60 100 90 112 120 104 C140 99 150 104 160 102'), { 'stroke-width': 1.8 }),
      path(RF(CARD), { fill: 'paper' }), path(RF('M150 86 V158'), { 'stroke-width': 1.6 }), path(RF(`${script(96, 142, 100)} ${script(96, 142, 114)} ${script(96, 126, 128)}`), { 'stroke-width': 1.3 }),
      path(RF('M156 126 H204 M156 138 H204 M156 150 H204'), { 'stroke-width': 1.6 })),
    pencil(path(RF(STAMP), { fill: P.coral })),
    pen(path(RF(STAMP), { fill: 'none', 'stroke-width': 1.8 }), path(RF('M176 96 C180 92 184 100 188 96 C192 92 196 100 200 96'), { 'stroke-width': 1.3 })),
  ));
}

{
  // The newspaper: the masthead, a headline, columns of print and a photograph.
  const col = (x0: number, x1: number, y0: number, y1: number) => { let s = ''; for (let y = y0; y <= y1; y += 7) s += d`M${x0} ${y} H${x1} `; return s.trim(); };
  draw('die Zeitung', picture(
    pen(path('M54 26 H202 V168 H54 Z', { fill: 'paper' }), path('M46 34 H194 V176 H46 Z', { fill: 'paper' })),
    pencil(path('M56 44 H184 V62 H56 Z', { fill: P.graphite }), path('M110 100 H184 V136 H110 Z', { fill: P.sky })),
    pen(path('M56 44 H184 V62 H56 Z', { 'stroke-width': 1.8 }), path('M56 76 H168 M56 86 H134', { 'stroke-width': 5 }), path('M56 92 H184', { 'stroke-width': 1.3 }),
      path(`${col(56, 102, 100, 168)} ${col(110, 146, 144, 168)} ${col(152, 184, 144, 168)}`, { 'stroke-width': 1.3 }),
      path('M110 100 H184 V136 H110 Z', { 'stroke-width': 1.8 }), path('M110 130 C124 114 136 112 150 126 C160 118 170 118 184 128', { 'stroke-width': 1.6 }), circle(168, 110, 5, { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// What plays.

{
  // Music: notes on a stave, the treble clef at its head, more notes rising off it.
  const STAVE = [100, 110, 120, 130, 140].map((y) => `M20 ${y} H222`).join(' ');
  const CLEF = 'M46 150 C38 152 34 142 42 138 C50 135 54 146 46 152 C34 160 24 140 30 126 C36 112 62 104 60 86 C58 72 46 74 46 86 C46 104 52 146 50 164';
  const heads: [number, number][] = [[76, 130], [100, 120], [132, 110], [190, 115], [212, 125]];
  const stems = 'M82 130 V96 M106 120 V92 M138 110 V78 M196 115 V84 M218 125 V88';
  const HALF: Pt = [162, 135];
  draw('die Musik', picture(
    pen(path(STAVE, { 'stroke-width': 1.6 }), path(CLEF, { 'stroke-width': 3 }),
      ...heads.map(([x, y]) => ellipse(x, y, 4, 2.6, { 'stroke-width': 4.5 })), path(stems, { 'stroke-width': 2.2 }), path('M82 96 L106 92 M196 84 L218 88', { 'stroke-width': 5 }),
      ellipse(HALF[0], HALF[1], 6.5, 4.6, { fill: 'paper', 'stroke-width': 2.6 }), path('M168.5 135 V102', { 'stroke-width': 2.2 })),
    pencil(ellipse(66, 52, 6.5, 4.8, { fill: P.coral }), ellipse(176, 40, 6.5, 4.8, { fill: P.sky })),
    pen(ellipse(66, 52, 6.5, 4.8), path('M72.5 52 V26 C76 30 82 32 82 40', { 'stroke-width': 2.2 }), ellipse(176, 40, 6.5, 4.8), path('M182.5 40 V14 C186 18 192 20 192 28', { 'stroke-width': 2.2 })),
  ));
}

{
  // Film: the reel, and the strip running off it, frame after frame.
  const C: Pt = [86, 84];
  const holes = [0, 72, 144, 216, 288].map((a) => turn(C, a)([C[0], C[1] - 26]));
  const P0: Pt = [110, 126]; const P1: Pt = [228, 148]; const Q0: Pt = [104, 152]; const Q1: Pt = [222, 174];
  const STRIP = d`M${P0[0]} ${P0[1]} L${P1[0]} ${P1[1]} L${Q1[0]} ${Q1[1]} L${Q0[0]} ${Q0[1]} Z`;
  const inT = (t: number) => lerp(lerp(P0, Q0, 0.24), lerp(P1, Q1, 0.24), t); const inB = (t: number) => lerp(lerp(P0, Q0, 0.76), lerp(P1, Q1, 0.76), t);
  const frames = [[0.06, 0.3], [0.38, 0.62], [0.7, 0.94]].map(([a, b]) => { const p = [inT(a), inT(b), inB(b), inB(a)]; return d`M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]} L${p[3][0]} ${p[3][1]} Z`; }).join(' ');
  const sprockets = [0.04, 0.12, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92].flatMap((t) => [lerp(lerp(P0, Q0, 0.12), lerp(P1, Q1, 0.12), t), lerp(lerp(P0, Q0, 0.88), lerp(P1, Q1, 0.88), t)])
    .map(([x, y]) => d`M${x - 1.5} ${y - 1.5} H${x + 1.5} V${y + 1.5} H${x - 1.5} Z`).join(' ');
  draw('der Film', picture(
    pencil(circle(C[0], C[1], 46, { fill: P.graphite })),
    pen(circle(C[0], C[1], 46, { fill: 'none' }), ...holes.map(([x, y]) => circle(x, y, 11, { fill: 'paper' })), circle(C[0], C[1], 7, { fill: 'paper' }), circle(C[0], C[1], 38, { 'stroke-width': 1.3 }),
      path(STRIP, { fill: 'paper' })),
    pencil(path(frames, { fill: P.sky })),
    pen(path(frames, { 'stroke-width': 1.6 }), path(sprockets, { 'stroke-width': 1.3 })),
  ));
}

{
  // The radio: a handle, an aerial, the speaker, the dial and its two knobs, playing.
  const BOX = roundRect(46, 82, 148, 84, 10);
  const grille = [-18, -9, 0, 9, 18].map((dy) => { const w = Math.sqrt(28 * 28 - dy * dy); return d`M${92 - w} ${124 + dy} H${92 + w}`; }).join(' ');
  draw('das Radio', picture(
    pen(path('M78 84 C78 58 162 58 162 84', { 'stroke-width': 4 }), path('M180 84 L210 30', { 'stroke-width': 2.2 }), circle(210, 30, 3.5, { fill: 'paper', 'stroke-width': 2 })),
    pencil(path(BOX, { fill: P.coral }), circle(92, 124, 28, { fill: P.graphite }), path('M132 100 H180 V120 H132 Z', { fill: P.ochre })),
    pen(path(BOX, { fill: 'none' }), circle(92, 124, 28, { fill: 'none' }), path(grille, { 'stroke-width': 1.6 }), path('M132 100 H180 V120 H132 Z', { fill: 'none', 'stroke-width': 2 }),
      path('M138 106 V114 M146 106 V110 M154 106 V114 M162 106 V110 M170 106 V114', { 'stroke-width': 1.3 }), path('M158 102 V118', { 'stroke-width': 2.2 }),
      circle(144, 146, 8, { fill: 'paper' }), circle(168, 146, 8, { fill: 'paper' }), path('M144 146 L144 139 M168 146 L172 140', { 'stroke-width': 1.6 }),
      path('M62 166 V172 M178 166 V172', { 'stroke-width': 3 }), path('M34 106 C26 116 26 132 34 142 M24 98 C12 112 12 136 24 150', { 'stroke-width': 2 })),
  ));
}

{
  // Cards: three playing cards fanned out, one face down.
  const CARD = 'M-30 -124 H30 C34 -124 36 -122 36 -118 V-30 C36 -26 34 -24 30 -24 H-30 C-34 -24 -36 -26 -36 -30 V-118 C-36 -122 -34 -124 -30 -124 Z';
  const BACK = 'M-28 -116 H28 V-32 H-28 Z';
  const LATTICE = 'M-28 -96 L-8 -116 M-28 -76 L12 -116 M-28 -56 L28 -112 M-28 -36 L28 -92 M-12 -32 L28 -72 M8 -32 L28 -52 M-8 -116 L28 -80 M-28 -112 L28 -56 M-28 -92 L28 -36 M-28 -72 L12 -32 M-28 -52 L-8 -32 M12 -116 L28 -100';
  const place = (deg: number, dx: number) => (dd: string) => mapPath(dd, (p) => { const q = turn([0, 0], deg)(p); return [q[0] + 120 + dx, q[1] + 178]; });
  const L = place(-22, -14); const M = place(0, 0); const R = place(22, 14);
  const heart = (y: number) => d`M0 ${y + 9} C-11 ${y + 1} -11 ${y - 9} -5 ${y - 9} C-2 ${y - 9} 0 ${y - 6} 0 ${y - 5} C0 ${y - 6} 2 ${y - 9} 5 ${y - 9} C11 ${y - 9} 11 ${y + 1} 0 ${y + 9} Z`;
  const diamond = (y: number) => d`M0 ${y - 11} L8 ${y} L0 ${y + 11} L-8 ${y} Z`;
  const HEARTS = [-100, -74, -48].map(heart).join(' ');
  const DIAMONDS = `${diamond(-98)} ${diamond(-50)}`;
  draw('die Karte', picture(
    pen(path(L(CARD), { fill: 'paper' })),
    pencil(path(L(BACK), { fill: P.sky })),
    pen(path(L(BACK), { fill: 'none', 'stroke-width': 1.6 }), path(L(LATTICE), { 'stroke-width': 1.3 }), path(M(CARD), { fill: 'paper' })),
    pencil(path(M(DIAMONDS), { fill: P.coral })),
    pen(path(M(DIAMONDS), { fill: 'none', 'stroke-width': 2 }), path(R(CARD), { fill: 'paper' })),
    pencil(path(R(HEARTS), { fill: P.coral })),
    pen(path(R(HEARTS), { fill: 'none', 'stroke-width': 2 })),
  ));
}

{
  // The calendar: hung on a nail, ringed at the top, the days in a grid, one ringed.
  const xs = [58, 75.7, 93.4, 111.1, 128.9, 146.6, 164.3, 182];
  const ys = [84, 100.8, 117.6, 134.4, 151.2, 168];
  const grid = [...xs.map((x) => d`M${x} 84 V168`), ...ys.map((y) => d`M58 ${y} H182`)].join(' ');
  const crossed = [0, 1, 2, 3, 4, 5, 6].map((i) => d`M${xs[i] + 4} ${ys[0] + 4} L${xs[i + 1] - 4} ${ys[1] - 4}`).concat([0, 1, 2].map((i) => d`M${xs[i] + 4} ${ys[1] + 4} L${xs[i + 1] - 4} ${ys[2] - 4}`)).join(' ');
  const ring = d`M${(xs[3] + xs[4]) / 2} ${(ys[1] + ys[2]) / 2}`;
  const cx = (xs[3] + xs[4]) / 2; const cy = (ys[1] + ys[2]) / 2;
  draw('der Kalender', picture(
    pen(path('M84 50 L120 20 L156 50', { 'stroke-width': 1.6 }), circle(120, 18, 3, { fill: 'paper', 'stroke-width': 2 }), path('M52 48 H188 V174 H52 Z', { fill: 'paper' })),
    pencil(path('M52 48 H188 V76 H52 Z', { fill: P.coral }), circle(cx, cy, 11, { fill: 'none', stroke: P.coral, 'stroke-width': 3 })),
    pen(path('M52 48 H188 V76 H52 Z', { fill: 'none' }), path([72, 92, 112, 128, 148, 168].map((x) => `M${x} 40 V56`).join(' '), { 'stroke-width': 3 }),
      path(grid, { 'stroke-width': 1.3 }), path(crossed, { 'stroke-width': 1.6 }), circle(cx, cy, 11, { 'stroke-width': 1.6 }), path(ring, { 'stroke-width': 1.3 })),
  ));
}

{
  // The idea: the light goes on above someone's head, finger raised.
  const F = smaller(0.64, 120, person(120, { skin: P.skin1, hair: 'short', hairPencil: P.ochre, top: P.sky }, { right: [[146, 48], [152, 26]], hands: { right: true } }));
  const BULB = 'M120 18 C106 18 98 28 98 39 C98 47 103 52 107 56 L109 62 H131 L133 56 C137 52 142 47 142 39 C142 28 134 18 120 18 Z';
  const rays = [-170, -140, -110, -70, -40, -10].map((a) => { const p = turn([120, 39], a)([147, 39]); const q = turn([120, 39], a)([154, 39]); return d`M${p[0]} ${p[1]} L${q[0]} ${q[1]}`; }).join(' ');
  draw('die Idee', picture(
    pen(F.back), pencil(F.fill, path(BULB, { fill: P.ochre })),
    pen(F.front, path(BULB, { fill: 'none' }), path('M110 62 H130 V68 C130 70 110 70 110 68 Z', { fill: 'paper', 'stroke-width': 2 }), path('M114 62 L116 50 L120 56 L124 50 L126 62', { 'stroke-width': 1.6 }),
      path(rays, { 'stroke-width': 2.2 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('TEXT', 'Writing itself, and the style draws no letters.', 'der Satz', 'die Adresse', 'die Anzeige', 'buchstabieren', 'die Anleitung', 'die Überschrift', 'die Notiz', 'die Liste', 'der Text', 'der Buchstabe', 'die Anrede', 'der Absender', 'das Formular', 'ausfüllen', 'der Familienname', 'das Anmeldeformular', 'der Name', 'der Vorname', 'der Nachname', 'ankreuzen');
skip('NUMBER', 'A number is digits.', 'die Nummer', 'die Hausnummer', 'die Postleitzahl', 'die Zimmernummer');
skip('ABSTRACT', 'No thing to draw.', 'die Frage', 'die Antwort', 'das Problem', 'der Plan', 'beschreiben', 'informieren', 'die Anweisung', 'die Beschreibung', 'die Bitte', 'die Neuigkeit', 'der Vorteil', 'das Thema', 'bedeuten', 'vermuten', 'die Information', 'der Teil', 'bitten', 'kriegen', 'genug',
  'der Beruf', 'die Sprache', 'die Heimat', 'die Staatsangehörigkeit', 'der Wohnort', 'die Muttersprache (L1)', 'die Anmeldung', 'beantragen', 'der Familienstand', 'der Geburtsort', 'das Alter', 'geboren');
skip('DOUBT', 'A newspaper article is the newspaper: die Zeitung.', 'der Zeitungsartikel');
skip('DOUBT', 'A copy is a second sheet that looks like the first, which a tester names as paper.', 'die Kopie');
skip('DOUBT', 'Telling and explaining are someone talking, which a tester names as talking.', 'erzählen', 'erklären');
skip('RELATION', 'A recipient is one only beside the sender.', 'der Empfänger');
skip('DOUBT', 'Der Schalter is a counter and a switch, and a tester names either as itself.', 'der Schalter');
skip('DOUBT', 'An announcement is a loudspeaker, which a tester names instead.', 'die Ansage', 'die Durchsage');
skip('DOUBT', 'Congratulations are a handshake or flowers, which a tester names instead.', 'der Glückwunsch');
skip('DOUBT', 'Writing something down is writing: schreiben.', 'aufschreiben');
skip('DOUBT', 'A weight is a scale, which a tester names: die Waage.', 'das Gewicht');
skip('DOUBT', 'A conversation is two people talking, which a tester names as talking.', 'das Gespräch');
skip('DOUBT', 'A course leader is a teacher: der Lehrer.', 'der Kursleiter');
skip('DOUBT', 'Television is the set: der Fernseher.', 'das Fernsehen');
skip('DOUBT', 'Der Bogen is an arc, a bow and a sheet; no one picture is all three.', 'der Bogen');
skip('DOUBT', 'The notice board is die Pinnwand, drawn already.', 'das Schwarze Brett');
skip('DOUBT', 'A country, as a place, is a landscape a tester names as fields or a farm.', 'das Land');
skip('DOUBT', 'Signing is a pen on a form, which a tester names as writing.', 'unterschreiben');
skip('DOUBT', 'An official and customs are a uniform at a desk, which a tester names as police.', 'der Beamte', 'der Zoll');
skip('DOUBT', 'Male and female are symbols, which the style does not draw.', 'männlich', 'weiblich');
skip('DOUBT', 'Forbidden is a sign, and a sign names what it forbids.', 'verboten');

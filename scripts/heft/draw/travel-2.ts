// Travel 02: what a traveller carries and shows, and the people who travel. Tickets and
// papers carry no words, so each is told by its shape and its marks: the train on the
// ticket and the film strip on the cinema ticket, the photo and the stamps in the
// passport, the chip on the identity card. The verbs are one figure at the bus door,
// facing in or facing out.
import {
  P, d, n, path as inkPath, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, figure, layers3, mapPath, turn,
  roundRect, circlePath,
} from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** The stored format takes absolute commands only: runs of lines are written here with
 *  relative h and v, and turned absolute. */
function absolute(dd: string): string {
  if (!/[hv]/.test(dd)) return dd;
  let x = 0; let y = 0; let sx = 0; let sy = 0; const out: string[] = [];
  for (const m of dd.matchAll(/([MLHVCZhv])([^MLHVCZhv]*)/g)) {
    const c = m[1]; const v = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (c === 'h') { for (const k of v) x += k; out.push(`H${n(x)}`); continue; }
    if (c === 'v') { for (const k of v) y += k; out.push(`V${n(y)}`); continue; }
    if (c === 'H') x = v[v.length - 1]; else if (c === 'V') y = v[v.length - 1];
    else if (c === 'Z') { x = sx; y = sy; } else { x = v[v.length - 2]; y = v[v.length - 1]; if (c === 'M') { sx = x; sy = y; } }
    out.push(c + m[2].trim());
  }
  return out.join(' ');
}
const path = (dd: string, a: Parameters<typeof inkPath>[1] = {}) => inkPath(absolute(dd), a);
const rects = (xs: number[], ys: number[], w: number, h: number) =>
  ys.flatMap((y) => xs.map((x) => d`M${x} ${y} h${w} v${h} h${-w} Z`)).join(' ');
/** Short dashes along a line, for perforations and the machine-read lines of a paper. */
const dashes = (x0: number, x1: number, y: number, len = 3, gap = 2) =>
  Array.from({ length: Math.floor((x1 - x0) / (len + gap)) }, (_, k) => d`M${x0 + k * (len + gap)} ${y} h${len}`).join(' ');
const vdashes = (x: number, y0: number, y1: number, len = 4, gap = 3) =>
  Array.from({ length: Math.floor((y1 - y0) / (len + gap)) }, (_, k) => d`M${x} ${y0 + k * (len + gap)} v${len}`).join(' ');
/** A head and shoulders in a photo frame, hair and no face. */
const bust = (x: number, y: number, r: number) => ({
  fill: circle(x, y, r, { fill: P.skin1 }),
  ink: circle(x, y, r) + path(d`M${x - r} ${y - 1} C${x - r} ${y - r - 4} ${x + r} ${y - r - 4} ${x + r} ${y - 1} C${x + r - 3} ${y - r + 2} ${x - r + 3} ${y - r + 2} ${x - r} ${y - 1} Z`, { fill: 'paper', 'stroke-width': 1.6 })
    + path(d`M${x - r * 1.7} ${y + r * 2.6} C${x - r * 1.7} ${y + r * 1.4} ${x - r} ${y + r * 1.05} ${x} ${y + r * 1.05} C${x + r} ${y + r * 1.05} ${x + r * 1.7} ${y + r * 1.4} ${x + r * 1.7} ${y + r * 2.6}`, { 'stroke-width': 2 }),
});

// ====================================================================================
// The suitcase, drawn once.

const CASE = roundRect(74, 62, 92, 102, 12);
const CASE_RIBS = 'M97 70 V156 M120 70 V156 M143 70 V156';
const CASE_WHEELS: Pt[] = [[88, 170], [152, 170]];

{
  // The suitcase: a hard case on its wheels, the handle pulled up, a tag on the side.
  const TAG = 'M182 118 L194 112 L202 130 L190 136 Z';
  draw('der Koffer', picture(
    pencil(shadow(120, 56), path(CASE, { fill: P.brick }), path(TAG, { fill: P.camel }), ...CASE_WHEELS.map(([x, y]) => circle(x, y, 6, { fill: P.graphite }))),
    pen(path('M106 62 V30 M134 62 V30', { 'stroke-width': 3 }), path(roundRect(100, 22, 40, 9, 4), { fill: 'paper', 'stroke-width': 2.2 }),
      path(CASE), path(CASE_RIBS, { 'stroke-width': 1.6 }), path('M166 90 C174 90 174 114 166 114', { 'stroke-width': 2.6 }),
      path('M171 104 L186 118', { 'stroke-width': 1.6 }), path(TAG, { 'stroke-width': 1.8 }), circle(188, 118, 1.8, { 'stroke-width': 1.3 }),
      path('M84 164 V166 M156 164 V166', { 'stroke-width': 2.6 }), ...CASE_WHEELS.map(([x, y]) => circle(x, y, 6) + circle(x, y, 2.2, { 'stroke-width': 1.6 }))),
  ));
}

{
  // Luggage: a big case, a smaller one, a holdall lying in front.
  const k1 = (p: Pt): Pt => [55 + (p[0] - 120) * 0.8, 176 + (p[1] - 176) * 0.8];
  const k2 = (p: Pt): Pt => [112 + (p[0] - 120) * 0.6, 176 + (p[1] - 176) * 0.6];
  const HANDLE = 'M106 62 V52 M134 62 V52';
  const GRIP = roundRect(100, 44, 40, 9, 4);
  const DUFFEL = 'M146 176 C140 176 136 172 136 166 V144 C136 132 146 124 160 124 H208 C222 124 228 132 228 144 V166 C228 172 224 176 218 176 Z';
  const one = (k: (p: Pt) => Pt, r: number) => [
    path(mapPath(HANDLE, k), { 'stroke-width': 2.6 }), path(mapPath(GRIP, k), { fill: 'paper', 'stroke-width': 2 }), path(mapPath(CASE, k)),
    path(mapPath(CASE_RIBS, k), { 'stroke-width': 1.6 }), ...CASE_WHEELS.map(k).map(([x, y]) => circle(x, y, r, { fill: 'paper', 'stroke-width': 2 })),
  ].join('');
  draw('das Gepäck', picture(
    pencil(path(mapPath(CASE, k1), { fill: P.brick })),
    pen(one(k1, 4.8), path(mapPath(CASE, k2), { fill: 'paper' })),
    pencil(path(mapPath(CASE, k2), { fill: P.camel })),
    pen(one(k2, 3.6), path(DUFFEL, { fill: 'paper' })),
    pencil(path(DUFFEL, { fill: P.ochre })),
    pen(path(DUFFEL), path('M166 124 C166 108 182 108 182 124 M190 124 C190 108 206 108 206 124', { 'stroke-width': 2.6 }),
      path('M144 132 H220', { 'stroke-width': 1.6 }), path('M220 128 C228 138 228 164 220 174', { 'stroke-width': 1.6 }),
      path('M150 150 H164 M150 156 H164', { 'stroke-width': 1.3 }), ground(10, 232)),
  ));
}

// ====================================================================================
// Papers and tickets.

{
  // The passport, open at its stamped pages: a booklet, its pages bowing into the spine
  // and their edges stacked below, the cover showing round them. Redraw 1: open at the
  // photo page it was read as an identity card.
  const LEFT = 'M36 66 C64 58 100 60 120 72 V150 C100 140 64 138 36 144 Z';
  const RIGHT = 'M120 72 C140 60 176 58 204 66 V144 C176 138 140 140 120 150 Z';
  const C1 = turn([66, 96], -8); const C2 = turn([152, 94], 10); const C3 = turn([182, 122], -14);
  const STAMP2 = mapPath(roundRect(134, 84, 36, 21, 4), C2);
  const PLANE = 'M52 98 L62 96 L70 86 H74 L70 95 L80 93 L84 89 H87 L85 95 L84 99 L70 101 L74 109 H70 L60 100 L52 100 Z';
  draw('der Pass', picture(
    pencil(path(roundRect(26, 56, 188, 110, 6), { fill: P.brick })),
    pen(path(roundRect(26, 56, 188, 110, 6)),
      path('M36 148 C64 142 100 144 120 154 C140 144 176 142 204 148 M36 152 C64 146 100 148 120 158 C140 148 176 146 204 152', { 'stroke-width': 1.3 }),
      path(`${LEFT} ${RIGHT}`, { fill: 'paper' }), path('M120 72 V150', { 'stroke-width': 2 })),
    pencil(circle(66, 96, 19, { fill: P.sky }), path(mapPath(roundRect(76, 118, 34, 18, 3), C1), { fill: P.sky }), path(STAMP2, { fill: P.sky }), circle(182, 122, 12, { fill: P.sky })),
    pen(circle(66, 96, 19, { 'stroke-width': 2 }), circle(66, 96, 14, { 'stroke-width': 1.3 }), path(mapPath(PLANE, C1), { 'stroke-width': 1.6 }),
      path(mapPath(roundRect(76, 118, 34, 18, 3), C1), { 'stroke-width': 1.8 }), path(mapPath('M81 124 H104 M81 130 H98', C1), { 'stroke-width': 1.3 }),
      path(STAMP2, { 'stroke-width': 1.8 }), path(mapPath('M140 92 H164 M140 98 H156', C2), { 'stroke-width': 1.3 }),
      circle(182, 122, 12, { 'stroke-width': 1.8 }), path(mapPath('M176 122 L180 126 L188 117', C3), { 'stroke-width': 1.8 }),
      path(mapPath('M150 126 H170 M150 132 H164', C3), { 'stroke-width': 1.3 })),
  ));
}

{
  // The identity card: a card with the photo, the lines beside it, the chip.
  const b = bust(64, 92, 10);
  draw('der Ausweis', picture(
    pencil(path(roundRect(30, 52, 180, 116, 10), { fill: P.sky }), b.fill, path(roundRect(156, 120, 30, 24, 4), { fill: P.ochre })),
    pen(path(roundRect(30, 52, 180, 116, 10)), path(roundRect(42, 68, 44, 56, 3), { fill: 'paper', 'stroke-width': 2 }), b.ink,
      path('M98 74 H190 M98 86 H176 M98 98 H184 M98 110 H166', { 'stroke-width': 1.6 }),
      path(roundRect(156, 120, 30, 24, 4), { 'stroke-width': 1.8 }), path('M156 128 H166 V136 H156 M186 128 H176 V136 H186 M166 120 V128 M176 120 V128 M166 136 V144 M176 136 V144', { 'stroke-width': 1.3 }),
      path(`${dashes(42, 148, 146, 4, 2)} ${dashes(42, 148, 156, 4, 2)}`, { 'stroke-width': 1.6 })),
  ));
}

{
  // The ticket: a travel ticket with a train on it, the lines of its journey, and the
  // stub to tear along the perforation.
  const T = turn([120, 100], -8); const m = (s: string) => mapPath(s, T);
  const TICKET = 'M30 70 H150 C150 75 155 79 160 79 C165 79 170 75 170 70 H210 V130 H170 C170 125 165 121 160 121 C155 121 150 125 150 130 H30 Z';
  const ICON = roundRect(44, 80, 30, 36, 6); const WIND = roundRect(49, 85, 20, 12, 2);
  draw('die Fahrkarte', picture(
    pencil(path(m(TICKET), { fill: P.camel }), path(m(ICON), { fill: P.brick }), path(m(WIND), { fill: P.sky })),
    pen(path(m(TICKET)), path(m(ICON), { 'stroke-width': 2 }), path(m(WIND), { 'stroke-width': 1.6 }),
      circle(...T([52, 108]), 2.4, { fill: 'paper', 'stroke-width': 1.3 }), circle(...T([66, 108]), 2.4, { fill: 'paper', 'stroke-width': 1.3 }),
      path(m('M48 122 L44 127 M70 122 L74 127'), { 'stroke-width': 1.6 }),
      path(m('M84 84 H140 M84 94 H130 M84 104 H140 M84 114 H120'), { 'stroke-width': 1.6 }), path(m('M176 88 H202 M176 98 H196 M176 108 H202'), { 'stroke-width': 1.3 }),
      path(m(absolute(vdashes(160, 84, 118))), { 'stroke-width': 1.6 })),
  ));
}

{
  // The cinema ticket: a clapperboard on it where the train ticket has its train, a strip
  // of film, the stub with its star. Redraw 1: with the film strip alone it was a ticket.
  const T = turn([120, 100], 6); const m = (s: string) => mapPath(s, T);
  const TICKET = 'M40 62 C40 68 35 72 30 72 V128 C35 128 40 132 40 138 H200 C200 132 205 128 210 128 V72 C205 72 200 68 200 62 Z';
  const BOARD = 'M48 90 H96 V128 H48 Z';
  const BAR = 'M48 82 H96 V90 H48 Z';
  const LID = mapPath('M48 74 H96 V82 H48 Z', turn([48, 82], -20));
  const STRIP = 'M104 80 H166 V120 H104 Z';
  const HOLES = rects([108, 118, 128, 138, 148, 158], [83, 113], 5, 4);
  draw('die Kinokarte', picture(
    pencil(path(m(TICKET), { fill: P.brick }), path(m(`${BOARD} ${STRIP}`), { fill: P.graphite })),
    pen(path(m(TICKET)), path(m(BOARD), { 'stroke-width': 2 }), path(m('M54 102 H90 M54 114 H80'), { 'stroke-width': 1.6 }),
      path(m(BAR), { fill: 'paper', 'stroke-width': 2 }), path(m(LID), { fill: 'paper', 'stroke-width': 2 }),
      path(m('M58 82 L54 90 M70 82 L66 90 M82 82 L78 90 M94 82 L90 90'), { 'stroke-width': 2.4 }),
      path(m(mapPath('M58 74 L54 82 M70 74 L66 82 M82 74 L78 82 M94 74 L90 82', turn([48, 82], -20))), { 'stroke-width': 2.4 }),
      path(m(STRIP), { 'stroke-width': 1.8 }), path(m(absolute(HOLES)), { fill: 'paper', 'stroke-width': 1.3 }),
      path(m(absolute(rects([108, 138], [91], 26, 18))), { fill: 'paper', 'stroke-width': 1.6 }),
      path(m(absolute(vdashes(178, 70, 132))), { 'stroke-width': 1.6 }),
      path(m('M192 90 L194.4 95.6 L200.4 96 L195.8 99.8 L197.3 105.7 L192 102.5 L186.7 105.7 L188.2 99.8 L183.6 96 L189.6 95.6 Z'), { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// People who travel.

{
  // The passenger: sitting in a bus seat facing us, holding up a ticket, the window
  // behind, the straps overhead. Redraw 2: seen from the aisle among the seats, standing
  // and then sitting, it was the vehicle ("standing on the train", "train").
  const f = person(120, { skin: P.skin1, hair: 'curly', top: P.coral }, {
    dy: 24, leftLeg: [[110, 143], [110, 170]], rightLeg: [[130, 143], [130, 170]],
    left: [[99, 112], [110, 130]], right: [[146, 108], [150, 92]], hands: { right: true },
  });
  const TICKET = mapPath(roundRect(140, 70, 24, 15, 2), turn([152, 78], 8));
  draw('der Fahrgast', picture(
    pencil(path('M14 26 H226 V100 H14 Z', { fill: P.sky })),
    pen(path('M14 26 H226 V100 H14 Z'), path('M62 26 V100 M178 26 V100', { 'stroke-width': 2 }), path('M6 12 H234', { 'stroke-width': 3.2 }),
      path('M36 12 V20 M204 12 V20', { 'stroke-width': 2 }), circle(36, 26, 6, { fill: 'paper', 'stroke-width': 2 }), circle(204, 26, 6, { fill: 'paper', 'stroke-width': 2 }),
      path(roundRect(84, 50, 72, 92, 14), { fill: 'paper' }), path('M78 136 H162 C166 136 168 139 168 143 V150 H72 V143 C72 139 74 136 78 136 Z', { fill: 'paper' }),
      path('M86 150 V176 M154 150 V176', { 'stroke-width': 2.6 })),
    ...layers3(f, { front: path('M6 176 H234', { 'stroke-width': 1.6 }) }),
    pen(path(TICKET, { fill: 'paper', 'stroke-width': 2 }), path(mapPath('M145 76 H159 M145 81 H154', turn([152, 78], 8)), { 'stroke-width': 1.3 })),
  ));
}

{
  // The tour guide: holding a little flag up high for the group to follow, the guidebook
  // open in the other hand, a badge on a lanyard.
  const f = person(104, { skin: P.skin2, hair: 'bun', top: P.leaf }, { right: [[128, 46], [132, 30]], left: [[82, 88], [90, 100]], hands: { right: true, left: true } });
  const FLAG = 'M134 10 L168 18 L134 27 Z';
  const BOOK = 'M74 96 L90 101 L106 96 V112 L90 117 L74 112 Z';
  draw('der Reiseführer', picture(
    pencil(path(FLAG, { fill: P.coral })),
    pen(path('M133 36 V8', { 'stroke-width': 2.6 }), path(FLAG)),
    ...layers3(f),
    pen(path(BOOK, { fill: 'paper' }), path('M90 101 V117', { 'stroke-width': 1.6 }), path('M78 102 L86 104.5 M78 107 L86 109.5 M94 104.5 L102 102 M94 109.5 L102 107', { 'stroke-width': 1.3 }),
      path('M97 64 L104 84 L111 64', { 'stroke-width': 1.3 }), path('M99 84 H109 V96 H99 Z', { fill: 'paper', 'stroke-width': 1.6 }),
      circle(90, 100, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(60, 150)),
    pencil(circle(90, 100, 4, { fill: P.skin2 })),
  ));
}

{
  // The tourist: a sun hat, a camera held ready at the chest, shorts.
  const f = person(120, { skin: P.skin3, hair: 'short', top: P.coral }, { left: [[94, 90], [106, 94]], right: [[146, 90], [134, 94]], hands: { left: true, right: true } });
  const CAM = roundRect(104, 84, 32, 19, 3);
  const HAT = 'M98 36 C98 32 108 30 120 30 C132 30 142 32 142 36 C142 40 132 41 120 41 C108 41 98 40 98 36 Z M108 33 C108 22 132 22 132 33 Z';
  draw('der Tourist', picture(
    ...layers3(f, { front: path('M106 104 H134 L137 130 H123 L120 116 L117 130 H103 Z', { fill: 'paper' }) }),
    pen(path('M110 84 L113 62 M130 84 L127 62', { 'stroke-width': 1.6 }), path(CAM, { fill: 'paper' }), path(HAT, { fill: 'paper' })),
    pencil(path(HAT, { fill: P.camel }), circle(106, 94, 4, { fill: P.skin3 }), circle(134, 94, 4, { fill: P.skin3 })),
    pen(path(CAM, { 'stroke-width': 2.2 }), circle(120, 93, 6.5, { fill: 'paper', 'stroke-width': 2 }), circle(120, 93, 3, { 'stroke-width': 1.6 }),
      path('M108 81 H116 V84 H108 Z', { 'stroke-width': 1.6 }), path(HAT, { 'stroke-width': 2 }),
      circle(106, 94, 4, { 'stroke-width': 2.2 }), circle(134, 94, 4, { 'stroke-width': 2.2 }), ground(70, 170)),
  ));
}

// The bus, drawn once: its front end side-on, the front door open, a pole to hold.
const BUS = 'M6 10 H96 C104 10 110 16 110 24 V158 H54 C54 147 45 140 34 140 C23 140 14 147 14 158 H6 Z';
const BUS_GLASS = 'M12 26 H52 V84 H12 Z M102 24 C105 24 107 26 107 29 V110 H102 Z';
const busDoor = () => [
  pen(path(`${BUS} M60 28 V150 H96 V28 Z`, { fill: 'paper' })),
  pencil(path(`${BUS} M60 28 V150 H96 V28 Z`, { fill: P.ochre })),
  pen(path(BUS), path('M60 28 H96 V150 H60 Z', { 'stroke-width': 2.2 }), path(BUS_GLASS, { fill: 'paper', 'stroke-width': 2 }),
    path('M20 40 L32 30 M22 54 L42 36 M103 40 L106 36', { 'stroke-width': 1.3 }), path('M60 14 H96 V22 H60 Z', { 'stroke-width': 1.6 }),
    path('M60 30 H67 V148 H60 Z', { 'stroke-width': 1.6 }), path('M93 32 V148', { 'stroke-width': 2.6 }), path('M60 150 H110 M6 132 H54 M96 132 H110', { 'stroke-width': 1.6 }),
    path('M110 32 C116 32 118 36 118 40 V48', { 'stroke-width': 2 }), path('M115 48 H121 V62 H115 Z', { fill: 'paper', 'stroke-width': 1.8 }), path('M103 140 H109 V146 H103 Z', { 'stroke-width': 1.6 }),
    circle(34, 160, 15, { fill: 'paper' }), circle(34, 160, 6, { 'stroke-width': 1.8 }),
    path('M6 176 H234', { 'stroke-width': 2 }), path('M6 182 H234', { 'stroke-width': 1.3 })),
];

{
  // Getting on: one foot up on the floor of the bus, a hand on the pole, facing in.
  const f = figure({
    head: [122, 50], neck: [124, 64], hip: [130, 112],
    farArm: [[126, 70], [134, 92], [138, 110]], nearArm: [[122, 70], [106, 82], [94, 90]],
    nearLeg: [[128, 112], [106, 126], [90, 150]], farLeg: [[132, 112], [140, 144], [146, 174]],
  }, { skin: P.skin4, hair: 'short', top: P.sky, face: -1 });
  draw('einsteigen', picture(...busDoor(), ...layers3(f)));
}

{
  // Getting off: stepping down out of the bus, the front foot still in the air, a hand on
  // the pole behind, facing out, an arrow from the door to the pavement. Redraw 1: with
  // both feet down it was the bus.
  const f = figure({
    head: [130, 52], neck: [127, 66], hip: [120, 112],
    farArm: [[124, 72], [108, 84], [95, 90]], nearArm: [[126, 72], [142, 88], [154, 98]],
    farLeg: [[118, 112], [104, 132], [90, 150]], nearLeg: [[122, 112], [146, 132], [154, 158]],
  }, { skin: P.skin1, hair: 'long', top: P.leaf });
  draw('aussteigen', picture(...busDoor(), ...layers3(f),
    pen(path('M112 22 C146 8 186 20 196 66', { 'stroke-width': 2.6 }), path('M187 58 L196 68 L202 55', { 'stroke-width': 2.6 }))));
}

{
  // Travelling: walking with a case rolling behind on its wheels, the case covered in
  // stickers from where it has been, a plane climbing away overhead. Redraw 2: a plain
  // case was the suitcase, and with the plane it was the trip.
  const R = (p: Pt): Pt => { const q = turn([36, 64], 35)(p); return [q[0] + 28, q[1] + 106]; };
  const SIDE = roundRect(0, 0, 40, 62, 7);
  const STICK = `${circlePath(13, 15, 7)} ${roundRect(20, 26, 15, 13, 2)} ${circlePath(13, 47, 7)}`;
  const MARKS = 'M10 15 C10 11 16 11 16 15 C16 19 10 19 10 15 Z M13 6.5 V8 M13 22 V23.5 M4.5 15 H6 M20 15 H21.5 M22 37 L27 30 L31 35 L33 33 L35 37 M9 49 L13 41 L17 49 L13 46 Z';
  const J = (p: Pt): Pt => { const q = turn([0, 0], -12)(p); return [q[0] + 40, q[1] + 52]; };
  const BODY = 'M0 0 C0 -4 4 -6 10 -6 H50 C58 -6 64 -3 66 0 C64 3 58 5 50 5 H8 C3 5 0 3 0 0 Z';
  const FIN = 'M2 -4 L-2 -20 H6 L16 -6 Z';
  const WING = 'M26 2 H40 L30 18 H24 Z';
  const f = figure({
    head: [152, 41], neck: [148, 56], hip: [144, 104],
    farArm: [[146, 62], [134, 78], [123, 90]], nearArm: [[148, 62], [158, 82], [166, 96]],
    farLeg: [[142, 104], [133, 136], [124, 168]], nearLeg: [[146, 104], [157, 135], [167, 168]],
  }, { skin: P.skin2, hair: 'long', top: P.sky });
  draw('reisen', picture(
    pen(path(mapPath('M-34 -2 H-8 M-30 4 H-8', J), { 'stroke-width': 1.6 }), path(mapPath(FIN, J), { fill: 'paper', 'stroke-width': 2.2 }),
      path(mapPath(BODY, J), { fill: 'paper', 'stroke-width': 2.2 }), path(mapPath(WING, J), { fill: 'paper', 'stroke-width': 2.2 }),
      path(mapPath('M54 -3 H60', J), { 'stroke-width': 1.6 }), ...[18, 26, 34, 42].map((x) => circle(...J([x, -1]), 1.4, { 'stroke-width': 1.3 }))),
    pencil(path(mapPath(SIDE, R), { fill: P.brick })),
    pen(path(mapPath(SIDE, R)), path(mapPath(STICK, R), { fill: 'paper', 'stroke-width': 1.6 }), path(mapPath(MARKS, R), { 'stroke-width': 1.3 }),
      path(mapPath('M36 0 V-34', R), { 'stroke-width': 2.6 }), path(mapPath('M31 -36 H41', R), { 'stroke-width': 3.6 }), circle(...R([36, 64]), 5, { fill: 'paper', 'stroke-width': 2 })),
    ...layers3(f, { front: ground(20, 210) }),
  ));
}

{
  // The reception desk: the counter with its bell and the open register, the board of
  // room keys on the wall behind, a clock.
  const keys = [144, 162, 180, 198].flatMap((x) => [48, 72].map((y) => [x, y] as Pt));
  const FOBS = keys.map(([x, y]) => d`M${x} ${y + 9} C${x - 4} ${y + 13} ${x - 4} ${y + 17} ${x} ${y + 19} C${x + 4} ${y + 17} ${x + 4} ${y + 13} ${x} ${y + 9} Z`).join(' ');
  const BELL = 'M58 104 C58 92 82 92 82 104 Z';
  draw('die Rezeption', picture(
    pencil(rect(132, 36, 84, 58, { fill: P.camel }), path(FOBS, { fill: P.ochre }), path('M14 108 H226 V118 H14 Z M20 118 H220 V176 H20 Z', { fill: P.brown }), path(BELL, { fill: P.ochre })),
    pen(rect(132, 36, 84, 58), ...keys.map(([x, y]) => path(d`M${x} ${y - 4} V${y} M${x - 3} ${y + 3} C${x - 3} ${y} ${x + 3} ${y} ${x + 3} ${y + 3} C${x + 3} ${y + 6} ${x - 3} ${y + 6} ${x - 3} ${y + 3} Z M${x} ${y + 6} V${y + 9}`, { 'stroke-width': 1.3 })),
      path(FOBS, { 'stroke-width': 1.3 }),
      circle(64, 58, 18, { fill: 'paper' }), path(Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6; return d`M${64 + 14 * Math.cos(a)} ${58 + 14 * Math.sin(a)} L${64 + 17 * Math.cos(a)} ${58 + 17 * Math.sin(a)}`; }).join(' '), { 'stroke-width': 1.3 }),
      path('M64 58 V47 M64 58 L72 62', { 'stroke-width': 2 }),
      path('M14 108 H226 V118 H14 Z M20 118 H220 V176 H20 Z'), path('M60 124 H100 V170 H60 Z M140 124 H180 V170 H140 Z', { 'stroke-width': 1.6 }),
      path(BELL), ellipse(70, 105, 15, 3, { fill: 'paper', 'stroke-width': 2 }), path('M70 93 V89', { 'stroke-width': 2 }), circle(70, 87, 2.4, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M100 108 L112 100 H140 L150 108 Z', { fill: 'paper', 'stroke-width': 2 }), path('M125 100 V108 M110 104 H120 M130 104 H142', { 'stroke-width': 1.3 }),
      path('M190 108 L193 96 H209 L212 108', { fill: 'paper', 'stroke-width': 2 }), path('M201 96 C196 86 192 80 186 78 M201 96 C202 86 206 80 212 76 M201 96 C200 88 200 82 201 74', { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'The ticket of die Fahrkarte.', 'das Ticket');
skip('DOUBT', 'A ticket for a group looks like any ticket.', 'die Gruppenkarte');
skip('DOUBT', 'A holiday is drawn as its beach or its mountains, and a tester names the place.', 'der Urlaub');
skip('DOUBT', 'An outing is drawn as walking or the place it goes to.', 'der Ausflug');
skip('DOUBT', 'Arriving looks like getting off, or like walking, in one frame.', 'ankommen');
skip('DOUBT', 'Seeing the sights is der Tourist at work.', 'besichtigen');
skip('DOUBT', 'Staying the night is sleeping, in a bed.', 'übernachten');
skip('DOUBT', 'A sight is whichever landmark is drawn, and a tester names the landmark.', 'die Sehenswürdigkeit');
skip('ABSTRACT', 'Not a thing to draw.', 'die Halbpension', 'das Ausland', 'empfehlen');

// Food 1: fruit, vegetables and the staples of a German kitchen (field "Food & drink").
// Whole things on their shadow. A category (Obst, Gemüse, Fleisch, Nudel) is several
// kinds together, so that the picture names the kind and not one of its members.
import {
  P, d, path, circle, ellipse, at, pen, pencil, picture, shadow, mapPath, place,
  plate, bowl, board, knife, gleam, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A1');
export const { drawings, skips, notes } = c;
const { draw } = c;

type Tick = [number, number, number, number];
/** A part drawn about the origin, laid at a point and turned by deg. */
const lay = (dd: string, to: Pt, deg = 0, flip = false) => mapPath(dd, place(to, deg, flip));
/** A part scaled about its own centre c0 and moved to `to`. */
const scale = (dd: string, c0: Pt, s: number, to: Pt) => mapPath(dd, ([x, y]) => [to[0] + (x - c0[0]) * s, to[1] + (y - c0[1]) * s]);
/** Short ink strokes [x, y, dx, dy]: seeds, eyes, grain. */
const ticks = (pts: Tick[], w = 1.6) => path(pts.map(([x, y, dx, dy]) => d`M${x} ${y} L${x + dx} ${y + dy}`).join(' '), { 'stroke-width': w });
const dots = (pts: Pt[], w = 2.2) => ticks(pts.map(([x, y]) => [x, y, 0.5, 0.5] as Tick), w);

const APFEL = 'M120 64 C106 52 78 52 68 72 C56 94 62 124 78 144 C90 160 106 164 120 156 C134 164 150 160 162 144 C178 124 184 94 172 72 C162 52 134 52 120 64 Z';
const APFEL_STEM = 'M120 64 C119 54 121 46 126 40';
const BIRNE = 'M120 44 C110 44 104 54 104 68 C104 82 96 90 88 102 C76 120 76 148 96 160 C110 168 130 168 144 160 C164 148 164 120 152 102 C144 90 136 82 136 68 C136 54 130 44 120 44 Z';
const BIRNE_STEM = 'M121 45 C121 38 124 32 129 27';
const BANANE = 'M50 84 C58 130 146 160 190 98 C160 110 84 104 50 84 Z';
const BANANE_STEM = 'M186 99 L195 86 L201 90 L192 102 Z';
const BANANE_TIP = 'M50 84 C48 80 50 75 54 77 C56 81 55 84 50 84 Z';
const BANANE_RIDGE = 'M60 92 C84 118 142 128 182 102';

// ====================================================================================
// Fruit.

{
  const LEAF = 'M125 48 C134 36 152 33 162 39 C154 50 138 55 125 48 Z';
  draw('der Apfel', picture(
    pencil(shadow(120, 46, 166), path(APFEL, { fill: P.brick }), path(LEAF, { fill: P.leaf })),
    pen(path(APFEL), path(APFEL_STEM), path(LEAF), path('M127 47 C138 43 148 41 158 40', { 'stroke-width': 1.6 }),
      gleam(86, 80, 82, 120, 5), path('M114 155 C118 152 122 152 126 155', { 'stroke-width': 1.6 })),
  ));
}

{
  // Two bananas, one behind the other: the bunch is what makes a banana a banana.
  const fill = () => path(BANANE, { fill: P.ochre }) + path(BANANE_STEM, { fill: P.brown }) + path(BANANE_TIP, { fill: P.brown });
  const ink = () => path(BANANE) + path(BANANE_STEM) + path(BANANE_TIP) + path(BANANE_RIDGE, { 'stroke-width': 1.6 });
  draw('die Banane', picture(
    pencil(shadow(124, 64, 156), at(8, -10, fill())),
    pen(at(8, -10, ink()), at(0, 14, path(BANANE, { fill: 'paper' }))),
    pencil(at(0, 14, fill())),
    pen(at(0, 14, ink())),
  ));
}

{
  // A whole orange, and half of one with its segments.
  const HALF_DOME = 'M126 146 C126 172 198 172 198 146 Z';
  const seg = (a: number) => {
    const t = (a * Math.PI) / 180;
    return d`M162 146 L${162 + Math.cos(t) * 30} ${146 + Math.sin(t) * 10}`;
  };
  draw('die Orange', picture(
    pencil(shadow(124, 76, 170), circle(98, 106, 50, { fill: P.coral }),
      path('M100 58 C108 44 126 42 134 48 C126 58 112 60 100 58 Z', { fill: P.leaf })),
    pen(circle(98, 106, 50), path('M98 57 C99 52 102 49 106 48'),
      path('M100 58 C108 44 126 42 134 48 C126 58 112 60 100 58 Z'),
      gleam(66, 84, 62, 116, 5),
      dots([[80, 128], [92, 140], [112, 136], [122, 118], [76, 106], [116, 84], [132, 100]]),
      path(HALF_DOME, { fill: 'paper' }), ellipse(162, 146, 36, 13, { fill: 'paper' })),
    pencil(path(HALF_DOME, { fill: P.coral }), ellipse(162, 146, 30, 10, { fill: P.coral })),
    pen(path('M126 146 C126 172 198 172 198 146'), ellipse(162, 146, 36, 13), ellipse(162, 146, 30, 10),
      path([0, 45, 90, 135, 180, 225, 270, 315].map(seg).join(' '), { 'stroke-width': 1.3 })),
  ));
}

{
  const LEAF = 'M126 34 C134 22 150 20 158 26 C150 36 136 40 126 34 Z';
  draw('die Birne', picture(
    pencil(shadow(120, 40, 170), path(BIRNE, { fill: P.leaf }), path(LEAF, { fill: P.leaf }),
      path('M144 118 C154 128 154 148 142 158 C136 150 136 132 144 118 Z', { fill: P.ochre })),
    pen(path(BIRNE), path(BIRNE_STEM), path(LEAF),
      path('M128 33 C138 29 146 27 154 27', { 'stroke-width': 1.6 }), gleam(96, 112, 94, 146, 4),
      dots([[112, 104], [130, 130], [108, 142]])),
  ));
}

{
  // Two strawberries: seeds, and the green star of the calyx.
  const berry = (cx: number, top: number, s: number) => d`M${cx} ${top} C${cx - 24 * s} ${top - 4 * s} ${cx - 42 * s} ${top + 10 * s} ${cx - 40 * s} ${top + 32 * s} C${cx - 38 * s} ${top + 58 * s} ${cx - 16 * s} ${top + 86 * s} ${cx} ${top + 94 * s} C${cx + 16 * s} ${top + 86 * s} ${cx + 38 * s} ${top + 58 * s} ${cx + 40 * s} ${top + 32 * s} C${cx + 42 * s} ${top + 10 * s} ${cx + 24 * s} ${top - 4 * s} ${cx} ${top} Z`;
  const calyx = (cx: number, top: number, s: number) => `${[[-18, -6], [-8, 4], [-20, 10], [-4, 8], [0, 16], [4, 8], [20, 10], [8, 4], [18, -6]].reduce((a, [x, y], i) => a + `${i ? ' L' : 'M'}${d`${cx + x * s} ${top + y * s}`}`, '')} Z`;
  const seeds = (cx: number, top: number, s: number) => ticks([[-20, 30], [0, 26], [20, 30], [-26, 50], [-8, 46], [10, 46], [26, 50], [-14, 66], [4, 64], [16, 70], [-2, 82]]
    .map(([x, y]) => [cx + x * s, top + y * s, 0.8, 2.4] as Tick), 2);
  draw('die Erdbeere', picture(
    pencil(shadow(124, 62, 170), path(berry(156, 92, 0.72), { fill: P.brick }), path(calyx(156, 90, 0.72), { fill: P.leaf })),
    pen(path(berry(156, 92, 0.72)), path(calyx(156, 90, 0.72)), seeds(156, 92, 0.72), path(berry(100, 62, 1), { fill: 'paper' })),
    pencil(path(berry(100, 62, 1), { fill: P.brick }), path(calyx(100, 60, 1), { fill: P.leaf })),
    pen(path(berry(100, 62, 1)), path(calyx(100, 60, 1)), path('M100 60 C100 52 102 46 106 42'), seeds(100, 62, 1),
      gleam(72, 84, 72, 112, 3.5)),
  ));
}

// ====================================================================================
// Vegetables.

{
  // Two tomatoes, each with the green star an apple never has.
  const tomato = (cx: number, cy: number, rx: number, ry: number) => d`M${cx} ${cy - ry + 5} C${cx - rx * 0.4} ${cy - ry - 2} ${cx - rx} ${cy - ry * 0.7} ${cx - rx} ${cy} C${cx - rx} ${cy + ry * 0.75} ${cx - rx * 0.55} ${cy + ry} ${cx} ${cy + ry} C${cx + rx * 0.55} ${cy + ry} ${cx + rx} ${cy + ry * 0.75} ${cx + rx} ${cy} C${cx + rx} ${cy - ry * 0.7} ${cx + rx * 0.4} ${cy - ry - 2} ${cx} ${cy - ry + 5} Z`;
  const calyx = (cx: number, cy: number, r: number) => {
    let s = '';
    for (let k = 0; k < 10; k++) {
      const a = ((k * 36 - 90) * Math.PI) / 180; const rr = k % 2 ? r * 0.28 : r;
      s += `${k ? ' L' : 'M'}${d`${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr * 0.5}`}`;
    }
    return `${s} Z`;
  };
  const A = tomato(92, 116, 46, 42); const B = tomato(164, 132, 32, 29);
  draw('die Tomate', picture(
    pencil(shadow(126, 84, 168), path(A, { fill: P.brick }), path(calyx(92, 80, 22), { fill: P.leaf })),
    pen(path(A), path(calyx(92, 80, 22)), path('M92 80 C92 74 94 70 98 67'), gleam(62, 98, 60, 128, 4.5), path(B, { fill: 'paper' })),
    pencil(path(B, { fill: P.brick }), path(calyx(164, 107, 16), { fill: P.leaf })),
    pen(path(B), path(calyx(164, 107, 16)), path('M164 107 C164 102 166 99 169 97'), gleam(142, 120, 141, 140, 3)),
  ));
}

{
  const BULB = 'M108 46 C102 60 90 70 78 84 C60 104 62 138 84 152 C96 160 120 160 132 152 C154 138 156 104 138 84 C126 70 114 60 108 46 Z';
  const DOME = 'M150 150 C150 170 200 170 200 150 Z';
  draw('die Zwiebel', picture(
    pencil(shadow(132, 82, 168), path(BULB, { fill: P.camel })),
    pen(path(BULB), path('M108 46 C107 38 110 32 115 28'),
      path('M94 76 C82 100 84 134 96 154 M122 76 C134 100 132 134 120 154 M108 62 V158', { 'stroke-width': 1.6 }),
      path('M100 158 L96 167 M106 159 L105 169 M113 159 L115 168 M119 158 L124 165', { 'stroke-width': 1.6 }),
      path(DOME, { fill: 'paper' }), ellipse(175, 150, 25, 9, { fill: 'paper' })),
    pencil(path(DOME, { fill: P.camel })),
    pen(path('M150 150 C150 170 200 170 200 150'), ellipse(175, 150, 25, 9),
      ellipse(175, 150, 17, 6, { 'stroke-width': 1.6 }), ellipse(175, 150, 9, 3, { 'stroke-width': 1.6 })),
  ));
}

{
  // Two lumpy potatoes with their eyes, a little earth on them.
  const BIG = 'M52 128 C48 108 62 92 84 90 C96 82 120 82 134 92 C152 98 160 116 154 134 C150 152 128 160 104 158 C80 160 56 150 52 128 Z';
  const SMALL = 'M128 104 C134 88 160 84 176 92 C194 98 200 120 190 136 C182 150 160 152 146 144 C136 138 126 120 128 104 Z';
  const eye = (x: number, y: number) => d`M${x - 4} ${y + 1} C${x - 2} ${y - 2} ${x + 2} ${y - 2} ${x + 4} ${y + 1}`;
  draw('die Kartoffel', picture(
    pencil(shadow(124, 82, 166), path(SMALL, { fill: P.camel })),
    pen(path(SMALL), path(eye(166, 102) + eye(184, 122), { 'stroke-width': 1.8 }), path(BIG, { fill: 'paper' })),
    pencil(path(BIG, { fill: P.camel })),
    pen(path(BIG), path(eye(80, 110) + eye(118, 102) + eye(98, 136) + eye(138, 126), { 'stroke-width': 1.8 }),
      dots([[70, 126], [124, 144], [104, 118], [142, 108]])),
  ));
}

{
  // Two carrots crossed, their greens up.
  const ROOT = 'M0 -13 C40 -12 90 -7 128 -1 C131 0 131 2 128 3 C90 8 40 12 0 13 C-4 8 -4 -8 0 -13 Z';
  const RIDGES = 'M26 -11 C28 -6 28 -2 26 2 M50 -9 C52 -5 52 -1 50 2 M76 -6 C78 -3 78 0 76 2 M100 -4 C101 -2 101 0 100 2';
  const GREENS = 'M-2 -4 C-14 -16 -22 -30 -24 -46 C-12 -36 -4 -20 -2 -4 Z M-2 0 C-20 -6 -36 -16 -46 -30 C-30 -24 -14 -14 -2 0 Z M-2 5 C-22 6 -40 2 -54 -6 C-36 -8 -18 -4 -2 5 Z';
  const one = (c0: Pt, deg: number, flip: boolean) => ({
    root: lay(ROOT, c0, deg, flip), ridges: lay(RIDGES, c0, deg, flip), greens: lay(GREENS, c0, deg, flip),
  });
  const a = one([78, 60], 38, false); const b = one([164, 62], -38, true);
  draw('die Karotte', picture(
    pencil(shadow(122, 64, 172), path(b.greens, { fill: P.leaf }), path(b.root, { fill: P.coral })),
    pen(path(b.greens), path(b.root), path(b.ridges, { 'stroke-width': 1.6 }), path(a.root, { fill: 'paper' })),
    pencil(path(a.greens, { fill: P.leaf }), path(a.root, { fill: P.coral })),
    pen(path(a.greens), path(a.root), path(a.ridges, { 'stroke-width': 1.6 })),
  ));
}

{
  // A cucumber, and three slices showing the seed chamber's curved triangle.
  const C0: Pt = [100, 106]; const A = -10;
  const BODY = lay('M-75 0 C-75 -12 -66 -16 -54 -16 C-20 -18 20 -18 54 -16 C66 -15 75 -11 75 0 C75 11 66 15 54 16 C20 18 -20 18 -54 16 C-66 16 -75 12 -75 0 Z', C0, A);
  const NUB = lay('M-75 -3 L-83 -4 L-83 3 L-75 3', C0, A);
  const bumps = ([[-52, -7], [-34, 6], [-16, -8], [2, 7], [20, -7], [38, 6], [56, -6]] as Pt[]).map(place(C0, A));
  const S: Pt[] = [[120, 158], [152, 161], [184, 156]];
  const pt = (x: number, y: number, a: number, r: number): Pt => [x + Math.cos((a * Math.PI) / 180) * r, y + Math.sin((a * Math.PI) / 180) * r * 0.8];
  const seeds = ([x, y]: Pt) => {
    const v = [-90, 30, 150].map((a) => pt(x, y, a, 5.5)); const k = [-30, 90, 210].map((a) => pt(x, y, a, 6));
    return path(d`M${v[0][0]} ${v[0][1]} Q${k[0][0]} ${k[0][1]} ${v[1][0]} ${v[1][1]} Q${k[1][0]} ${k[1][1]} ${v[2][0]} ${v[2][1]} Q${k[2][0]} ${k[2][1]} ${v[0][0]} ${v[0][1]} Z`, { 'stroke-width': 1.3 });
  };
  draw('die Gurke', picture(
    pencil(shadow(118, 88, 172), path(BODY, { fill: P.leaf })),
    pen(path(BODY), path(NUB), dots(bumps, 2.6), ...S.map(([x, y]) => ellipse(x, y, 15, 12, { fill: 'paper' }))),
    pencil(...S.map(([x, y]) => ellipse(x, y, 15, 12, { fill: P.leaf }))),
    pen(...S.map((p) => ellipse(p[0], p[1], 15, 12) + ellipse(p[0], p[1], 11, 8.5, { fill: 'paper' }) + seeds(p))),
  ));
}

{
  // A handful of green beans, fanned from their stems.
  const POD = 'M0 -5 C8 -9 18 -9 26 -7 C34 -10 44 -10 52 -8 C60 -11 70 -11 78 -8 C86 -10 96 -10 104 -7 C112 -8 120 -6 128 -4 C134 -3 140 -4 146 -9 C144 -1 136 4 124 5 C100 7 60 8 30 7 C16 7 6 6 0 5 C-4 3 -4 -3 0 -5 Z';
  const SEAM = 'M8 1 C40 3 96 3 126 1';
  const STEM = 'M-2 0 C-6 -1 -9 -3 -13 -2';
  const pods: [Pt, number][] = [[[42, 98], -12], [[40, 110], 1], [[44, 122], 14]];
  const fill = (i: number) => path(lay(POD, ...pods[i]), { fill: P.leaf });
  const ink = (i: number) => path(lay(POD, ...pods[i])) + path(lay(STEM, ...pods[i])) + path(lay(SEAM, ...pods[i]), { 'stroke-width': 1.3 });
  const mask = (i: number) => path(lay(POD, ...pods[i]), { fill: 'paper' });
  draw('die Bohne', picture(
    pencil(shadow(118, 74, 170), fill(0)),
    pen(ink(0), mask(1)),
    pencil(fill(1)),
    pen(ink(1), mask(2)),
    pencil(fill(2)),
    pen(ink(2)),
  ));
}

// ====================================================================================
// The kinds together.

{
  // A bowl of fruit: a pear, grapes and an apple, a banana across the top.
  const apple = scale(APFEL, [120, 108], 0.42, [80, 106]);
  const appleStem = scale(APFEL_STEM, [120, 108], 0.42, [80, 106]);
  const pear = scale(BIRNE, [120, 105], 0.5, [124, 90]);
  const pearStem = scale(BIRNE_STEM, [120, 105], 0.5, [124, 90]);
  const grapes: Pt[] = [[156, 92], [170, 90], [184, 94], [162, 104], [176, 104], [169, 116]];
  const ban = scale(BANANE, [125, 105], 0.56, [122, 122]);
  const banStem = scale(BANANE_STEM, [125, 105], 0.56, [122, 122]);
  const bw = bowl(120, 126, 76, 40);
  draw('das Obst', picture(
    pencil(path(pear, { fill: P.leaf }), ...grapes.map(([x, y]) => circle(x, y, 7.5, { fill: P.brick }))),
    pen(path('M44 126 C44 104 196 104 196 126'), path(pear), path(pearStem), ...grapes.map(([x, y]) => circle(x, y, 7.5)),
      path('M170 83 C170 76 173 72 178 70'), path(apple, { fill: 'paper' })),
    pencil(path(apple, { fill: P.brick })),
    pen(path(apple), path(appleStem), gleam(66, 94, 64, 110, 2.5), path(ban, { fill: 'paper' })),
    pencil(path(ban, { fill: P.ochre }), path(banStem, { fill: P.ochre })),
    pen(path(ban), path(banStem), path(bw.body, { fill: 'paper' }), path(bw.foot, { fill: 'paper' })),
  ));
}

{
  // A wooden crate of vegetables: a leek, broccoli, carrots and tomatoes.
  const CRATE = 'M50 112 L190 112 L184 166 L56 166 Z';
  const LEEK = 'M62 112 L60 50 C60 44 70 44 70 50 L74 112 Z';
  const LEEK_LEAVES = 'M60 50 C54 34 48 26 42 20 C54 26 62 36 64 48 Z M70 50 C74 34 82 26 90 22 C82 32 74 40 70 50 Z';
  const BROC = 'M92 96 C84 94 84 80 94 78 C94 68 106 62 114 68 C120 60 134 62 134 74 C144 74 146 90 138 96 Z';
  const BROC_STEM = 'M106 96 L103 112 L127 112 L124 96 Z';
  const carrot = (x: number) => d`M${x} 112 L${x + 4} 74 C${x + 5} 70 ${x + 11} 70 ${x + 12} 74 L${x + 16} 112 Z`;
  const GREENS = 'M150 72 C144 58 138 52 132 50 C140 50 148 58 152 70 Z M164 72 C166 58 172 52 180 50 C174 56 168 64 166 72 Z';
  const TOMS: Pt[] = [[160, 102], [180, 104]];
  draw('das Gemüse', picture(
    pencil(path(LEEK + LEEK_LEAVES, { fill: P.leaf }), path(carrot(142) + carrot(156), { fill: P.coral }), path(GREENS, { fill: P.leaf })),
    pen(path(LEEK), path(LEEK_LEAVES), path('M61 84 H73', { 'stroke-width': 1.6 }), path(carrot(142)), path(carrot(156)), path(GREENS),
      path(BROC + BROC_STEM, { fill: 'paper' })),
    pencil(path(BROC + BROC_STEM, { fill: P.leaf })),
    pen(path(BROC), path(BROC_STEM), path('M115 96 V106', { 'stroke-width': 1.6 }),
      ...TOMS.map(([x, y]) => circle(x, y, 13, { fill: 'paper' }))),
    pencil(...TOMS.map(([x, y]) => circle(x, y, 13, { fill: P.brick }))),
    pen(...TOMS.map(([x, y]) => circle(x, y, 13) + path(d`M${x - 5} ${y - 12} L${x} ${y - 8} L${x + 5} ${y - 12}`, { 'stroke-width': 1.6 })),
      path(CRATE, { fill: 'paper' }), path('M53 130 L187 130 M54 148 L186 148', { 'stroke-width': 1.6 }), path('M62 166 V172 M178 166 V172')),
  ));
}

// ====================================================================================
// The baker's, the dairy's and the butcher's.

{
  // A Bauernbrot on its board, and a slice in front showing the crumb.
  const bd = board(34, 206, 146, 16, P.brown);
  const LOAF = 'M52 130 C48 100 76 76 118 76 C160 76 188 100 184 130 C182 140 166 146 118 146 C70 146 54 140 52 130 Z';
  const cut = (x: number) => d`M${x} 90 C${x + 8} 98 ${x + 10} 108 ${x + 8} 118 C${x + 4} 108 ${x + 1} 98 ${x} 90 Z`;
  const SLICE = 'M134 168 C130 138 146 118 168 118 C190 118 206 138 202 168 Z';
  const CRUMB = 'M141 165 C138 142 151 125 168 125 C185 125 198 142 195 165 Z';
  draw('das Brot', picture(
    pencil(bd.fill),
    pen(bd.ink),
    pencil(path(LOAF, { fill: P.camel })),
    pen(path(LOAF), path(cut(90) + cut(114) + cut(138), { fill: 'paper', stroke: 'none' }), path(cut(90) + cut(114) + cut(138), { 'stroke-width': 1.6 }),
      path(SLICE, { fill: 'paper' })),
    pencil(path(SLICE, { fill: P.camel })),
    pen(path(SLICE), path(CRUMB, { fill: 'paper' }),
      ...[[156, 140, 2.2], [174, 136, 1.6], [186, 150, 2], [162, 156, 1.6], [178, 158, 2.4], [168, 146, 1.4]].map(([x, y, r]) => circle(x, y, r, { 'stroke-width': 1.3 }))),
  ));
}

{
  // A wedge of Emmental and a small piece cut from it.
  const TOP = 'M46 112 L150 82 L196 96 Z';
  const FRONT = 'M46 112 L196 96 L196 140 L46 150 Z';
  const holes: [number, number, number, number][] = [[80, 128, 8, 6], [118, 118, 6, 5], [150, 126, 9, 7], [178, 116, 5, 4], [108, 140, 5, 3.5], [172, 136, 5, 3.5]];
  const CUBE_T = 'M164 154 L182 148 L200 152 L182 158 Z'; const CUBE_F = 'M164 154 L182 158 L182 172 L164 168 Z'; const CUBE_S = 'M182 158 L200 152 L200 166 L182 172 Z';
  draw('der Käse', picture(
    pencil(shadow(118, 80, 158), path(TOP, { fill: P.ochre }), path(FRONT, { fill: P.ochre })),
    pen(path(TOP), path(FRONT), ...holes.map(([x, y, rx, ry]) => ellipse(x, y, rx, ry, { fill: 'paper' })),
      ellipse(140, 94, 6, 2.5, { fill: 'paper' }), ellipse(166, 94, 4, 1.8, { fill: 'paper' }),
      path(CUBE_T + CUBE_F + CUBE_S, { fill: 'paper' })),
    pencil(path(CUBE_T + CUBE_F + CUBE_S, { fill: P.ochre })),
    pen(path(CUBE_T), path(CUBE_F), path(CUBE_S), ellipse(172, 162, 3, 2.4, { fill: 'paper', 'stroke-width': 1.6 })),
  ));
}

{
  // A boiled egg in its cup, and a brown egg beside it.
  const CUP = 'M94 112 C94 130 104 140 104 148 L96 162 L144 162 L136 148 C136 140 146 130 146 112 Z';
  const EGG = 'M120 50 C102 50 92 74 92 96 C92 112 104 122 120 122 C136 122 148 112 148 96 C148 74 138 50 120 50 Z';
  const LYING = 'M156 158 C156 146 168 138 182 138 C198 138 210 148 210 158 C210 168 196 174 182 174 C166 174 156 168 156 158 Z';
  draw('das Ei', picture(
    pencil(shadow(140, 70, 168), path(EGG, { fill: P.camel })),
    pen(path(EGG), gleam(104, 66, 100, 92, 3.5), path(CUP, { fill: 'paper' })),
    pencil(path(CUP, { fill: P.coral }), path(LYING, { fill: P.camel })),
    pen(path(CUP), path('M94 112 C102 118 138 118 146 112', { 'stroke-width': 1.6 }), path('M104 148 H136', { 'stroke-width': 1.6 }),
      path(LYING), gleam(168, 146, 190, 144, 2.5)),
  ));
}

{
  // A block of butter on its dish, the foil folded back, a knife with a curl on it.
  const DISH = 'M34 140 C34 128 70 122 120 122 C170 122 206 128 206 140 C206 152 170 160 120 160 C70 160 34 152 34 140 Z';
  const FOIL = 'M58 132 L80 118 L184 118 L172 134 L164 146 L66 146 Z';
  const TOPF = 'M78 102 L100 90 L178 90 L156 102 Z'; const FRONTF = 'M78 102 L156 102 L156 130 L78 130 Z'; const SIDEF = 'M156 102 L178 90 L178 118 L156 130 Z';
  const kn = knife(112, 152, 86, -7, P.graphite);
  const CURL = 'M182 141 C184 135 192 134 195 139 C193 144 185 145 182 141 Z';
  draw('die Butter', picture(
    pencil(path(DISH, { fill: P.sky })),
    pen(path(DISH), path('M48 138 C54 132 84 128 120 128 C156 128 186 132 192 138', { 'stroke-width': 1.6 }), path(FOIL, { fill: 'paper' }),
      path('M80 118 L66 146 M172 134 L184 118', { 'stroke-width': 1.6 }), kn.mask),
    pencil(path(TOPF + FRONTF + SIDEF, { fill: P.ochre }), kn.fill, path(CURL, { fill: P.ochre })),
    pen(path(TOPF), path(FRONTF), path(SIDEF), path('M108 90 C112 96 120 98 126 94', { 'stroke-width': 1.6 }), kn.ink, path(CURL)),
  ));
}

{
  // Two Bratwürste on a plate.
  const sausage = (y: number, bend: number) => d`M54 ${y} C70 ${y - 14 - bend} 170 ${y - 14 - bend} 186 ${y} C190 ${y + 4} 188 ${y + 12} 182 ${y + 12} C166 ${y + 2 - bend} 74 ${y + 2 - bend} 58 ${y + 12} C52 ${y + 12} 50 ${y + 4} 54 ${y} Z`;
  const marks = (y: number) => [80, 104, 128, 152].map((x) => d`M${x} ${y - 7} L${x + 8} ${y - 1}`).join(' ');
  draw('die Wurst', picture(
    pencil(shadow(120, 92, 158)),
    pen(plate(120, 140, 96)),
    pencil(path(sausage(108, 2), { fill: P.camel })),
    pen(path(sausage(108, 2)), path(marks(108), { 'stroke-width': 2 }), path(sausage(126, 0), { fill: 'paper' })),
    pencil(path(sausage(126, 0), { fill: P.camel })),
    pen(path(sausage(126, 0)), path(marks(126), { 'stroke-width': 2 })),
  ));
}

{
  // A smoked ham on the bone, its cut face showing, a slice on the board.
  const bd = board(26, 214, 146, 16, P.brown);
  const LEG = 'M54 112 C52 88 76 72 106 74 C136 76 162 90 176 102 C180 106 180 114 176 118 C162 130 136 144 106 146 C76 148 56 136 54 112 Z';
  const BONE = 'M172 104 L196 94 L200 103 L176 116 Z';
  const SLICE = 'M74 160 C80 150 114 148 132 154 C128 164 92 168 74 160 Z';
  draw('der Schinken', picture(
    pencil(bd.fill),
    pen(bd.ink),
    pencil(path(LEG, { fill: P.brick })),
    pen(path(LEG), path('M88 84 C104 80 128 84 146 94 M84 132 C104 136 132 132 150 124', { 'stroke-width': 1.6 }),
      ellipse(66, 110, 14, 31, { fill: 'paper' }), path(BONE, { fill: 'paper' }), path(SLICE, { fill: 'paper' })),
    pencil(ellipse(66, 110, 10, 26, { fill: P.coral }), path(SLICE, { fill: P.coral })),
    pen(ellipse(66, 110, 14, 31), ellipse(66, 110, 10, 26, { 'stroke-width': 1.6 }), path(BONE),
      circle(199, 92, 6, { fill: 'paper' }), circle(204, 101, 6, { fill: 'paper' }),
      path(SLICE), path('M78 158 C92 152 116 151 128 155', { 'stroke-width': 1.3 })),
  ));
}

{
  // Raw meat on the butcher's paper: a steak, a chicken leg and a sausage, so the
  // picture names the kind and not one cut.
  const SHEET = 'M22 126 L182 96 L220 156 L58 184 Z';
  const STEAK = 'M48 128 C46 110 68 100 92 102 C114 104 124 118 118 134 C112 148 88 154 66 150 C54 147 49 140 48 128 Z';
  const FAT = 'M50 122 C54 110 72 102 92 103 C74 106 60 114 57 127 Z';
  const DRUM = 'M132 118 C128 102 146 92 164 98 C178 103 182 118 174 128 C168 136 150 138 142 132 C136 128 133 124 132 118 Z';
  const BONE = 'M168 124 L188 136 L184 143 L164 131 Z';
  const SAUSAGE = 'M76 160 C78 152 112 150 132 154 C140 156 140 165 132 166 C112 169 82 169 76 161 Z';
  draw('das Fleisch', picture(
    pen(path(SHEET, { fill: 'paper' })),
    pencil(path(STEAK, { fill: P.brick }), path(DRUM, { fill: P.coral })),
    pen(path(STEAK), path(FAT, { fill: 'paper', 'stroke-width': 1.6 }), path('M66 128 C76 124 86 128 96 122 M70 140 C82 136 94 140 106 134', { 'stroke-width': 1.3 }),
      path(DRUM), path(BONE, { fill: 'paper' }), circle(190, 136, 5, { fill: 'paper' }), circle(187, 145, 5, { fill: 'paper' }),
      path('M146 110 C152 106 160 106 166 110', { 'stroke-width': 1.3 }), path(SAUSAGE, { fill: 'paper' })),
    pencil(path(SAUSAGE, { fill: P.camel })),
    pen(path(SAUSAGE), path('M74 160 L68 162 M140 160 L146 159')),
  ));
}

{
  // A whole fish on an oval dish, a lemon wedge beside it.
  const DISH = 'M28 120 C28 104 70 98 120 98 C170 98 212 104 212 120 C212 138 170 148 120 148 C70 148 28 138 28 120 Z';
  const FISH = 'M44 108 C66 82 108 76 146 88 C160 93 170 100 176 106 C170 112 160 119 146 124 C108 136 66 132 44 108 Z';
  const TAIL = 'M174 106 L202 84 C197 98 197 114 202 128 Z';
  const FIN = 'M90 88 C94 72 116 62 138 70 L140 92 Z';
  const LEMON = 'M150 150 C160 136 186 134 200 146 C190 154 166 158 150 150 Z';
  draw('der Fisch', picture(
    pencil(path(DISH, { fill: P.graphite })),
    pen(path(DISH), path(FIN, { fill: 'paper' }), path(FISH, { fill: 'paper' }), path(TAIL, { fill: 'paper' })),
    pencil(path(FISH + TAIL + FIN, { fill: P.sky }), path(LEMON, { fill: P.ochre })),
    pen(path(FIN), path('M102 84 L106 72 M114 82 L120 68 M126 82 L130 70', { 'stroke-width': 1.3 }), path(TAIL), path(FISH), circle(62, 104, 3.5, { fill: 'paper' }), path('M78 94 C86 104 86 116 78 126'),
      path('M96 104 C100 100 104 100 108 104 M112 112 C116 108 120 108 124 112 M128 104 C132 100 136 100 140 104 M104 120 C108 116 112 116 116 120 M136 118 C140 114 144 114 148 118', { 'stroke-width': 1.3 }),
      path('M114 124 C120 132 128 134 134 132', { 'stroke-width': 1.6 }),
      path(LEMON), path('M156 148 L166 142 M162 150 L176 142 M172 152 L186 144', { 'stroke-width': 1.3 })),
  ));
}

{
  // A bowl of rice with chopsticks across it.
  const bw = bowl(116, 106, 62, 50);
  const MOUND = 'M58 106 C64 82 92 68 116 68 C140 68 168 82 174 106 Z';
  const grains = ([[86, 86, 14], [100, 78, -10], [116, 74, 20], [132, 80, -16], [148, 90, 12], [94, 98, -20], [110, 92, 8], [126, 94, -6], [142, 100, 18], [76, 100, 6], [158, 102, -8]] as [number, number, number][])
    .map(([x, y, a]) => lay('M-3 -1.6 C-1 -3 1 -3 3 -1.6 C1 0 -1 0 -3 -1.6 Z', [x, y], a)).join(' ');
  const STICK = (y: number) => lay('M0 -2.5 L118 -1.5 L118 1.5 L0 2.5 Z', [96, y], -22);
  draw('der Reis', picture(
    pencil(shadow(116, 52, 166), path(bw.body, { fill: P.coral })),
    pen(path(MOUND, { fill: 'paper' }), path(MOUND), path(grains, { 'stroke-width': 1.3 }),
      path(bw.body), path(bw.foot, { fill: 'paper' }),
      path('M62 124 C78 132 92 124 108 132 C124 140 140 132 156 138 C162 140 166 138 170 134', { fill: 'none', 'stroke-width': 1.6 })),
    pencil(path(STICK(78) + STICK(90), { fill: P.camel })),
    pen(path(STICK(78)), path(STICK(90))),
  ));
}

{
  // A bowl of dry pasta, three shapes: the shapes together say pasta, not one dish.
  const bw = bowl(120, 118, 74, 44);
  const FARF = 'M-3 -3 L-18 -12 L-15 -6 L-19 0 L-15 6 L-18 12 L-3 3 L3 3 L18 12 L15 6 L19 0 L15 -6 L18 -12 L3 -3 Z';
  const FUS = 'M-20 -6 C-16 -11 -12 -1 -7 -6 C-3 -11 1 -1 6 -6 C10 -11 14 -1 19 -6 L19 6 C14 11 10 1 6 6 C1 11 -3 1 -7 6 C-12 11 -16 1 -20 6 Z';
  const PENNE = 'M-20 -8 L14 -8 L20 8 L-14 8 Z';
  const INNER: Record<string, string> = {
    [FARF]: 'M-3 -3 C-1 -1 -1 1 -3 3 M3 -3 C1 -1 1 1 3 3',
    [FUS]: 'M-14 -7 L-10 7 M-1 -7 L3 7 M12 -7 L16 7',
    [PENNE]: 'M-16 -3 L12 -3 M-15 2 L13 2 M14 -8 C19 -8 22 6 20 8 C15 8 12 -6 14 -8 Z',
  };
  type Piece = [string, Pt, number];
  const back: Piece[] = [[FUS, [98, 82], -20], [PENNE, [140, 80], 14]];
  const front: Piece[] = [[FARF, [102, 102], -10], [PENNE, [68, 108], 24], [FUS, [146, 106], -8]];
  const fill = (ps: Piece[]) => ps.map(([s, to, a]) => path(lay(s, to, a), { fill: P.ochre }));
  const ink = (ps: Piece[]) => ps.map(([s, to, a]) => path(lay(s, to, a)) + path(lay(INNER[s], to, a), { 'stroke-width': 1.6 }));
  const mask = (ps: Piece[]) => ps.map(([s, to, a]) => path(lay(s, to, a), { fill: 'paper' }));
  draw('die Nudel', picture(
    pen(path('M46 118 C46 97 194 97 194 118')),
    pencil(...fill(back)),
    pen(...ink(back), ...mask(front)),
    pencil(...fill(front)),
    pen(...ink(front), path(bw.body, { fill: 'paper' }), path(bw.foot, { fill: 'paper' })),
    pencil(path(bw.body, { fill: P.sky })),
    pen(path(bw.body), path(bw.foot)),
  ));
}

// ====================================================================================
// The store cupboard.

{
  // A sugar bowl of cubes, three more stacked beside it, a few grains spilt.
  const bw = bowl(98, 110, 58, 46);
  const cube = (x: number, y: number) => ({
    top: d`M${x} ${y} L${x + 12} ${y - 6} L${x + 24} ${y} L${x + 12} ${y + 6} Z`,
    left: d`M${x} ${y} L${x + 12} ${y + 6} L${x + 12} ${y + 19} L${x} ${y + 13} Z`,
    right: d`M${x + 12} ${y + 6} L${x + 24} ${y} L${x + 24} ${y + 13} L${x + 12} ${y + 19} Z`,
  });
  type Cube = ReturnType<typeof cube>;
  const outline = (k: Cube) => path(k.top) + path(k.left) + path(k.right);
  const inBowl = [cube(54, 102), cube(84, 97), cube(114, 102)];
  const low = [cube(152, 152), cube(180, 154)];
  const top = cube(166, 136);
  draw('der Zucker', picture(
    pen(path('M40 110 C40 93 156 93 156 110')),
    pencil(...inBowl.map((k) => path(k.right, { fill: P.graphite }))),
    pen(...inBowl.map(outline), path(bw.body, { fill: 'paper' }), path(bw.foot, { fill: 'paper' })),
    pencil(path(bw.body, { fill: P.coral }), ...low.map((k) => path(k.right, { fill: P.graphite }))),
    pen(path(bw.body), path(bw.foot), ...low.map(outline), path(top.top + top.left + top.right, { fill: 'paper' })),
    pencil(path(top.right, { fill: P.graphite })),
    pen(outline(top), dots([[146, 172], [152, 174], [140, 169], [210, 170], [216, 173]])),
  ));
}

{
  // A salt shaker: glass, the white salt inside, a steel cap with holes; grains spilt.
  const GLASS = 'M90 74 L150 74 L156 160 C156 166 152 170 146 170 L94 170 C88 170 84 166 84 160 Z';
  const CAP = 'M90 74 C90 50 104 40 120 40 C136 40 150 50 150 74 Z';
  const holes = [[108, 52], [120, 48], [132, 52], [102, 62], [114, 60], [126, 60], [138, 62]].map(([x, y]) => circle(x, y, 1.8, { fill: 'paper', 'stroke-width': 1.3 }));
  draw('das Salz', picture(
    pencil(shadow(124, 50, 172), path(CAP, { fill: P.graphite }), path('M84 160 L90 74 L96 74 L91 164 Z M156 160 L150 74 L144 74 L149 164 Z', { fill: P.sky })),
    pen(path(GLASS), path(CAP), path('M90 74 H150', { 'stroke-width': 2.2 }), ...holes,
      path('M87 108 C100 104 110 112 120 108 C130 104 142 110 153 108', { 'stroke-width': 1.6 }),
      dots([[100, 124], [116, 132], [132, 120], [108, 146], [140, 142], [124, 156], [96, 158]], 2),
      dots([[170, 168], [178, 172], [186, 166], [192, 172]]), gleam(98, 120, 96, 152, 2.5)),
  ));
}

{
  // A bottle of olive oil and a sprig with two olives.
  const BOTTLE = 'M108 24 L132 24 L132 40 C132 56 152 66 152 90 L152 164 C152 170 148 174 142 174 L98 174 C92 174 88 170 88 164 L88 90 C88 66 108 56 108 40 Z';
  const OIL = 'M88 98 C104 94 136 102 152 98 L152 164 C152 170 148 174 142 174 L98 174 C92 174 88 170 88 164 Z';
  const CORK = 'M110 10 L130 10 L132 24 L108 24 Z';
  const leaf = (p: Pt, a: number) => lay('M0 0 C8 -6 20 -6 28 0 C20 6 8 6 0 0 Z', p, a);
  draw('das Öl', picture(
    pencil(shadow(122, 48, 174), path(OIL, { fill: P.ochre })),
    pen(path(BOTTLE), path(CORK, { fill: 'paper' }), path('M112 16 H128', { 'stroke-width': 1.3 }), path('M108 40 H132', { 'stroke-width': 1.6 }),
      path('M88 98 C104 94 136 102 152 98', { 'stroke-width': 1.6 }), gleam(96, 110, 96, 160, 3)),
    pencil(path(leaf([160, 162], -40) + leaf([176, 152], 20) + leaf([186, 148], -50), { fill: P.leaf }),
      ellipse(170, 170, 7, 9, { fill: P.leaf }), ellipse(196, 156, 7, 9, { fill: P.leaf })),
    pen(path('M150 166 C166 160 182 150 200 140'), path(leaf([160, 162], -40)), path(leaf([176, 152], 20)), path(leaf([186, 148], -50)),
      ellipse(170, 170, 7, 9), ellipse(196, 156, 7, 9)),
  ));
}

// ====================================================================================
// This field's other words, and why they have no picture.

c.skip('TIME', 'a meal named by its time of day: a plate of food is food, not lunch', 'das Mittagessen', 'das Abendessen');
c.skip('ABSTRACT', 'a state or a quality, not a thing', 'der Hunger', 'der Durst', 'der Appetit', 'die Spezialität', 'das Lieblingsessen', 'das Menü');
c.skip('DOUBT', 'a tin or a fish: nothing in a picture says tuna', 'der Thunfisch');
c.skip('DOUBT', 'a mug or a tub reads as a cup or a pot', 'der Becher');
c.skip('DOUBT', 'a plate of vegetables reads as vegetables', 'vegetarisch');
c.skip('DOUBT', 'a small cup of coffee reads as coffee', 'der Espresso');
c.skip('FACE', 'a taste shows on a face, and the style draws none', 'bitter');

// What the taste test changed before the blind test (the sheet at 260 and 96 px).
c.note('die Tomate', 'Ribs made the first tomato a pumpkin, and its cut half a bowling ball: two whole tomatoes, each with the green star.');
c.note('die Gurke', 'Seed dots in the slices made faces at 96 px: the seed chamber is a curved triangle.');
c.note('die Bohne', 'Three crossed pods read as sticks: fanned from their stems, they read as beans.');
c.note('das Obst', 'Grapes masked with paper lost their colour, and a banana over the rim read as a snake.');
c.note('das Fleisch', 'One cut reads as that cut, and das Steak is its own card: three kinds on the butcher\'s paper.');
c.note('der Fisch', 'A spiked dorsal fin read as a crown: a fan with rays.');
c.note('die Nudel', 'Penne alone read as chips: three shapes of dry pasta in a bowl, the penne open at one end.');
c.note('der Zucker', 'In a blue bowl the cubes read as ice: the bowl is coral.');


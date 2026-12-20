// Nature 01: the sky and the weather, fire, and the year's four seasons. The seasons are
// one tree, drawn four times: in blossom, in full leaf under the sun, turning and
// dropping its leaves, bare under snow. The verbs of the weather (it rains, it snows,
// the sun shines) are the weather itself, so they are skipped.
import {
  P, d, n, path as inkPath, circle, ellipse, rect, pen, pencil, picture, ground, mapPath, turn, drop,
  circlePath, TREE,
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

// ====================================================================================
// The shapes of the sky, drawn once.

/** A cloud, its flat base at y, from x0 to x1. */
const cloud = (x0: number, x1: number, y: number) => {
  const w = x1 - x0; const k = w / 140;
  const X = (u: number) => x0 + u * k; const Y = (u: number) => y - u * k;
  return d`M${X(10)} ${y} C${X(-4)} ${y} ${X(-6)} ${Y(26)} ${X(12)} ${Y(30)} C${X(10)} ${Y(50)} ${X(36)} ${Y(58)} ${X(50)} ${Y(46)} C${X(56)} ${Y(70)} ${X(92)} ${Y(72)} ${X(98)} ${Y(48)} C${X(116)} ${Y(56)} ${X(134)} ${Y(40)} ${X(128)} ${Y(24)} C${X(146)} ${Y(20)} ${X(146)} ${y} ${X(130)} ${y} Z`;
};
/** Rays around a circle: n lines from r0 to r1, every other one shorter. */
const rays = (cx: number, cy: number, r0: number, r1: number, count: number, short = r1) =>
  Array.from({ length: count }, (_, k) => {
    const a = (k * 2 * Math.PI) / count - Math.PI / 2; const r = k % 2 ? short : r1;
    return d`M${cx + r0 * Math.cos(a)} ${cy + r0 * Math.sin(a)} L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
  }).join(' ');
/** A five-pointed star centred at (cx, cy), outer radius r. */
const star = (cx: number, cy: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, k) => {
    const a = (k * Math.PI) / 5 - Math.PI / 2; const q = k % 2 ? r * 0.42 : r;
    return `${n(cx + q * Math.cos(a))} ${n(cy + q * Math.sin(a))}`;
  }).join(' L')} Z`;
/** A flower of five round petals, centred at (x, y), r to the petal tips. */
const flower = (x: number, y: number, r: number) => {
  const at = (deg: number, q: number) => { const a = (deg * Math.PI) / 180; return `${n(x + q * Math.cos(a))} ${n(y + q * Math.sin(a))}`; };
  return `M${at(-126, r * 0.3)} ${[0, 1, 2, 3, 4].map((k) => { const t = k * 72 - 90; return `C${at(t - 12, r * 1.3)} ${at(t + 12, r * 1.3)} ${at(t + 36, r * 0.3)}`; }).join(' ')} Z`;
};
/** A snowflake: three strokes through its centre. */
const flake = (x: number, y: number, r: number) =>
  d`M${x - r} ${y} H${x + r} M${x - r / 2} ${y - r * 0.87} L${x + r / 2} ${y + r * 0.87} M${x + r / 2} ${y - r * 0.87} L${x - r / 2} ${y + r * 0.87}`;
/** A leaf turned by deg about its own centre. */
const leaf = (x: number, y: number, deg: number, s = 1) =>
  mapPath(d`M${x} ${y - 7 * s} C${x + 5 * s} ${y - 6 * s} ${x + 7 * s} ${y} ${x} ${y + 7 * s} C${x - 7 * s} ${y} ${x - 5 * s} ${y - 6 * s} ${x} ${y - 7 * s} Z`, turn([x, y], deg));
const rib = (x: number, y: number, deg: number, s = 1) => mapPath(d`M${x} ${y - 5 * s} V${y + 9 * s}`, turn([x, y], deg));

// ====================================================================================
// The sky.

{
  // The sun: its disc and its rays.
  draw('die Sonne', picture(
    pencil(circle(120, 100, 40, { fill: P.ochre })),
    pen(circle(120, 100, 40), path(rays(120, 100, 52, 82, 16, 68), { 'stroke-width': 4 })),
  ));
}

{
  // The moon, redraw 1: with stars beside it the crescent was "night sky". The crescent
  // alone, its craters showing.
  const MOON = 'M168 26 C128 34 102 64 104 102 C106 140 134 166 172 172 C126 186 68 156 64 104 C60 50 116 14 168 26 Z';
  draw('der Mond', picture(
    pencil(path(MOON, { fill: P.ochre })),
    pen(path(MOON), circle(84, 96, 6, { 'stroke-width': 1.6 }), circle(92, 130, 4, { 'stroke-width': 1.6 }), circle(98, 62, 4.5, { 'stroke-width': 1.6 }), circle(118, 152, 3.5, { 'stroke-width': 1.6 })),
  ));
}

{
  // The star: one star, shining.
  draw('der Stern', picture(
    pencil(path(star(120, 104, 62), { fill: P.ochre })),
    pen(path(star(120, 104, 62)), path('M120 20 V8 M194 74 L206 70 M46 74 L34 70 M170 160 L178 170 M70 160 L62 170', { 'stroke-width': 3 }),
      path(star(196, 30, 8), { 'stroke-width': 1.8 }), path(star(40, 150, 6), { 'stroke-width': 1.8 })),
  ));
}

{
  // The sky: blue from the top of the picture to a low line of hills, a few small clouds,
  // two birds.
  draw('der Himmel', picture(
    pencil(path('M8 20 C8 12 12 8 20 8 H220 C228 8 232 12 232 20 V168 H8 Z', { fill: P.sky }), path('M8 170 C40 160 80 163 112 168 C150 160 200 158 232 166 V176 H8 Z', { fill: P.leaf })),
    pen(path('M8 20 C8 12 12 8 20 8 H220 C228 8 232 12 232 20 V176 H8 Z'), path('M8 170 C40 160 80 163 112 168 C150 160 200 158 232 166', { 'stroke-width': 2 }),
      path(`${cloud(30, 96, 60)} ${cloud(150, 206, 96)}`, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M120 40 C124 36 128 36 131 40 C134 36 138 36 142 40 M164 54 C167 51 170 51 172 54 C174 51 177 51 180 54', { 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// The weather.

{
  // Rain: a grey cloud, the drops falling from it, puddles on the ground.
  const DROPS: [number, number][] = [[62, 102], [92, 112], [122, 100], [152, 110], [182, 102], [76, 136], [106, 146], [138, 134], [168, 144], [196, 132]];
  draw('der Regen', picture(
    pencil(path(cloud(40, 200, 90), { fill: P.graphite }), ...DROPS.map(([x, y]) => drop(x, y, 1.1, { fill: P.sky })),
      ellipse(84, 172, 30, 5, { fill: P.sky }), ellipse(170, 170, 24, 4, { fill: P.sky })),
    pen(path(cloud(40, 200, 90)), ...DROPS.map(([x, y]) => drop(x, y, 1.1, { 'stroke-width': 2 })),
      ellipse(84, 172, 30, 5, { 'stroke-width': 1.8 }), ellipse(170, 170, 24, 4, { 'stroke-width': 1.8 }),
      path('M70 160 L66 154 M84 158 V151 M98 160 L102 154 M160 158 L157 152 M180 158 L183 152', { 'stroke-width': 1.8 })),
  ));
}

{
  // Snow, redraw 1: the snowed-in fence was "winter". Snow as the rain is drawn: falling
  // from its cloud, and lying heaped where it fell.
  const FLAKES: [number, number][] = [[62, 104], [92, 114], [122, 102], [152, 112], [182, 104], [76, 136], [106, 146], [138, 134], [168, 144], [196, 132]];
  const HEAP = 'M22 178 C34 164 62 160 86 166 C110 156 150 156 176 164 C196 158 214 164 222 178 Z';
  draw('der Schnee', picture(
    pencil(path(cloud(40, 200, 90), { fill: P.graphite }), path('M30 176 C44 170 64 170 84 174 M118 170 C140 166 164 168 180 172 M190 172 C200 170 210 172 216 176', { fill: 'none', stroke: P.sky, 'stroke-width': 5 })),
    pen(path(cloud(40, 200, 90)), path(FLAKES.map(([x, y]) => flake(x, y, 7)).join(' '), { 'stroke-width': 2.2 }), path(HEAP),
      path('M60 168 L64 164 M140 160 L144 156 M196 166 L200 162', { 'stroke-width': 1.3 })),
  ));
}

{
  // The wind: its gusts blowing across the picture, carrying leaves.
  const GUSTS = 'M14 74 H130 C146 74 154 62 150 52 C146 42 132 42 128 52 M14 104 H178 C196 104 204 116 198 128 C192 138 176 136 174 126 M36 134 H108 C120 134 126 144 122 152 C118 160 108 158 106 150';
  const LEAVES: [number, number, number][] = [[176, 56, 30], [206, 86, -40], [148, 150, 70], [212, 150, 10]];
  draw('der Wind', picture(
    pencil(...LEAVES.map(([x, y, a]) => path(leaf(x, y, a, 1.6), { fill: P.leaf }))),
    pen(path(GUSTS, { 'stroke-width': 4 }), ...LEAVES.map(([x, y, a]) => path(leaf(x, y, a, 1.6), { 'stroke-width': 2 }) + path(rib(x, y, a, 1.6), { 'stroke-width': 1.3 }))),
  ));
}

{
  // The weather: its kinds together, the sun, a rain cloud, a snow cloud and the wind.
  const RAIN = cloud(132, 208, 74); const SNOW = cloud(32, 108, 140);
  const DROPS: Pt[] = [[150, 86], [170, 96], [190, 86]];
  draw('das Wetter', picture(
    pencil(circle(72, 58, 18, { fill: P.ochre }), path(`${RAIN} ${SNOW}`, { fill: P.graphite }), ...DROPS.map(([x, y]) => drop(x, y, 1, { fill: P.sky }))),
    pen(circle(72, 58, 18), path(rays(72, 58, 25, 35, 12, 31), { 'stroke-width': 2.6 }), path(RAIN), path(SNOW),
      ...DROPS.map(([x, y]) => drop(x, y, 1, { 'stroke-width': 2 })), path(`${flake(50, 156, 7)} ${flake(72, 166, 7)} ${flake(94, 156, 7)}`, { 'stroke-width': 2 }),
      path('M132 134 H188 C200 134 206 126 202 118 C198 110 188 112 188 120 M140 156 H198 C210 156 214 166 210 172 C206 178 196 176 196 170', { 'stroke-width': 3.4 })),
  ));
}

{
  // Fire: a campfire, the logs crossed, the flames, a ring of stones.
  const FLAME = 'M120 34 C134 56 160 70 156 104 C154 124 140 138 120 138 C98 138 84 124 84 104 C84 86 96 78 100 62 C108 72 108 82 114 86 C112 66 112 50 120 34 Z';
  const INNER = 'M120 76 C130 92 140 100 138 116 C136 128 128 134 120 134 C110 134 102 128 102 116 C102 106 110 100 112 92 C116 100 118 102 120 104 C118 94 116 86 120 76 Z';
  const LOGS = 'M58 148 L176 128 L180 142 L62 162 Z M64 128 L182 148 L178 162 L60 142 Z';
  const STONES = [[44, 166], [70, 172], [100, 175], [140, 175], [170, 172], [196, 166]].map(([x, y]) => d`M${x - 12} ${y + 4} C${x - 12} ${y - 6} ${x + 12} ${y - 6} ${x + 12} ${y + 4} Z`).join(' ');
  draw('das Feuer', picture(
    pencil(path(FLAME, { fill: P.coral }), path(INNER, { fill: P.ochre })),
    pen(path(FLAME), path(INNER, { 'stroke-width': 2 }), path('M164 52 L168 44 M74 64 L70 56 M176 82 L184 78', { 'stroke-width': 2 }), path(LOGS, { fill: 'paper' })),
    pencil(path(LOGS, { fill: P.brown })),
    pen(path(LOGS), path(STONES, { fill: 'paper', 'stroke-width': 2.2 }), circle(66, 155, 3, { 'stroke-width': 1.3 }), circle(174, 155, 3, { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// The four seasons: one tree through the year.

const TRUNK = TREE.trunk;
const CROWN = TREE.crown;
const GRASS = 'M8 176 C60 170 180 170 232 176';

/** Grass in tufts along the ground. */
const tufts = (...xs: number[]) => xs.map((x) => d`M${x} 176 L${x - 5} 164 M${x} 176 L${x} 160 M${x} 176 L${x + 5} 164`).join(' ');
/** The tree: trunk behind, the crown masking its fork. */
const tree = (crown: string, extraInk = '') => [
  pencil(path(TRUNK, { fill: P.brown })),
  pen(path(TRUNK), path(CROWN, { fill: 'paper' })),
  pencil(path(CROWN, { fill: crown })),
  pen(path(CROWN), extraInk),
];

{
  // Spring, redraw 1: drawn alone, the tree in blossom was "tree". Spring's things
  // together, as the weather is drawn: a blossoming twig, a robin singing, tulips, a
  // seedling coming up.
  const FLOWERS: Pt[] = [[100, 38], [70, 40], [42, 76]];
  const TULIPS: Pt[] = [[50, 134], [80, 126]];
  const cup = ([x, y]: Pt) => d`M${x - 8} ${y - 14} L${x - 4} ${y - 9} L${x} ${y - 16} L${x + 4} ${y - 9} L${x + 8} ${y - 14} C${x + 9} ${y - 2} ${x + 5} ${y + 3} ${x} ${y + 3} C${x - 5} ${y + 3} ${x - 9} ${y - 2} ${x - 8} ${y - 14} Z`;
  const LEAVES = `${leaf(84, 58, 50, 1.3)} ${leaf(56, 72, -40, 1.3)} M50 172 C40 162 38 152 42 144 C48 154 50 162 50 172 Z M80 172 C90 160 94 150 90 140 C84 150 80 160 80 172 Z M172 142 C180 132 194 132 198 138 C190 146 178 146 172 142 Z M170 152 C162 144 150 144 146 150 C154 158 164 158 170 152 Z`;
  const ROBIN = 'M150 70 C150 58 160 52 172 54 C176 44 186 40 194 46 C198 50 198 56 196 60 C200 70 194 84 178 88 C164 90 150 84 150 70 Z';
  const BREAST = 'M184 62 C194 66 194 80 182 86 C174 88 170 82 172 76 C174 70 178 64 184 62 Z';
  draw('der Frühling', picture(
    pencil(path(LEAVES, { fill: P.leaf }), path(ROBIN, { fill: P.brown }), path('M140 176 C146 162 194 162 200 176 Z', { fill: P.brown })),
    pen(path('M28 94 C50 78 70 62 100 40 M60 70 C60 60 64 50 70 42', { 'stroke-width': 3 }), path(LEAVES, { 'stroke-width': 1.8 }),
      path(FLOWERS.map(([x, y]) => flower(x, y, 10)).join(' '), { fill: 'paper', 'stroke-width': 1.8 }),
      path(ROBIN), path('M152 68 L132 58 L136 76 Z', { 'stroke-width': 2.2 }), path('M197 50 L207 53 L197 57', { 'stroke-width': 2 }), circle(188, 50, 1.6, { 'stroke-width': 2 }),
      path('M168 88 V96 M178 88 V96 M150 97 H204', { 'stroke-width': 2 }), path('M212 40 C216 44 216 50 212 54 M219 35 C225 42 225 52 219 59', { 'stroke-width': 1.8 }),
      path(TULIPS.map(([x, y]) => d`M${x} ${y + 3} V176`).join(' '), { 'stroke-width': 2.2 }), path(TULIPS.map(cup).join(' '), { fill: 'paper', 'stroke-width': 2 }),
      path('M140 176 C146 162 194 162 200 176 Z'), path('M170 166 C170 154 170 148 172 140', { 'stroke-width': 2.2 })),
    pencil(path(BREAST, { fill: P.coral }), ...FLOWERS.map(([x, y]) => circle(x, y, 3, { fill: P.coral })), path(TULIPS.map(cup).join(' '), { fill: P.coral })),
    pen(path(BREAST, { 'stroke-width': 1.6 }), ...FLOWERS.map(([x, y]) => circle(x, y, 3, { 'stroke-width': 1.3 }))),
  ));
}

{
  // Summer, redraw 1: the tree in leaf under the sun was "tree". Summer's things
  // together: the sun, an ice cream, sunglasses, a beach ball.
  const SCOOP = 'M146 64 C140 56 144 44 154 44 C156 32 172 28 178 38 C188 38 194 48 190 56 C194 60 192 66 186 66 C186 72 182 76 179 70 C178 68 178 66 178 66 Z';
  const CONE = 'M148 66 H188 L168 112 Z';
  const lens = (x: number) => d`M${x + 2} 132 H${x + 30} C${x + 32} 132 ${x + 32} 134 ${x + 32} 136 C${x + 32} 148 ${x + 26} 156 ${x + 16} 156 C${x + 6} 156 ${x} 148 ${x} 136 C${x} 134 ${x} 132 ${x + 2} 132 Z`;
  const LENSES = `${lens(34)} ${lens(76)}`;
  const LEFT = 'M172 122 C160 134 160 158 172 170 C158.7 170 148 159.3 148 146 C148 132.7 158.7 122 172 122 Z';
  const RIGHT = 'M172 122 C184 134 184 158 172 170 C185.3 170 196 159.3 196 146 C196 132.7 185.3 122 172 122 Z';
  draw('der Sommer', picture(
    pencil(circle(70, 58, 18, { fill: P.ochre }), path(CONE, { fill: P.ochre }), path(SCOOP, { fill: P.coral }), path(LENSES, { fill: P.sky }), path(LEFT, { fill: P.coral }), path(RIGHT, { fill: P.sky })),
    pen(circle(70, 58, 18), path(rays(70, 58, 25, 35, 12, 31), { 'stroke-width': 2.6 }),
      path(CONE), path('M162 66 L172 89 M176 66 L180 75.3 M174 66 L164 89 M162 66 L158 75.3', { 'stroke-width': 1.6 }), path(SCOOP),
      path(LENSES), path('M66 136 C70 131 76 131 80 136 M34 134 L24 127 M108 134 L118 127', { 'stroke-width': 2.4 }), path('M40 140 L46 136 M82 140 L88 136', { 'stroke-width': 1.6 }),
      circle(172, 146, 24), path('M172 122 C160 134 160 158 172 170 M172 122 C184 134 184 158 172 170', { 'stroke-width': 2 })),
  ));
}

{
  // Autumn: the tree turned, its leaves falling and lying in a heap at its foot.
  const FALL: [number, number, number][] = [[50, 120, 30], [182, 118, -30], [66, 150, 80], [170, 146, -60], [200, 92, 20], [34, 92, -20]];
  const HEAP = 'M64 176 C70 166 84 162 96 166 C104 160 116 160 120 166 C130 160 142 162 150 168 C160 164 172 168 176 176 Z';
  draw('der Herbst', picture(
    ...tree(P.coral, path('M66 60 C70 56 76 56 80 60 M122 46 C126 42 132 42 136 46 M158 80 C162 76 168 76 172 80', { 'stroke-width': 1.6 })),
    pencil(path(HEAP, { fill: P.camel }), ...FALL.map(([x, y, a]) => path(leaf(x, y, a, 1.4), { fill: P.camel }))),
    pen(path(HEAP, { 'stroke-width': 2 }), ...FALL.map(([x, y, a]) => path(leaf(x, y, a, 1.4), { 'stroke-width': 1.8 }) + path(rib(x, y, a, 1.4), { 'stroke-width': 1.3 })),
      path('M78 170 L84 166 M104 166 L110 170 M136 168 L142 164', { 'stroke-width': 1.3 }), path(GRASS, { 'stroke-width': 2 })),
  ));
}

{
  // Winter, redraw 1: the bare tree under snow was "snow". Winter's things together, as
  // the weather is drawn: a snowflake, a snowman, a sled, mittens on their string.
  const ARMS = [0, 60, 120].map((deg) => mapPath(d`M70 26 V90 M62 34 L70 42 L78 34 M62 82 L70 74 L78 82`, turn([70, 58], deg))).join(' ');
  const SLED = 'M30 140 H98 V147 H30 Z';
  const RUNNER = 'M28 158 H100 C110 158 114 150 110 144 C107 140 102 142 103 146';
  const mitten = (x: number) => d`M${x} 150 C${x} 134 ${x + 6} 126 ${x + 15} 126 C${x + 24} 126 ${x + 28} 134 ${x + 28} 144 L${x + 32} 138 C${x + 35} 134 ${x + 40} 136 ${x + 38} 142 L${x + 30} 158 C${x + 28} 164 ${x + 22} 168 ${x + 15} 168 C${x + 6} 168 ${x} 162 ${x} 150 Z`;
  const MITTENS = `${mitten(140)} ${mitten(186)}`;
  draw('der Winter', picture(
    pencil(path(MITTENS, { fill: P.coral }), path(SLED, { fill: P.brown }), path('M162 21 H182 V33 H162 Z M155 33 H189', { fill: P.brown, stroke: P.brown, 'stroke-width': 3 })),
    pen(path(ARMS, { 'stroke-width': 3 }), circle(172, 86, 19, { fill: 'paper' }), circle(172, 46, 13, { fill: 'paper' })),
    pencil(path('M174 38 C181 42 181 52 174 56 M177 74 C185 80 185 94 177 100', { fill: 'none', stroke: P.sky, 'stroke-width': 4 }), path('M160 58 C166 64 178 64 184 58 L184 65 C178 70 166 70 160 65 Z M178 64 L182 76 L188 74 L184 62 Z', { fill: P.coral })),
    pen(circle(172, 86, 19), circle(172, 46, 13), path('M162 21 H182 V33 H162 Z M155 33 H189', { 'stroke-width': 2.2 }), path('M160 58 C166 64 178 64 184 58 L184 65 C178 70 166 70 160 65 Z M178 64 L182 76 L188 74 L184 62 Z', { 'stroke-width': 1.8 }),
      path('M154 80 L136 68 M141 71 L136 64 M190 80 L208 68 M203 71 L208 64', { 'stroke-width': 2.2 }), circle(172, 80, 1.8, { 'stroke-width': 2 }), circle(172, 90, 1.8, { 'stroke-width': 2 }),
      path(SLED), path(RUNNER, { 'stroke-width': 2.6 }), path('M40 147 V158 M64 147 V158 M88 147 V158', { 'stroke-width': 2.2 }), path('M103 146 C110 140 116 138 124 140', { 'stroke-width': 1.6 }),
      path(MITTENS), path('M140 156 H168 M186 156 H214', { 'stroke-width': 1.6 }), path('M154 168 C160 184 196 184 200 168', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'It rains is der Regen falling, which is drawn.', 'regnen');
skip('DOUBT', 'It snows is der Schnee falling, which is drawn.', 'schneien');
skip('DOUBT', 'The sun shining is die Sonne, which is drawn.', 'scheinen');
skip('NUMBER', 'A degree is a number on a thermometer.', 'der Grad');
skip('TEXT', 'A direction is its letter on the compass.', 'der Norden', 'der Osten', 'der Süden');

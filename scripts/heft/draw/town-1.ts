// Town 01: the places of a town, seen from the street or from inside. Buildings carry
// no lettering, so each is told by what it does: the school by its bell, its clock and
// the children's drawings in the windows, the hospital by its cross and the ambulance at
// the door, the hotel by its stars. People are not drawn small: a figure is always the
// full height of the board, so these places stand empty.
import {
  P, d, n, path as inkPath, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, roundRect,
} from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** The stored format takes absolute commands only: this file writes runs of windows and
 *  books with relative h and v, and turns them absolute here. */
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

/** Window rectangles as one path, for a pencil fill and an ink outline. */
const rects = (xs: number[], ys: number[], w: number, h: number) =>
  ys.flatMap((y) => xs.map((x) => d`M${x} ${y} h${w} v${h} h${-w} Z`)).join(' ');
/** A five-pointed star as a path. */
const star = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};
/** Clock ticks round a face. */
const ticks = (cx: number, cy: number, r: number) => {
  let s = '';
  for (let i = 0; i < 12; i += 3) {
    const a = (i * Math.PI) / 6;
    s += `M${(cx + r * 0.72 * Math.sin(a)).toFixed(1)} ${(cy - r * 0.72 * Math.cos(a)).toFixed(1)} L${(cx + r * 0.9 * Math.sin(a)).toFixed(1)} ${(cy - r * 0.9 * Math.cos(a)).toFixed(1)} `;
  }
  return s.trim();
};
/** A round tree: crown, trunk. */
const crown = (x: number, y: number, r: number) => circle(x, y, r);

// ====================================================================================
// The street, the town, the village.

{
  // A street running away from us: asphalt, the dashed middle line, pavements, street
  // lamps on one side and trees on the other.
  const ROAD = 'M32 190 L113 74 H127 L208 190 Z';
  const GRASS = 'M6 74 H111 L12 190 H6 Z M129 74 H232 V190 H228 Z';
  const DASH = 'M117 186 H123 L122.4 172 H117.6 Z M117.9 160 H122.1 L121.8 150 H118.2 Z M118.5 140 H121.5 L121.3 132 H118.7 Z M119 123 H121 L120.9 117 H119.1 Z M119.3 109 H120.7 L120.6 105 H119.4 Z';
  const TREES: [number, number, number, number][] = [[200, 166.8, 124, 20], [177.5, 137.8, 108, 13], [155, 108.8, 91, 8]];
  const LAMPS = 'M35.5 172.6 V92.6 C35.5 87 39 85 45 85 M62.5 137.8 V85.8 C62.5 82 65 80.6 69 80.6 M85 108.8 V80.8 C85 79 86.5 78 88.5 78';
  const HEADS = 'M41 85 H53 C53 89 49 91 47 91 C45 91 41 89 41 85 Z M66 80.6 H74 C74 83 71.5 84.5 70 84.5 C68.5 84.5 66 83 66 80.6 Z M87 78 H91.5 C91.5 79.5 90.2 80.4 89.2 80.4 C88.2 80.4 87 79.5 87 78 Z';
  draw('die Straße', picture(
    pencil(path(ROAD, { fill: P.graphite }), path(GRASS, { fill: P.leaf })),
    pen(path('M6 74 H111 M129 74 H232', { 'stroke-width': 1.6 }),
      path('M32 190 L113 74 M208 190 L127 74'), path('M12 190 L111 74 M228 190 L129 74', { 'stroke-width': 2 }), path(DASH, { fill: 'paper', 'stroke-width': 1.3 }),
      path(TREES.map(([x, y, cy, r]) => d`M${x} ${y} V${cy + r - 2}`).join(' ')), path(LAMPS), path(HEADS, { fill: 'paper', 'stroke-width': 2 })),
    pencil(...TREES.map(([x, , cy, r]) => crown(x, cy, r)).map((c) => c.replace('/>', ` fill="${P.leaf}"/>`))),
    pen(...TREES.map(([x, , cy, r]) => crown(x, cy, r))),
  ));
}

{
  // The town from outside: an old gabled house, an office tower, the church, a block
  // of flats, the television tower, more gables.
  const BAND = Array.from({ length: 9 }, (_, k) => d`M52 ${58 + 12 * k} h26 v5 h-26 Z`).join(' ');
  draw('die Stadt', picture(
    pencil(rect(48, 50, 34, 126, { fill: P.graphite }), circle(183, 60, 9, { fill: P.graphite }),
      rect(12, 122, 32, 54, { fill: P.camel }), rect(124, 88, 38, 88, { fill: P.camel }),
      path('M8 124 L28 98 L48 124 Z M92 72 L102 34 L112 72 Z M84 130 L94 120 M191 130 L211 110 L231 130 Z', { fill: P.brick })),
    pen(rect(12, 122, 32, 54), path('M8 124 L28 98 L48 124 Z', { fill: 'paper' }), rect(48, 50, 34, 126), path(BAND, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M86 176 V128 H118 V176', { fill: 'paper' }), rect(94, 70, 16, 106, { fill: 'paper' }), path('M92 72 L102 34 L112 72 Z'),
      path('M102 34 V22 M98 26 H106', { 'stroke-width': 2 }), circle(102, 84, 5, { 'stroke-width': 2 }), path('M102 84 V81 M102 84 H104.5', { 'stroke-width': 1.3 }),
      path('M90 140 V150 M114 140 V150 M98 176 V160 C98 154 106 154 106 160 V176', { 'stroke-width': 1.8 }),
      rect(124, 88, 38, 88), path(rects([130, 148], [96, 112, 128, 144], 8, 9), { fill: 'paper', 'stroke-width': 1.6 }), path('M139 176 V162 H147 V176', { 'stroke-width': 1.8 }),
      path('M178 176 L181 69 H185 L188 176'), circle(183, 60, 9), path('M174 60 H192', { 'stroke-width': 1.6 }), path('M183 51 V20', { 'stroke-width': 2 }),
      rect(194, 128, 34, 48, { fill: 'paper' }), path('M191 130 L211 110 L231 130 Z'),
      path(rects([18, 32], [130, 150], 7, 9) + ' ' + rects([200, 214], [138, 156], 7, 9), { fill: 'paper', 'stroke-width': 1.6 }), ground(6, 234)),
  ));
}

{
  // The village: a few houses on a hillside round the church, fields below, a lane.
  const HILL = 'M6 120 C60 102 150 98 232 116 V190 H6 Z';
  const house = (x: number, y: number, w: number) => ({
    wall: d`M${x} ${y} h${w} v${w * 0.7} h${-w} Z`,
    roof: d`M${x - 3} ${y + 1} L${x + w / 2} ${y - w * 0.55} L${x + w + 3} ${y + 1} Z`,
    win: d`M${x + w * 0.3} ${y + w * 0.25} h${w * 0.2} v${w * 0.22} h${-w * 0.2} Z`,
  });
  const H = [house(30, 120, 24), house(64, 106, 22), house(150, 104, 22), house(184, 116, 26), house(96, 140, 26), house(150, 144, 24)];
  draw('das Dorf', picture(
    pencil(path(HILL, { fill: P.leaf })),
    pen(path(HILL), path('M114 190 C116 170 128 160 124 144 C122 136 118 128 120 116', { 'stroke-width': 2 }),
      path('M6 160 C40 150 70 152 92 158 M6 176 C40 166 76 168 100 176 M150 186 C176 176 206 172 232 174 M182 170 C200 160 220 158 232 160', { 'stroke-width': 1.3 }),
      path('M112 116 V70 H128 V116 Z', { fill: 'paper' }), path(H.map((h) => h.wall).join(' '), { fill: 'paper' })),
    pencil(path('M110 72 L120 40 L130 72 Z ' + H.map((h) => h.roof).join(' '), { fill: P.brick })),
    pen(path('M110 72 L120 40 L130 72 Z'), path('M120 40 V30 M116 34 H124', { 'stroke-width': 2 }), circle(120, 84, 4, { 'stroke-width': 1.8 }),
      path(H.map((h) => h.roof).join(' ')), path(H.map((h) => h.win).join(' '), { 'stroke-width': 1.6 }),
      circle(212, 98, 9, { fill: 'paper', 'stroke-width': 2 }), path('M212 107 V114 M30 108 V112', { 'stroke-width': 2 }), circle(30, 101, 7, { fill: 'paper', 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// Buildings that serve.

{
  // The school: a long building, the children's drawings stuck in every window, and in
  // front the road sign that warns drivers of children. With a clock in its gable and a
  // bell on the roof it was named a town hall.
  const WALL = 'M50 94 H226 V176 H50 Z';
  const ROOF = 'M44 96 L68 68 H208 L232 96 Z';
  const XS = [58, 78, 98, 164, 184, 204]; const YS = [106, 138];
  const WIN = rects(XS, YS, 14, 18);
  const SHEETS = rects(XS.map((x) => x + 2), YS.map((y) => y + 3), 10, 12);
  const SUN = (x: number, y: number) => d`M${x - 1.5} ${y} C${x - 1.5} ${y - 2} ${x + 1.5} ${y - 2} ${x + 1.5} ${y} C${x + 1.5} ${y + 2} ${x - 1.5} ${y + 2} ${x - 1.5} ${y} Z M${x} ${y - 5} V${y - 3.5} M${x} ${y + 3.5} V${y + 5} M${x - 5} ${y} H${x - 3.5} M${x + 3.5} ${y} H${x + 5}`;
  const FLOWER = (x: number, y: number) => d`M${x - 2} ${y - 2} C${x - 2} ${y - 4.5} ${x + 2} ${y - 4.5} ${x + 2} ${y - 2} C${x + 2} ${y + 0.5} ${x - 2} ${y + 0.5} ${x - 2} ${y - 2} Z M${x} ${y} V${y + 5} M${x} ${y + 3} L${x + 2.5} ${y + 1.5}`;
  const HOUSE = (x: number, y: number) => d`M${x - 3} ${y + 4} V${y} L${x} ${y - 3.5} L${x + 3} ${y} V${y + 4} Z`;
  const TREE = (x: number, y: number) => d`M${x - 2.5} ${y - 1.5} C${x - 2.5} ${y - 5} ${x + 2.5} ${y - 5} ${x + 2.5} ${y - 1.5} C${x + 2.5} ${y + 1} ${x - 2.5} ${y + 1} ${x - 2.5} ${y - 1.5} Z M${x} ${y + 1} V${y + 5}`;
  const ART = [SUN(65, 115), FLOWER(85, 115), HOUSE(105, 115), TREE(171, 115), SUN(191, 115), FLOWER(211, 115),
    TREE(65, 147), HOUSE(85, 147), SUN(105, 147), FLOWER(171, 147), HOUSE(191, 147), TREE(211, 147)].join(' ');
  const SIGN = 'M22 92 L37 120 H7 Z';
  draw('die Schule', picture(
    pencil(path(WALL, { fill: P.ochre }), path(ROOF, { fill: P.brick }), path(WIN, { fill: P.sky }), path(SIGN, { fill: 'none', stroke: P.brick, 'stroke-width': 5 })),
    pen(path(WALL), path(ROOF), path(WIN, { 'stroke-width': 2 }), path(SHEETS, { fill: 'paper', 'stroke-width': 1.3 }), path(ART, { 'stroke-width': 1.3 }),
      path('M124 176 V142 C124 132 152 132 152 142 V176 M138 134 V176', { fill: 'paper' }), path('M118 176 H158', { 'stroke-width': 2 }), path('M120 128 H156', { 'stroke-width': 2.6 }),
      path('M22 176 V121', { 'stroke-width': 2.2 }), path(SIGN, { fill: 'paper', 'stroke-width': 1.6 }), path('M22 99 L32.5 117 H11.5 Z', { 'stroke-width': 1.3 }),
      circle(19, 104.5, 1.6, { 'stroke-width': 1.4 }), path('M19 106.5 V111 L17 115 M19 111 L21 115 M19 108 L23 110', { 'stroke-width': 1.4 }),
      circle(25.5, 107, 1.3, { 'stroke-width': 1.3 }), path('M25.5 108.6 V112 L24 115 M25.5 112 L27 115', { 'stroke-width': 1.3 }), ground(6, 234)),
  ));
}

{
  // The hospital: a tall block of wards, the cross on its tower, an ambulance at the door.
  const VAN = 'M18 166 V140 C18 136 20 134 24 134 H76 C82 134 86 138 90 146 L98 154 V166 C98 168 96 170 94 170 H22 C20 170 18 168 18 166 Z';
  const STRIPS = Array.from({ length: 7 }, (_, k) => d`M46 ${54 + 14 * k} h44 v6 h-44 Z M150 ${54 + 14 * k} h44 v6 h-44 Z`).join(' ');
  draw('das Krankenhaus', picture(
    pencil(rect(108, 28, 24, 24, { fill: P.sky }), path(STRIPS, { fill: P.sky }), shadow(58, 46)),
    pen(path('M40 176 V46 H96 V22 H144 V46 H200 V176'), path('M96 46 V176 M144 46 V176', { 'stroke-width': 1.8 }), rect(108, 28, 24, 24),
      path('M117 31 H123 V37 H129 V43 H123 V49 H117 V43 H111 V37 H117 Z', { fill: 'paper', 'stroke-width': 1.8 }), path(STRIPS, { 'stroke-width': 1.6 }),
      path(rects([104, 124], [62, 82, 102], 12, 12), { 'stroke-width': 1.6 }), path('M92 140 H148 V134 H92 Z', { fill: 'paper' }), path('M104 176 V146 H136 V176 M120 146 V176', { 'stroke-width': 2 }),
      path(VAN, { fill: 'paper' })),
    pencil(path('M18 150 H98 V156 H18 Z', { fill: P.sky }), rect(40, 126, 12, 8, { fill: P.sky })),
    pen(path(VAN), path('M18 150 H98 M18 156 H98', { 'stroke-width': 1.6 }), rect(40, 126, 12, 8, { 'stroke-width': 2 }), path('M78 136 L86 146 H74 V136 Z', { 'stroke-width': 1.8 }),
      path('M38 138 V146 M34 142 H42', { 'stroke-width': 2.2 }), circle(34, 170, 7, { fill: 'paper' }), circle(82, 170, 7, { fill: 'paper' }), ground(6, 234)),
  ));
}

{
  // The church: a tower with its clock and spire, the nave with tall windows, the door.
  const WIN = 'M96 160 V130 C96 122 108 122 108 130 V160 Z M126 160 V130 C126 122 138 122 138 130 V160 Z M156 160 V130 C156 122 168 122 168 130 V160 Z';
  const DOOR = 'M50 176 V154 C50 144 66 144 66 154 V176 Z';
  draw('die Kirche', picture(
    pencil(path('M36 44 L58 10 L80 44 Z M72 112 L96 86 H186 L210 112 Z', { fill: P.graphite }), path(WIN, { fill: P.sky }), path(DOOR, { fill: P.brown })),
    pen(path('M76 110 H206 V176 H76', { fill: 'paper' }), path('M72 112 L96 86 H186 L210 112 Z'), path('M40 176 V44 H76 V176', { fill: 'paper' }), path('M36 44 L58 10 L80 44 Z'),
      path('M58 10 V4 M54.5 7 H61.5', { 'stroke-width': 2 }), circle(58, 66, 9, { fill: 'paper', 'stroke-width': 2 }), path(ticks(58, 66, 9), { 'stroke-width': 1.3 }),
      path('M58 66 V60 M58 66 L62 68', { 'stroke-width': 1.6 }), path('M52 104 V94 C52 88 64 88 64 94 V104 Z M58 89 V104', { 'stroke-width': 1.8 }),
      path(WIN), path('M102 123 V160 M132 123 V160 M162 123 V160', { 'stroke-width': 1.3 }), path(DOOR), path('M58 146 V176', { 'stroke-width': 1.6 }), ground(10, 230)),
  ));
}

{
  // The hotel: rows of windows with balconies, four stars on the canopy over the door,
  // flags on the roof.
  const WIN = rects([60, 94, 128, 162], [36, 62, 88, 114], 18, 16);
  const RAILS = [36, 62, 88, 114].flatMap((y) => [60, 94, 128, 162].map((x) => d`M${x - 3} ${y + 16} h24 M${x - 3} ${y + 22} h24 M${x} ${y + 16} v6 M${x + 9} ${y + 16} v6 M${x + 18} ${y + 16} v6`)).join(' ');
  const CANOPY = 'M80 140 H160 L168 152 H72 Z';
  draw('das Hotel', picture(
    pencil(rect(48, 26, 144, 150, { fill: P.camel }), path(WIN + ' M104 152 H136 V176 H104 Z', { fill: P.sky }), path(`${CANOPY} M52 8 H68 L64 12 L68 16 H52 Z M172 8 H188 L184 12 L188 16 H172 Z`, { fill: P.coral })),
    pen(rect(48, 26, 144, 150), path('M44 26 H196', { 'stroke-width': 3 }), path(WIN, { 'stroke-width': 1.8 }), path(RAILS, { 'stroke-width': 1.3 }),
      path('M52 26 V6 M172 26 V6', { 'stroke-width': 2 }), path('M52 8 H68 L64 12 L68 16 H52 M172 8 H188 L184 12 L188 16 H172', { 'stroke-width': 1.8 }),
      path(CANOPY, { fill: 'paper' })),
    pencil(path(CANOPY, { fill: P.coral })),
    pen(path(CANOPY), path([96, 112, 128, 144].map((x) => star(x, 146, 4.5)).join(' '), { fill: 'paper', 'stroke-width': 1.3 }),
      path('M104 152 H136 V176 H104 Z M120 152 V176 M110 164 H114 M126 164 H130', { 'stroke-width': 2 }), path('M80 152 V176 M160 152 V176', { 'stroke-width': 2 }), ground(30, 210)),
  ));
}

{
  // The shop: a striped awning over the window, a vase of flowers, a teapot and a bag on
  // show, the door with its glass. Clothes in the window would make it a clothes shop,
  // which is das Bekleidungsgeschäft.
  const AWNING = 'M28 66 H212 L220 92 H20 Z';
  const STRIPES = Array.from({ length: 6 }, (_, k) => { const a = 28 + k * 30.7; const b = 20 + k * 33.3; return d`M${a} 66 H${a + 15.3} L${b + 16.7} 92 H${b} Z`; }).join(' ');
  const GLASS = 'M38 104 H150 V168 H38 Z M164 104 H200 V138 H164 Z';
  const DRESS = 'M56 150 C50 140 52 130 58 126 H70 C76 130 78 140 72 150 Z';
  const HAT = 'M86 150 C84 138 90 130 100 130 C110 130 116 138 114 150 Z';
  const BAG = 'M118 140 H146 L144 162 H120 Z';
  draw('das Geschäft', picture(
    pen(path('M30 176 V40 H210 V176', { fill: 'paper' })),
    pencil(path(STRIPES, { fill: P.coral }), path(GLASS, { fill: P.sky })),
    pen(path('M26 40 H214', { 'stroke-width': 3 }), path(AWNING), path(STRIPES, { 'stroke-width': 1.3 }),
      path('M20 92 C24 98 30 98 33 92 C36 98 43 98 46 92 C49 98 56 98 59 92 C62 98 69 98 72 92 C75 98 82 98 85 92 C88 98 95 98 98 92 C101 98 108 98 111 92 C114 98 121 98 124 92 C127 98 134 98 137 92 C140 98 147 98 150 92 C153 98 160 98 163 92 C166 98 173 98 176 92 C179 98 186 98 189 92 C192 98 199 98 202 92 C205 98 212 98 220 92', { fill: 'paper', 'stroke-width': 1.8 }),
      path(GLASS), path('M164 104 V176 H200 V104', { 'stroke-width': 2 }), circle(194, 156, 2.2, { 'stroke-width': 1.8 }),
      path(`${DRESS} ${HAT} ${BAG}`, { fill: 'paper', stroke: 'none' }), path('M62 126 L58 116 M64 126 V112 M66 126 L72 114', { 'stroke-width': 1.6 })),
    pencil(path(DRESS, { fill: P.sky }), path(HAT, { fill: P.ochre }), path(BAG, { fill: P.ochre }), circle(57, 113, 4.5, { fill: P.coral }), circle(64, 108, 4.5, { fill: P.coral }), circle(73, 111, 4.5, { fill: P.coral })),
    pen(path(DRESS), path(HAT), path('M96 130 C96 126 104 126 104 130 M114 138 C122 136 124 130 128 128 M86 138 C80 138 78 144 82 148', { 'stroke-width': 2 }), path(BAG),
      circle(57, 113, 4.5, { 'stroke-width': 1.6 }), circle(64, 108, 4.5, { 'stroke-width': 1.6 }), circle(73, 111, 4.5, { 'stroke-width': 1.6 }),
      path('M124 140 C124 128 140 128 140 140', { 'stroke-width': 2 }), path('M38 150 H150', { 'stroke-width': 2 }), ground(10, 230)),
  ));
}

{
  // The bakery: loaves, a long loaf and pretzels on the shelves behind the counter, rolls
  // in a basket on it.
  const LOAVES = 'M34 58 C34 44 66 44 66 58 Z M72 58 C72 44 104 44 104 58 Z M136 58 C136 50 140 46 150 46 H196 C206 46 210 50 210 58 Z M34 100 C34 86 66 86 66 100 Z';
  const ROLLS = [86, 102, 118, 134, 150].map((x, i) => ellipse(x, 120 - (i % 2) * 4, 9, 6)).join('');
  draw('die Bäckerei', picture(
    pencil(path(LOAVES, { fill: P.ochre }), path('M78 100 C70 90 76 80 86 84 C92 86 92 94 88 98 M98 100 C106 90 100 80 90 84 M132 100 C124 90 130 80 140 84 C146 86 146 94 142 98 M152 100 C160 90 154 80 144 84', { fill: 'none', stroke: P.ochre, 'stroke-width': 7 }),
      path('M20 60 H220 V66 H20 Z M20 102 H220 V108 H20 Z', { fill: P.brown })),
    pen(path(LOAVES), path('M42 52 L46 48 M52 52 L56 48 M80 52 L84 48 M90 52 L94 48 M150 50 L156 56 M166 50 L172 56 M182 50 L188 56 M44 94 L48 90 M54 94 L58 90', { 'stroke-width': 1.3 }),
      path('M78 100 C70 90 76 80 86 84 C92 86 92 94 88 98 M98 100 C106 90 100 80 90 84 M80 96 L96 92 M132 100 C124 90 130 80 140 84 C146 86 146 94 142 98 M152 100 C160 90 154 80 144 84 M134 96 L150 92', { 'stroke-width': 1.6 }),
      path('M20 60 H220 V66 H20 Z M20 102 H220 V108 H20 Z'), path('M172 100 C172 88 204 88 204 100 Z', { fill: 'paper' }), path('M180 94 L184 90 M190 94 L194 90', { 'stroke-width': 1.3 })),
    pencil(path('M70 126 H166 L160 140 H76 Z', { fill: P.brown }), ROLLS.replace(/\/>/g, ` fill="${P.ochre}"/>`)),
    pen(ROLLS, path('M70 126 H166 L160 140 H76 Z', { fill: 'paper' }), path('M74 132 H162', { 'stroke-width': 1.3 }),
      path('M14 140 H226 V176 H14 Z', { fill: 'paper' }), path('M14 148 H226', { 'stroke-width': 1.6 }), path('M60 148 V176 M120 148 V176 M180 148 V176', { 'stroke-width': 1.3 })),
  ));
}

{
  // The pharmacy: drawers and jars on the wall behind the counter; on it a mortar and
  // pestle and a bottle of pills.
  const JARS = [40, 64, 88, 152, 176, 200].map((x) => d`M${x - 8} 58 V44 C${x - 8} 40 ${x - 4} 38 ${x} 38 C${x + 4} 38 ${x + 8} 40 ${x + 8} 44 V58 Z`).join(' ');
  const DRAWERS = rects([24, 62, 100, 138, 176], [70, 92], 34, 18);
  draw('die Apotheke', picture(
    pencil(path(JARS, { fill: P.brown }), path(DRAWERS, { fill: P.camel })),
    pen(path(JARS), path([40, 64, 88, 152, 176, 200].map((x) => d`M${x - 9} 38 H${x + 9}`).join(' '), { 'stroke-width': 3 }),
      path([40, 64, 88, 152, 176, 200].map((x) => d`M${x - 5} 46 h10 v6 h-10 Z`).join(' '), { fill: 'paper', 'stroke-width': 1.3 }), path('M110 30 h20 v28 h-20 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M120 36 V52 M112 44 H128', { 'stroke-width': 3 }), path('M18 60 H222 M18 114 H222', { 'stroke-width': 2 }), path(DRAWERS, { 'stroke-width': 1.8 }),
      path([41, 79, 117, 155, 193].flatMap((x) => [d`M${x - 3} 79 h6`, d`M${x - 3} 101 h6`]).join(' '), { 'stroke-width': 2.2 }), path('M14 136 H226 V176 H14 Z', { fill: 'paper' }), path('M14 144 H226', { 'stroke-width': 1.6 })),
    pencil(path('M60 136 C60 124 66 120 82 120 C98 120 104 124 104 136 Z', { fill: P.graphite }), path('M150 136 V114 H174 V136 Z', { fill: P.brown })),
    pen(path('M60 136 C60 124 66 120 82 120 C98 120 104 124 104 136 Z'), path('M56 120 H108', { 'stroke-width': 2 }), path('M84 128 L100 100 C102 96 106 98 104 102 L90 128', { fill: 'paper', 'stroke-width': 2 }),
      path('M150 136 V114 H174 V136 Z'), path('M148 106 H176 V114 H148 Z', { fill: 'paper', 'stroke-width': 2 }), path('M154 122 H170 V130 H154 Z', { fill: 'paper', 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// Where people go out.

{
  // The cinema from the back row: the screen with a film on it, the beam from the
  // projector over our heads, the audience's heads against the seats.
  const SCREEN = 'M30 18 H210 V98 H30 Z';
  const BEAM = 'M30 98 L104 190 H136 L210 98 Z';
  const ROW = (y: number, h: number, xs: number[], w: number) => xs.map((x) => d`M${x} ${y + h} V${y + 4} C${x} ${y} ${x + 2} ${y - 2} ${x + 6} ${y - 2} H${x + w - 6} C${x + w - 2} ${y - 2} ${x + w} ${y} ${x + w} ${y + 4} V${y + h} Z`).join(' ');
  const SEATS = ROW(124, 14, [26, 56, 86, 116, 146, 176], 28) + ' ' + ROW(150, 22, [10, 54, 98, 142, 186], 42);
  const HEADS = [circle(70, 118, 8), circle(160, 118, 8), circle(75, 140, 11), circle(163, 140, 11)].join('');
  draw('das Kino', picture(
    pencil(path(SCREEN, { fill: P.sky }), path(BEAM, { fill: P.ochre })),
    pen(path(SCREEN), path('M30 98 L104 190 M210 98 L136 190', { 'stroke-width': 1.3 }), path('M40 90 L84 46 L108 70 L128 52 L170 90', { 'stroke-width': 2 }), circle(178, 40, 9, { 'stroke-width': 2 }),
      path('M22 14 H218 V102 H22 Z', { 'stroke-width': 2 }), HEADS.replace(/\/>/g, ' fill="paper"/>'), path(SEATS, { fill: 'paper' })),
    pencil(path(SEATS, { fill: P.brick })),
    pen(path(SEATS), path('M70 110 C64 112 63 120 66 124 M160 110 C154 112 153 120 156 124 M75 129 C67 132 66 142 70 148 M163 129 C155 132 154 142 158 148', { 'stroke-width': 1.3 })),
  ));
}

{
  // The theatre: the curtain drawn back from a lit stage, the audience's heads below.
  const LEFT = 'M16 16 H72 C62 58 62 98 76 134 H16 Z';
  const RIGHT = 'M224 16 H168 C178 58 178 98 164 134 H224 Z';
  const VALANCE = 'M16 16 H224 V30 C214 40 200 40 190 30 C180 40 166 40 156 30 C146 40 132 40 120 30 C108 40 94 40 84 30 C74 40 60 40 50 30 C40 40 26 40 16 30 Z';
  const FLOOR = 'M16 134 H224 L232 150 H8 Z';
  const XS = [32, 76, 120, 164, 208];
  const HEADS = XS.map((x) => circle(x, 168, 11)).join('');
  const SHOULDERS = XS.map((x) => d`M${x - 20} 195 C${x - 20} 184 ${x - 12} 180 ${x} 180 C${x + 12} 180 ${x + 20} 184 ${x + 20} 195 Z`).join(' ');
  draw('das Theater', picture(
    pencil(path(LEFT, { fill: P.brick }), path(RIGHT, { fill: P.brick }), path(VALANCE, { fill: P.brick }), ellipse(120, 140, 44, 7, { fill: P.ochre })),
    pen(path('M10 10 H230 V150 H10 Z', { 'stroke-width': 2 }), path(LEFT), path(RIGHT), path(VALANCE), path(FLOOR),
      path('M28 40 C26 70 30 104 40 132 M44 40 C42 72 46 106 58 132 M212 40 C214 70 210 104 200 132 M196 40 C198 72 194 106 182 132', { 'stroke-width': 1.3 }),
      path('M40 134 L36 150 M80 134 L78 150 M120 134 V150 M160 134 L162 150 M200 134 L204 150', { 'stroke-width': 1.3 }), path(SHOULDERS, { fill: 'paper' })),
    pencil(HEADS.replace(/\/>/g, ` fill="${P.brown}"/>`)),
    pen(HEADS),
  ));
}

{
  // The library: tall shelves of books, a ladder against them, the reading table with
  // its lamp and an open book.
  const rows = [26, 64, 102];
  const books: { x: number; y: number; w: number; h: number; c: number }[] = [];
  rows.forEach((y, r) => {
    let x = 24; let i = r * 3;
    while (x < 212) {
      const w = 6 + ((i * 7) % 5); const h = 24 + ((i * 5) % 8);
      if (x + w > 216) break;
      books.push({ x, y: y + 32 - h, w, h, c: i % 3 }); x += w + (i % 4 === 3 ? 4 : 0); i++;
    }
  });
  const ofColour = (c: number) => books.filter((b) => b.c === c).map((b) => d`M${b.x} ${b.y} h${b.w} v${b.h} h${-b.w} Z`).join(' ');
  draw('die Bibliothek', picture(
    pencil(path(ofColour(0), { fill: P.coral }), path(ofColour(1), { fill: P.sky }), path('M18 58 H222 V64 H18 Z M18 96 H222 V102 H18 Z M18 134 H222 V140 H18 Z', { fill: P.brown })),
    pen(path('M18 18 H222 V140 H18 Z', { 'stroke-width': 2 }), path(books.map((b) => d`M${b.x} ${b.y} h${b.w} v${b.h} h${-b.w} Z`).join(' '), { 'stroke-width': 1.3 }),
      path('M18 58 H222 V64 H18 Z M18 96 H222 V102 H18 Z M18 134 H222 V140 H18 Z', { 'stroke-width': 1.8 }),
      path('M176 22 L196 176 M196 22 L216 176', { 'stroke-width': 2.2 }), path('M178.6 42 H198.6 M181.2 62 H201.2 M183.8 82 H203.8 M186.4 102 H206.4 M189 122 H209 M191.6 142 H211.6 M194.2 162 H214.2', { 'stroke-width': 1.8 }),
      path('M20 148 H170 V156 H20 Z', { fill: 'paper' }), path('M30 156 V176 M160 156 V176', { 'stroke-width': 2.6 }),
      path('M60 148 C66 142 80 142 86 146 C92 142 106 142 112 148 Z', { fill: 'paper', 'stroke-width': 1.8 }), path('M86 146 V148', { 'stroke-width': 1.3 }),
      path('M140 148 V128', { 'stroke-width': 2 }), path('M126 130 C126 118 154 118 154 130 Z', { fill: 'paper' }), path('M132 148 H148', { 'stroke-width': 2.6 })),
  ));
}

{
  // The swimming pool: lanes marked with floats, a ladder, the blocks at the far end.
  const POOL = 'M26 176 L72 84 H168 L214 176 Z';
  const lane = (xb: number, xt: number) => Array.from({ length: 8 }, (_, k) => { const t = k / 7.5; return circle(xb + (xt - xb) * t, 172 - 84 * t, 2.6 - 1.4 * t, { fill: 'paper', 'stroke-width': 1.3 }); }).join('');
  draw('das Schwimmbad', picture(
    pencil(path(POOL, { fill: P.sky })),
    pen(path(POOL), path('M10 176 L62 78 H178 L230 176', { 'stroke-width': 1.6 }), lane(74, 96), lane(120, 120), lane(166, 144),
      path('M48 150 C60 146 70 154 82 150 M140 120 C150 116 158 122 168 118 M90 108 C98 104 106 110 114 106', { 'stroke-width': 1.3 }),
      path('M80 84 V76 H92 V84 M114 84 V76 H126 V84 M148 84 V76 H160 V84', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M198 158 V128 C198 120 208 120 208 128 V132 M212 166 V136 C212 128 222 128 222 136 V140', { 'stroke-width': 2.4 }), path('M198 140 H212 M199 150 H213', { 'stroke-width': 1.8 }),
      path('M6 186 H234', { 'stroke-width': 1.3 }), path('M30 186 L36 176 M60 186 L64 176 M90 186 L92 176 M150 186 L148 176 M180 186 L176 176 M210 186 L204 176', { 'stroke-width': 1.3 })),
  ));
}

{
  // The park: a path between lawns and two big trees, a bench and a lamp beside it.
  const LAWN = 'M6 118 C70 108 170 108 232 116 V190 H6 Z';
  const PATHWAY = 'M84 190 C92 166 132 158 122 138 C116 126 104 122 108 116 H122 C122 122 140 126 146 138 C158 162 116 170 124 190 Z';
  draw('der Park', picture(
    pencil(path(LAWN, { fill: P.leaf }), rect(46, 92, 12, 70, { fill: P.brown }), rect(184, 86, 10, 60, { fill: P.brown })),
    pen(path(LAWN), path(PATHWAY, { fill: 'paper' }), rect(46, 92, 12, 70), rect(184, 86, 10, 60),
      path('M6 112 C12 100 24 100 30 108 C36 98 50 98 56 108 M150 106 C158 96 170 96 176 104 M206 104 C212 96 226 96 232 104', { 'stroke-width': 1.6 })),
    pencil(circle(52, 64, 36, { fill: P.leaf }), circle(189, 58, 30, { fill: P.leaf })),
    pen(circle(52, 64, 36), circle(189, 58, 30), path('M52 92 V80 L44 70 M52 82 L60 74 M189 86 V76 L182 68 M189 78 L196 70', { 'stroke-width': 1.6 }),
      path('M150 176 L152 154 M186 176 L184 154 M146 152 H190 V156 H146 Z M146 142 H190 M146 136 H190 M148 136 V152 M188 136 V152', { 'stroke-width': 2 }),
      path('M96 176 V118 C96 112 100 110 104 110', { 'stroke-width': 2.2 }), path('M100 110 H110 C110 114 107 116 105 116 C103 116 100 114 100 110 Z', { fill: 'paper', 'stroke-width': 1.8 })),
  ));
}

{
  // The bench, in a park: slats on an iron frame, scrolled arms.
  const SLATS = 'M42 84 H198 V94 H42 Z M42 100 H198 V110 H42 Z M42 116 H198 V124 H42 Z M36 132 H204 L200 144 H40 Z';
  const FRAME = 'M44 176 L50 146 L46 82 H52 L56 146 L52 176 Z M188 176 L184 146 L188 82 H194 L190 146 L196 176 Z';
  draw('die Bank', picture(
    pencil(shadow(120, 92), path(SLATS, { fill: P.camel }), path(FRAME, { fill: P.graphite })),
    pen(path(SLATS), path(FRAME), path('M50 120 H34 C26 120 26 132 34 132 C38 132 39 128 36 127 M190 120 H206 C214 120 214 132 206 132 C202 132 201 128 204 127', { 'stroke-width': 2.4 }),
      path('M38 138 H202', { 'stroke-width': 1.3 }), path('M70 172 L74 164 M78 172 V162 M160 172 L164 164 M168 172 V162', { 'stroke-width': 1.6 })),
  ));
}

{
  // The square: houses with tall gables round a cobbled square, a fountain off to one
  // side and two café parasols.
  const FRONTS = 'M10 116 V70 L22 54 L34 70 V116 Z M34 116 V60 H40 V52 H46 V44 H54 V52 H60 V60 H66 V116 Z M66 116 V66 L84 46 L102 66 V116 Z M138 116 V64 L156 42 L174 64 V116 Z M174 116 V58 H180 V50 H188 V42 H196 V50 H204 V58 H210 V116 Z M210 116 V72 L221 58 L232 72 V116 Z';
  const WIN = rects([16, 40, 54, 74, 90, 146, 162, 180, 196, 216], [80, 98], 6, 9);
  draw('der Platz', picture(
    pencil(path(FRONTS, { fill: P.camel }), path('M150 120 C170 112 196 112 214 120 Z M30 128 C48 120 72 120 88 128 Z', { fill: P.coral })),
    pen(path(FRONTS), path(WIN, { 'stroke-width': 1.6 }), path('M102 116 H138', { 'stroke-width': 1.6 }), path('M110 116 V96 H130 V116', { 'stroke-width': 1.8 }),
      path('M6 116 H234', { 'stroke-width': 2 }), path('M6 140 C70 132 170 132 234 140 M6 162 C70 154 170 154 234 162 M30 128 L22 190 M84 126 L78 190 M120 126 V190 M156 126 L162 190 M210 128 L218 190', { 'stroke-width': 1.3 }),
      path('M150 120 C170 112 196 112 214 120 Z M30 128 C48 120 72 120 88 128 Z'), path('M182 120 V156 M59 128 V164', { 'stroke-width': 2.2 }),
      path('M170 156 H194 M47 164 H71', { 'stroke-width': 2.6 })),
    pencil(ellipse(120, 160, 30, 8, { fill: P.sky })),
    pen(path('M90 160 V168 C90 174 150 174 150 168 V160', { fill: 'paper' }), ellipse(120, 160, 30, 8), path('M120 160 V138', { 'stroke-width': 3 }),
      path('M120 138 C112 136 106 142 104 152 M120 138 C128 136 134 142 136 152', { 'stroke-width': 1.6 })),
  ));
}

{
  // The bridge: stone, three arches over a river, the banks green.
  const BODY = 'M6 88 H234 V150 H215 V140 C215 126 205 118 190 118 C175 118 165 126 165 140 V150 H145 V140 C145 126 135 118 120 118 C105 118 95 126 95 140 V150 H75 V140 C75 126 65 118 50 118 C35 118 25 126 25 140 V150 H6 Z';
  draw('die Brücke', picture(
    pencil(rect(6, 132, 228, 44, { fill: P.sky }), path('M6 176 V160 C30 156 50 158 70 166 C90 174 110 176 130 176 Z M234 176 V156 C210 156 194 162 180 170 C172 174 166 176 160 176 Z', { fill: P.leaf })),
    pen(path(BODY, { fill: 'paper' }), path('M6 176 V160 C30 156 50 158 70 166 C90 174 110 176 130 176 M234 156 C210 156 194 162 180 170 C172 174 166 176 160 176', { 'stroke-width': 2 }),
      path('M40 158 H60 M110 158 H130 M176 156 H200 M30 166 H46', { 'stroke-width': 1.3 })),
    pencil(path(BODY, { fill: P.camel })),
    pen(path(BODY), path('M6 98 H234', { 'stroke-width': 1.8 }), path('M6 110 H234', { 'stroke-width': 1.3 }),
      path('M30 98 V88 M60 98 V88 M90 98 V88 M120 98 V88 M150 98 V88 M180 98 V88 M210 98 V88 M16 110 V98 M46 110 V98 M76 110 V98 M106 110 V98 M136 110 V98 M166 110 V98 M196 110 V98 M226 110 V98', { 'stroke-width': 1.3 }),
      path('M80 128 H90 M150 128 H160 M10 128 H20 M220 128 H230 M80 140 H90 M150 140 H160', { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// Travel by land and air.

{
  // The airport: the terminal with its glass front, the control tower, a plane waiting
  // on the apron.
  const TERM = 'M8 96 C50 82 110 82 152 96 V150 H8 Z';
  const PLANE = 'M30 154 C30 148 36 144 46 144 H172 C186 144 198 148 204 154 C198 160 186 164 172 164 H46 C36 164 30 160 30 154 Z';
  draw('der Flughafen', picture(
    pencil(path('M14 108 H146 V146 H14 Z M162 56 H196 L192 38 H166 Z', { fill: P.sky }), rect(6, 150, 228, 26, { fill: P.graphite })),
    pen(path(TERM, { fill: 'paper' }), path('M14 108 H146 V146 H14 Z M162 56 H196 L192 38 H166 Z'),
      path('M36 108 V146 M58 108 V146 M80 108 V146 M102 108 V146 M124 108 V146', { 'stroke-width': 1.3 }), path('M168 150 L172 56 M186 56 L190 150', { 'stroke-width': 2.6 }),
      path('M166 38 H192 L188 32 H170 Z', { fill: 'paper', 'stroke-width': 2 }), path('M179 32 V18', { 'stroke-width': 2 }),
      path('M30 166 H60 M90 170 H120 M150 166 H180', { 'stroke-width': 1.3 }),
      path('M54 144 L40 116 H52 L76 144 Z M106 156 L130 174 H140 L126 156 Z', { fill: 'paper' }), path(PLANE, { fill: 'paper' }),
      path(Array.from({ length: 10 }, (_, k) => d`M${70 + 10 * k} 151 h4`).join(' '), { 'stroke-width': 2.2 }), path('M186 150 C190 148 196 150 198 152', { 'stroke-width': 1.8 }),
      path('M110 164 V170 M170 164 V170', { 'stroke-width': 2 }), circle(110, 172, 3, { fill: 'paper', 'stroke-width': 1.6 }), circle(170, 172, 3, { fill: 'paper', 'stroke-width': 1.6 })),
  ));
}

{
  // The stop: a glass shelter with its bench, the pole with the round sign that shows a
  // bus, the timetable below it.
  const GLASS = 'M70 60 H200 V150 H70 Z';
  draw('die Haltestelle', picture(
    pencil(path(GLASS, { fill: P.sky }), circle(36, 40, 16, { fill: P.ochre }), path('M100 128 H180 V136 H100 Z', { fill: P.camel })),
    pen(path('M62 52 H208 V60 H62 Z', { fill: 'paper' }), path(GLASS), path('M70 150 V176 M200 150 V176 M135 60 V150', { 'stroke-width': 2 }),
      path('M100 128 H180 V136 H100 Z'), path('M108 136 V156 M172 136 V156', { 'stroke-width': 2.2 }),
      path('M36 176 V56'), circle(36, 40, 16), circle(36, 40, 10, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M30 42 V36 C30 34 31 33 33 33 H39 C41 33 42 34 42 36 V42 Z', { fill: 'paper', 'stroke-width': 1.6 }), path('M30 38 H42', { 'stroke-width': 1.3 }),
      path('M26 88 H46 V118 H26 Z', { fill: 'paper', 'stroke-width': 2 }), path('M30 96 H42 M30 102 H42 M30 108 H38', { 'stroke-width': 1.3 }),
      path('M6 176 H234', { 'stroke-width': 2 }), path('M6 184 H234', { 'stroke-width': 1.3 })),
  ));
}

{
  // The platform: a traveller waiting with a suitcase behind the yellow line, the edge
  // running away under the canopy, the track below it and a train coming in. Without
  // anyone waiting it was named a train station, which is der Bahnhof.
  const who = { skin: P.skin2, hair: 'short' as const, top: P.sky };
  const f = person(62, who, { right: [[78, 96], [84, 124]], left: [[48, 94], [46, 120]], hands: { right: true } });
  const LINE = 'M118 190 H128 L169 80 H167 Z';
  draw('der Bahnsteig', picture(
    pencil(path(LINE, { fill: P.ochre }), path('M171 106 H199 V96 C199 91 193 88 185 88 C177 88 171 91 171 96 Z', { fill: P.sky })),
    pen(path(LINE, { 'stroke-width': 1.3 }), path('M134 190 L171 80 M144 190 L172.5 82 L171 80', { 'stroke-width': 2 }),
      path('M160 190 L175 84 M228 190 L181 84', { 'stroke-width': 2.2 }), path('M158 178 H224 M161 158 H214 M164 140 H205 M166 126 H198 M168 114 H193 M170 104 H189', { 'stroke-width': 1.3 }),
      path('M6 8 L170 64', { 'stroke-width': 2.6 }), path('M106 176 V42 M128 130 V50 M146 112 V56 M158 98 V60', { 'stroke-width': 2.2 }),
      path('M128 50 V54', { 'stroke-width': 1.6 }), circle(128, 62, 8, { fill: 'paper', 'stroke-width': 2 }), path(ticks(128, 62, 8), { 'stroke-width': 1.3 }),
      path('M164 128 V100 C164 92 172 88 185 88 C198 88 206 92 206 100 V128 Z', { fill: 'paper' }), path('M171 106 H199 V96 C199 91 193 88 185 88 C177 88 171 91 171 96 Z', { 'stroke-width': 1.8 }),
      circle(172, 120, 2.6, { fill: 'paper', 'stroke-width': 1.6 }), circle(198, 120, 2.6, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M6 176 H104', { 'stroke-width': 1.6 })),
    ...[pen(f.back), pencil(f.fill), pen(f.front)],
    pen(path(roundRect(78, 124, 22, 34, 3), { fill: 'paper' }), path('M84 124 V118 H94 V124', { 'stroke-width': 2 }), path('M78 136 H100', { 'stroke-width': 1.3 }),
      circle(82, 160, 2.4, { fill: 'paper', 'stroke-width': 1.6 }), circle(96, 160, 2.4, { fill: 'paper', 'stroke-width': 1.6 })),
  ));
}

{
  // The signpost: three arrow boards on a wooden post.
  const BOARDS = 'M126 36 H194 L206 46 L194 56 H126 Z M114 66 H46 L34 76 L46 86 H114 Z M126 96 H182 L194 106 L182 116 H126 Z';
  draw('das Schild', picture(
    pencil(shadow(120, 30), path('M114 176 V30 H126 V176 Z', { fill: P.brown }), path(BOARDS, { fill: P.camel })),
    pen(path('M114 176 V30 H126 V176 Z'), path('M112 30 L120 22 L128 30 Z', { fill: 'paper', 'stroke-width': 2 }), path(BOARDS),
      circle(132, 46, 1.6, { 'stroke-width': 1.6 }), circle(108, 76, 1.6, { 'stroke-width': 1.6 }), circle(132, 106, 1.6, { 'stroke-width': 1.6 }),
      path('M117 140 V170 M123 120 V150', { 'stroke-width': 1.3 }), path('M100 176 L104 168 M108 176 V166 M134 176 L136 166 M142 176 L140 168', { 'stroke-width': 1.6 })),
  ));
}

{
  // An office: a desk with a computer, the swivel chair, a filing cabinet with a plant
  // on it, the window.
  draw('das Büro', picture(
    pencil(path('M24 26 H88 V86 H24 Z M118 70 H170 V104 H118 Z', { fill: P.sky }), path('M176 112 H220 V176 H176 Z M114 118 C114 110 136 110 136 118 L134 146 H116 Z', { fill: P.graphite }), path('M186 96 C180 84 184 72 192 70 C196 80 200 84 198 96 M198 96 C200 82 210 78 216 80 C214 90 208 96 198 96 Z', { fill: P.leaf })),
    pen(path('M24 26 H88 V86 H24 Z M56 26 V86 M24 56 H88', { 'stroke-width': 2 }), path('M18 92 H94', { 'stroke-width': 3 }),
      path('M10 112 H174 V118 H10 Z', { fill: 'paper' }), path('M20 118 V176 M164 118 V176', { 'stroke-width': 2.6 }),
      path('M114 70 H174 V108 H114 Z', { 'stroke-width': 2.4 }), path('M118 70 H170 V104 H118 Z', { 'stroke-width': 1.3 }), path('M140 108 V112 M130 112 H158', { 'stroke-width': 2.2 }),
      path('M60 108 H104 L106 112 H58 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M176 112 H220 V176 H176 Z M176 133 H220 M176 154 H220', { 'stroke-width': 2 }), path('M194 122 H202 M194 143 H202 M194 164 H202', { 'stroke-width': 2.2 }),
      path('M186 96 C180 84 184 72 192 70 C196 80 200 84 198 96 M198 96 C200 82 210 78 216 80 C214 90 208 96 198 96 Z', { 'stroke-width': 1.8 }), path('M184 96 H204 L202 112 H186 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M114 118 C114 110 136 110 136 118 L134 146 H116 Z', { fill: 'paper' }), path('M110 148 H140 V154 H110 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M125 154 V166 M110 172 L125 166 L140 172', { 'stroke-width': 2.2 }), circle(110, 174, 2.6, { fill: 'paper', 'stroke-width': 1.6 }), circle(140, 174, 2.6, { fill: 'paper', 'stroke-width': 1.6 }),
      ground(6, 234)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A post office is told by its sign, and the post (mail) by letters, which are der Brief.', 'die Post');
skip('DOUBT', 'The station of der Bahnhof; which station is the main one is not in the picture.', 'der Hauptbahnhof');
skip('DOUBT', 'The square of der Platz; which building is the town hall is not in the picture.', 'der Rathausplatz');
skip('TEXT', 'An entrance and an exit are told apart by the words on their signs.', 'der Eingang', 'der Ausgang');
skip('TEXT', 'Information is shown by its letter, i.', 'die Auskunft');
skip('DOUBT', 'A travel agency is a shop told by its posters\' words.', 'das Reisebüro');
skip('ABSTRACT', 'Not a thing to draw.', 'der Ort', 'die Richtung', 'die Strecke');
skip('TEXT', 'A compass point needs its letter.', 'der Westen');
skip('RELATION', 'A direction of travel, not a thing: straight on, and back.', 'geradeaus', 'zurück');

// Home 1: the house, its rooms and its furniture (field "Home", with "Furniture"). Each
// piece stands alone on the floor line, empty of people, so that the thing is the
// subject. Where a kind is its own card (die Haustür, das Bücherregal, die Badewanne),
// the general word avoids looking like that kind.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A1');
export const { drawings, skips, notes } = c;
const { draw, skip } = c;

/** Short ink strokes [x, y, dx, dy]. */
const ticks = (pts: [number, number, number, number][], w = 1.6) => path(pts.map(([x, y, dx, dy]) => d`M${x} ${y} L${x + dx} ${y + dy}`).join(' '), { 'stroke-width': w });
/** Knobs: small paper circles. */
const knobs = (pts: Pt[], r = 2.6) => pts.map(([x, y]) => circle(x, y, r, { fill: 'paper', 'stroke-width': 1.8 })).join('');

// ====================================================================================
// The house and its rooms.

{
  // A house with a pitched roof, seen from the gable end: two windows, a door, an attic
  // window, the chimney behind.
  const ROOF = 'M46 110 L120 42 L194 110 L180 114 L120 60 L60 114 Z';
  const WALL = 'M64 172 L64 104 L120 56 L176 104 L176 172 Z';
  const win = (x: number) => rect(x, 116, 26, 26, { fill: P.sky });
  draw('das Haus', picture(
    pencil(rect(146, 46, 16, 40, { fill: P.brick })),
    pen(rect(146, 46, 16, 40), rect(143, 42, 22, 6, { rx: 1, fill: 'paper' }), path(WALL, { fill: 'paper' }), path(ROOF, { fill: 'paper' })),
    pencil(path(ROOF, { fill: P.brick }), win(78), win(136), circle(120, 88, 9, { fill: P.sky }), rect(109, 130, 22, 42, { fill: P.brown })),
    pen(path(WALL), path(ROOF), rect(78, 116, 26, 26), rect(136, 116, 26, 26), circle(120, 88, 9), rect(109, 130, 22, 42),
      path('M91 116 V142 M78 129 H104 M149 116 V142 M136 129 H162 M120 79 V97 M111 88 H129', { 'stroke-width': 1.8 }),
      circle(126, 152, 1.8, { 'stroke-width': 1.6 }), path('M70 98 L120 52 M170 98 L120 52', { 'stroke-width': 1.3 }), ground(30, 210)),
  ));
}

{
  // A room, empty, from its open side: the window in the far wall, a door in the right
  // one, the floorboards running towards us.
  const BACK = 'M66 46 L174 46 L174 122 L66 122 Z';
  const FLOOR = 'M66 122 L174 122 L222 180 L18 180 Z';
  const DOOR = 'M182 58 L202 50 L202 156 L182 132 Z';
  draw('das Zimmer', picture(
    pencil(path(FLOOR, { fill: P.camel }), rect(98, 62, 44, 36, { fill: P.sky }), path(DOOR, { fill: P.brown })),
    pen(path(BACK), path(FLOOR), path('M66 46 L22 8 M174 46 L218 8 M66 122 L18 180 M174 122 L222 180'),
      path('M88 122 L39 180 M110 122 L95 180 M130 122 L145 180 M152 122 L201 180', { 'stroke-width': 1.3 }),
      rect(98, 62, 44, 36), path('M120 62 V98 M98 80 H142', { 'stroke-width': 1.8 }), path('M94 100 H146', { 'stroke-width': 2.2 }),
      path(DOOR), circle(197, 104, 2, { 'stroke-width': 1.6 })),
  ));
}

{
  // The bathroom: a tiled wall, the bathtub with a towel over its side, the basin and
  // the mirror over it.
  const TUB = 'M26 112 L144 112 L138 160 C136 166 130 168 124 168 L46 168 C40 168 34 166 32 160 Z';
  const BASIN = 'M152 108 H206 C206 122 194 128 179 128 C164 128 152 122 152 108 Z';
  const PED = 'M171 128 L169 172 H189 L187 128 Z';
  const TOWEL = 'M94 106 C100 104 114 104 120 106 L122 144 L116 140 L110 145 L104 140 L98 145 L92 141 Z';
  const tiles = [38, 54, 70, 86, 102, 118, 134].map((x) => d`M${x} 44 V112`).join(' ') + ' M22 60 H218 M22 76 H218 M22 92 H218';
  draw('das Bad', picture(
    pencil(rect(22, 44, 196, 80, { fill: P.sky }), shadow(86, 64, 172), shadow(179, 24, 174)),
    pen(rect(22, 44, 196, 80), path(tiles, { 'stroke-width': 1.3 }), ellipse(179, 70, 18, 22, { fill: 'paper' }),
      path('M170 62 L182 52 M174 76 L190 62', { 'stroke-width': 1.6 }), path('M179 108 V98 C179 95 183 94 186 96', { 'stroke-width': 2.2 }),
      path(TUB, { fill: 'paper' }), rect(22, 106, 126, 8, { rx: 3, fill: 'paper' }), path('M44 168 L42 176 M126 168 L128 176', { 'stroke-width': 3 }),
      path('M34 106 V94 C34 90 37 88 41 88 H50 V94', { 'stroke-width': 2.2 }), path(BASIN, { fill: 'paper' }), path(PED, { fill: 'paper' })),
    pencil(path(TOWEL, { fill: P.coral })),
    pen(path(TOWEL), path('M95 132 H121', { 'stroke-width': 1.3 })),
  ));
}

{
  // A garden: a tree, a lawn, a bed of tulips with the spade left in it, a bush. Round 1
  // ran a picket fence across the whole picture and the tester named the fence; the
  // garden is now only what grows in it.
  const LAWN = 'M14 140 C60 134 180 134 226 140 L226 178 L14 178 Z';
  const CROWN = 'M22 70 C12 48 32 24 54 30 C62 12 94 14 98 34 C114 38 114 62 100 70 C92 86 36 86 22 70 Z';
  const BUSH = 'M182 142 C174 124 188 106 204 112 C218 102 232 120 226 136 C228 142 224 146 218 146 L188 146 C184 146 182 144 182 142 Z';
  const BED = 'M84 158 C96 142 174 142 186 158 Z';
  const TULIPS: Pt[] = [[100, 118], [120, 110], [140, 120], [160, 108]];
  const head = ([x, y]: Pt) => d`M${x - 7} ${y - 12} L${x - 3} ${y - 7} L${x} ${y - 13} L${x + 3} ${y - 7} L${x + 7} ${y - 12} C${x + 8} ${y - 2} ${x + 5} ${y + 2} ${x} ${y + 2} C${x - 5} ${y + 2} ${x - 8} ${y - 2} ${x - 7} ${y - 12} Z`;
  draw('der Garten', picture(
    pencil(rect(50, 76, 10, 62, { fill: P.brown })),
    pen(path('M50 76 V138 M60 76 V138 M50 138 L46 141 M60 138 L64 141'), path(CROWN, { fill: 'paper' })),
    pencil(path(CROWN, { fill: P.leaf }), path(LAWN, { fill: P.leaf }), path(BUSH, { fill: P.leaf })),
    pen(path(CROWN), path('M55 80 L46 66 M56 78 L68 62 M62 70 L72 68', { 'stroke-width': 1.6 }), path('M14 140 C60 134 180 134 226 140', { 'stroke-width': 1.8 }),
      path(BUSH),
      path(BED, { fill: 'paper' })),
    pencil(path(BED, { fill: P.brown }), ...TULIPS.map((t) => path(head(t), { fill: P.coral }))),
    pen(path(BED), ...TULIPS.map((t) => path(head(t))),
      path(TULIPS.map(([x, y]) => d`M${x} ${y + 2} V${y + 36} M${x} ${y + 28} C${x - 8} ${y + 22} ${x - 10} ${y + 16} ${x - 8} ${y + 12}`).join(' '), { 'stroke-width': 1.8 }),
      path('M88 152 L80 110 M74 110 H86', { 'stroke-width': 3 }), path('M82 152 L94 152 L92 168 L84 168 Z', { fill: 'paper' }),
      ticks([[24, 160, 2, -5], [44, 168, 2, -5], [72, 170, 2, -5], [120, 170, 2, -5], [200, 166, 2, -5], [214, 158, 2, -5]], 1.4)),
  ));
}

{
  // A balcony: the slab and its railing outside a French door, flower boxes hung on it.
  const box = (x: number) => d`M${x} 84 H${x + 48} L${x + 44} 100 H${x + 4} Z`;
  const bloom = (x: number) => d`M${x} 86 C${x - 4} 74 ${x + 6} 66 ${x + 12} 74 C${x + 16} 64 ${x + 30} 66 ${x + 30} 76 C${x + 40} 70 ${x + 50} 78 ${x + 46} 86 Z`;
  const flowers: Pt[] = [[52, 74], [66, 70], [82, 76], [158, 72], [172, 76], [186, 70]];
  const bars = [46, 58, 70, 82, 94, 106, 118, 130, 142, 154, 166, 178, 190].map((x) => d`M${x} 104 V136`).join(' ');
  draw('der Balkon', picture(
    pencil(rect(92, 30, 56, 98, { fill: P.sky }), path(bloom(44) + bloom(150), { fill: P.leaf })),
    pen(rect(88, 26, 64, 110), rect(92, 30, 56, 98), path('M120 30 V128 M92 78 H148', { 'stroke-width': 1.8 }),
      path(bloom(44)), path(bloom(150)), path('M26 26 V176 M214 26 V176', { 'stroke-width': 1.6 })),
    pen(rect(34, 136, 172, 10, { fill: 'paper' }), path('M40 146 L48 154 H192 L200 146', { 'stroke-width': 1.8 }),
      path(bars, { 'stroke-width': 2.2 }), rect(34, 98, 172, 6, { rx: 2, fill: 'paper' }), path(box(40) + box(152), { fill: 'paper' })),
    pencil(...flowers.map(([x, y]) => circle(x, y, 5.5, { fill: P.coral }))),
    pen(...flowers.map(([x, y]) => circle(x, y, 5.5, { 'stroke-width': 1.8 }))),
  ));
}

{
  // The stairs, from the side: six steps, the handrail on its posts.
  const xs = [34, 60, 86, 112, 138, 164];
  const STEPS = 'M34 176 ' + xs.map((x, i) => d`L${x} ${156 - i * 20} L${x + 26} ${156 - i * 20}`).join(' ') + ' L206 56 L206 176 Z';
  draw('die Treppe', picture(
    pencil(...xs.map((x, i) => rect(x, 156 - i * 20, x === 164 ? 42 : 26, 6, { fill: P.camel }))),
    pen(path(STEPS), path(xs.map((x, i) => d`M${x + 6} ${156 - i * 20} V${116 - i * 20}`).join(' ') + ' M200 56 V16', { 'stroke-width': 2.2 }),
      path('M36 116 L166 -14'.replace('-14', '16') + ' L202 16', { 'stroke-width': 3 }), ground(22, 220)),
  ));
}

{
  // The lift: its closed doors in their frame, the call buttons, the light over it.
  const up = (x: number, y: number) => d`M${x - 4} ${y + 3} L${x} ${y - 3} L${x + 4} ${y + 3} Z`;
  const dn = (x: number, y: number) => d`M${x - 4} ${y - 3} L${x} ${y + 3} L${x + 4} ${y - 3} Z`;
  draw('der Aufzug', picture(
    pencil(rect(70, 38, 100, 138, { fill: P.graphite }), path(up(120, 20) + up(199, 104), { fill: P.ochre })),
    pen(rect(58, 28, 124, 148), rect(68, 36, 104, 140), path('M120 36 V176', { 'stroke-width': 1.8 }),
      path('M108 60 V150 M132 60 V150', { 'stroke-width': 1.3 }),
      rect(104, 12, 32, 14, { rx: 3 }), path(up(120, 20)), rect(190, 88, 18, 44, { rx: 3 }),
      circle(199, 104, 6), path(up(199, 104), { 'stroke-width': 1.6 }), circle(199, 120, 6), path(dn(199, 120), { 'stroke-width': 1.6 }), ground(40, 200)),
  ));
}

{
  // A door: panelled, the handle and its plate, closed in its frame.
  const panels = 'M94 46 H116 V96 H94 Z M124 46 H146 V96 H124 Z M94 108 H116 V160 H94 Z M124 108 H146 V160 H124 Z';
  draw('die Tür', picture(
    pencil(rect(84, 34, 72, 140, { fill: P.brown }), shadow(120, 44, 177)),
    pen(rect(76, 26, 88, 150), rect(84, 34, 72, 142), path(panels, { 'stroke-width': 1.6 }),
      rect(141, 96, 8, 22, { rx: 3, fill: 'paper' }), path('M145 102 H158', { 'stroke-width': 3 }), circle(145, 113, 1.4, { 'stroke-width': 1.3 }),
      ground(50, 190)),
  ));
}

{
  // A table, three-quarter view: the top, its edge, four legs.
  const TOP = 'M40 92 L172 92 L204 120 L72 120 Z';
  const EDGE = 'M72 120 L204 120 L204 128 L72 128 Z M40 92 L72 120 L72 128 L40 100 Z';
  const LEGS = 'M74 128 H81 V176 H74 Z M195 128 H202 V176 H195 Z M42 100 H48 V150 H42 Z M166 120 H172 V150 H166 Z';
  draw('der Tisch', picture(
    pencil(path('M48 150 L172 150 L206 176 L76 176 Z', { fill: P.graphite }), path(TOP + ' ' + EDGE + ' ' + LEGS, { fill: P.camel })),
    pen(path(LEGS), path(EDGE, { fill: 'paper' }), path(TOP, { fill: 'paper' })),
    pencil(path(TOP, { fill: P.camel }), path(EDGE, { fill: P.camel })),
    pen(path(TOP), path(EDGE), path('M60 100 L160 100', { 'stroke-width': 1.3 })),
  ));
}

{
  // A desk: drawers under one side, the lamp, papers and a pot of pencils on top.
  const SHADE = 'M86 44 L106 36 L114 58 L94 64 Z';
  draw('der Schreibtisch', picture(
    pencil(rect(22, 100, 196, 10, { fill: P.camel }), rect(28, 110, 10, 66, { fill: P.camel }), rect(146, 110, 66, 66, { fill: P.camel }),
      path(SHADE, { fill: P.graphite }), ellipse(54, 97, 14, 4, { fill: P.graphite }), path('M172 74 H192 L190 98 H174 Z', { fill: P.coral })),
    pen(rect(22, 100, 196, 10, { rx: 1.5 }), rect(28, 110, 10, 66), rect(146, 110, 66, 66),
      path('M150 114 H208 V132 H150 Z M150 136 H208 V154 H150 Z M150 158 H208 V172 H150 Z', { 'stroke-width': 1.6 }),
      knobs([[179, 123], [179, 145], [179, 165]]),
      ellipse(54, 97, 14, 4), path('M54 94 L64 62 L94 50', { 'stroke-width': 3 }), circle(64, 62, 3, { fill: 'paper' }), path(SHADE),
      path('M96 100 L112 92 L150 92 L134 100 M100 98 L114 91', { 'stroke-width': 1.6 }),
      path('M172 74 H192 L190 98 H174 Z'), path('M176 74 L172 54 M182 74 L184 50 M188 74 L194 56', { 'stroke-width': 2.2 })),
  ));
}

{
  // A bed made up and empty: the pillow, the duvet turned back.
  const HEAD = 'M28 176 L28 84 C28 76 34 72 40 72 C46 72 52 76 52 84 L52 176 Z';
  const FOOT = 'M190 176 L190 114 C190 108 194 106 199 106 C204 106 208 108 208 114 L208 176 Z';
  const DUVET = 'M100 116 C100 110 106 108 112 108 L186 108 C192 108 194 114 194 120 L194 152 C170 154 124 154 100 152 Z';
  draw('das Bett', picture(
    pencil(path(HEAD, { fill: P.brown }), path(FOOT, { fill: P.brown }), rect(52, 140, 138, 12, { fill: P.brown })),
    pen(path(HEAD), path(FOOT), rect(52, 140, 138, 12), path(roundRect(52, 124, 138, 16, 4), { fill: 'paper' }),
      path('M56 122 C54 108 64 104 80 104 C96 104 104 108 102 122 Z', { fill: 'paper' }), path(DUVET, { fill: 'paper' }), ground(14, 224)),
    pencil(path(DUVET, { fill: P.sky })),
    pen(path(DUVET), path('M100 116 L120 116 L118 152', { 'stroke-width': 1.8 }), path('M140 112 V150 M168 112 V150', { 'stroke-width': 1.3 })),
  ));
}

{
  // A mattress lying on the floor: its quilted top, the border round its sides.
  const TOP = 'M28 122 L146 98 L214 120 L96 146 Z';
  const L = 'M28 122 L96 146 L96 166 L28 142 Z'; const R = 'M96 146 L214 120 L214 140 L96 166 Z';
  const at = (u: number, v: number): Pt => [28 + 118 * u + 68 * v, 122 - 24 * u + 24 * v];
  const tufts = [0.2, 0.4, 0.6, 0.8].flatMap((u) => [0.25, 0.5, 0.75].map((v) => at(u, v)));
  draw('die Matratze', picture(
    pencil(shadow(122, 96, 170), path(L, { fill: P.sky }), path(R, { fill: P.sky })),
    pen(path(TOP), path(L), path(R), path('M30 128 L96 152 L214 126', { 'stroke-width': 1.3 }),
      ticks(tufts.map(([x, y]) => [x - 2, y, 4, 0] as [number, number, number, number]), 1.8)),
  ));
}

{
  // A sofa for three: the back, two seat cushions, rolled arms, a cushion in the corner.
  const BACK = 'M46 66 C46 58 52 54 60 54 L180 54 C188 54 194 58 194 66 L194 110 L46 110 Z';
  const ARML = 'M22 98 C22 88 28 84 36 84 C44 84 50 88 50 98 L50 152 L22 152 Z';
  const ARMR = 'M190 98 C190 88 196 84 204 84 C212 84 218 88 218 98 L218 152 L190 152 Z';
  const SEAT = roundRect(50, 104, 70, 22, 6) + ' ' + roundRect(120, 104, 70, 22, 6);
  const BASE = 'M50 126 H190 V152 H50 Z';
  const PILLOW = 'M150 82 C160 74 176 78 178 88 C178 98 166 106 156 102 C146 98 144 88 150 82 Z';
  draw('das Sofa', picture(
    pencil(shadow(120, 100, 170), path(BACK, { fill: P.coral })),
    pen(path(BACK), path('M120 58 V104', { 'stroke-width': 1.6 }), path(PILLOW, { fill: 'paper' })),
    pencil(path(PILLOW, { fill: P.sky })),
    pen(path(PILLOW), path(SEAT + ' ' + BASE, { fill: 'paper' }), path(ARML + ' ' + ARMR, { fill: 'paper' })),
    pencil(path(SEAT + ' ' + BASE, { fill: P.coral }), path(ARML + ' ' + ARMR, { fill: P.coral })),
    pen(path(SEAT), path(BASE), path(ARML), path(ARMR), path('M30 152 L28 164 M210 152 L212 164 M58 152 L56 162 M182 152 L184 162', { 'stroke-width': 3 })),
  ));
}

{
  // A cupboard: two doors, a cornice, the knobs.
  draw('der Schrank', picture(
    pencil(shadow(120, 62, 176), rect(68, 34, 104, 136, { fill: P.camel }), rect(62, 26, 116, 10, { fill: P.camel })),
    pen(rect(68, 34, 104, 136), rect(62, 26, 116, 10, { rx: 2 }), path('M120 34 V170', { 'stroke-width': 1.8 }),
      path('M78 44 H112 V160 H78 Z M128 44 H162 V160 H128 Z', { 'stroke-width': 1.6 }), knobs([[114, 102], [126, 102]]),
      path('M72 170 V176 M168 170 V176', { 'stroke-width': 3 })),
  ));
}

{
  // The wardrobe, open: a shirt and a dress on hangers, shoes beneath.
  const SHIRT = 'M84 60 L92 56 L104 56 L112 60 L118 80 L111 82 L110 120 L86 120 L85 82 L78 80 Z';
  const DRESS = 'M132 60 L150 60 L152 74 L166 126 L116 126 L130 74 Z';
  draw('der Kleiderschrank', picture(
    pencil(path('M70 28 H170 V172 H70 Z M70 28 L38 40 L38 164 L70 172 Z M170 28 L202 40 L202 164 L170 172 Z', { fill: P.brown })),
    pen(path('M70 28 L38 40 L38 164 L70 172 M170 28 L202 40 L202 164 L170 172'), rect(70, 28, 100, 144), rect(76, 34, 88, 132, { fill: 'paper' }),
      path('M76 50 H164', { 'stroke-width': 2.2 }), path('M98 50 V56 M141 50 V60', { 'stroke-width': 1.6 }), path(SHIRT, { fill: 'paper' }), path(DRESS, { fill: 'paper' })),
    pencil(path(SHIRT, { fill: P.sky }), path(DRESS, { fill: P.coral })),
    pen(path(SHIRT), path(DRESS), path('M92 56 L98 66 L104 56 M98 66 V118', { 'stroke-width': 1.6 }),
      path('M90 162 C90 154 100 152 104 158 L108 162 Z M124 162 C124 154 134 152 138 158 L142 162 Z', { 'stroke-width': 1.8 })),
  ));
}

{
  // A chest of drawers, a plant in a vase on top.
  const VASE = 'M74 80 C66 70 68 60 76 56 L92 56 C100 60 102 70 94 80 Z';
  const LEAVES = 'M84 56 C70 40 62 32 64 22 C74 26 82 36 84 56 Z M84 56 C88 38 96 28 106 26 C106 38 96 48 84 56 Z M84 56 C80 44 82 30 86 20 C92 30 90 44 84 56 Z';
  draw('die Kommode', picture(
    pencil(shadow(120, 66, 176), rect(54, 80, 132, 8, { fill: P.ochre }), rect(60, 88, 120, 82, { fill: P.ochre }), path(LEAVES, { fill: P.leaf })),
    pen(path(LEAVES), path(VASE, { fill: 'paper' }), rect(54, 80, 132, 8, { rx: 2 }), rect(60, 88, 120, 82),
      path('M68 96 H172 V116 H68 Z M68 120 H172 V140 H68 Z M68 144 H172 V164 H68 Z', { 'stroke-width': 1.6 }),
      knobs([[96, 106], [144, 106], [96, 130], [144, 130], [96, 154], [144, 154]]), path('M64 170 V176 M176 170 V176', { 'stroke-width': 3 })),
  ));
}

{
  // A shelving unit: a plant on top, boxes, a vase and a basket. No books, which would
  // make it das Bücherregal.
  const POT = 'M66 66 L70 50 H94 L98 66 Z';
  const PLANT = 'M82 50 C70 36 62 28 64 18 C74 22 80 32 82 50 Z M82 50 C86 34 94 26 104 24 C104 36 94 44 82 50 Z';
  const BOXES = 'M60 110 H104 V84 H60 Z M110 110 H150 V90 H110 Z';
  const BASKET = 'M126 154 L130 130 H176 L180 154 Z';
  draw('das Regal', picture(
    pencil(rect(46, 26, 8, 150, { fill: P.camel }), rect(186, 26, 8, 150, { fill: P.camel }),
      path('M54 66 H186 V72 H54 Z M54 110 H186 V116 H54 Z M54 154 H186 V160 H54 Z', { fill: P.camel }),
      path(POT + ' ' + BOXES, { fill: P.coral }), path(PLANT, { fill: P.leaf })),
    pen(rect(46, 26, 8, 150), rect(186, 26, 8, 150), path('M54 66 H186 V72 H54 Z M54 110 H186 V116 H54 Z M54 154 H186 V160 H54 Z'),
      path(POT), path(PLANT), path(BOXES), path('M76 92 H88 M124 96 H136', { 'stroke-width': 2.2 }),
      path('M150 66 C140 56 142 40 150 34 H162 C170 40 172 56 162 66 Z', { fill: 'paper' }),
      path('M64 154 C62 142 66 134 72 134 C78 134 82 142 80 154 Z M90 154 C88 140 92 130 98 130 C104 130 108 140 106 154 Z', { fill: 'paper' }),
      path(BASKET, { fill: 'paper' }), path('M128 142 H178 M142 130 L140 154 M158 130 L158 154', { 'stroke-width': 1.3 })),
  ));
}

{
  // A table lamp, lit: the drum shade, the round base, the light round it.
  const SHADE = 'M88 46 L152 46 L170 100 L70 100 Z';
  const BASE = 'M106 104 C94 112 94 140 106 150 L134 150 C146 140 146 112 134 104 Z';
  draw('die Lampe', picture(
    pencil(ellipse(120, 101, 46, 5, { fill: P.ochre }), path(BASE, { fill: P.sky }), path(SHADE, { fill: P.coral })),
    pen(path(BASE), rect(100, 150, 40, 8, { rx: 2 }), path('M120 100 V104', { 'stroke-width': 3 }), path(SHADE),
      path('M58 70 L42 64 M182 70 L198 64 M62 94 L46 100 M178 94 L194 100 M120 32 V20 M92 36 L84 26 M148 36 L156 26', { 'stroke-width': 1.8 }),
      gleam2()),
  ));
  function gleam2() { return path('M112 116 C106 122 106 134 110 140', { 'stroke-width': 1.6 }); }
}

{
  // An oval mirror in a wooden frame, hung on its cord; light across the glass.
  draw('der Spiegel', picture(
    pencil(ellipse(120, 96, 54, 70, { fill: P.brown })),
    pen(ellipse(120, 96, 54, 70), ellipse(120, 96, 44, 60, { fill: 'paper' }), path('M86 42 L120 14 L154 42', { 'stroke-width': 1.6 }), circle(120, 14, 2.4, { fill: 'paper' })),
    pencil(ellipse(120, 96, 44, 60, { fill: P.sky })),
    pen(ellipse(120, 96, 44, 60), path('M88 82 L118 50 L126 54 L96 88 Z M100 116 L140 74 L145 79 L105 121 Z', { fill: 'paper', stroke: 'none' })),
  ));
}

{
  // A rug on the floor: field, border, a medallion in the middle, fringes at the ends.
  const RUG = 'M54 96 L186 96 L218 152 L22 152 Z';
  const FIELD = 'M66 102 L174 102 L200 146 L40 146 Z';
  const MED = 'M120 108 L150 124 L120 140 L90 124 Z';
  const fr = (x0: number, y0: number, x1: number, y1: number, dx: number) =>
    [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = x0 + ((x1 - x0) * i) / 6; const y = y0 + ((y1 - y0) * i) / 6; return d`M${x} ${y} L${x + dx} ${y}`; }).join(' ');
  draw('der Teppich', picture(
    pencil(path(RUG, { fill: P.ochre }), path(FIELD, { fill: P.brick })),
    pen(path(RUG), path(FIELD, { fill: 'none', 'stroke-width': 1.8 }), path(MED, { fill: 'paper' }), path(fr(54, 96, 22, 152, -8) + ' ' + fr(186, 96, 218, 152, 8), { 'stroke-width': 1.6 })),
    pencil(path(MED, { fill: P.sky })),
    pen(path(MED), path('M120 116 L134 124 L120 132 L106 124 Z', { 'stroke-width': 1.6 })),
  ));
}

{
  // The television on its low sideboard, the screen dark.
  draw('der Fernseher', picture(
    pencil(rect(36, 34, 168, 100, { fill: P.graphite }), rect(28, 146, 184, 26, { fill: P.camel })),
    pen(rect(36, 34, 168, 100, { rx: 4 }), rect(42, 40, 156, 88, { 'stroke-width': 1.6 }),
      path('M54 52 L80 52 L58 74 Z', { fill: 'paper', stroke: 'none' }), path('M110 134 L106 146 M130 134 L134 146', { 'stroke-width': 3 }),
      rect(28, 146, 184, 26, { rx: 2 }), path('M120 146 V172', { 'stroke-width': 1.6 }), knobs([[112, 159], [128, 159]], 2.2),
      path('M36 172 V178 M204 172 V178', { 'stroke-width': 3 })),
  ));
}

{
  // A pinboard: cork in a frame, notes, a photo and a card held by pins.
  const NOTE = 'M54 52 H94 V86 H54 Z'; const PHOTO = 'M100 90 H142 V124 H100 Z'; const CARD = 'M152 56 H188 V104 H152 Z';
  const lines = 'M60 62 C66 60 72 64 78 62 M60 70 C68 68 76 72 86 70 M60 78 C64 76 70 80 76 78 M158 68 C166 66 172 70 180 68 M158 78 C164 76 170 80 176 78 M158 88 C164 86 172 90 182 88';
  draw('die Pinnwand', picture(
    pencil(rect(34, 32, 172, 122, { fill: P.brown }), rect(42, 40, 156, 106, { fill: P.camel })),
    pen(rect(34, 32, 172, 122, { rx: 2 }), rect(42, 40, 156, 106), path(NOTE + ' ' + PHOTO + ' ' + CARD + ' M58 112 H90 V136 H58 Z', { fill: 'paper' }),
      path(lines + ' M62 120 H86 M62 128 H80', { 'stroke-width': 1.3 }), path('M104 120 L116 104 L124 112 L130 106 L138 120', { 'stroke-width': 1.6 }), circle(132, 98, 3, { 'stroke-width': 1.3 })),
    pencil(...[[74, 52], [121, 90], [170, 56], [74, 112]].map(([x, y]) => circle(x, y, 4, { fill: P.coral }))),
    pen(...[[74, 52], [121, 90], [170, 56], [74, 112]].map(([x, y]) => circle(x, y, 4, { 'stroke-width': 1.8 }))),
  ));
}

{
  // A closed hardback lying at an angle, its ribbon out.
  const COVER = 'M40 110 L150 82 L206 106 L96 136 Z';
  const PAGES = 'M96 136 L206 106 L206 126 L96 156 Z'; const SPINE = 'M40 110 L96 136 L96 156 L40 130 Z';
  const RIBBON = 'M150 130 L155 129 L160 160 L155 155 L151 161 Z';
  draw('das Buch', picture(
    pencil(shadow(124, 84, 166), path(COVER + ' ' + SPINE, { fill: P.coral }), path(RIBBON, { fill: P.sky })),
    pen(path(PAGES, { fill: 'paper' }), path('M100 141 L204 112 M100 146 L204 117 M100 151 L204 122', { 'stroke-width': 1.3 }), path(COVER), path(SPINE), path(RIBBON),
      path('M52 112 L148 88 L192 106', { 'stroke-width': 1.3 }), path('M48 116 L48 132 M60 121 L60 137', { 'stroke-width': 1.3 })),
  ));
}

{
  // Firewood: six logs stacked, their cut ends towards us.
  const logs: Pt[] = [[84, 150], [120, 150], [156, 150], [102, 118], [138, 118], [120, 86]];
  draw('das Holz', picture(
    pencil(shadow(120, 70, 170), ...logs.map(([x, y]) => circle(x, y, 18, { fill: P.brown })), ...logs.map(([x, y]) => circle(x, y, 13.5, { fill: P.camel }))),
    pen(...logs.map(([x, y]) => circle(x, y, 18)), ...logs.map(([x, y]) => circle(x, y, 13.5, { 'stroke-width': 1.6 })),
      path(logs.map(([x, y]) => d`M${x - 7} ${y} C${x - 7} ${y - 9} ${x + 7} ${y - 9} ${x + 7} ${y} C${x + 7} ${y + 6} ${x - 3} ${y + 6} ${x - 3} ${y}`).join(' '), { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// Skipped, with the reason (docs/PICTOGRAMS.md, Part II, H7).

skip('DOUBT', 'A flat is drawn as a building, which is read as a house or a block of flats.', 'die Wohnung', 'das Apartment');
skip('DOUBT', 'A wall alone is read as die Mauer; a room wall only frames what hangs on it.', 'die Wand');
skip('DOUBT', 'A floor only carries what stands on it.', 'der Boden');
skip('ABSTRACT', 'Rent, a sublet, a household and tidiness are arrangements, not things.', 'die Miete', 'die Untermiete', 'der Haushalt', 'die Ordnung', 'mieten', 'vermieten');
skip('DOUBT', 'A hall of residence or a shared flat is read as a building or as a room.', 'das Wohnheim', 'die WG');
skip('DOUBT', 'Moving in and moving out are the same boxes at the same door.', 'einziehen', 'ausziehen');
skip('DOUBT', 'A caretaker is read as a workman; a resident or a tenant is anyone.', 'der Hausmeister', 'der Bewohner', 'der Mieter');
skip('DOUBT', 'A single or a double room is read as a bedroom.', 'das Einzelzimmer', 'das Doppelzimmer');
skip('NUMBER', 'A unit of area.', 'der Quadratmeter');
skip('DOUBT', 'A material is read as the thing made of it.', 'der Kunststoff', 'das Metall');
skip('DOUBT', 'Laying and standing a thing down differ in a rule, not in a picture a learner reads.', 'legen', 'stellen', 'einräumen');
skip('DOUBT', 'Shrunk clothes are read as small clothes.', 'einlaufen');
skip('DOUBT', 'A repair is read as the verb reparieren.', 'die Reparatur');
skip('DOUBT', 'Light is read as the lamp or the bulb that gives it.', 'das Licht');
skip('ABSTRACT', 'A view is what someone sees, not a thing.', 'der Blick');

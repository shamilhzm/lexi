// A2 food 2: drinks, the fruit's peel, grain and field, how one feels at table, the people
// who serve and cook, and the places food and drink are sold or drunk. Where A1 drew the
// near neighbour, the picture here is built to differ: cocoa has its cream and chocolate
// (coffee is a black cup), lemonade its jug and lemons, the waiter his waistcoat and long
// apron, the woman cook tosses a pan, the pastry chef pipes a tiered cake.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect,
  person, figure, layers3, hand, counter, shelf, steam, drop, gleam, tumbler, speed, warp, shoe,
  mapPath, place, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const thin = { 'stroke-width': 1.6 };
const lay = (dd: string, to: Pt, deg = 0, flip = false) => mapPath(dd, place(to, deg, flip));

// ====================================================================================
// Drinks.

{
  // Cocoa: a big round mug heaped with cream and dusted with cocoa, a bar of chocolate
  // leaning beside it with a square broken off.
  const MUG = 'M58 84 L60 148 C62 166 76 172 100 172 C124 172 138 166 140 148 L142 84 Z';
  const HANDLE = 'M141 100 C172 94 174 148 138 146 L139 134 C158 136 158 108 141 112 Z';
  const CREAM = 'M60 86 C50 78 56 64 70 66 C70 54 82 48 90 52 C92 40 106 34 112 42 C116 46 112 50 108 50 C120 48 130 56 128 64 C142 62 150 76 140 86 C118 94 82 94 60 86 Z';
  const BAR = lay('M-17 -38 H17 V38 H-17 Z', [188, 134], 10);
  const WRAP = lay('M-19 2 L-10 -4 L-2 3 L8 -4 L19 1 V40 H-19 Z', [188, 134], 10);
  const SQ = 'M148 162 L166 160 L168 174 L150 176 Z';
  draw('der Kakao', picture(
    pencil(shadow(122, 90, 174), path(MUG, { fill: P.coral }), path(HANDLE, { fill: P.coral })),
    pen(path(MUG), path(HANDLE), path('M62 112 C86 118 114 118 140 112 M62 122 C86 128 114 128 140 122', thin), path(CREAM, { fill: 'paper' }),
      path('M72 72 C78 66 86 66 90 70 M96 60 C104 56 112 58 114 64 M100 78 C110 74 122 76 128 80', thin)),
    pencil(path('M76 64 H80 V68 H76 Z M96 70 H100 V74 H96 Z M118 68 H122 V72 H118 Z M88 80 H92 V84 H88 Z M104 46 H108 V50 H104 Z', { fill: P.brown }),
      path(BAR, { fill: P.brown }), path(SQ, { fill: P.brown })),
    pen(path(BAR), path(lay('M0 -38 V0 M-17 -20 H17', [188, 134], 10), thin), path(WRAP, { fill: 'paper' }), path(lay('M-19 24 H19', [188, 134], 10), thin),
      path(SQ), gleam(70, 126, 76, 156, 3)),
  ));
}

{
  // Lemonade: a full jug with slices of lemon and ice in it, a whole lemon and a half
  // beside it, a glass poured with bubbles and a straw.
  const JUG = 'M58 46 C66 52 72 52 78 52 L126 52 C122 70 132 90 136 118 C140 148 130 172 100 172 C68 172 56 150 60 118 C62 94 76 70 68 58 Z';
  const JUICE = 'M72 74 C90 70 112 70 128 74 C132 90 136 106 136 118 C140 148 130 172 100 172 C68 172 56 150 60 118 C62 100 68 88 72 74 Z';
  const HANDLE = 'M126 62 C164 58 168 120 135 124 L134 112 C154 108 152 72 126 74 Z';
  const t = tumbler(186, 104, 172, 22, 18);
  const slice = (x: number, y: number, r: number) => circle(x, y, r, { fill: 'paper' }) + circle(x, y, r - 4)
    + path(d`M${x - r + 4} ${y} H${x + r - 4} M${x} ${y - r + 4} V${y + r - 4} M${x - 8} ${y - 8} L${x + 8} ${y + 8} M${x - 8} ${y + 8} L${x + 8} ${y - 8}`, thin);
  const LEMON = 'M16 160 C18 146 30 142 40 144 C52 142 62 150 66 158 C62 170 50 176 40 174 C28 176 18 170 16 160 Z';
  draw('die Limonade', picture(
    pencil(shadow(116, 100, 174), path(JUICE, { fill: P.ochre }), path(t.level(122), { fill: P.ochre })),
    pen(path(JUG), path(HANDLE), path('M72 74 C90 78 112 78 128 74', thin), slice(98, 114, 17), slice(110, 148, 14),
      path('M74 130 L86 126 L90 138 L78 142 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      t.ink, t.surface(122), path('M184 154 L202 74 L207 75 L190 154', { fill: 'paper', 'stroke-width': 2 }),
      circle(178, 150, 2.5, thin), circle(192, 162, 2, thin), circle(182, 136, 2, thin), path(LEMON, { fill: 'paper' })),
    pencil(path(LEMON, { fill: P.ochre })),
    pen(path(LEMON), path('M64 158 L69 158 M16 160 L12 161', { 'stroke-width': 2.6 }), path('M34 154 L37 156 M44 162 L47 163 M30 164 L32 166', thin)),
    pencil(path('M40 142 C38 128 52 122 62 126 C60 138 50 144 40 142 Z', { fill: P.leaf })),
    pen(path('M40 142 C38 128 52 122 62 126 C60 138 50 144 40 142 Z'), path('M42 141 C47 135 52 131 58 128', thin)),
  ));
}

{
  // Alcohol: a wine bottle, a squat spirit bottle with its stopper, a beer, a cocktail
  // glass with its olive and a small glass, all together.
  const WINE = 'M52 24 H66 V56 C66 68 80 72 80 90 V168 C80 171 78 172 76 172 H42 C40 172 38 171 38 168 V90 C38 72 52 68 52 56 Z';
  const RUM = 'M102 58 H118 V72 C134 74 142 82 142 96 V162 C142 169 138 172 132 172 H88 C82 172 78 169 78 162 V96 C78 82 86 74 102 72 Z';
  const RUMCAP = roundRect(100, 44, 20, 14, 3);
  const BEER = 'M144 108 L148 170 C148 171 150 172 152 172 H178 C180 172 182 171 182 170 L186 108 Z';
  const BEERTOP = 'M144 110 C136 100 146 90 156 94 C160 86 176 86 178 96 C190 92 194 108 186 110 C172 116 156 116 144 110 Z';
  const V = 'M184 110 H226 L205 138 Z';
  draw('der Alkohol', picture(
    pencil(path(WINE, { fill: P.leaf }), path(RUM, { fill: P.brown }), path(RUMCAP, { fill: P.brown })),
    pen(path(WINE), rect(50, 22, 18, 14, { rx: 1.5, fill: 'paper' }), rect(43, 108, 32, 36, { rx: 2, fill: 'paper' }), gleam(45, 92, 45, 104, 2),
      path(RUM), path(RUMCAP), rect(90, 104, 40, 34, { rx: 8, fill: 'paper' }), path('M98 116 H122 M102 126 H118', thin), gleam(86, 90, 86, 156, 3)),
    pen(path(BEER, { fill: 'paper' })),
    pencil(path(BEER, { fill: P.ochre })),
    pen(path(BEER), path(BEERTOP, { fill: 'paper' }), gleam(154, 122, 156, 162, 2.6)),
    pen(path(V, { fill: 'paper' })),
    pencil(path('M193 122 H217 L205 138 Z', { fill: P.ochre }), circle(208, 126, 5, { fill: P.leaf })),
    pen(path(V), path('M193 122 H217', thin), path('M205 138 V168', {}), ellipse(205, 171, 15, 3.5, { fill: 'paper' }),
      path('M208 126 L220 100', thin), circle(208, 126, 5)),
  ));
}

{
  // The buffet: a long laid table to help oneself from, a stack of plates at its end,
  // then bread, a covered dish and a bowl of salad with its servers.
  const CLOTH = 'M8 122 H232 L228 180 C214 174 204 184 188 178 C172 172 158 184 140 178 C122 172 108 184 90 178 C72 172 58 184 42 178 C30 174 20 180 12 180 Z';
  const CLOCHE = 'M98 112 C98 64 158 64 158 112 Z';
  const BOWL = 'M168 90 C170 128 222 128 224 90 Z';
  const SALAD = 'M170 90 C164 74 182 68 188 76 C192 60 214 62 212 76 C222 70 232 82 222 90 Z';
  const BASKET = 'M54 98 H98 L92 122 H60 Z';
  const ROLLS = 'M56 98 C54 82 76 82 76 98 Z M74 98 C72 80 98 80 96 98 Z M64 86 C64 72 88 72 86 84';
  const stack = [0, 1, 2, 3, 4].map((i) => ellipse(31, 118 - i * 7, 20, 5, { fill: 'paper' })).join('');
  draw('das Büfett', picture(
    pen(path(CLOTH, { fill: 'paper' })),
    pen(path(BOWL, { fill: 'paper' })),
    pencil(path(SALAD, { fill: P.leaf }), path(ROLLS, { fill: P.ochre }), path(BASKET, { fill: P.ochre }), path(CLOCHE, { fill: P.graphite })),
    pen(stack, ellipse(31, 90, 12, 2.5, thin),
      path(ROLLS), path(BASKET), path('M58 106 H94 M60 114 H92 M68 98 L70 122 M84 98 L82 122', thin),
      path(CLOCHE), ellipse(128, 115, 38, 5, { fill: 'paper' }), circle(128, 73, 5, { fill: 'paper' }), gleam(110, 86, 106, 104, 3),
      path(SALAD), path(BOWL), path('M188 82 L172 46 M204 82 L218 48', { 'stroke-width': 3 }), ellipse(171, 44, 4, 7, { fill: 'paper' }), path('M214 50 L214 38 M218 48 L220 36 M222 50 L226 40', { 'stroke-width': 2 }),
      path(CLOTH), path('M48 136 L42 172 M120 138 V172 M192 136 L198 172', thin)),
  ));
}

// ====================================================================================
// Peel, chilli, grain, field.

{
  // Banana peel: the skin lying open on the ground, its flaps splayed, the stalk up.
  const BACK = 'M112 98 C130 100 140 112 146 128 C156 142 186 140 212 156 C196 172 160 170 136 156 Z';
  const LEFT = 'M108 98 C94 104 88 122 76 138 C62 156 40 152 24 162 C36 180 78 176 98 164 C114 154 122 132 126 116 Z';
  const MID = 'M108 98 C102 122 100 148 108 162 C116 178 142 182 160 176 C150 166 144 152 140 132 C136 114 130 100 120 96 Z';
  const STALK = 'M108 100 C106 86 102 76 96 68 L108 62 C116 72 120 84 121 98 C117 102 112 102 108 100 Z';
  draw('die Schale', picture(
    pencil(shadow(120, 100, 172), path(BACK, { fill: P.ochre })),
    pen(path(BACK), path('M146 140 C164 148 184 150 200 156', thin)),
    pen(path(`${LEFT} ${MID}`, { fill: 'paper' })),
    pencil(path(LEFT, { fill: P.ochre }), path(MID, { fill: P.ochre }), path(STALK, { fill: P.ochre })),
    pen(path(LEFT), path(MID), path('M104 112 C94 140 70 160 40 164 M118 108 C118 138 126 162 148 174', thin), path(STALK),
      path('M96 68 L108 62', { 'stroke-width': 5 }), path('M70 160 L74 158 M128 148 L129 152 M86 148 L89 146 M122 128 L123 131', { 'stroke-width': 2.6 })),
  ));
}

{
  // Spicy: a fat red chilli, and flames leaping off it.
  const POD = 'M62 74 C82 62 100 74 104 96 C110 128 140 152 196 152 C184 170 146 180 114 166 C80 152 74 122 68 104 C64 94 54 86 62 74 Z';
  const CAP = 'M56 78 C58 64 72 58 86 64 C92 68 96 74 96 80 C88 76 84 82 78 78 C74 86 66 80 56 78 Z';
  const FLAME = 'M108 108 C100 86 116 74 112 52 C130 62 134 76 130 88 C140 76 138 62 134 48 C156 56 168 78 162 96 C172 92 176 82 174 72 C190 88 196 112 184 126 C190 126 196 122 200 114 C204 134 194 150 180 153 C146 152 118 136 108 108 Z';
  const INNER = 'M132 120 C130 106 142 100 142 86 C154 96 156 108 152 116 C160 112 162 106 162 100 C172 112 174 126 166 136 C152 138 138 132 132 120 Z';
  draw('scharf', picture(
    pencil(path(FLAME, { fill: P.ochre }), path(INNER, { fill: P.brick })),
    pen(path(FLAME), path(INNER, thin)),
    pen(path(POD, { fill: 'paper' })),
    pencil(path(POD, { fill: P.brick }), path(CAP, { fill: P.leaf })),
    pen(path(POD), path(CAP), path('M74 64 C72 52 66 44 56 40', { 'stroke-width': 5 }), gleam(76, 96, 92, 134, 3.5)),
  ));
}

{
  // Grain: three big ears tied into a bunch, wheat upright, barley with its long awns,
  // oats hanging loose, and a heap of threshed grains at the foot.
  const at = (deg: number) => place([118, 140], deg);
  const turned = (dd: string, deg: number) => mapPath(dd, at(deg));
  const kernel = (x: number, y: number, tilt: number, deg: number, w = 8, h = 13) => {
    const k = mapPath(d`M0 ${-h} C${w} ${-h * 0.5} ${w} ${h * 0.5} 0 ${h} C${-w} ${h * 0.5} ${-w} ${-h * 0.5} 0 ${-h} Z`, place([x, y], tilt));
    return turned(k, deg);
  };
  const wheat = [[0, -116, 0], [-8, -100, -28], [8, -100, 28], [-8, -80, -28], [8, -80, 28], [-8, -60, -28], [8, -60, 28]].map(([x, y, a]) => kernel(x, y, a, 0)).join(' ');
  const barley = [[0, -104, 0], [-6, -90, -18], [6, -90, 18], [-6, -72, -18], [6, -72, 18], [-6, -54, -18], [6, -54, 18]].map(([x, y, a]) => kernel(x, y, a, 34, 6, 12)).join(' ');
  const awns = turned('M0 -116 L0 -148 M-10 -98 L-18 -138 M10 -98 L18 -138 M-10 -80 L-24 -116 M10 -80 L24 -116', 34);
  const oats = [[-22, -100, 20], [18, -104, -20], [-26, -68, 16], [22, -72, -16], [0, -120, 0]].map(([x, y, a]) => kernel(x, y, a, -34, 7, 14)).join(' ');
  const twigs = turned('M0 -92 C-10 -112 -20 -118 -22 -112 M0 -100 C8 -118 16 -122 18 -118 M0 -60 C-10 -82 -24 -88 -26 -82 M0 -66 C8 -86 20 -92 22 -86 M0 -90 L0 -108', -34);
  const stems = `${turned('M0 -50 L0 36', 0)} ${turned('M0 -44 L0 36', 34)} ${turned('M0 -92 L0 36', -34)}`;
  const HEAP = 'M140 176 C152 172 158 156 176 154 C194 156 200 172 214 176 Z';
  const BAND = 'M106 132 L130 134 L129 147 L107 146 Z';
  draw('das Getreide', picture(
    pencil(path(`${wheat} ${oats}`, { fill: P.ochre }), path(barley, { fill: P.camel }), path(HEAP, { fill: P.ochre })),
    pen(path(stems, { 'stroke-width': 3 }), path(awns, { 'stroke-width': 1.8 }), path(twigs, { 'stroke-width': 2 }), path(wheat), path(barley, { 'stroke-width': 2.2 }), path(oats, { 'stroke-width': 2.2 }),
      path(BAND, { fill: 'paper' })),
    pencil(path(BAND, { fill: P.leaf })),
    pen(path(BAND), path(HEAP), path('M162 170 L167 166 M178 162 L182 166 M190 172 L196 170 M170 176 L175 172 M180 172 L185 170', { 'stroke-width': 2.6 }),
      ground(30, 228)),
  ));
}

{
  // The field itself: ploughed strips and green rows running to the horizon, a lone tree
  // far off, two birds.
  const SKY = 'M8 66 C50 58 90 70 130 64 C170 58 210 62 232 66';
  const strip = (a: number, b: number, c0: number, e: number) => d`M${a} ${66} L${b} ${66} L${e} ${188} L${c0} ${188} Z`;
  const L = 'M8 66 H74 L8 126 Z';
  const R = 'M166 66 H232 V126 Z';
  draw('das Feld', picture(
    pencil(path(`${strip(74, 98, 8, 58)} ${strip(120, 142, 108, 158)} ${R}`, { fill: P.brown }),
      path(`${strip(98, 120, 58, 108)} ${strip(142, 166, 158, 232)} L232 126 Z`, { fill: P.ochre }), path(L, { fill: P.leaf }), path('M74 66 L8 126 V188 Z', { fill: P.ochre }), path('M166 66 L232 126 V188 Z', { fill: P.ochre })),
    pen(path(SKY), path('M74 66 L8 126 M74 66 L8 188 M98 66 L58 188 M120 66 L108 188 M142 66 L158 188 M166 66 L232 188 M166 66 L232 126', { 'stroke-width': 2 }),
      path('M80 80 L40 188 M87 80 L30 188 M107 80 L86 188 M111 80 L96 188 M131 80 L134 188 M135 80 L146 188 M153 80 L196 188 M159 80 L216 188 M8 188 H232', thin)),
    pencil(circle(196, 46, 15, { fill: P.leaf })),
    pen(circle(196, 46, 15), path('M196 61 V65 M196 54 L190 48 M196 56 L202 50', thin),
      path('M54 32 C60 26 64 28 66 34 C68 28 74 26 80 32 M96 46 C100 42 103 43 105 47 C107 43 110 42 114 46', { 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// At table.

{
  // Thirsty: hot and worn out under the sun, wiping the brow, thinking of a tall glass
  // of water.
  const f = person(70, { skin: P.skin3, hair: 'short', top: P.coral }, { left: [[50, 90], [50, 112]], right: [[104, 56], [78, 34]], hands: { right: true }, sleeves: 'short' });
  const BUBBLE = 'M126 62 C114 40 130 18 150 22 C160 8 188 8 196 24 C218 20 232 46 220 62 C234 80 222 106 200 102 C192 118 162 118 152 104 C128 110 112 86 126 62 Z';
  const t = tumbler(172, 34, 92, 20, 15);
  draw('durstig', picture(
    pencil(path(t.level(50), { fill: P.sky })),
    pen(path(BUBBLE), circle(120, 100, 6), circle(105, 112, 3.5), t.ink, t.surface(50), gleam(159, 58, 162, 84, 2), f.back),
    pencil(f.fill, drop(38, 30, 1.2, { fill: P.sky }), drop(30, 54, 1, { fill: P.sky })),
    pen(f.front, drop(38, 30, 1.2), drop(30, 54, 1), ground(30, 120)),
  ));
}

{
  // Full: leaning far back from the table, legs stretched out, one arm hung over the back
  // of the chair and a hand flat on the stomach; knife and fork laid together on the
  // empty plate.
  const f = figure({
    head: [36, 58], neck: [45, 72], hip: [76, 128], tilt: -20,
    farArm: [[46, 80], [20, 90], [22, 124]], nearArm: [[49, 80], [50, 112], [72, 106]],
    farLeg: [[76, 128], [106, 140], [128, 168]], nearLeg: [[78, 130], [112, 138], [142, 168]],
  }, { skin: P.skin1, hair: 'short', hairPencil: P.brown, top: P.sky, trousers: P.brown });
  // A slim shirt with only a slight curve at the waist.
  const SHIRT = 'M35.5 80 C33 74 50 62 56.5 68 C65 84 83 100 86 112 C88 118 87 122 86 125 C84 134 73 140 68 135 C58 118 44 98 35.5 80 Z';
  const PLATE = (x: number, y: number, rx: number) => ellipse(x, y, rx, rx * 0.3, { fill: 'paper' }) + ellipse(x, y, rx * 0.68, rx * 0.18, thin);
  const NAPKIN = 'M204 116 L228 112 L232 124 L208 127 Z';
  draw('satt', picture(
    pen(path('M22 66 L52 142 H96 M54 142 L40 176 M90 142 L96 176', { 'stroke-width': 3 }), f.back),
    pencil(f.fill),
    pen(f.front, path(SHIRT, { fill: 'paper' })),
    pencil(path(SHIRT, { fill: P.sky })),
    pen(path(SHIRT), path('M68 130 C74 132 82 130 85 124', { 'stroke-width': 4 }),
      path('M78 130 L112 138 L142 168', { 'stroke-width': 5.5 }), path('M49 80 L50 112 L72 106', { 'stroke-width': 5 }), ellipse(75, 105, 6, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      rect(120, 122, 114, 8, { rx: 1.5, fill: 'paper' }), path('M160 130 V176 M224 130 V176', { 'stroke-width': 3 }),
      PLATE(164, 110, 40),
      path('M146 116 L186 100 M154 120 L194 104', { 'stroke-width': 3 }), path('M186 100 C192 94 200 96 196 100 L188 104 Z', { fill: 'paper', 'stroke-width': 2 }), path('M194 104 L204 100 M192 101 L201 96 M196 107 L206 103', { 'stroke-width': 2 }),
      PLATE(216, 106, 17), path(NAPKIN, { fill: 'paper' }), path('M212 120 L226 118', thin),
      ground(14, 150)),
  ));
}

{
  // The canteen: someone sliding a tray with soup, glass and pudding along the rail, the
  // hot dishes behind the glass, the clean trays stacked at the end.
  const f = figure({
    head: [40, 46], neck: [41, 60], hip: [40, 108],
    farArm: [[42, 68], [56, 94], [78, 116]], nearArm: [[40, 68], [48, 100], [76, 122]],
    farLeg: [[39, 108], [34, 138], [28, 168]], nearLeg: [[42, 108], [48, 138], [52, 168]],
  }, { skin: P.skin3, hair: 'short', hairPencil: P.camel });
  const cnt = counter(70, 232, 98, P.camel);
  const POTS = 'M106 82 V98 H146 V82 Z M160 82 V98 H200 V82 Z';
  const TRAY = 'M80 114 H176 L186 130 H70 Z';
  const CLEAN = [0, 1, 2, 3].map((i) => roundRect(192, 123 - i * 7, 40, 6, 2)).join(' ');
  draw('die Kantine', picture(
    pen(f.back),
    pencil(f.fill, cnt.fill, path(POTS, { fill: P.coral })),
    pen(cnt.ink, path(POTS), path('M104 82 H148 M158 82 H202', { 'stroke-width': 3 }), steam(126, 74, 9), steam(180, 74, 9),
      path('M84 36 H216 L228 56 M216 36 V98', { 'stroke-width': 2 }), path('M70 132 H236 M70 140 H236', { 'stroke-width': 3 }), f.front),
    pen(path(TRAY, { fill: 'paper' }), path(CLEAN, { fill: 'paper' })),
    pencil(path(TRAY, { fill: P.coral }), path(CLEAN, { fill: P.coral }), path('M150 108 C150 94 172 94 172 108 Z', { fill: P.camel })),
    pen(path(TRAY), path(CLEAN), ellipse(112, 121, 27, 6, { fill: 'paper' }), path('M92 112 C94 130 130 130 132 112 Z', { fill: 'paper' }), ellipse(112, 112, 20, 3.5, { fill: 'paper' }),
      path('M136 96 H149 L147 122 H138 Z', { fill: 'paper', 'stroke-width': 2.2 }), ellipse(161, 120, 15, 4, { fill: 'paper' }),
      path('M150 108 C150 94 172 94 172 108 L170 118 H152 Z', {}), circle(161, 95, 3, { fill: 'paper', 'stroke-width': 2 }),
      circle(76, 122, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(14, 80)),
  ));
}

// ====================================================================================
// The people, known by their work.

{
  // The waiter: waistcoat and bow tie, a long apron, a cloth over one arm, the tray held
  // high with a bottle and a glass of wine.
  const f = person(104, { skin: P.skin2, hair: 'short', hairPencil: P.graphite }, { right: [[140, 84], [150, 58]], left: [[78, 92], [106, 100]], hands: { right: true } });
  const VEST = 'M91 64 C96 62 98 62 98 62 L104 82 L110 62 C114 62 117 64 118 66 L116 108 H92 L90 66 Z';
  const APRON = 'M90 106 H118 L122 150 C112 154 96 154 86 150 Z';
  const BOTTLE = 'M140 50 V30 C140 24 145 22 145 16 V8 H153 V16 C153 22 158 24 158 30 V50 Z';
  draw('der Kellner', picture(
    pen(f.back), pencil(f.fill, path(VEST, { fill: P.graphite }), path(BOTTLE, { fill: P.leaf })),
    pen(f.front, path(VEST), path('M98 61 L104 65 L110 61 V69 L104 65 L98 69 Z', { fill: 'paper', 'stroke-width': 2 }),
      circle(104, 90, 1.5, thin), circle(104, 99, 1.5, thin), path(APRON, { fill: 'paper' }), path('M104 118 V148', thin),
      path('M82 90 H100 L98 128 L84 126 Z', { fill: 'paper', 'stroke-width': 2 }), path('M88 92 L89 124', thin), path('M80 92 L108 101', { 'stroke-width': 5 }),
      ellipse(158, 52, 34, 4.5, { fill: 'paper' }), path(BOTTLE), path('M170 24 H184 C185 36 180 40 177 40 C174 40 169 36 170 24 Z M177 40 V50 M171 50 H183', { 'stroke-width': 2 }),
      ground(56, 176)),
  ));
}

{
  // The woman cook: in her tall hat, a brown plait over her shoulder, drawn to the
  // knees, tossing the vegetables up out of the pan.
  const f = person(78, { skin: P.skin1, hair: 'short', hairPencil: P.brown, garment: 'shirt' }, {
    right: [[104, 100], [126, 104]], left: [[56, 92], [60, 108]], hands: { right: true },
    leftLeg: [[71, 124], [71, 136]], rightLeg: [[85, 124], [85, 136]],
  });
  // Drawn bigger, and without feet: she is cropped at the knees.
  const up = (m: string) => warp(m, ([x, y]) => [72 + (x - 78) * 1.3, 10 + (y - 7) * 1.3], () => 1);
  const back = f.back.replace(shoe([71, 136], -1, 14), '').replace(shoe([85, 136], 1, 14), '');
  const HAT = 'M66 36 C54 34 54 16 68 16 C70 4 88 4 90 16 C104 16 102 34 90 36 V42 H66 Z';
  const PLAIT = [[64, 50, 7], [62, 60, 6.5], [62, 70, 6], [63, 79, 5]].map(([x, y, r]) => ellipse(x, y, r, r + 1)).join('');
  const KERCHIEF = 'M70 62 H86 L78 76 Z';
  const APRON = 'M66 106 H90 L93 138 H63 Z';
  const PAN = 'M148 134 H224 C222 150 208 155 186 155 C164 155 150 150 148 134 Z';
  const VEG = 'M170 90 L184 85 L188 96 L174 100 Z M196 52 L208 57 L203 67 L191 62 Z M158 62 L169 56 L175 67 L163 72 Z';
  draw('die Köchin', picture(
    pen(up(back)),
    pencil(up(f.fill + path(KERCHIEF, { fill: P.coral }) + path(APRON, { fill: P.coral }))),
    pen(up(f.front + path(HAT, { fill: 'paper' }) + path('M66 36 H90 M74 20 V34 M83 20 V34', thin) + path(KERCHIEF, { 'stroke-width': 2 }) + path(APRON)
      + circle(70, 84, 2, thin) + circle(86, 84, 2, thin) + circle(70, 96, 2, thin) + circle(86, 96, 2, thin) + PLAIT.replace(/\/>/g, ' fill="paper"/>'))),
    pencil(up(PLAIT.replace(/\/>/g, ` fill="${P.brown}"/>`)), path(PAN, { fill: P.brown }), circle(156, 90, 8, { fill: P.coral }), circle(182, 64, 8, { fill: P.coral }), circle(208, 88, 8, { fill: P.coral }), path(VEG, { fill: P.coral })),
    pen(up(PLAIT), path('M135 135 L150 140', { 'stroke-width': 5 }), path(PAN), ellipse(186, 134, 38, 4, thin), circle(156, 90, 8), circle(182, 64, 8), circle(208, 88, 8),
      path(VEG, { 'stroke-width': 2 }), path('M164 124 C160 114 162 108 166 106 M204 124 C210 116 210 108 206 104 M186 124 V112', thin)),
  ));
}

{
  // The pastry chef: piping the last rosette onto a three-tiered cake.
  const f = person(78, { skin: P.skin1, hair: 'short', hairPencil: P.camel }, { right: [[112, 82], [142, 66]], hands: { right: true } });
  const HAT = 'M66 36 C54 34 54 16 68 16 C70 4 88 4 90 16 C104 16 102 34 90 36 V42 H66 Z';
  const T1 = 'M130 134 H212 V162 H130 Z'; const T2 = 'M142 108 H200 V134 H142 Z'; const T3 = 'M154 86 H188 V108 H154 Z';
  const BAG = 'M120 42 L142 22 C150 30 154 36 154 44 L170 73 L164 77 L134 62 C128 58 122 50 120 42 Z';
  const icing = (x0: number, x1: number, y: number) => {
    const k = Math.round((x1 - x0) / 14); const w = (x1 - x0) / k;
    let s = d`M${x0} ${y}`;
    for (let i = 0; i < k; i++) s += d` C${x0 + i * w} ${y + 11} ${x0 + (i + 1) * w} ${y + 11} ${x0 + (i + 1) * w} ${y}`;
    return s;
  };
  draw('der Konditor', picture(
    pen(f.back), pencil(f.fill, path(`${T1} ${T3}`, { fill: P.coral }), path(T2, { fill: P.camel })),
    pen(f.front, path(HAT, { fill: 'paper' }), path('M66 36 H90', thin), circle(70, 84, 2, thin), circle(86, 84, 2, thin), circle(70, 96, 2, thin), circle(86, 96, 2, thin),
      path(`${T1} ${T2} ${T3}`), path(`${icing(130, 212, 134)} ${icing(142, 200, 108)} ${icing(154, 188, 86)}`, { 'stroke-width': 2 }),
      circle(162, 81, 5, { fill: 'paper' }), circle(180, 81, 5, { fill: 'paper' }),
      path('M162 162 L156 170 H186 L180 162', { 'stroke-width': 2 }), ellipse(171, 172, 48, 4, { fill: 'paper' })),
    pen(path(BAG, { fill: 'paper' })),
    pen(path('M120 42 C112 38 116 30 124 34 C118 24 128 20 132 30 C132 18 144 16 142 22', { 'stroke-width': 2.2 }), path('M128 36 C136 40 144 42 154 44 M132 32 L142 38', thin),
      path('M164 77 L170 73 L174 82 L170 80 L168 84 Z', { 'stroke-width': 2 }),
      circle(142, 66, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(44, 116)),
  ));
}

// ====================================================================================
// The places.

{
  // The pub from the pavement: lit panes, the door, a sign with a full mug hanging from
  // its iron bracket, a barrel to stand one's glass on.
  const WALL = 'M20 24 H178 V176 H20 Z';
  const WIN = 'M32 100 C32 86 42 80 60 80 C78 80 88 86 88 100 V142 H32 Z';
  const DOOR = 'M108 176 V96 C108 74 162 74 162 96 V176 Z';
  const SIGN = 'M188 66 H232 V112 H188 Z';
  const BARREL = 'M42 148 H80 C86 156 86 168 80 176 H42 C36 168 36 156 42 148 Z';
  draw('die Kneipe', picture(
    pencil(path(WIN, { fill: P.ochre }), path(DOOR, { fill: P.brown }), path('M14 56 H184 V68 H14 Z', { fill: P.brick }), rect(36, 32, 28, 18, { fill: P.ochre }), rect(88, 32, 28, 18, { fill: P.ochre }), rect(134, 32, 28, 18, { fill: P.ochre })),
    pen(path(WALL), path('M14 56 H184 V68 H14 Z'), rect(36, 32, 28, 18), rect(88, 32, 28, 18), rect(134, 32, 28, 18), path('M50 32 V50 M102 32 V50 M148 32 V50', thin),
      path(WIN), path('M60 80 V142 M32 108 H88', { 'stroke-width': 2 }), path('M28 142 H92', { 'stroke-width': 3 }),
      path(DOOR), path('M118 96 C118 86 152 86 152 96 V116 H118 Z', thin), circle(152, 134, 3, { 'stroke-width': 2 }),
      path('M178 48 H228 M178 70 L198 48 M196 48 V66 M224 48 V66', { 'stroke-width': 2.6 })),
    pen(path(SIGN, { fill: 'paper' })),
    pencil(path('M198 82 H216 V104 H198 Z', { fill: P.ochre }), path(BARREL, { fill: P.brown })),
    pen(path(SIGN), path('M198 80 V104 H216 V80 M216 86 C227 85 227 101 216 100', { 'stroke-width': 2.2 }), path('M197 81 C194 73 203 71 207 76 C211 71 220 74 217 81 Z', { fill: 'paper', 'stroke-width': 2 }),
      path(BARREL), path('M40 155 H82 M40 169 H82', { 'stroke-width': 2.2 }), path('M55 130 H67 L66 148 H56 Z', { fill: 'paper', 'stroke-width': 2 }), ground(8, 232)),
  ));
}

{
  // The bar counter: the tap column with its two handles, a glass being filled, bottles
  // on the shelf behind, high stools in front.
  const sh = shelf(30, 210, 50, P.brown);
  const cnt = counter(20, 220, 106, P.brown, P.ochre);
  const bottle = (x: number, h: number) => d`M${x - 8} ${50} V${50 - h} C${x - 8} ${44 - h} ${x - 3} ${44 - h} ${x - 3} ${38 - h} V${34 - h} H${x + 3} V${38 - h} C${x + 3} ${44 - h} ${x + 8} ${44 - h} ${x + 8} ${50 - h} V50 Z`;
  const BOTTLES = [52, 74, 96].map((x, i) => bottle(x, [20, 14, 18][i])).join(' ');
  const stool = (x: number) => ({
    seat: ellipse(x, 134, 22, 6, { fill: 'paper' }),
    fill: ellipse(x, 134, 22, 6, { fill: P.brown }),
    legs: path(d`M${x - 14} 139 L${x - 20} 182 M${x + 14} 139 L${x + 20} 182 M${x - 17} 164 H${x + 17}`, { 'stroke-width': 3 }),
  });
  const s = [stool(64), stool(176)];
  draw('die Theke', picture(
    pencil(sh.fill, path(BOTTLES, { fill: P.leaf }), path('M150 26 H166 L164 50 H152 Z M178 26 H194 L192 50 H180 Z', { fill: P.ochre })),
    pen(sh.ink, path(BOTTLES), path('M150 26 H166 L164 50 H152 Z M178 26 H194 L192 50 H180 Z', { 'stroke-width': 2 }), cnt.mask),
    pencil(cnt.fill, path('M84 106 L82 90 H104 L102 106 Z', { fill: P.ochre })),
    pen(path('M114 106 V72 C114 64 128 64 128 72 V106 Z', { fill: 'paper' }), path('M114 76 H96 V84', { 'stroke-width': 4 }), path('M121 66 V60 M136 80 H128 M136 80 V68', { 'stroke-width': 3 }),
      circle(121, 62, 4, { fill: 'paper' }), circle(136, 68, 4, { fill: 'paper' }), path('M84 106 L81 82 H105 L102 106 Z'), path('M82 90 C88 86 98 86 104 90', thin)),
    pen(cnt.ink, path('M26 122 H214', thin)),
    pen(s[0].legs, s[1].legs, s[0].seat, s[1].seat),
    pencil(s[0].fill, s[1].fill),
    pen(ellipse(64, 134, 22, 6), ellipse(176, 134, 22, 6)),
  ));
}

{
  // The beer garden: a long bench table under a chestnut, mugs and a pretzel on it, a
  // string of lanterns.
  const CROWN = 'M24 70 C10 60 14 36 34 36 C34 18 58 8 76 20 C90 6 126 6 138 22 C160 10 188 16 194 34 C216 30 232 52 218 70 C208 84 188 76 180 70 C170 84 146 80 138 72 C122 84 98 82 90 72 C76 84 52 82 46 72 C38 78 30 76 24 70 Z';
  const TOP = 'M50 124 H190 L198 136 H42 Z';
  const BENCH = 'M20 150 H220 L226 158 H14 Z';
  const leaves = (x: number, y: number) => [[-10, -6], [-6, -11], [2, -12], [9, -9], [11, -2]].map(([a, b]) => d`M${x} ${y} L${x + a} ${y + b}`).join(' ');
  const mug = (x: number) => ({ body: d`M${x} 104 V126 H${x + 18} V104 Z`, ink: path(d`M${x + 18} 109 C${x + 27} 108 ${x + 27} 122 ${x + 18} 121`, { 'stroke-width': 2 }) + path(d`M${x - 2} 105 C${x - 3} 96 ${x + 6} 96 ${x + 8} 99 C${x + 12} 94 ${x + 21} 97 ${x + 20} 105 Z`, { fill: 'paper', 'stroke-width': 2 }) });
  const m = [mug(68), mug(150)];
  draw('der Biergarten', picture(
    pencil(path('M112 74 H128 L132 176 H108 Z', { fill: P.brown }), path(CROWN, { fill: P.leaf })),
    pen(path('M112 78 C114 110 112 150 108 176 M128 78 C126 110 128 150 132 176'), path(CROWN),
      path(`${leaves(52, 52)} ${leaves(100, 46)} ${leaves(160, 50)} ${leaves(200, 60)}`, thin),
      path('M14 74 C60 100 180 100 226 74', thin), path(TOP, { fill: 'paper' }), path(BENCH, { fill: 'paper' })),
    pencil(path(TOP, { fill: P.brown }), path(BENCH, { fill: P.brown }), path(`${m[0].body} ${m[1].body}`, { fill: P.ochre }),
      circle(42, 88, 6, { fill: P.ochre }), circle(198, 88, 6, { fill: P.ochre }), circle(78, 98, 6, { fill: P.ochre }), circle(162, 98, 6, { fill: P.ochre })),
    pen(path(TOP), path(BENCH), path(`${m[0].body} ${m[1].body}`, { 'stroke-width': 2 }), m[0].ink, m[1].ink,
      circle(42, 88, 6), circle(198, 88, 6), circle(78, 98, 6), circle(162, 98, 6),
      path('M108 124 C96 114 100 102 110 103 C118 104 120 114 128 124 M132 124 C144 114 140 102 130 103 C122 104 120 114 112 124 M108 124 C114 129 126 129 132 124', { 'stroke-width': 4 }),
      path('M60 136 L48 176 M180 136 L192 176 M30 158 L26 176 M210 158 L214 176', { 'stroke-width': 3 }), ground(8, 232)),
  ));
}

{
  // The beer barrel on its cradle, the tap in its end, a drop falling into a full mug.
  const BARREL = 'M44 56 C68 44 122 44 148 56 C162 76 162 112 148 132 C122 144 68 144 44 132 C30 112 30 76 44 56 Z';
  const END = 'M148 56 C160 56 170 74 170 94 C170 114 160 132 148 132 C136 132 128 114 128 94 C128 74 136 56 148 56 Z';
  const CRADLE = 'M38 176 L52 128 H68 L80 140 H112 L124 128 H142 L156 176 H138 L132 160 H62 L56 176 Z';
  const MUG = 'M178 140 V172 C178 175 180 176 182 176 H204 C206 176 208 175 208 172 V140 Z';
  draw('das Bierfass', picture(
    pencil(path(CRADLE, { fill: P.brown })),
    pen(path(CRADLE)),
    pen(path(BARREL, { fill: 'paper' })),
    pencil(path(BARREL, { fill: P.camel }), path(END, { fill: P.ochre })),
    pen(path(BARREL), path('M56 52 C44 74 44 114 56 137 M70 49 C60 74 60 114 70 140 M118 49 C128 74 128 114 118 140', { 'stroke-width': 3 }),
      path('M60 72 H114 M62 94 H118 M60 116 H114', thin), path(END, { fill: 'none' }), ellipse(148, 94, 14, 28, thin),
      path('M148 110 H194 V122 H186 V117 H148', { fill: 'paper' }), path('M172 110 V98 M164 98 H180', { 'stroke-width': 5 })),
    pencil(path(MUG, { fill: P.ochre }), drop(190, 124, 0.8, { fill: P.ochre })),
    pen(path(MUG), drop(190, 124, 0.8), path('M208 148 C222 146 222 170 208 168'), path('M176 142 C170 132 182 128 186 134 C190 128 202 130 202 135 C212 132 214 142 208 144 C198 148 184 146 176 142 Z', { fill: 'paper' })),
  ));
}

{
  // Ice: three big cubes, one on top of the others, melting a little into a puddle.
  const cube = (x: number, y: number, s: number, deg: number) => {
    const f = place([x, y], deg);
    const F = mapPath(d`M${-s} ${-s * 0.5} L${s * 0.6} ${-s * 0.5} L${s * 0.6} ${s} L${-s} ${s} Z`, f);
    const T = mapPath(d`M${-s} ${-s * 0.5} L${-s * 0.5} ${-s} L${s * 1.1} ${-s} L${s * 0.6} ${-s * 0.5} Z`, f);
    const S = mapPath(d`M${s * 0.6} ${-s * 0.5} L${s * 1.1} ${-s} L${s * 1.1} ${s * 0.5} L${s * 0.6} ${s} Z`, f);
    return { all: `${F} ${T} ${S}`, F, T, S, gl: mapPath(d`M${-s * 0.7} ${-s * 0.2} L${-s * 0.7} ${s * 0.45} M${-s * 0.45} ${-s * 0.2} L${-s * 0.2} ${-s * 0.2}`, f) };
  };
  const cs = [cube(74, 138, 32, -4), cube(160, 140, 31, 6), cube(114, 72, 31, -14)];
  const PUDDLE = 'M20 170 C24 156 60 164 96 166 C140 166 190 158 216 168 C232 178 196 188 150 184 C120 190 80 188 56 184 C32 184 18 180 20 170 Z';
  draw('das Eis', picture(
    pencil(path(PUDDLE, { fill: P.sky })),
    pen(path(PUDDLE, { 'stroke-width': 2 })),
    pen(path(`${cs[0].all} ${cs[1].all}`, { fill: 'paper', stroke: 'none' })),
    pencil(path(`${cs[0].F} ${cs[1].F}`, { fill: P.sky }), path(`${cs[0].S} ${cs[1].S}`, { fill: P.sky })),
    pen(path(cs[0].all), path(cs[1].all), path(cs[2].all, { fill: 'paper', stroke: 'none' })),
    pencil(path(`${cs[2].F} ${cs[2].S}`, { fill: P.sky })),
    pen(path(cs[2].all), path(`${cs[0].gl} ${cs[1].gl} ${cs[2].gl}`, { 'stroke-width': 2.2 })),
  ));
}

{
  // The butcher's: sausages and a ham hanging from the rail, the glass case of cuts.
  const link = (x: number, y: number, deg: number) => lay('M-7 -13 C-7 -21 7 -21 7 -13 V13 C7 21 -7 21 -7 13 Z', [x, y], deg);
  const SAUS = [link(34, 60, 6), link(36, 94, -6), link(60, 56, -5), link(58, 88, 7), link(84, 60, 6)].join(' ');
  const RING = 'M108 46 C92 56 90 92 116 94 C140 94 142 58 126 46 L118 52 C130 64 128 82 115 82 C102 80 104 62 116 52 Z';
  const HAM = 'M178 42 C170 56 154 66 154 88 C154 106 170 112 184 110 C200 108 210 96 206 80 C202 62 188 58 186 42 Z';
  const CASE = 'M20 120 H220 L226 156 H14 Z';
  const cut = (x: number) => d`M${x - 24} 146 C${x - 28} 130 ${x - 4} 126 ${x + 12} 130 C${x + 28} 134 ${x + 24} 150 ${x + 8} 150 C${x - 6} 150 ${x - 20} 154 ${x - 24} 146 Z`;
  draw('die Metzgerei', picture(
    pencil(path(SAUS, { fill: P.brick }), path(RING, { fill: P.brick }), path(HAM, { fill: P.coral })),
    pen(path('M16 26 H224', { 'stroke-width': 3 }), path('M34 26 V40 M60 26 V36 M84 26 V42 M116 26 V47 M182 26 V42', thin), path(SAUS), path(RING), path(HAM), path('M177 44 L176 34 C170 34 170 26 176 28 C176 22 188 22 188 28 C194 26 194 34 188 34 L187 44', { fill: 'paper', 'stroke-width': 2.2 }),
      ellipse(180, 104, 13, 6, { fill: 'paper' }), circle(180, 104, 3, thin)),
    pencil(path(`${cut(60)} ${cut(120)}`, { fill: P.coral }), path([164, 180, 196].map((x) => roundRect(x - 6, 130, 12, 20, 6)).join(' '), { fill: P.brick })),
    pen(path(`${cut(60)} ${cut(120)}`, { 'stroke-width': 2 }), path('M46 140 C54 134 66 134 74 140 M106 140 C114 134 126 134 134 140', { 'stroke-width': 1.3 }), circle(68, 144, 3, thin), circle(128, 144, 3, thin),
      path([164, 180, 196].map((x) => roundRect(x - 6, 130, 12, 20, 6)).join(' '), { 'stroke-width': 2 }),
      path(CASE), path('M14 156 H226 V184 H14 Z'), path('M14 164 H226', thin)),
  ));
}

{
  // No smoking: the round sign with its bar struck through a smoking cigarette.
  const ring = (r: number, ccw: boolean) => {
    const k = 0.5523 * r; const x = 120; const y = 100;
    return ccw
      ? d`M${x + r} ${y} C${x + r} ${y - k} ${x + k} ${y - r} ${x} ${y - r} C${x - k} ${y - r} ${x - r} ${y - k} ${x - r} ${y} C${x - r} ${y + k} ${x - k} ${y + r} ${x} ${y + r} C${x + k} ${y + r} ${x + r} ${y + k} ${x + r} ${y} Z`
      : d`M${x + r} ${y} C${x + r} ${y + k} ${x + k} ${y + r} ${x} ${y + r} C${x - k} ${y + r} ${x - r} ${y + k} ${x - r} ${y} C${x - r} ${y - k} ${x - k} ${y - r} ${x} ${y - r} C${x + k} ${y - r} ${x + r} ${y - k} ${x + r} ${y} Z`;
  };
  const BAR = lay('M-68 -7 H68 V7 H-68 Z', [120, 100], 45);
  draw('das Rauchverbot', picture(
    pencil(path(`${ring(82, false)} ${ring(66, true)}`, { fill: P.brick }), rect(66, 106, 28, 18, { fill: P.camel })),
    pen(circle(120, 100, 82), circle(120, 100, 66), rect(66, 106, 100, 18, { rx: 2 }), path('M94 106 V124 M154 106 V124', thin),
      path('M164 98 C154 88 172 82 162 70 C156 62 164 56 162 50 M148 96 C140 88 154 82 146 72', { 'stroke-width': 2.2 })),
    pen(path(BAR, { fill: 'paper' })),
    pencil(path(BAR, { fill: P.brick })),
    pen(path(BAR)),
  ));
}

{
  // Drying: rubbing a wet plate with a checked tea towel, the washed ones in the rack.
  const f = person(84, { skin: P.skin1, hair: 'curly', hairPencil: P.brown, top: P.sky }, { left: [[58, 98], [84, 106]], right: [[116, 82], [124, 98]], hands: { left: true } });
  const TOWEL = 'M108 90 C118 82 134 86 136 98 L142 142 C132 138 126 146 116 142 L114 114 C108 110 104 98 108 90 Z';
  draw('trocknen', picture(
    pen(f.back), pencil(f.fill),
    pen(f.front, circle(104, 102, 25, { fill: 'paper' }), circle(104, 102, 16, thin)),
    pen(path(TOWEL, { fill: 'paper' })),
    pencil(path(TOWEL, { fill: P.sky })),
    pen(path(TOWEL), path('M122 88 L128 140 M113 112 L139 108 M115 128 L141 124', thin), circle(84, 108, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      rect(150, 132, 82, 8, { rx: 1.5 }), path('M158 140 V176 M224 140 V176', { 'stroke-width': 3 }),
      [168, 186, 204].map((x) => ellipse(x, 108, 8, 22, { fill: 'paper' }) + ellipse(x, 108, 4, 14, thin)).join(''),
      path('M154 120 V132 H226 V120 M154 126 H226', { 'stroke-width': 2.2 }),
      drop(96, 134, 0.8), drop(108, 146, 0.7), ground(40, 140)),
  ));
}

{
  // The storage room: the door swung open on shelves of boxes, a broom, a bucket, a
  // suitcase and a stepladder leaning.
  const DOOR = 'M162 22 L214 8 V190 L162 176 Z';
  const BOXES = 'M56 40 H88 V62 H56 Z M96 46 H122 V62 H96 Z M52 80 H76 V102 H52 Z';
  const CASE = 'M100 82 H150 V102 H100 Z';
  const BUCKET = 'M104 146 L108 175 H134 L138 146 Z';
  const BROOMH = 'M60 146 H84 L94 174 H50 Z';
  draw('der Abstellraum', picture(
    pencil(path(DOOR, { fill: P.camel }), path(BOXES, { fill: P.ochre }), path(CASE, { fill: P.brick })),
    pen(rect(40, 22, 122, 154), path(DOOR), circle(204, 102, 3.5, { 'stroke-width': 2.2 }), path('M170 34 L206 24 V84 L170 90 Z M170 104 L206 108 V172 L170 164 Z', thin),
      path('M40 62 H162 M40 102 H162', { 'stroke-width': 3 }), path(BOXES), path('M56 48 H88 M72 40 V48 M96 52 H122', thin),
      path(CASE), path('M116 82 C116 74 134 74 134 82 M112 82 V102 M138 82 V102', { 'stroke-width': 2 })),
    pencil(path(BROOMH, { fill: P.ochre }), path(BUCKET, { fill: P.brick })),
    pen(path('M72 146 L84 66', { 'stroke-width': 4 }), path(BROOMH), path('M60 146 L58 174 M68 146 L68 174 M76 146 L78 174 M84 146 L88 174 M58 153 H86', thin),
      path(BUCKET), path('M104 146 C104 130 138 130 138 146', thin), ground(14, 232)),
  ));
}

// Home 02: the kitchen's machines, the bathroom, the laundry and the chores. The
// machines are drawn working or open, because a closed white box is any box: the
// fridge open on its shelves, the dishwasher with its racks out, the washing machine
// with the washing behind the glass. Each chore is one figure with its one tool.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, line, ground, shadow,
  person, figure, layers3, steam, drop, roundRect, circlePath, shift, type Pt,
} from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

const ticks = (pts: [number, number, number, number][], w = 1.6) => path(pts.map(([x, y, dx, dy]) => d`M${x} ${y} L${x + dx} ${y + dy}`).join(' '), { 'stroke-width': w });
const sparkle = (x: number, y: number, r = 6) => path(d`M${x} ${y - r} C${x + 1} ${y - 1} ${x + 1} ${y - 1} ${x + r} ${y} C${x + 1} ${y + 1} ${x + 1} ${y + 1} ${x} ${y + r} C${x - 1} ${y + 1} ${x - 1} ${y + 1} ${x - r} ${y} C${x - 1} ${y - 1} ${x - 1} ${y - 1} ${x} ${y - r} Z`, { 'stroke-width': 1.6 });
const bubbles = (pts: [number, number, number][]) => pts.map(([x, y, r]) => circle(x, y, r, { fill: 'paper', 'stroke-width': 1.6 })).join('');

// ====================================================================================
// The bathroom.

{
  // The shower: the head on its riser spraying over the tiles, the curtain drawn back.
  const CURTAIN = 'M164 24 H196 V164 C190 168 184 164 178 168 C172 164 166 168 160 164 C163 120 161 70 164 24 Z';
  const TRAY = 'M52 160 H184 V170 C184 173 182 175 179 175 H57 C54 175 52 173 52 170 Z';
  draw('die Dusche', picture(
    pencil(rect(60, 26, 116, 134, { fill: P.sky })),
    pen(rect(60, 26, 116, 134), path('M89 26 V160 M118 26 V160 M147 26 V160 M60 52 H176 M60 78 H176 M60 104 H176 M60 130 H176', { 'stroke-width': 1.3 }),
      rect(77, 40, 6, 100, { fill: 'paper' }), path(roundRect(70, 108, 20, 12, 3), { fill: 'paper' }), circle(80, 114, 2.2, { 'stroke-width': 1.8 }),
      path('M80 40 C80 31 90 28 108 30 L110 30 V38', { 'stroke-width': 3 }), path('M102 38 H118 L126 48 H94 Z', { fill: 'paper' }),
      path('M100 54 L92 78 M106 56 L101 82 M112 56 L111 84 M118 56 L121 82 M124 54 L131 78 M88 92 L82 114 M98 96 L94 120 M110 98 L109 124 M121 96 L124 122 M133 92 L139 114', { 'stroke-width': 1.4 }),
      drop(86, 132, 0.8, { fill: 'paper' }), drop(112, 138, 0.8, { fill: 'paper' }), drop(136, 130, 0.8, { fill: 'paper' }),
      path(TRAY, { fill: 'paper' }), ellipse(118, 167, 6, 1.6, { 'stroke-width': 1.6 }), path(CURTAIN, { fill: 'paper' })),
    pencil(path(CURTAIN, { fill: P.coral })),
    pen(path(CURTAIN), path('M172 28 C170 70 172 120 170 164 M184 28 C186 70 184 120 186 166', { 'stroke-width': 1.4 }),
      path('M48 20 H192'), ...[166, 174, 182, 190].map((x) => circle(x, 22, 2.4, { fill: 'paper', 'stroke-width': 1.8 }))),
  ));
}

{
  // The toilet in profile, lid down, the roll on the wall beside it.
  const TANK = roundRect(132, 54, 44, 50, 4);
  const LID = roundRect(128, 48, 52, 8, 3);
  const SEAT = roundRect(64, 104, 98, 9, 4);
  const BOWL = 'M70 113 C70 134 84 148 104 152 L101 172 C101 175 102 176 105 176 L149 176 C152 176 153 175 153 172 L150 141 C156 133 158 123 158 113 Z';
  draw('die Toilette', picture(
    pencil(rect(16, 96, 208, 80, { fill: P.sky })),
    pen(rect(16, 96, 208, 80), path('M16 122 H224 M16 149 H224 M42 96 V176 M68 96 V176 M94 96 V176 M120 96 V176 M146 96 V176 M172 96 V176 M198 96 V176', { 'stroke-width': 1.3 }),
      path(TANK, { fill: 'paper' }), path(LID, { fill: 'paper' }), path('M148 48 V44 H160 V48', { fill: 'paper', 'stroke-width': 2.2 }),
      path(BOWL, { fill: 'paper' }), path(SEAT, { fill: 'paper' }),
      path('M84 120 C90 136 102 144 118 146', { 'stroke-width': 1.4 }),
      path('M18 84 H32', { 'stroke-width': 3 }), path('M33 92 V120 L37 117 L41 120 L45 117 V102', { fill: 'paper' }),
      path(circlePath(44, 92, 11), { fill: 'paper' }), circle(44, 92, 3.5, { 'stroke-width': 1.8 }),
      path('M8 176 H232', { 'stroke-width': 1.8 })),
  ));
}

{
  // The bath, someone in it up to the shoulders in foam, an arm along the rim.
  const TUB = 'M30 112 H210 V118 C206 148 190 164 160 166 H80 C50 164 34 148 30 118 Z';
  const FOAM = 'M40 112 C34 100 48 92 58 98 C62 86 80 86 84 96 C90 88 106 88 110 98 C114 92 124 92 128 100 L132 112 Z M166 112 C164 100 176 94 184 100 C190 92 204 94 204 104 C210 104 212 110 208 112 Z';
  const head: Pt = [148, 88];
  draw('baden', picture(
    pencil(rect(16, 26, 208, 86, { fill: P.sky })),
    pen(rect(16, 26, 208, 86), path('M16 52 H224 M16 78 H224 M50 26 V112 M84 26 V112 M118 26 V112 M152 26 V112 M186 26 V112', { 'stroke-width': 1.3 }),
      circle(head[0], head[1], 13, { fill: 'paper' }), path(TUB, { fill: 'paper' })),
    pencil(circle(head[0], head[1], 13, { fill: P.skin3 }), path(TUB, { fill: P.coral }), circle(198, 118, 4, { fill: P.skin3 })),
    pen(circle(head[0], head[1], 13),
      path(d`M${head[0] - 13.6} ${head[1] + 1} C${head[0] - 15} ${head[1] - 12} ${head[0] - 6} ${head[1] - 17.5} ${head[0] + 1} ${head[1] - 16.8} C${head[0] + 10} ${head[1] - 16} ${head[0] + 15} ${head[1] - 10} ${head[0] + 13.6} ${head[1] + 1} C${head[0] + 12} ${head[1] - 5} ${head[0] + 8} ${head[1] - 9.5} ${head[0] + 3} ${head[1] - 10} C${head[0] + 1} ${head[1] - 6} ${head[0] - 4} ${head[1] - 5} ${head[0] - 8} ${head[1] - 6} C${head[0] - 11} ${head[1] - 5} ${head[0] - 13} ${head[1] - 2} ${head[0] - 13.6} ${head[1] + 1} Z`, { fill: 'paper' }),
      path(TUB), path(roundRect(24, 106, 192, 10, 4), { fill: 'paper' }), path(FOAM, { fill: 'paper' }),
      path('M158 104 L182 104 L198 118', { 'stroke-width': 5 }), circle(198, 118, 4, { 'stroke-width': 2.2 }),
      path('M60 164 L54 176 M180 164 L186 176', { 'stroke-width': 3 }), path('M36 106 V94 C36 88 41 86 47 86 H56 V92', { 'stroke-width': 2.6 }),
      bubbles([[96, 74, 4], [110, 62, 3], [190, 80, 4], [176, 66, 2.6], [70, 76, 2.6]]), ground(20, 220)),
  ));
}

{
  // Showering: head and shoulders over the screen, hands in the lather, the spray on.
  const who = { skin: P.skin2, hair: 'short' as const, top: P.skin2 };
  const f = person(120, who, { dy: 18, left: [[92, 64], [108, 50]], right: [[148, 64], [132, 50]], hands: { left: true, right: true }, leftLeg: [[112.5, 140], [112, 156]], rightLeg: [[127.5, 140], [128, 156]] });
  const SCREEN = 'M40 98 H200 V176 H40 Z';
  const TOWEL = 'M170 92 H200 V132 H170 Z';
  draw('duschen', picture(
    ...layers3(f),
    pen(path('M24 18 H64', { 'stroke-width': 3 }), path('M58 14 H76 L84 26 H50 Z', { fill: 'paper' }),
      path('M70 30 L88 46 M78 30 L96 44 M62 32 L80 52 M86 28 L102 40', { 'stroke-width': 1.4 }),
      bubbles([[108, 38, 5], [120, 34, 6], [132, 38, 5], [98, 46, 3.4], [142, 46, 3.4]]),
      path(SCREEN, { fill: 'paper' }), path(TOWEL, { fill: 'paper' })),
    pencil(path(SCREEN, { fill: P.sky }), path(TOWEL, { fill: P.coral })),
    pen(path(SCREEN), path('M40 98 H200', { 'stroke-width': 3 }), path('M60 112 L76 128 M64 140 L84 160', { 'stroke-width': 1.6 }),
      path(TOWEL), path('M170 120 H200 M170 126 H200', { 'stroke-width': 1.3 }),
      drop(68, 66, 0.7), drop(160, 74, 0.7), ground(20, 220)),
  ));
}

// ====================================================================================
// The kitchen's machines.

{
  // The fridge open: milk and cheese on the top shelf, apples below, lettuce in the
  // drawer, bottles in the door.
  const BODY = roundRect(52, 20, 84, 152, 6);
  const MILK = 'M64 70 V46 L68 38 H78 L82 46 V70 Z';
  const CHEESE = 'M92 70 V60 L122 52 V70 Z';
  const JAR = 'M100 112 V94 H118 V112 Z';
  const LETTUCE = 'M64 132 C62 120 74 114 82 120 C88 112 102 114 104 124 C110 122 116 126 114 132 Z';
  const DOOR = 'M136 22 L182 12 V184 L136 172 Z';
  const bottle = (x: number, y: number) => d`M${x} ${y} V${y - 16} C${x} ${y - 20} ${x + 2} ${y - 22} ${x + 3} ${y - 24} V${y - 28} H${x + 7} V${y - 24} C${x + 8} ${y - 22} ${x + 10} ${y - 20} ${x + 10} ${y - 16} V${y} Z`;
  draw('der Kühlschrank', picture(
    pencil(rect(58, 26, 72, 140, { fill: P.sky })),
    pen(path(BODY), rect(58, 26, 72, 140), path('M58 70 H130 M58 112 H130', { 'stroke-width': 2.2 }),
      path(MILK, { fill: 'paper' }), path(CHEESE, { fill: 'paper' }), path(JAR, { fill: 'paper' }),
      circle(73, 105, 7, { fill: 'paper' }), circle(87, 105, 7, { fill: 'paper' }), path(LETTUCE, { fill: 'paper' })),
    pencil(path(CHEESE, { fill: P.ochre }), circle(73, 105, 7, { fill: P.leaf }), circle(87, 105, 7, { fill: P.leaf }), path(LETTUCE, { fill: P.leaf })),
    pen(path(MILK), path('M64 46 H82 M68 38 L72 46', { 'stroke-width': 1.6 }), path(CHEESE), circle(104, 64, 2.4, { 'stroke-width': 1.6 }), circle(114, 61, 1.8, { 'stroke-width': 1.6 }),
      path(JAR), path('M98 94 H120 V89 H98 Z', { fill: 'paper', 'stroke-width': 2.2 }),
      circle(73, 105, 7), circle(87, 105, 7), path('M73 98 V95 M87 98 V95', { 'stroke-width': 1.8 }),
      path(LETTUCE), path('M84 132 C84 126 86 122 88 120', { 'stroke-width': 1.4 }),
      path(roundRect(60, 128, 68, 34, 3), { fill: 'paper' }), path('M84 136 H104', { 'stroke-width': 2.6 }),
      path(DOOR, { fill: 'paper' }), path('M141 30 L177 22 V176 L141 166 Z', { 'stroke-width': 1.4 }),
      path('M141 60 L177 53 M141 112 L177 108 M141 156 L177 158', { 'stroke-width': 2.2 }),
      path(bottle(146, 59) + bottle(162, 56), { fill: 'paper', 'stroke-width': 2 }), path(roundRect(150, 92, 18, 17, 2), { fill: 'paper', 'stroke-width': 2 }),
      rect(58, 172, 10, 4), rect(120, 172, 10, 4)),
  ));
}

{
  // The cooker: four rings on the hob, a pot on one, the oven door below.
  const TOP = 'M56 78 L72 58 H168 L184 78 Z';
  const POT = 'M74 46 L77 72 H107 L110 46 Z';
  draw('der Herd', picture(
    pencil(shadow(120, 70)),
    pen(path(TOP, { fill: 'paper' }), rect(56, 78, 128, 94, { fill: 'paper' }),
      ellipse(148, 71, 14, 3.5), ellipse(148, 71, 8, 2, { 'stroke-width': 1.6 }), ellipse(100, 63, 10, 2.5), ellipse(140, 63, 10, 2.5),
      path('M56 94 H184', { 'stroke-width': 1.8 }), ...[80, 104, 136, 160].map((x) => circle(x, 86, 4.5, { fill: 'paper', 'stroke-width': 2.2 })),
      path(roundRect(66, 102, 108, 60, 4)), path('M80 110 H160', { 'stroke-width': 3 }), path('M84 106 V110 M156 106 V110', { 'stroke-width': 2.2 }),
      path(POT, { fill: 'paper' })),
    pencil(path(POT, { fill: P.brick }), rect(82, 118, 76, 36, { fill: P.graphite })),
    pen(path(POT), ellipse(92, 46, 18, 3.5, { 'stroke-width': 2 }),
      path('M74 52 C66 52 66 60 75 60 M110 52 C118 52 118 60 109 60', { 'stroke-width': 1.8 }), steam(92, 40, 11),
      rect(82, 118, 76, 36, { rx: 3 }), path('M90 126 L100 118 M90 140 L112 118', { 'stroke-width': 1.3 }), path('M56 166 H184', { 'stroke-width': 1.8 })),
  ));
}

{
  // The dishwasher open under the worktop: the lower rack out on the door, full of
  // plates, glasses upside down in the upper rack.
  const DOOR = 'M56 132 H184 L202 158 H38 Z';
  const glass = (x: number) => d`M${x - 7} 54 H${x + 7} L${x + 9} 76 H${x - 9} Z`;
  const plates = [74, 90, 106, 122, 138, 154, 170];
  const cups = [78, 100, 122, 144, 166];
  draw('der Geschirrspüler', picture(
    pencil(rect(28, 22, 184, 12, { fill: P.camel }), rect(56, 34, 128, 98, { fill: P.graphite })),
    pen(rect(28, 22, 184, 12, { rx: 2 }), rect(56, 34, 128, 98), path('M30 34 V176 M210 34 V176', { 'stroke-width': 1.8 }),
      path(cups.map((x) => glass(x)).join(' '), { fill: 'paper', 'stroke-width': 2.2 }), path('M60 76 H180 M60 82 H180', { 'stroke-width': 1.6 }),
      path(DOOR, { fill: 'paper' }), path('M38 158 H202 V165 H38 Z', { fill: 'paper' }), rect(52, 165, 136, 11, { fill: 'paper' }),
      ...plates.map((x) => ellipse(x, 126, 7, 18, { fill: 'paper' }))),
    pencil(...plates.map((x) => ellipse(x, 126, 7, 18, { fill: P.sky }))),
    pen(...plates.map((x) => ellipse(x, 126, 7, 18)), ...plates.map((x) => ellipse(x, 126, 3.5, 11, { 'stroke-width': 1.3 })),
      path('M62 134 H178 M58 148 H182', { 'stroke-width': 2.2 }), path('M70 134 V148 M86 134 V148 M102 134 V148 M118 134 V148 M134 134 V148 M150 134 V148 M166 134 V148', { 'stroke-width': 1.4 })),
  ));
}

{
  // A filter coffee machine in steel: the jug half full on the hot plate, a drop falling.
  const BODY = 'M68 36 H172 C176 36 178 38 178 42 V172 H62 V158 C62 154 64 152 68 152 H136 V62 H68 C64 62 62 60 62 56 V42 C62 38 64 36 68 36 Z';
  const FILTER = 'M80 62 H128 L122 76 H86 Z';
  const JUG = 'M84 98 C82 92 86 90 92 90 H118 C124 90 128 92 126 98 L132 140 C133 148 126 152 105 152 C84 152 77 148 78 140 Z';
  const COFFEE = 'M81 116 H129 L132 140 C133 148 126 152 105 152 C84 152 77 148 78 140 Z';
  draw('die Kaffeemaschine', picture(
    pencil(shadow(120, 64)),
    pen(path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.graphite })),
    pen(path(BODY), path('M136 62 V152', { 'stroke-width': 1.8 }), path(roundRect(146, 74, 22, 58, 3), { fill: 'paper' }), path('M150 90 H156 M150 104 H156 M150 118 H156', { 'stroke-width': 1.3 }),
      circle(160, 162, 3, { fill: 'paper', 'stroke-width': 1.8 }), path(FILTER, { fill: 'paper' }), path(JUG, { fill: 'paper' })),
    pencil(path(COFFEE, { fill: P.brown }), path('M88 84 H122 L124 90 H86 Z', { fill: P.graphite }), drop(104, 76, 0.6, { fill: P.brown })),
    pen(path(JUG), path('M81 116 H129', { 'stroke-width': 1.6 }), path('M88 84 H122 L124 90 H86 Z'), path('M82 100 C66 100 64 132 80 134', { 'stroke-width': 3 }),
      path('M90 104 V128', { 'stroke-width': 1.6 }), drop(104, 76, 0.6)),
  ));
}

// ====================================================================================
// The laundry.

{
  // The front-loader: water and a red sock tumbling behind the round door.
  const BODY = roundRect(56, 30, 128, 142, 6);
  const SOCK = 'M104 100 C108 96 116 96 118 100 L122 116 C124 120 130 122 134 124 C138 126 136 134 130 134 C124 134 116 130 112 124 Z';
  draw('die Waschmaschine', picture(
    pencil(shadow(120, 70)),
    pen(path(BODY, { fill: 'paper' }), path('M56 58 H184', { 'stroke-width': 1.8 }), path(roundRect(66, 38, 40, 14, 2)), path('M78 45 H94', { 'stroke-width': 1.8 }),
      circle(160, 44, 8), path('M160 44 L164 39', { 'stroke-width': 1.8 }), circle(128, 45, 2.5, { 'stroke-width': 1.8 }), circle(140, 45, 2.5, { 'stroke-width': 1.8 }),
      circle(120, 114, 40, { fill: 'paper' }), circle(120, 114, 34, { 'stroke-width': 1.6 }), path(roundRect(156, 106, 7, 16, 2), { fill: 'paper', 'stroke-width': 2.2 }),
      rect(66, 172, 10, 4), rect(164, 172, 10, 4)),
    pencil(circle(120, 114, 29, { fill: P.sky }), path(SOCK, { fill: P.coral })),
    pen(circle(120, 114, 29), path('M92 110 C99 106 105 114 112 110 C119 106 125 114 132 110 C138 107 143 110 148 110', { 'stroke-width': 1.4 }),
      path(SOCK), path('M104 100 C108 104 114 104 118 100', { 'stroke-width': 1.4 }),
      bubbles([[100, 126, 2.4], [108, 134, 1.8], [140, 98, 2]]), path('M100 98 C104 92 110 90 116 90', { 'stroke-width': 1.6 })),
  ));
}

{
  // A laundrette: two rows of machines along the wall, washing tumbling in the drums.
  const cells: Pt[] = [[18, 44], [88, 44], [158, 44], [18, 108], [88, 108], [158, 108]];
  const drum = ([x, y]: Pt): Pt => [x + 32, y + 38];
  const clothes = [cells[1], cells[3], cells[5]].map((c) => { const [x, y] = drum(c); return d`M${x - 10} ${y + 2} C${x - 6} ${y - 4} ${x + 2} ${y - 2} ${x + 4} ${y + 4} C${x + 8} ${y + 2} ${x + 12} ${y + 6} ${x + 10} ${y + 10} C${x + 2} ${y + 12} ${x - 8} ${y + 10} ${x - 10} ${y + 2} Z`; });
  draw('der Waschsalon', picture(
    pen(...cells.map(([x, y]) => rect(x, y, 64, 64)), ...cells.map(([x, y]) => path(d`M${x} ${y + 12} H${x + 64}`, { 'stroke-width': 1.8 })),
      ...cells.map(([x, y]) => rect(x + 46, y + 3, 10, 6, { fill: 'paper', 'stroke-width': 1.6 })),
      ...cells.map((c) => { const [x, y] = drum(c); return circle(x, y, 20, { fill: 'paper' }); }),
      path('M8 176 H232', { 'stroke-width': 1.8 })),
    pencil(...cells.map((c) => { const [x, y] = drum(c); return circle(x, y, 15, { fill: P.sky }); }), path(clothes.join(' '), { fill: P.coral })),
    pen(...cells.map((c) => { const [x, y] = drum(c); return circle(x, y, 15, { 'stroke-width': 1.8 }); }), path(clothes.join(' '), { 'stroke-width': 1.6 })),
  ));
}

{
  // The washing, close up: a shirt, trousers, a towel and two socks pegged out. Round 1
  // showed the line between its posts and the tester named the clothesline; the posts
  // are gone and the washing fills the picture.
  const SHIRT = 'M22 41 L36 39 C41 47 51 47 56 42 L70 44 L82 60 L72 67 L67 60 V116 H27 V60 L21 66 L12 58 Z';
  const TROUSERS = 'M88 45 H132 L136 132 H116 L111 70 L106 132 H86 Z';
  const TOWEL = 'M140 46 L182 44 L184 110 L142 112 Z';
  const sock = (x: number, y: number) => d`M${x} ${y} H${x + 12} V${y + 27} C${x + 12} ${y + 32} ${x + 16} ${y + 37} ${x + 22} ${y + 37} C${x + 27} ${y + 37} ${x + 27} ${y + 45} ${x + 22} ${y + 45} H${x + 8} C${x + 3} ${y + 45} ${x} ${y + 40} ${x} ${y + 35} Z`;
  const SOCKS = sock(188, 42) + ' ' + sock(206, 39);
  const pegs = [[28, 40], [62, 43], [94, 45], [126, 45], [146, 46], [176, 44], [194, 42], [212, 39]].map(([x, y]) => rect(x - 2.5, y - 6, 5, 12, { fill: 'paper', 'stroke-width': 1.8 })).join('');
  draw('die Wäsche', picture(...shift(0, 20,
    pen(path('M6 34 C80 50 160 50 234 34', { 'stroke-width': 1.8 }), path(SHIRT, { fill: 'paper' }), path(TROUSERS, { fill: 'paper' }), path(TOWEL, { fill: 'paper' }), path(SOCKS, { fill: 'paper' })),
    pencil(path(SHIRT, { fill: P.sky }), path(TROUSERS, { fill: P.ochre }), path(TOWEL, { fill: P.coral }), path(SOCKS, { fill: P.coral })),
    pen(path(SHIRT), path('M36 39 C41 49 51 49 56 42 M27 72 H67', { 'stroke-width': 1.4 }), path(TROUSERS), path('M88 54 H132 M111 54 V70', { 'stroke-width': 1.4 }),
      path(TOWEL), path('M142 96 L184 94 M142 102 L184 100', { 'stroke-width': 1.6 }), path(SOCKS), path('M188 52 H200 M206 49 H218', { 'stroke-width': 1.4 }), pegs),
  )));
}

{
  // The laundry basket, full: a towel and a shirt heaped up, a sleeve over the rim.
  const BASKET = 'M54 98 H186 L176 168 C175 172 173 174 169 174 H71 C67 174 65 172 64 168 Z';
  const RIM = roundRect(46, 90, 148, 10, 4);
  const TOWEL = 'M58 94 C56 78 68 68 84 70 C92 62 110 62 116 72 L120 94 Z';
  const SHIRT = 'M116 94 L114 70 C120 58 140 54 152 62 C166 60 184 72 184 94 Z';
  const SLEEVE = 'M170 96 C178 102 182 116 178 132 L168 130 C170 118 168 108 162 102 Z';
  draw('der Waschkorb', picture(
    pencil(path(TOWEL, { fill: P.coral }), path(SHIRT, { fill: P.sky })),
    pen(path(TOWEL), path(SHIRT), path('M74 76 C82 80 94 80 102 76 M128 70 C134 76 142 78 150 76 M160 70 L162 80', { 'stroke-width': 1.4 }),
      path(BASKET, { fill: 'paper' }), path(RIM, { fill: 'paper' })),
    pencil(path(BASKET, { fill: P.camel }), path(RIM, { fill: P.camel })),
    pen(path(BASKET), path(RIM), path('M58 116 H182 M61 136 H179 M63 156 H177', { 'stroke-width': 1.4 }),
      path('M80 100 L82 172 M100 100 L101 172 M120 100 V172 M140 100 L139 172 M160 100 L158 172', { 'stroke-width': 1.4 }),
      path(roundRect(62, 104, 20, 7, 3.5), { fill: 'paper' }), path(roundRect(158, 104, 20, 7, 3.5), { fill: 'paper' }), path(SLEEVE, { fill: 'paper' })),
    pencil(path(SLEEVE, { fill: P.sky })),
    pen(path(SLEEVE), path('M168 126 L178 128', { 'stroke-width': 1.4 })),
  ));
}

{
  // Ironing: a white shirt on the board, the iron in one hand, the other smoothing.
  const who = { skin: P.skin4, hair: 'curly' as const, top: P.leaf };
  const f = person(104, who, { left: [[84, 96], [76, 116]], right: [[132, 86], [150, 92]], hands: { left: true, right: true } });
  const BOARD = 'M28 122 C28 114 38 110 56 110 H168 C186 110 204 116 214 122 C204 128 186 134 168 134 H56 C38 134 28 130 28 122 Z';
  const SHIRT = 'M44 116 L60 113 C64 117 72 117 76 113 L92 116 L100 122 L92 127 V131 H52 V127 L36 122 Z';
  const IRON = 'M130 120 H184 C178 110 168 104 154 104 H138 C133 104 130 110 130 120 Z';
  draw('das Bügeln', picture(
    pen(f.back),
    pencil(f.fill),
    pen(f.front, path('M70 134 L150 176 M150 134 L70 176'), path(BOARD, { fill: 'paper' })),
    pen(path(BOARD), path(SHIRT, { fill: 'paper' }), path('M60 113 C64 119 72 119 76 113 M68 118 V131', { 'stroke-width': 1.4 }),
      path(IRON, { fill: 'paper' })),
    pencil(path(IRON, { fill: P.sky }), circle(76, 116, 4, { fill: P.skin4 }), circle(150, 92, 4, { fill: P.skin4 })),
    pen(path(IRON), path('M134 114 H178', { 'stroke-width': 1.4 }), path('M140 104 C140 94 144 90 150 90 H160 C164 90 166 94 165 104', { 'stroke-width': 2.6 }),
      circle(76, 116, 4, { 'stroke-width': 2.2 }), circle(150, 92, 4, { 'stroke-width': 2.2 }), path('M76 116 L84 96', { 'stroke-width': 5 }), path('M150 92 L132 86', { 'stroke-width': 5 }),
      steam(196, 102, 7), ground(40, 200)),
  ));
}

{
  // A plastic bucket of water, a cloth over the rim.
  const BODY = 'M76 86 L164 86 L154 168 C153 172 150 174 146 174 H94 C90 174 87 172 86 168 Z';
  const CLOTH = 'M146 80 C152 76 160 78 166 84 L168 118 C164 122 158 120 156 116 L154 92 C152 88 149 86 146 84 Z';
  draw('der Eimer', picture(
    pencil(path(BODY, { fill: P.coral }), ellipse(120, 86, 44, 9, { fill: P.coral })),
    pen(path(BODY), ellipse(120, 86, 44, 9), path('M80 114 H160 M84 148 H156', { 'stroke-width': 1.4 }),
      path('M80 96 C72 36 168 36 160 96'), circle(80, 96, 3, { fill: 'paper', 'stroke-width': 1.8 }), circle(160, 96, 3, { fill: 'paper', 'stroke-width': 1.8 }),
      ellipse(118, 88, 36, 5.6, { fill: 'paper' }), path(CLOTH, { fill: 'paper' })),
    pencil(ellipse(118, 88, 36, 5.6, { fill: P.sky }), path(CLOTH, { fill: P.ochre })),
    pen(ellipse(118, 88, 36, 5.6, { 'stroke-width': 1.4 }), path(CLOTH), path('M158 88 L160 114', { 'stroke-width': 1.4 })),
  ));
}

{
  // Rubbish: two full bin bags, tied, a can and a banana skin beside them.
  const BAG1 = 'M38 172 C26 150 32 112 56 102 L52 90 L62 94 L68 84 L72 98 C96 106 104 142 96 172 Z';
  const BAG2 = 'M90 174 C80 140 94 98 128 90 L124 76 L136 82 L144 72 L146 88 C176 98 186 140 176 174 Z';
  const CAN = 'M188 160 H208 C213 160 213 174 208 174 H188 C183 174 183 160 188 160 Z';
  const PEEL = 'M24 176 C26 168 32 164 38 164 C44 164 48 168 52 174 C48 172 44 172 40 174 C36 172 30 172 24 176 Z';
  draw('der Müll', picture(
    pencil(path(BAG1, { fill: P.graphite })),
    pen(path(BAG1), path('M48 120 C52 134 50 150 46 164 M66 110 C76 122 80 140 78 160', { 'stroke-width': 1.4 }), path(BAG2, { fill: 'paper' })),
    pencil(path(BAG2, { fill: P.graphite }), path(CAN, { fill: P.brick }), path(PEEL, { fill: P.ochre })),
    pen(path(BAG2), path('M110 108 C104 126 104 148 108 168 M148 100 C160 118 164 140 160 166 M126 96 C128 106 132 112 138 114', { 'stroke-width': 1.4 }),
      path(CAN), ellipse(208, 167, 3, 7), path('M196 160 L194 174', { 'stroke-width': 1.4 }), path(PEEL), path('M38 164 V158', { 'stroke-width': 2.2 }),
      path('M216 175 L213 167 L218 161 L226 160 L231 167 L228 175 Z', { fill: 'paper' }), path('M218 161 L221 168 L231 167 M221 168 L219 175', { 'stroke-width': 1.3 }), path('M8 176 H232', { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// The chores: one figure, one tool.

{
  // Cleaning the window: a spray in one hand, the cloth on the glass in the other.
  const f = figure({
    head: [96, 46], neck: [93, 60], hip: [88, 108],
    farArm: [[92, 66], [106, 90], [122, 86]], nearArm: [[94, 66], [120, 64], [144, 52]],
    farLeg: [[86, 108], [84, 140], [82, 170]], nearLeg: [[90, 108], [96, 140], [100, 170]],
    hands: { far: false, near: false },
  }, { skin: P.skin3, hair: 'bun', top: P.coral });
  const CLOTH = 'M138 42 L154 40 L156 60 L140 62 Z';
  const BOTTLE = 'M116 90 V108 C116 112 128 112 128 108 V90 Z';
  draw('putzen', picture(
    pencil(rect(150, 28, 28, 100, { fill: P.sky }), rect(182, 28, 28, 100, { fill: P.sky })),
    pen(rect(144, 22, 72, 112, { rx: 2 }), rect(150, 28, 28, 100), rect(182, 28, 28, 100), path(roundRect(138, 134, 84, 7, 2), { fill: 'paper' }),
      sparkle(166, 96, 6), sparkle(196, 50, 5), sparkle(198, 108, 4)),
    ...layers3(f),
    pen(path(BOTTLE, { fill: 'paper' }), path('M118 90 V82 H130 L136 84 V88 H128 V90', { fill: 'paper', 'stroke-width': 2.2 }), path(CLOTH, { fill: 'paper' })),
    pencil(circle(122, 86, 4, { fill: P.skin3 }), circle(144, 52, 4, { fill: P.skin3 })),
    pen(path(BOTTLE), circle(122, 86, 4, { 'stroke-width': 2.2 }), path(CLOTH), circle(144, 52, 4, { 'stroke-width': 2.2 }),
      ticks([[139, 84, 3, -1], [140, 88, 3, 0], [139, 92, 3, 1]], 1.3), ground(52, 140)),
  ));
}

{
  // Mopping the floor, the bucket behind.
  const top: Pt = [84, 56]; const end: Pt = [164, 166];
  const f = figure({
    head: [82, 46], neck: [80, 60], hip: [74, 108], tilt: 20,
    farArm: [[78, 66], [86, 78], [96, 72]], nearArm: [[80, 66], [100, 90], [112, 94]],
    farLeg: [[72, 108], [62, 138], [54, 168]], nearLeg: [[76, 108], [88, 138], [96, 168]],
  }, { skin: P.skin1, hair: 'long', top: P.ochre });
  const BUCKET = 'M18 142 H54 L50 174 H22 Z';
  draw('wischen', picture(
    pencil(ellipse(172, 180, 44, 5, { fill: P.sky }), ellipse(36, 142, 15, 3, { fill: P.sky })),
    pen(path(BUCKET, { fill: 'paper' }), ellipse(36, 142, 18, 4), path('M20 142 C20 128 52 128 52 142', { 'stroke-width': 2 })),
    ...layers3(f),
    pen(path(line(top, end), { 'stroke-width': 3 }), path(roundRect(158, 160, 12, 8, 2), { fill: 'paper' }),
      path('M164 168 L146 178 M164 168 L154 179 M164 168 L163 180 M164 168 L172 179 M164 168 L182 178', { 'stroke-width': 2.2 }),
      circle(96, 72, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(112, 94, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(14, 140)),
    pencil(circle(96, 72, 4, { fill: P.skin1 }), circle(112, 94, 4, { fill: P.skin1 })),
  ));
}

{
  // Tidying up: the toys going back into their crate, two still on the floor.
  const f = figure({
    head: [130, 76], neck: [118, 86], hip: [92, 112], tilt: 30,
    farArm: [[116, 90], [126, 112], [134, 124]], nearArm: [[118, 90], [136, 106], [152, 114]],
    farLeg: [[90, 112], [88, 142], [86, 170]], nearLeg: [[94, 112], [100, 142], [102, 170]],
    hands: { near: false },
  }, { skin: P.skin2, hair: 'short' });
  const CRATE = rect(150, 130, 62, 46);
  draw('aufräumen', picture(
    ...layers3(f),
    pen(path('M156 130 L160 118 L172 118 L170 130 Z M184 130 C184 120 200 120 200 130', { fill: 'paper' }), rect(150, 130, 62, 46, { fill: 'paper' })),
    pencil(rect(150, 130, 62, 46, { fill: P.camel }), path('M156 130 L160 118 L172 118 L170 130 Z', { fill: P.coral }), circle(156, 112, 7, { fill: P.coral }), circle(152, 114, 4, { fill: P.skin2 }),
      rect(28, 160, 16, 16, { fill: P.coral }), circle(62, 169, 7, { fill: P.coral })),
    pen(CRATE, path('M150 145 H212 M150 160 H212', { 'stroke-width': 1.4 }), path('M156 130 L160 118 L172 118 L170 130 M184 130 C184 120 200 120 200 130'),
      circle(156, 112, 7), circle(152, 114, 4, { 'stroke-width': 2.2 }), path('M150 114 L136 106', { 'stroke-width': 5 }),
      rect(28, 160, 16, 16), circle(62, 169, 7), path('M58 163 C62 166 66 166 68 164', { 'stroke-width': 1.4 }), ground(14, 226)),
  ));
}

{
  // Moving house: a box carried out, the rest stacked by the door, a plant on top.
  const f = figure({
    head: [118, 42], neck: [115, 56], hip: [110, 104],
    farArm: [[112, 62], [126, 84], [140, 96]], nearArm: [[116, 62], [134, 88], [150, 100]],
    farLeg: [[108, 104], [98, 136], [90, 168]], nearLeg: [[112, 104], [124, 136], [134, 168]],
    hands: { far: false },
  }, { skin: P.skin4, hair: 'short', top: P.leaf });
  const BOX = 'M128 60 H182 V100 H128 Z';
  const LEAVES = 'M44 84 C36 72 38 60 46 56 C48 66 48 76 44 84 Z M48 84 C52 70 62 64 70 66 C66 76 58 82 48 84 Z M44 84 C34 82 26 76 26 68 C34 70 42 76 44 84 Z';
  draw('umziehen', picture(
    pencil(rect(18, 136, 56, 40, { fill: P.camel }), rect(24, 100, 46, 36, { fill: P.camel }), path(LEAVES, { fill: P.leaf })),
    pen(rect(18, 136, 56, 40), rect(24, 100, 46, 36), path('M18 146 H74 M24 108 H70', { 'stroke-width': 1.4 }), path('M46 136 V146 M47 100 V108', { 'stroke-width': 2.2 }),
      path(LEAVES), path('M36 84 H56 L54 100 H38 Z', { fill: 'paper' })),
    ...layers3(f),
    pen(path(BOX, { fill: 'paper' })),
    pencil(path(BOX, { fill: P.camel }), circle(150, 100, 4, { fill: P.skin4 })),
    pen(path(BOX), path('M128 70 H182', { 'stroke-width': 1.4 }), path('M155 60 V70', { 'stroke-width': 2.2 }), circle(150, 100, 4, { 'stroke-width': 2.2 }), ground(10, 200)),
  ));
}

{
  // Cooking: stirring the pot on the stove, the steam coming up. Curly hair read as a
  // chef's hat beside der Koch; this cook wears it long.
  const f = figure({
    head: [84, 44], neck: [81, 58], hip: [76, 106], tilt: 18,
    farArm: [[80, 64], [92, 88], [114, 84]], nearArm: [[82, 64], [104, 80], [118, 62]],
    farLeg: [[74, 106], [72, 138], [70, 168]], nearLeg: [[78, 106], [82, 138], [84, 168]],
  }, { skin: P.skin2, hair: 'long', top: P.sky });
  const POT = 'M124 70 L128 104 H184 L188 70 Z';
  draw('kochen', picture(
    pen(rect(108, 104, 96, 68, { fill: 'paper' }), path(roundRect(116, 120, 80, 46, 3)), rect(128, 132, 56, 24, { rx: 2 }), path('M124 114 H188', { 'stroke-width': 1.8 }),
      path(POT, { fill: 'paper' }), path('M118 62 L134 76', { 'stroke-width': 2.6 })),
    pencil(path(POT, { fill: P.brick })),
    pen(path(POT), ellipse(156, 70, 32, 4, { 'stroke-width': 2 }), path('M124 78 C114 78 114 88 125 88 M188 78 C198 78 198 88 187 88', { 'stroke-width': 1.8 }), steam(162, 58, 12)),
    ...layers3(f, { front: ground(40, 214) }),
  ));
}

{
  // Washing: hands under the tap, the lather between them.
  const BOWL = 'M36 132 C40 162 74 176 120 176 C166 176 200 162 204 132 Z';
  const TAP = 'M64 22 H80 V36 H118 C124 36 128 40 128 46 V58 H116 V50 C116 48 114 48 112 48 H72 C67 48 64 45 64 40 Z';
  const STREAM = 'M117 60 H127 L128 92 H116 Z';
  const LEFT = 'M92 98 C100 90 118 86 130 90 C136 92 136 100 130 102 C120 106 104 110 96 110 C90 110 88 102 92 98 Z';
  const RIGHT = 'M152 98 C144 90 126 88 114 92 C108 94 108 102 114 104 C124 108 140 110 148 110 C154 110 156 102 152 98 Z';
  draw('waschen', picture(
    pen(path(BOWL, { fill: 'paper' }), ellipse(120, 132, 84, 10, { fill: 'paper' }), ellipse(120, 133, 70, 6, { 'stroke-width': 1.4 }),
      path(TAP, { fill: 'paper' }), path('M58 22 H86', { 'stroke-width': 3 }), path(STREAM, { fill: 'paper' }), path(LEFT, { fill: 'paper' }), path(RIGHT, { fill: 'paper' })),
    pencil(path(STREAM, { fill: P.sky }), path(LEFT, { fill: P.skin1 }), path(RIGHT, { fill: P.skin1 })),
    pen(path(STREAM), path(LEFT), path(RIGHT), path('M18 124 L94 104', { 'stroke-width': 5 }), path('M222 124 L150 104', { 'stroke-width': 5 }),
      path('M104 96 C108 92 114 92 118 94 M140 96 C136 92 130 92 126 94', { 'stroke-width': 1.4 }),
      bubbles([[106, 84, 4], [140, 82, 4.4], [124, 114, 4], [98, 116, 3], [150, 116, 3], [114, 80, 2.4]]),
      drop(108, 120, 0.6), drop(136, 122, 0.6)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A box of powder reads as detergent, which is das Waschmittel; nothing on an unlabelled box says washing powder.', 'das Waschpulver');
skip('DOUBT', 'A tumble dryer is drawn as the washing machine is drawn; nothing in the picture parts them.', 'der Trockner');
skip('DOUBT', 'Sorting the washing reads as the washing.', 'sortieren (Wäsche)');
skip('DOUBT', 'The toilet of die Toilette; WC is what the sign on the door says, and a sign is text.', 'das WC');
skip('ABSTRACT', 'Any device or machine at all.', 'das Gerät', 'die Maschine');

// Money 01: money, paying and shopping, and the places to shop and eat out. A price, a
// unit or a currency is figures and signs, and the style draws none, so those are skipped.
import { P, d, path, circle, ellipse, pen, pencil, picture, ground, shadow, figure, layers3, mapPath, turn, roundRect, hand } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

const rot = (c: Pt, deg: number) => (dd: string) => mapPath(dd, turn(c, deg));
/** A striped awning from x0 to x1, its top at y, its scalloped edge at y + h, n panels. */
function awning(x0: number, x1: number, y: number, h: number, n: number) {
  const w = (x1 - x0) / n; const tw = (x1 - x0 - 12) / n;
  const scallop = (i: number) => d` C${x0 + i * w + w * 0.2} ${y + h + 7} ${x0 + i * w + w * 0.8} ${y + h + 7} ${x0 + (i + 1) * w} ${y + h}`;
  let outline = d`M${x0} ${y + h}`;
  for (let i = 0; i < n; i++) outline += scallop(i);
  outline += d` L${x1 - 6} ${y} H${x0 + 6} Z`;
  const stripes = Array.from({ length: n }, (_, i) => (i % 2 ? '' : d`M${x0 + 6 + i * tw} ${y} L${x0 + i * w} ${y + h}` + scallop(i) + d` L${x0 + 6 + (i + 1) * tw} ${y} Z`)).filter(Boolean).join(' ');
  return { outline, stripes };
}

// ====================================================================================
// Money and paying.

{
  // Money: two banknotes, a stack of coins, a coin standing.
  const NOTE = 'M40 58 H170 V122 H40 Z';
  const DETAIL = 'M48 66 H162 V114 H48 Z M70 90 C70 80 92 80 92 90 C92 100 70 100 70 90 Z M128 90 C128 84 136 80 142 80 C148 80 156 84 156 90 C156 96 148 100 142 100 C136 100 128 96 128 90 Z';
  const B = rot([105, 90], -10); const F = (dd: string) => mapPath(dd, (p) => { const q = turn([105, 90], 5)(p); return [q[0] + 16, q[1] + 18]; });
  const STACK = 'M150 142 C150 134 194 134 194 142 V166 C194 174 150 174 150 166 Z';
  draw('das Geld', picture(
    pencil(shadow(124, 86, 178), path(B(NOTE), { fill: P.leaf })),
    pen(path(B(NOTE), { fill: 'none' }), path(B(DETAIL), { 'stroke-width': 1.3 }), path(F(NOTE), { fill: 'paper' })),
    pencil(path(F(NOTE), { fill: P.leaf }), path(STACK, { fill: P.ochre }), circle(66, 160, 14, { fill: P.graphite })),
    pen(path(F(NOTE), { fill: 'none' }), path(F(DETAIL), { 'stroke-width': 1.3 }), path(F('M52 82 C60 76 64 104 72 98'), { 'stroke-width': 1.3 }),
      path(STACK, { fill: 'none' }), ellipse(172, 142, 22, 6.5, { fill: 'paper' }), path('M150 148 C150 154 194 154 194 148 M150 154 C150 160 194 160 194 154 M150 160 C150 166 194 166 194 160', { 'stroke-width': 1.3 }),
      ellipse(172, 142, 15, 4, { 'stroke-width': 1.3 }), circle(66, 160, 14, { fill: 'none' }), circle(66, 160, 9.5, { 'stroke-width': 1.3 })),
  ));
}

{
  // The credit card: its chip, its number as dots, the sign for paying without contact.
  const R = rot([120, 104], -8);
  const CARD = roundRect(36, 54, 168, 104, 10);
  const CHIP = 'M58 86 H84 V106 H58 Z';
  const dots = [0, 1, 2, 3].flatMap((g) => [0, 1, 2, 3].map((i) => turn([120, 104], -8)([58 + g * 34 + i * 6, 128]))).map(([x, y]) => circle(x, y, 1.5, { 'stroke-width': 2 })).join('');
  draw('die Kreditkarte', picture(
    pencil(shadow(124, 82, 172), path(R(CARD), { fill: P.sky }), path(R('M36 64 H204 V74 H36 Z'), { fill: P.sky }), path(R(CHIP), { fill: P.ochre })),
    pen(path(R(CARD), { fill: 'none' }), path(R(CHIP), { fill: 'none' }), path(R('M58 96 H84 M71 86 V106'), { 'stroke-width': 1.3 }), dots,
      path(R('M58 146 H118'), { 'stroke-width': 2.2 }), path(R('M170 84 C174 88 174 96 170 100 M177 80 C183 86 183 98 177 104 M184 76 C192 84 192 100 184 108'), { 'stroke-width': 2 })),
  ));
}

{
  // The till: keys, its screen, the drawer out with the coins in it.
  const BASE = 'M46 112 H194 V150 H46 Z';
  const KEYS = 'M62 112 L74 88 H166 L178 112 Z';
  const keyGrid = [0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4, 5].map((c) => { const y = 92 + r * 6.5; const x0 = 78 + c * 14 - (y - 88) * 0.5 + (r * 0); return d`M${x0} ${y} H${x0 + 9} V${y + 4} H${x0} Z`; })).join(' ');
  const SCREEN = 'M124 42 H190 V68 H124 Z';
  const DRAWER = 'M40 156 H200 L212 176 H28 Z';
  const coins = [[60, 166], [82, 168], [104, 165], [158, 167], [180, 166]].map(([x, y]) => ellipse(x, y, 8, 3.5, { fill: P.ochre })).join('');
  draw('die Kasse', picture(
    pencil(path(BASE, { fill: P.graphite }), path(SCREEN, { fill: P.sky })),
    pen(path('M156 68 V88', { 'stroke-width': 4 }), path(BASE, { fill: 'none' }), path(KEYS, { fill: 'paper' }), path(keyGrid, { 'stroke-width': 1.3 }), path(SCREEN, { fill: 'none' }), path('M46 150 H194', { 'stroke-width': 2 }),
      path(DRAWER, { fill: 'paper' }), path('M70 158 L64 176 M100 158 L98 176 M140 158 L142 176 M170 158 L176 176', { 'stroke-width': 1.6 })),
    pencil(coins),
    pen([[60, 166], [82, 168], [104, 165], [158, 167], [180, 166]].map(([x, y]) => ellipse(x, y, 8, 3.5, { 'stroke-width': 1.8 })).join(''), path('M120 164 H134 V172 H120 Z', { 'stroke-width': 1.6 })),
  ));
}

{
  // The tin: a can with its label, the ring pull on the lid.
  const BODY = 'M80 52 V164 C80 178 160 178 160 164 V52';
  const LABEL = 'M80 78 C80 91 160 91 160 78 V138 C160 151 80 151 80 138 Z';
  draw('die Dose', picture(
    pencil(shadow(122, 50, 176), path('M80 52 V164 C80 178 160 178 160 164 V52 C160 42 80 42 80 52 Z', { fill: P.graphite }), path(LABEL, { fill: P.coral })),
    pen(path(BODY, { fill: 'none' }), path(LABEL, { fill: 'none' }), ellipse(120, 52, 40, 11, { fill: 'paper' }), ellipse(120, 52, 34, 8, { 'stroke-width': 1.3 }),
      path('M110 50 C108 44 122 42 126 48 C128 52 122 56 116 54', { 'stroke-width': 2 }), path('M80 98 C80 111 160 111 160 98 M80 120 C80 133 160 133 160 120', { 'stroke-width': 1.6 }),
      path('M80 158 C80 171 160 171 160 158', { 'stroke-width': 1.3 })),
  ));
}

{
  // The paper bag: standing, its top edge cut in a zigzag, folded at the sides.
  let top = 'M70 56';
  for (let x = 70; x < 170; x += 10) top += d` L${x + 5} 50 L${x + 10} 56`;
  const BAG = `${top} L172 172 H68 Z`;
  draw('die Tüte', picture(
    pencil(shadow(120, 60, 176), path(BAG, { fill: P.camel })),
    pen(path(BAG, { fill: 'none' }), path('M84 56 L80 160 L68 172 M156 56 L160 160 L172 172 M80 160 H160', { 'stroke-width': 1.6 }), path('M70 70 C100 74 140 74 170 70', { 'stroke-width': 1.3 })),
  ));
}

{
  // The box: a small cardboard box, its lid open.
  const FRONT = 'M70 108 H150 V164 H70 Z';
  const SIDE = 'M150 108 L178 92 V148 L150 164 Z';
  const OPEN = 'M70 108 L98 92 H178 L150 108 Z';
  const LID = 'M98 92 L92 40 H172 L178 92 Z';
  draw('die Schachtel', picture(
    pencil(shadow(126, 60, 172), path(`${FRONT} ${SIDE} ${LID}`, { fill: P.camel }), path(OPEN, { fill: P.graphite })),
    pen(path(`${FRONT} ${SIDE} ${LID}`, { fill: 'none' }), path(OPEN, { fill: 'none' }), path('M104 92 L98 46 H166 L172 92', { 'stroke-width': 1.3 }), path('M150 108 L150 164', { 'stroke-width': 2.6 })),
  ));
}

{
  // Groceries: milk, a loaf, cheese and an apple, just bought.
  const CARTON = 'M40 82 L52 66 H76 L88 82 V170 H40 Z';
  const LOAF = 'M92 170 C88 150 96 132 124 130 C152 128 168 140 168 156 L166 170 Z';
  const CHEESE = 'M122 172 L128 150 L170 158 V172 Z';
  const APPLE = 'M198 140 C190 132 176 136 176 150 C176 162 186 172 198 168 C210 172 220 162 220 150 C220 136 206 132 198 140 Z';
  draw('die Lebensmittel', picture(
    pen(path(CARTON, { fill: 'paper' }), path(LOAF, { fill: 'paper' })),
    pencil(path('M40 112 H88 V138 H40 Z', { fill: P.coral }), path(LOAF, { fill: P.camel }), path(APPLE, { fill: P.coral })),
    pen(path(CARTON, { fill: 'none' }), path('M52 66 V82 M40 82 H88 M64 66 L60 58 H68 Z', { 'stroke-width': 1.8 }), path('M40 112 H88 M40 138 H88', { 'stroke-width': 1.6 }),
      path(LOAF, { fill: 'none' }), path('M106 146 C112 140 118 140 122 146 M134 140 C140 134 146 134 150 140', { 'stroke-width': 1.8 }), path(CHEESE, { fill: 'paper' }),
      path(APPLE, { fill: 'none' }), path('M198 140 C198 134 200 130 204 128', { 'stroke-width': 2 }), ground(28, 228)),
    pencil(path(CHEESE, { fill: P.ochre })),
    pen(path(CHEESE, { fill: 'none' }), path('M128 150 L136 158 H170', { 'stroke-width': 1.6 }), circle(146, 165, 2.6, { 'stroke-width': 1.6 }), circle(158, 167, 2, { 'stroke-width': 1.6 })),
  ));
}

{
  // The vending machine: drinks and snacks behind glass, the keypad, the tray below.
  const CAB = 'M64 24 H176 V176 H64 Z';
  const GLASS = 'M74 36 H146 V140 H74 Z';
  const rows = [56, 86, 116];
  const items = rows.flatMap((y, r) => [0, 1, 2].map((i) => { const x = 84 + i * 22; return r === 1
    ? d`M${x} ${y + 16} V${y} C${x} ${y - 6} ${x + 4} ${y - 8} ${x + 4} ${y - 14} H${x + 8} C${x + 8} ${y - 8} ${x + 12} ${y - 6} ${x + 12} ${y} V${y + 16} Z`
    : d`M${x} ${y + 16} V${y - 8} H${x + 14} V${y + 16} Z`; })).join(' ');
  draw('der Automat', picture(
    pencil(path(CAB, { fill: P.coral }), path(GLASS, { fill: P.sky })),
    pen(path(CAB, { fill: 'none' }), path(GLASS, { fill: 'none' }), path(items, { fill: 'paper', 'stroke-width': 1.8 }), path(rows.map((y) => d`M74 ${y + 17} H146`).join(' '), { 'stroke-width': 2 }),
      path('M154 40 H168 V78 H154 Z', { fill: 'paper', 'stroke-width': 2 }), path('M157 46 H160 M162 46 H165 M157 52 H160 M162 52 H165 M157 58 H160 M162 58 H165 M157 64 H160 M162 64 H165', { 'stroke-width': 1.8 }),
      path('M158 92 V106', { 'stroke-width': 3 }), path('M84 150 H156 V166 H84 Z', { fill: 'paper' }), path('M150 36 L118 140 M130 36 L98 140', { 'stroke-width': 1.3 }), ground(48, 192)),
  ));
}

{
  // The kiosk (drawing 2): a booth with no door, the seller in its hatch behind the
  // counter, magazines on its front and a newspaper on a board beside it. Drawing 1 was a
  // shopfront with papers in its window, and alone it was named "shop".
  const ROOF = 'M50 60 L116 32 L182 60 Z';
  const aw = awning(62, 170, 62, 13, 6);
  const BOOTH = 'M60 60 H172 V176 H60 Z';
  const HATCH = 'M74 84 H158 V124 H74 Z';
  const COUNTER = 'M68 124 H164 V131 H68 Z';
  const SELLER = 'M96 124 C96 112 105 108 116 108 C127 108 136 112 136 124 Z';
  const HAIR = 'M105 98 C104 88 110 85 116 85 C122 85 128 88 127 98 C123 93 109 93 105 98 Z';
  const mx = [70, 94, 118, 142];
  const mags = mx.map((x) => d`M${x} 140 H${x + 20} V166 H${x} Z`).join(' ');
  const covers = mx.map((x) => d`M${x + 4} 144 H${x + 16} V154 H${x + 4} Z`).join(' ');
  const PAPER = 'M184 112 H224 V150 H184 Z';
  const PHOTO = 'M189 126 H202 V138 H189 Z';
  draw('der Kiosk', picture(
    pen(path(ROOF, { fill: 'paper' }), path(BOOTH, { fill: 'paper' })),
    pencil(path(BOOTH, { fill: P.camel })),
    pen(path(HATCH, { fill: 'paper' }), path(aw.outline, { fill: 'paper' }), path(mags, { fill: 'paper', 'stroke-width': 1.8 }), path(COUNTER, { fill: 'paper' }),
      path('M190 148 L186 176 M218 148 L222 176 M188 164 H220', { 'stroke-width': 2.6 }), path(PAPER, { fill: 'paper' })),
    pencil(path(aw.stripes, { fill: P.sky }), circle(116, 99, 11, { fill: P.skin2 }), path(SELLER, { fill: P.sky }), path(covers, { fill: P.sky }), path(PHOTO, { fill: P.sky })),
    pen(path(aw.outline, { fill: 'none' }), circle(116, 99, 11), path(HAIR, { fill: 'paper' }), path(SELLER), path(COUNTER, { fill: 'paper' }), path(covers, { 'stroke-width': 1.3 }),
      path(mx.map((x) => d`M${x + 4} 158 H${x + 16} M${x + 4} 162 H${x + 12}`).join(' '), { 'stroke-width': 1.3 }),
      path(PAPER, { fill: 'none' }), path('M189 119 H219', { 'stroke-width': 3.5 }), path(PHOTO, { 'stroke-width': 1.6 }),
      path('M206 127 H219 M206 131.5 H219 M206 136 H219 M189 142 H219 M189 146 H212', { 'stroke-width': 1.3 }), path(BOOTH, { fill: 'none' }), ground(24, 230)),
  ));
}

{
  // The supermarket: shelves stocked high, a trolley in front of them.
  const SHELF = 'M20 30 H220 V150 H20 Z';
  const boards = [62, 100, 138].map((y) => d`M20 ${y} H220`).join(' ');
  const goods: string[] = [];
  for (let x = 26; x < 212; x += 18) goods.push(d`M${x} 62 V40 H${x + 14} V62`);
  for (let x = 26; x < 212; x += 14) goods.push(d`M${x + 2} 100 V82 C${x + 2} 78 ${x + 5} 76 ${x + 5} 70 H${x + 9} C${x + 9} 76 ${x + 12} 78 ${x + 12} 82 V100`);
  for (let x = 26; x < 212; x += 20) goods.push(d`M${x} 138 V116 C${x} 112 ${x + 16} 112 ${x + 16} 116 V138`);
  const BASKET = 'M112 122 H206 L196 160 H124 Z';
  const wires = 'M124 122 L130 160 M140 122 L144 160 M156 122 L158 160 M172 122 L172 160 M188 122 L186 160 M116 134 H203 M119 147 H200';
  draw('der Supermarkt', picture(
    pencil(path(goods.slice(0, 11).join(' ') + ' Z', { fill: P.coral }), path(goods.slice(11, 24).join(' ') + ' Z', { fill: P.leaf }), path(goods.slice(24).join(' ') + ' Z', { fill: P.ochre })),
    pen(path(SHELF, { fill: 'none' }), path(boards, { 'stroke-width': 3 }), path(goods.join(' '), { 'stroke-width': 1.6 }),
      path('M96 112 H110 L124 122', { 'stroke-width': 3 }), path(BASKET, { fill: 'paper' }), path(wires, { 'stroke-width': 1.3 }), path('M124 160 L130 170 H192 L196 160', { 'stroke-width': 2.2 }),
      circle(134, 172, 5, { fill: 'paper', 'stroke-width': 2.2 }), circle(186, 172, 5, { fill: 'paper', 'stroke-width': 2.2 }), ground(10, 230, 178)),
  ));
}

{
  // The market: two stalls under striped awnings, fruit and vegetables in crates.
  const a1 = awning(16, 116, 30, 22, 5); const a2 = awning(124, 224, 30, 22, 5);
  const crates = 'M22 120 H110 V150 H22 Z M130 120 H218 V150 H130 Z';
  const pears = [140, 156, 172].map((x) => path(d`M${x} 104 C${x - 3} 110 ${x - 8} 112 ${x - 8} 117 C${x - 8} 123 ${x + 8} 123 ${x + 8} 117 C${x + 8} 112 ${x + 3} 110 ${x} 104 Z`, { fill: 'paper' })).join('');
  const greens = 'M188 118 C184 106 194 100 198 108 C202 98 214 102 210 112 C216 112 214 120 208 120 Z';
  draw('der Markt', picture(
    pencil(path(`${a1.stripes} ${a2.stripes}`, { fill: P.coral }), path(crates, { fill: P.camel })),
    pen(path('M18 52 V176 M114 52 V176 M126 52 V176 M222 52 V176', { 'stroke-width': 3 }), path(`${a1.outline} ${a2.outline}`, { fill: 'none' }), path(crates, { fill: 'none' }), path('M22 135 H110 M130 135 H218', { 'stroke-width': 1.3 })),
    pen([32, 48, 64, 80, 96].map((x) => circle(x, 112, 8, { fill: 'paper' })).join(''), pears, path(greens, { fill: 'paper' })),
    pencil([32, 48, 64, 80, 96].map((x) => circle(x, 112, 8, { fill: P.coral })).join(''), path(greens, { fill: P.leaf })),
    pen([32, 48, 64, 80, 96].map((x) => circle(x, 112, 8)).join(''), path(greens, { fill: 'none' }), ground(10, 230)),
  ));
}

{
  // The restaurant: a table laid for dinner, the dish under its silver dome.
  const CLOTH = 'M20 128 H220 L230 172 H10 Z';
  const DOME = 'M80 112 C80 82 160 82 160 112 Z';
  draw('das Restaurant', picture(
    pencil(path(CLOTH, { fill: P.sky }), path(DOME, { fill: P.graphite }), path('M186 70 C180 82 180 92 190 96 C200 92 200 82 194 70 Z', { fill: P.coral })),
    pen(path(CLOTH, { fill: 'none' }), path('M50 128 L44 172 M190 128 L196 172', { 'stroke-width': 1.3 }), ellipse(120, 116, 52, 8, { fill: 'paper' }), path(DOME, { fill: 'none' }), circle(120, 79, 4, { fill: 'paper' }),
      path('M96 100 C98 92 104 88 110 86', { 'stroke-width': 2.2 }), path('M54 92 V124 M50 92 V102 C50 106 58 106 58 102 V92 M186 92 V124 M182 92 C178 104 182 110 186 110', { 'stroke-width': 2.2 }),
      path('M186 70 C180 82 180 92 190 96 C200 92 200 82 194 70 Z', { fill: 'none' }), path('M190 96 V118 M182 120 H198', { 'stroke-width': 2.2 }), path('M190 62 V54', { 'stroke-width': 1.6 })),
  ));
}

{
  // The café: a little round table outside under the awning, coffee and a slice of cake.
  const aw = awning(20, 220, 18, 22, 10);
  const CUP = 'M92 106 H120 C120 122 114 128 106 128 C98 128 92 122 92 106 Z';
  const CAKE = 'M136 128 L166 116 L172 128 Z';
  draw('das Café', picture(
    pencil(path(aw.stripes, { fill: P.coral }), path(CAKE, { fill: P.camel })),
    pen(path(aw.outline, { fill: 'none' }), path('M24 40 V176 M216 40 V176', { 'stroke-width': 2 }),
      path('M120 134 V172 M104 176 L120 168 L136 176', { 'stroke-width': 4 }), ellipse(120, 132, 52, 7, { fill: 'paper' }),
      path(CUP, { fill: 'paper' }), path('M120 110 C128 110 128 120 118 122', { 'stroke-width': 2 }), ellipse(106, 128, 18, 3.5, { 'stroke-width': 1.8 }),
      path('M100 98 C96 92 104 88 100 82 M110 98 C106 92 114 88 110 82', { 'stroke-width': 1.8 }), path(CAKE, { fill: 'none' }), path('M140 126 L166 120', { 'stroke-width': 1.3 }),
      path('M204 110 C204 104 214 104 214 110 V146 M200 146 H226 M204 146 L200 176 M224 146 L228 176 M204 110 V146', { 'stroke-width': 3 }), ground(16, 224)),
  ));
}

{
  // The police: the patrol car, its lights flashing on the roof.
  const BODY = 'M28 150 C26 136 32 126 46 124 L70 98 C74 94 80 92 86 92 H150 C158 92 164 96 168 102 L184 124 C204 126 214 134 214 148 V156 H28 Z';
  const WIN = 'M78 102 H118 V122 H62 Z M126 102 H156 L170 122 H126 Z';
  const LIGHT = 'M106 80 H136 V92 H106 Z';
  draw('die Polizei', picture(
    pencil(path(BODY, { fill: P.sky }), path(LIGHT, { fill: P.sky }), path(WIN, { fill: P.graphite })),
    pen(path(BODY, { fill: 'none' }), path(WIN, { fill: 'none' }), path(LIGHT, { fill: 'none' }), path('M121 80 V92', { 'stroke-width': 1.6 }), path('M30 136 H212', { 'stroke-width': 1.3 }),
      path('M96 74 L88 64 M121 72 V58 M146 74 L154 64 M92 86 L80 84 M150 86 L162 84', { 'stroke-width': 2.2 }), path('M122 102 V156', { 'stroke-width': 1.6 }),
      circle(70, 156, 16, { fill: 'paper' }), circle(70, 156, 6, { 'stroke-width': 2 }), circle(176, 156, 16, { fill: 'paper' }), circle(176, 156, 6, { 'stroke-width': 2 }),
      path('M198 134 H210 M30 140 H40', { 'stroke-width': 3 }), ground(12, 228)),
  ));
}

// ====================================================================================
// Shopping and paying.

{
  // Shopping: pushing the trolley, the bread and the greens already in it.
  const f = figure({
    head: [64, 44], neck: [66, 58], hip: [70, 104],
    farArm: [[68, 62], [86, 76], [106, 84]], nearArm: [[70, 62], [88, 78], [108, 86]],
    farLeg: [[68, 104], [58, 136], [50, 166]], nearLeg: [[72, 104], [86, 134], [92, 166]],
  }, { skin: P.skin3, hair: 'curly', top: P.leaf, trousers: P.camel });
  const BASKET = 'M118 88 H206 L196 132 H130 Z';
  const wires = 'M134 88 L140 132 M150 88 L154 132 M166 88 L168 132 M182 88 L182 132 M198 88 L194 132 M121 102 H203 M125 117 H199';
  const LOAF = 'M140 92 L156 50 C158 44 166 44 168 48 C170 52 170 56 168 60 L156 92 Z';
  const GREENS = 'M172 90 C164 74 176 64 182 72 C186 60 202 64 196 78 C204 78 204 90 196 90 Z';
  draw('einkaufen', picture(
    ...layers3(f),
    pen(path('M104 84 H114 L130 132', { 'stroke-width': 3 })),
    pencil(path(LOAF, { fill: P.camel }), path(GREENS, { fill: P.leaf })),
    pen(path(LOAF, { fill: 'none' }), path('M158 60 L164 56 M154 70 L160 66 M150 80 L156 76', { 'stroke-width': 1.6 }), path(GREENS, { fill: 'none' }),
      path(BASKET, { fill: 'paper' }), path(wires, { 'stroke-width': 1.3 }), path('M130 132 L136 156 H192 L196 132', { 'stroke-width': 2.2 }),
      circle(140, 164, 6, { fill: 'paper', 'stroke-width': 2.2 }), circle(188, 164, 6, { fill: 'paper', 'stroke-width': 2.2 }), ground(30, 220, 172)),
  ));
}

{
  // Paying: a card held to the reader, the reader saying yes.
  const READER = roundRect(118, 78, 70, 100, 12);
  const SCREEN = 'M130 90 H176 V120 H130 Z';
  const keys = [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => circle(138 + c * 15, 132 + r * 11, 3.5, { 'stroke-width': 1.6 }))).join('');
  const CARD = 'M54 52 L112 40 L120 78 L62 90 Z';
  const h = hand(74, 98, P.skin2, 1);
  draw('bezahlen', picture(
    pencil(path(READER, { fill: P.graphite }), path(SCREEN, { fill: P.sky })),
    pen(path(READER, { fill: 'none' }), path(SCREEN, { fill: 'none' }), path('M142 106 L150 114 L166 96', { 'stroke-width': 3 }), keys),
    pen(path(CARD, { fill: 'paper' })),
    pencil(path(CARD, { fill: P.sky }), path('M66 56 L76 54 L78 64 L68 66 Z', { fill: P.graphite }), h.fill),
    pen(path(CARD, { fill: 'none' }), path('M64 74 L108 65', { 'stroke-width': 1.6 }), h.ink, path('M4 96 H46 V112 H4 Z', { fill: 'paper' }),
      path('M110 30 C116 34 118 42 116 48 M118 22 C128 30 130 44 126 54', { 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'Paying is bezahlen, the same act.', 'zahlen');
skip('DOUBT', 'Buying is shopping or paying: einkaufen, bezahlen.', 'kaufen');
skip('DOUBT', 'Selling is a stall-holder with a customer, which a tester names as the market.', 'verkaufen');
skip('DOUBT', 'Shopping, as a noun, is the act: einkaufen.', 'der Einkauf');
skip('TEXT', 'A price is figures on a tag.', 'der Preis');
skip('NUMBER', 'A unit of measure is a figure on a scale.', 'das Gramm', 'das Pfund', 'der Liter', 'das Kilo');
skip('DOUBT', 'A piece is a piece of anything, which a tester names as the thing.', 'das Stück');
skip('DOUBT', 'A packet is a box: die Schachtel.', 'die Packung');
skip('TEXT', 'A shopping list is writing.', 'der Einkaufszettel', 'die Einkaufsliste');
skip('TEXT', 'A size is a figure on a label.', 'die Größe');
skip('DOUBT', 'Good value is a price, which is figures.', 'günstig');
skip('ABSTRACT', 'No thing to draw.', 'das Konto', 'überweisen', 'das Produkt', 'das Angebot');
skip('TEXT', 'A discount and a special offer are figures on a sign.', 'der Rabatt', 'das Angebot (Laden)');
skip('TEXT', 'A currency is its sign and the figures on its coins.', 'der Euro', 'der Cent');
skip('TEXT', 'A brochure is print.', 'der Prospekt');
skip('RELATION', 'A customer is one only beside the shop.', 'der Kunde');
skip('DOUBT', 'A shop is das Geschäft, drawn already.', 'der Laden');
skip('DOUBT', 'A hall is a big room, which a tester names as a room or a gym.', 'die Halle');
skip('DOUBT', 'The Oktoberfest is beer and pretzels, which a tester names instead.', 'das Oktoberfest');

// A2 shops 1: shops, paying and the things bought or carried there, plus dressing, shaving
// and sewing. A shop is known by what stands big in its window, never by a sign. Where
// A1 drew a near neighbour (Geschäft, Tasche, Geld, Automat, Bibliothek, Treppe, Markt,
// Kassierer, Koffer) the picture here is built to differ from it.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect,
  figure, layers3, hand, hanger, scaled, gleam, mapPath, turn, circlePath, shoe, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const rot = (o: Pt, deg: number) => (dd: string) => mapPath(dd, turn(o, deg));
/** A four-point sparkle. */
const spark = (x: number, y: number, r: number) =>
  d`M${x} ${y - r} C${x + 1} ${y - 2} ${x + 2} ${y - 1} ${x + r} ${y} C${x + 2} ${y + 1} ${x + 1} ${y + 2} ${x} ${y + r} C${x - 1} ${y + 2} ${x - 2} ${y + 1} ${x - r} ${y} C${x - 2} ${y - 1} ${x - 1} ${y - 2} ${x} ${y - r} Z`;
/** A striped awning from x0 to x1, its top at y, its scalloped edge at y + h. */
function awning(x0: number, x1: number, y: number, h: number, k: number) {
  const w = (x1 - x0) / k; const tw = (x1 - x0 - 12) / k;
  const scallop = (i: number) => d` C${x0 + i * w + w * 0.2} ${y + h + 7} ${x0 + i * w + w * 0.8} ${y + h + 7} ${x0 + (i + 1) * w} ${y + h}`;
  let outline = d`M${x0} ${y + h}`;
  for (let i = 0; i < k; i++) outline += scallop(i);
  outline += d` L${x1 - 6} ${y} H${x0 + 6} Z`;
  const stripes = Array.from({ length: k }, (_, i) => (i % 2 ? '' : d`M${x0 + 6 + i * tw} ${y} L${x0 + i * w} ${y + h}` + scallop(i) + d` L${x0 + 6 + (i + 1) * tw} ${y} Z`)).filter(Boolean).join(' ');
  return { outline, stripes };
}

// ====================================================================================
// Dressing and shaving.

{
  // Putting on a coat, seen from behind: one arm is in its sleeve, the coat hangs across
  // the back, the other arm reaches back into the empty sleeve; the hanger is left empty.
  const TROUSERS = 'M82 128 H134 L140 186 H114 L108 148 L102 186 H76 Z';
  const SHIRT = 'M80 72 C86 64 96 62 108 62 C120 62 132 64 138 72 L134 132 C118 136 98 136 82 132 Z';
  const COAT = 'M98 63 C86 62 74 66 70 76 L60 172 C80 180 110 180 132 172 L142 152 L140 124 C128 106 112 80 98 63 Z';
  const SLEEVE = 'M70 76 C58 82 52 100 44 134 L62 140 C66 120 70 108 76 100';
  const EMPTY = 'M138 122 C146 114 164 116 168 126 L184 180 L160 186 L140 150 Z';
  const HAIR = 'M87 46 C84 14 132 14 129 46 C130 56 126 62 120 64 C112 58 104 58 96 64 C90 62 86 56 87 46 Z';
  const ARM = 'M134 76 L170 92 L154 124';
  draw('anziehen', picture(
    pen(path(TROUSERS, { fill: 'paper' }), path(SHIRT, { fill: 'paper' }), circle(108, 42, 20, { fill: 'paper' })),
    pencil(circle(108, 42, 20, { fill: P.skin2 }), path(HAIR, { fill: P.brown })),
    pen(path(TROUSERS), path(SHIRT), circle(108, 42, 20), path(HAIR), path(COAT, { fill: 'paper' }), path(SLEEVE, { fill: 'paper' }), circle(51, 143, 7, { fill: 'paper' }),
      path(ARM, { 'stroke-width': 5.5 }), path(EMPTY, { fill: 'paper' })),
    pencil(path(COAT, { fill: P.coral }), path(SLEEVE + ' Z', { fill: P.coral }), path(EMPTY, { fill: P.coral }), circle(51, 143, 7, { fill: P.skin2 })),
    pen(path(COAT), path(SLEEVE), path('M46 126 L64 132', { 'stroke-width': 1.8 }), circle(51, 143, 7), path('M92 66 C100 74 108 74 112 68 M72 100 C70 130 68 150 66 172 M96 100 C100 130 104 150 104 176', { 'stroke-width': 1.8 }),
      path(EMPTY), ellipse(153, 122, 15, 6, { 'stroke-width': 2.2 }), path('M160 176 L182 169', { 'stroke-width': 1.8 })),
    pen(path('M154 124 L156 117', { 'stroke-width': 5.5 }), hanger(205, 46), path('M183 60 H227', {}), circle(205, 26, 3, { fill: 'paper' })),
  ));
}

{
  // Shaving: a man's head in profile, the jaw thick with foam, the safety razor coming
  // down the cheek and leaving a clean stripe of skin behind it.
  const HEAD = 'M70 70 C70 40 92 22 118 24 C146 26 158 46 158 68 C158 74 160 78 164 86 C170 94 168 98 158 98 C158 104 160 106 158 110 C160 114 158 118 154 120 C158 132 150 142 136 142 C128 142 122 140 116 138 L118 154 L82 154 L86 128 C76 116 70 92 70 70 Z';
  const BUST = 'M40 190 C42 166 58 156 82 152 C92 160 108 160 118 152 C146 156 164 166 168 190 Z';
  const HAIR = 'M72 90 C58 56 70 24 108 20 C136 14 156 28 158 52 C146 44 134 44 122 40 C118 52 106 58 98 62 C96 72 98 82 92 88 C86 78 78 78 72 90 Z';
  const FOAM = 'M96 92 C88 98 90 110 98 114 C92 124 100 136 112 136 C112 148 132 154 140 146 C150 154 166 146 162 134 C174 128 170 112 160 112 C166 102 154 94 146 100 C142 92 130 92 128 100 C124 92 112 92 110 98 C108 90 100 88 96 92 Z';
  const STRIPE = 'M112 97 L130 97 L134 124 L112 128 Z';
  const EAR = 'M92 80 C86 76 80 82 84 90 C86 96 92 98 96 94';
  const RHEAD = 'M106 124 L138 118 C142 118 143 121 143 124 L144 128 L108 135 L106 130 C105 127 105 125 106 124 Z';
  const HANDLE = 'M122 130 L130 128 L150 172 L142 176 Z';
  const h = hand(150, 166, P.skin1, -1);
  draw('rasieren', picture(
    pen(path(BUST, { fill: 'paper' }), path(HEAD, { fill: 'paper' })),
    pencil(path(HEAD, { fill: P.skin1 }), path(HAIR, { fill: P.brown }), path(BUST, { fill: P.sky })),
    pen(path(BUST), path(HEAD), path(HAIR), path(EAR, { 'stroke-width': 2.2 }), path(FOAM, { fill: 'paper' }), path(STRIPE, { fill: 'paper' })),
    pencil(path(STRIPE, { fill: P.skin1 })),
    pen(path(STRIPE, { 'stroke-width': 1.8 }), path(HANDLE, { fill: 'paper' }), path(RHEAD, { fill: 'paper' }), path('M108 130 L143 123', { 'stroke-width': 3.5 }),
      path('M108 108 C106 104 108 102 110 102 M150 128 C154 128 156 124 154 122 M118 142 C120 146 126 146 128 144', { 'stroke-width': 1.6 }), h.mask),
    pencil(h.fill),
    pen(h.ink),
  ));
}

// ====================================================================================
// The clothes shop.

{
  // The fitting room: a curtain drawn across on its rail, bare legs and socks showing
  // below, jeans dropped round one foot; a shirt waits on its hook outside.
  const CURTAIN = 'M52 34 H156 C150 70 158 108 154 142 C146 148 138 138 130 144 C120 150 112 138 102 144 C92 150 82 138 72 144 C66 147 58 144 54 142 C50 108 58 70 52 34 Z';
  const FOLDS = 'M70 36 C66 70 76 110 72 144 M94 36 C98 70 92 110 102 144 M118 36 C114 70 122 110 130 144 M140 36 C144 70 136 100 140 140';
  const LEGS = 'M88 138 V170 M118 138 L122 170';
  const HEAP = 'M62 176 C60 166 72 164 80 168 C84 162 100 164 100 170 C106 170 108 176 102 176 Z';
  const SHIRT = 'M186 68 L172 76 L166 92 L174 96 L178 90 V126 H208 V90 L212 96 L220 92 L214 76 L200 68 C198 74 188 74 186 68 Z';
  draw('die Umkleidekabine', picture(
    pen(path('M42 176 V24 H166 V176', { 'stroke-width': 4 }), path(LEGS, { 'stroke-width': 5.5 }), shoe([88, 170], -1), shoe([122, 170], 1), path(HEAP, { fill: 'paper' }), path(CURTAIN, { fill: 'paper' })),
    pencil(path(CURTAIN, { fill: P.brick }), path(HEAP, { fill: P.sky }), path(SHIRT, { fill: P.ochre })),
    pen(path(CURTAIN), path(FOLDS, { 'stroke-width': 1.8 }), path('M46 30 H162', { 'stroke-width': 3 }),
      path([60, 82, 104, 126, 148].map((x) => circlePath(x, 33, 4)).join(' '), { 'stroke-width': 2 }),
      path(HEAP), path('M70 170 C78 172 90 172 96 170', { 'stroke-width': 1.6 }),
      path('M166 52 H193 C196 52 196 56 193 58 V62 M193 62 L180 72 M193 62 L206 72', { 'stroke-width': 2.2 }), path(SHIRT), path('M193 74 V126', { 'stroke-width': 1.6 }), ground(24, 224)),
  ));
}

{
  // The clothes shop: the front is one big window with two dressed tailor's dummies, a
  // frock and a jacket, under the awning; the door beside it.
  const aw = awning(16, 224, 22, 20, 9);
  const GLASS = 'M28 58 H178 V168 H28 Z';
  const DRESS = 'M56 78 C60 74 66 78 68 76 C70 78 76 74 80 78 C78 90 74 96 76 104 C82 122 90 140 94 150 C78 156 58 156 42 150 C46 140 54 122 60 104 C62 96 58 90 56 78 Z';
  const COAT = 'M116 78 L130 72 L138 92 L146 72 L160 78 L166 118 L158 120 L154 98 L156 140 H120 L122 98 L118 120 L110 118 Z';
  const SHIRT = 'M130 72 L138 92 L146 72 Z';
  const stands = 'M68 154 V164 M56 166 H80 M138 140 V164 M126 166 H150';
  const necks = 'M63 76 V68 C63 64 73 64 73 68 V76 M133 72 V64 C133 60 143 60 143 64 V72';
  draw('das Bekleidungsgeschäft', picture(
    pen(path('M22 176 V38 H218 V176', { fill: 'paper' })),
    pencil(path(aw.stripes, { fill: P.coral }), path(GLASS, { fill: P.sky })),
    pen(path(aw.outline), path(GLASS), path(DRESS, { fill: 'paper' }), path(COAT, { fill: 'paper' }), path(necks, { fill: 'paper' })),
    pencil(path(DRESS, { fill: P.coral }), path(COAT, { fill: P.graphite })),
    pen(path(DRESS), path('M60 104 C66 108 72 108 76 104 M58 122 L50 148 M68 112 V150 M78 122 L86 148', { 'stroke-width': 1.6 }), path(COAT), path(SHIRT, { fill: 'paper' }),
      path('M138 92 V140', { 'stroke-width': 1.6 }), circle(143, 108, 1.8, { 'stroke-width': 1.8 }), circle(143, 122, 1.8, { 'stroke-width': 1.8 }),
      path(stands, { 'stroke-width': 3 }), path('M188 72 H210 V176 H188 Z', { fill: 'paper' }), path('M192 78 H206 V128 H192 Z', { 'stroke-width': 1.6 }), circle(193, 140, 2.2, { 'stroke-width': 2 }), ground(10, 230)),
  ));
}

// ====================================================================================
// What is carried.

{
  // The handbag: a lady's leather bag with a short handle, a flap and a gold clasp.
  const BAG = 'M62 90 C66 84 72 82 80 82 H160 C168 82 174 84 178 90 L196 162 C198 170 192 174 184 174 H56 C48 174 42 170 44 162 Z';
  const FLAP = 'M63 89 C68 84 74 82 80 82 H160 C166 82 172 84 177 89 L182 108 C160 132 140 136 120 136 C100 136 80 132 58 108 Z';
  const HANDLE = 'M86 82 C84 30 156 30 154 82 L142 82 C144 46 96 46 98 82 Z';
  const CLASP = 'M108 126 H132 V144 C132 148 108 148 108 144 Z';
  draw('die Handtasche', picture(
    pencil(shadow(120, 82), path(BAG, { fill: P.brick }), path(HANDLE, { fill: P.brick })),
    pen(path(HANDLE), path(BAG), path(FLAP), path('M68 92 C90 88 150 88 172 92 M66 108 C86 126 104 129 120 129 C136 129 154 126 174 108 M52 164 H188', { 'stroke-width': 1.3 }),
      path(CLASP, { fill: 'paper' })),
    pencil(path(CLASP, { fill: P.ochre }), circle(92, 82, 6, { fill: P.ochre }), circle(148, 82, 6, { fill: P.ochre })),
    pen(path(CLASP), circle(120, 136, 3, { 'stroke-width': 2 }), circle(92, 82, 6, { 'stroke-width': 2 }), circle(148, 82, 6, { 'stroke-width': 2 })),
  ));
}

{
  // The wallet, open: notes in the back, cards in their slots, coins lying by it.
  const NOTES = 'M52 74 L54 38 H170 L172 74 Z';
  const NOTE2 = 'M66 74 L72 28 L186 40 L182 74 Z';
  const WALLET = 'M32 66 H208 C212 66 214 68 214 72 V152 C214 156 212 158 208 158 H32 C28 158 26 156 26 152 V72 C26 68 28 66 32 66 Z';
  const CARDS = 'M40 96 V84 C40 80 42 80 46 80 H102 C106 80 108 80 108 84 V96 Z';
  const SNAP = 'M142 90 H196 V140 H142 Z';
  draw('das Portemonnaie', picture(
    pen(path(NOTE2, { fill: 'paper' }), path(NOTES, { fill: 'paper' })),
    pencil(path(NOTE2, { fill: P.leaf }), path(NOTES, { fill: P.leaf })),
    pen(path(NOTE2), path(NOTES), path('M62 46 H160 V66 H62 Z', { 'stroke-width': 1.3 }), path(WALLET, { fill: 'paper' })),
    pencil(path(WALLET, { fill: P.brown })),
    pen(path(WALLET), path('M120 66 V158', { 'stroke-width': 2.2 }), path(CARDS, { fill: 'paper' }), path('M40 96 H108 V112 H40 Z M40 112 H108 V128 H40 Z', { fill: 'paper' }), path(SNAP, { fill: 'paper' })),
    pencil(path(CARDS, { fill: P.sky }), path('M40 112 H108 V128 H40 Z', { fill: P.sky }), path(SNAP, { fill: P.brown })),
    pen(path(CARDS), path('M40 96 H108 V112 H40 Z M40 112 H108 V128 H40 Z'), path('M48 88 H62 M48 104 H76 M48 120 H62', { 'stroke-width': 1.6 }), path(SNAP),
      path('M142 90 C150 110 188 110 196 90', { 'stroke-width': 2.2 }), circle(169, 108, 5, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M34 74 H112 M128 74 H206 M34 150 H112 M128 150 H206', { 'stroke-width': 1.3 })),
  ));
}

{
  // The rucksack for a walk: a soft round pack, flap with buckles, side pockets, a
  // rolled mat strapped on top.
  const PACK = 'M72 76 C74 58 92 52 120 52 C148 52 166 58 168 76 C176 104 176 144 170 166 C166 174 154 176 120 176 C86 176 74 174 70 166 C64 144 64 104 72 76 Z';
  const FLAP = 'M72 76 C76 58 94 52 120 52 C146 52 164 58 168 76 C170 92 168 102 164 106 C136 116 104 116 76 106 C72 102 70 92 72 76 Z';
  const POCKET = 'M88 130 C88 124 96 122 120 122 C144 122 152 124 152 130 L150 162 C148 168 92 168 90 162 Z';
  const SIDES = 'M68 112 C54 114 50 120 50 132 V154 C50 164 58 166 70 164 Z M172 112 C186 114 190 120 190 132 V154 C190 164 182 166 170 164 Z';
  const ROLL = roundRect(62, 26, 116, 28, 13);
  draw('der Rucksack', picture(
    pencil(path(ROLL, { fill: P.ochre }), path(PACK, { fill: P.leaf }), path(SIDES, { fill: P.leaf })),
    pen(path(SIDES), path(PACK), path(FLAP), path(POCKET), path('M104 134 H136', { 'stroke-width': 2.2 }),
      path('M106 54 C106 42 134 42 134 54', { 'stroke-width': 4 }), path(ROLL, { fill: 'none' }),
      path(circlePath(75, 40, 7), { 'stroke-width': 1.8 }), path('M50 128 H68 M172 128 H190', { 'stroke-width': 1.6 })),
    pen(path('M86 26 H98 V58 H86 Z M142 26 H154 V58 H142 Z M88 80 H100 V128 H88 Z M140 80 H152 V128 H140 Z', { fill: 'paper' })),
    pencil(path('M86 26 H98 V58 H86 Z M142 26 H154 V58 H142 Z M88 80 H100 V128 H88 Z M140 80 H152 V128 H140 Z', { fill: P.brown })),
    pen(path('M86 26 H98 V58 H86 Z M142 26 H154 V58 H142 Z M88 80 H100 V128 H88 Z M140 80 H152 V128 H140 Z'),
      path('M84 110 H104 V120 H84 Z M136 110 H156 V120 H136 Z', { fill: 'paper', 'stroke-width': 2.2 })),
  ));
}

// ====================================================================================
// Money.

{
  // One coin, big: two metals as a euro piece has, an oak sprig struck in the middle, a
  // ridged edge; a second coin lies flat behind it.
  const FACE = circlePath(112, 94, 68);
  const EDGE = 'M112 26 C152 20 190 52 188 98 C187 138 156 168 112 162 C150 162 180 132 180 94 C180 56 150 26 112 26 Z';
  const LEAF = 'M112 124 C100 122 98 114 104 110 C92 108 92 96 102 96 C94 88 100 78 108 82 C104 72 108 62 112 58 C116 62 120 72 116 82 C124 78 130 88 122 96 C132 96 132 108 120 110 C126 114 124 122 112 124 Z';
  const FLAT = 'M152 160 C152 150 212 150 212 160 V166 C212 176 152 176 152 166 Z';
  draw('die Münze', picture(
    pencil(shadow(122, 76), path(FACE, { fill: P.ochre }), path(EDGE, { fill: P.ochre })),
    pen(path(EDGE), path(FACE), path('M150 33 L157 29 M164 43 L172 40 M175 57 L182 55 M181 74 L188 73 M181 112 L188 115 M175 130 L182 134 M164 145 L170 150', { 'stroke-width': 1.3 }),
      path(circlePath(112, 94, 49), { fill: 'paper' })),
    pencil(path(circlePath(112, 94, 49), { fill: P.graphite })),
    pen(path(circlePath(112, 94, 49)), path(circlePath(112, 94, 60), { 'stroke-width': 1.3 }), path(LEAF), path('M112 76 V136 M112 98 L104 92 M112 108 L120 102', { 'stroke-width': 1.8 }),
      path(FLAT, { fill: 'paper' })),
    pencil(path(FLAT, { fill: P.ochre })),
    pen(path(FLAT), ellipse(182, 160, 30, 7.5), ellipse(182, 160, 20, 4.5, { 'stroke-width': 1.3 }), path(spark(204, 40, 10) + ' ' + spark(34, 140, 7), { 'stroke-width': 1.8 })),
  ));
}

{
  // The cash machine in the wall: screen, keypad, the card in its slot, and a hand
  // taking the notes from the tray.
  const CAB = roundRect(48, 20, 144, 156, 8);
  const SCREEN = 'M66 34 H174 V88 H66 Z';
  const PAD = 'M66 98 H122 V136 H66 Z';
  const keys = [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => rect(71 + k * 17, 102 + r * 11, 12, 7, { rx: 2, 'stroke-width': 1.6 }))).join('');
  const NOTE = 'M80 148 H146 L150 180 H76 Z';
  const h = hand(160, 172, P.skin3, -1);
  draw('der Geldautomat', picture(
    pencil(path(CAB, { fill: P.graphite }), path(SCREEN, { fill: P.sky })),
    pen(path(CAB), path(SCREEN), path('M82 48 H158 M96 60 H144', { 'stroke-width': 1.8 }), path('M70 70 H80 M160 70 H170 M70 80 H80 M160 80 H170', { 'stroke-width': 3 }),
      path(PAD, { fill: 'paper' }), keys, path('M136 108 H178', { 'stroke-width': 5 }), path('M142 108 V98', { 'stroke-width': 1.3 }),
      path('M142 108 L145 93 H173 L170 108 Z', { fill: 'paper' })),
    pencil(path('M142 108 L145 93 H173 L170 108 Z', { fill: P.sky })),
    pen(path('M142 108 L145 93 H173 L170 108 Z'), path('M149 97 H158 V103 H149 Z', { 'stroke-width': 1.6 }), path('M72 144 H156 V151 H72 Z', { fill: 'paper' }), path(NOTE, { fill: 'paper' }), h.mask),
    pencil(path(NOTE, { fill: P.sky }), h.fill),
    pen(path(NOTE), path('M87 155 H138 L140 173 H85 Z', { 'stroke-width': 1.3 }), ellipse(112, 164, 8, 6, { 'stroke-width': 1.3 }), h.ink),
  ));
}

{
  // Saving: a hand posts a coin into the piggy bank, and the stacks beside it grow.
  const PIG = 'M50 112 C50 82 78 66 112 66 C136 66 154 76 162 90 C166 88 170 88 174 90 C176 76 186 70 188 72 C190 84 188 94 184 100 C186 104 188 108 188 112 H196 C204 112 204 136 196 136 H184 C178 146 170 152 162 156 L160 174 H142 L140 162 C124 166 108 166 94 162 L92 174 H74 L72 154 C58 144 50 130 50 112 Z';
  const coinStack = (x: number, k: number) => Array.from({ length: k }, (_, i) => roundRect(x, 168 - i * 9, 26, 8, 3.5)).join(' ');
  const STACKS = coinStack(14, 2);
  const h = hand(92, 26, P.skin1, 1);
  draw('sparen', picture(
    pencil(path(PIG, { fill: P.coral })),
    pen(path(PIG), path('M50 108 C40 104 36 114 42 118 C48 122 52 112 44 108 C38 104 32 108 30 114', { 'stroke-width': 2.2 }), path('M96 74 H130', { 'stroke-width': 5 }),
      circle(160, 108, 2.6, { 'stroke-width': 2.6 }), circle(195, 119, 1.6, { 'stroke-width': 2 }), circle(195, 129, 1.6, { 'stroke-width': 2 }), path('M176 92 C178 86 182 80 185 78', { 'stroke-width': 1.6 }),
      circle(114, 48, 15, { fill: 'paper' }), h.mask),
    pencil(circle(114, 48, 15, { fill: P.ochre }), h.fill, path(STACKS + ' ' + coinStack(204, 4), { fill: P.ochre })),
    pen(circle(114, 48, 15), circle(114, 48, 9, { 'stroke-width': 1.3 }), h.ink, path(STACKS + ' ' + coinStack(204, 4), { 'stroke-width': 2.2 }), ground(6, 236, 178)),
  ));
}

{
  // The receipt coming out of the till's little printer: lines of items with their
  // sums in a column, a total under a rule, a bar code.
  const SLIP = 'M78 148 V30 L86 22 L94 30 L102 22 L110 30 L118 22 L126 30 L134 22 L142 30 L150 22 L158 30 L164 24 C160 70 166 110 162 148 Z';
  const rows = [58, 70, 82, 94].map((y, i) => d`M90 ${y} C96 ${y - 2} 102 ${y + 2} 108 ${y} ` + (i % 2 ? '' : d`C112 ${y - 2} 118 ${y + 2} ${122} ${y} `) + d`M140 ${y} H152`).join(' ');
  const bars = [92, 96, 102, 106, 109, 115, 121, 124, 130, 136, 139, 145, 150].map((x, i) => d`M${x} 126 V${142}`).join(' ');
  const BOX = 'M46 146 C46 142 50 140 54 140 H186 C190 140 194 142 194 146 L198 172 C198 175 196 176 192 176 H48 C44 176 42 175 42 172 Z';
  draw('die Quittung', picture(
    pen(path(SLIP, { fill: 'paper' })),
    pen(path('M98 40 H142 M108 47 H132', { 'stroke-width': 2.2 }), path(rows, { 'stroke-width': 1.8 }), path('M90 104 H152', { 'stroke-width': 1.3 }), path('M90 115 H114 M132 115 H152', { 'stroke-width': 3.5 }), path(bars, { 'stroke-width': 1.6 }), path(BOX, { fill: 'paper' })),
    pencil(path(BOX, { fill: P.graphite })),
    pen(path(BOX), path('M70 147 H170', { 'stroke-width': 4 }), circle(176, 162, 4, { fill: 'paper', 'stroke-width': 2 }), path('M58 162 H88', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Shops and places.

{
  // The bookshop: one big window of books shown off face out, stacked and leaning, an
  // open book hanging over the door for its sign.
  const aw = awning(16, 176, 20, 20, 7);
  const GLASS = 'M26 58 H166 V160 H26 Z';
  const B1 = 'M38 76 H74 V132 H38 Z';
  const B2 = 'M82 68 H116 V132 H82 Z';
  const B3 = mapPath('M126 80 H156 V132 H126 Z', turn([141, 132], 8));
  const PILE = 'M38 146 H92 V158 H38 Z M42 134 H88 V146 H42 Z M100 146 H154 V158 H100 Z';
  const OPEN = 'M180 46 C188 40 198 42 202 48 C206 42 216 40 224 46 V70 C216 66 206 66 202 72 C198 66 188 66 180 70 Z';
  draw('die Buchhandlung', picture(
    pen(path('M20 176 V36 H172 V176', { fill: 'paper' })),
    pencil(path(aw.stripes, { fill: P.leaf }), path(B1, { fill: P.coral }), path(B2, { fill: P.leaf }), path(B3, { fill: P.ochre }), path('M38 146 H92 V158 H38 Z', { fill: P.ochre }), path('M42 134 H88 V146 H42 Z M100 146 H154 V158 H100 Z', { fill: P.coral })),
    pen(path(aw.outline), path(GLASS), path(B1), path(B2), path(B3), path(PILE),
      path('M43 76 V132 M87 68 V132', { 'stroke-width': 1.6 }), path('M50 88 H68 V100 H50 Z M92 80 H108 M92 87 H102 M50 151 H80 M112 151 H142 M52 140 H76', { 'stroke-width': 1.6 }), circle(100, 108, 10, { 'stroke-width': 1.8 }),
      path('M192 176 V100 M186 108 H198', { 'stroke-width': 2.2 })),
    pen(path('M172 36 H212 M202 36 V46', { 'stroke-width': 2.6 }), path(OPEN, { fill: 'paper' }), path('M202 48 V72 M186 50 H196 M186 57 H196 M208 50 H218 M208 57 H218', { 'stroke-width': 1.6 }),
      path('M184 92 H214 V176 H184 Z', { fill: 'paper' }), path('M189 98 H209 V134 H189 Z', { 'stroke-width': 1.6 }), circle(189, 146, 2.2, { 'stroke-width': 2 }), ground(8, 232)),
  ));
}

{
  // The shopping centre seen inside: a glass roof, two floors of shop windows with their
  // goods, the gallery rail, an escalator between, shoppers with their bags below.
  const ROOF = 'M16 52 C50 6 190 6 224 52 Z';
  const upper = 'M22 60 H74 V92 H22 Z M94 60 H146 V92 H94 Z M166 60 H218 V92 H166 Z';
  const lower = 'M20 120 H62 V176 H20 Z M178 120 H220 V176 H178 Z';
  const goods = 'M40 68 L48 64 L56 68 L53 73 L51 71 V88 H45 V71 L43 73 Z M112 86 V72 H128 V86 Z M180 86 C182 78 192 78 196 80 L206 84 V88 H180 Z M36 132 L46 130 L52 132 L58 158 H30 Z M186 146 H212 V166 H186 Z';
  const handles = 'M116 72 C116 64 124 64 124 72 M192 146 C192 134 206 134 206 146';
  const ESC = 'M94 176 L138 110 H160 L116 176 Z';
  const shopper = (x: number, dir: 1 | -1) => ({
    ink: path(d`M${x - 3} 162 L${x - 5} 176 M${x + 3} 162 L${x + 5} 176 M${x + 4 * dir} 148 L${x + 12 * dir} 158`, { 'stroke-width': 3.5 })
      + path(d`M${x - 7} 164 C${x - 7} 140 ${x + 7} 140 ${x + 7} 164 Z`, { fill: 'paper' })
      + rect(x + 12 * dir - 5.5, 158, 11, 11, { fill: 'paper', 'stroke-width': 2 })
      + circle(x, 138, 7, { fill: 'paper' }),
    bag: rect(x + 12 * dir - 5.5, 158, 11, 11, { fill: P.ochre }),
    top: path(d`M${x - 7} 164 C${x - 7} 140 ${x + 7} 140 ${x + 7} 164 Z`, { fill: P.graphite }),
  });
  const a = shopper(158, -1); const b = shopper(82, 1);
  draw('das Einkaufszentrum', picture(
    pencil(path(ROOF, { fill: P.sky }), path(upper + ' ' + lower, { fill: P.ochre })),
    pen(path(ROOF), path('M64 52 C72 24 96 20 120 18 M176 52 C168 24 144 20 120 18 M120 18 V52 M36 36 C80 24 160 24 204 36', { 'stroke-width': 1.3 }),
      path(upper + ' ' + lower), path(goods, { fill: 'paper', 'stroke-width': 1.8 }), path(handles, { 'stroke-width': 1.8 }),
      path('M14 98 H226 M14 108 H226', { 'stroke-width': 2.2 }), path('M24 98 V108 M44 98 V108 M64 98 V108 M84 98 V108 M104 98 V108 M196 98 V108 M216 98 V108', { 'stroke-width': 1.6 }),
      path(ESC, { fill: 'paper' })),
    pencil(path(ESC, { fill: P.graphite })),
    pen(path(ESC), path('M102 164 H124 M110 152 H132 M118 140 H140 M126 128 H148 M134 116 H156', { 'stroke-width': 1.8 }), path('M90 168 L138 98 H160', { 'stroke-width': 4 }), a.ink, b.ink),
    pencil(a.bag, b.bag, a.top, b.top),
    pen(ground(10, 230)),
  ));
}

{
  // The escalator: ridged steps behind a glass side, the thick black handrail looping
  // round at both ends, two people standing still with their luggage, the way it moves.
  const STEPS = 'M14 170 H60 V152 H84 V134 H108 V116 H132 V98 H156 V80 H230 V100 H188 L96 176 H14 Z';
  const RAIL = 'M46 150 H32 C16 150 16 126 32 126 H50 L146 54 C152 50 156 48 164 48 H214 C230 48 230 70 214 70 H200';
  const RAIL2 = mapPath(RAIL, ([x, y]) => [x, y + 3.5]);
  const treads = 'M22 175 V170 M30 175 V170 M38 175 V170 M46 175 V170 M200 85 V80 M208 85 V80 M216 85 V80 M224 85 V80 M62 156 H82 M86 138 H106 M110 120 H130 M134 102 H154';
  const ARROW = 'M127.7 168.5 L189.3 120.5 L183.7 113.4 L214 110 L203.5 138.6 L197.9 131.5 L136.3 179.5 Z';
  const who = (x: number, y: number) => ({
    head: circle(x, y - 62, 10, { fill: 'paper' }),
    body: d`M${x - 11} ${y - 26} C${x - 12} ${y - 46} ${x - 8} ${y - 50} ${x} ${y - 50} C${x + 8} ${y - 50} ${x + 12} ${y - 46} ${x + 11} ${y - 26} Z`,
    legs: d`M${x - 5} ${y - 26} V${y - 2} M${x + 5} ${y - 26} V${y - 2}`,
    hair: d`M${x - 10} ${y - 60} C${x - 12} ${y - 76} ${x + 12} ${y - 76} ${x + 10} ${y - 60} C${x + 4} ${y - 67} ${x - 4} ${y - 67} ${x - 10} ${y - 60} Z`,
  });
  const a = who(95, 134); const b = who(141, 98);
  const BAG = 'M108 108 H124 L126 128 H106 Z';
  const CASE = 'M159 54 H176 V77 H159 Z';
  const arms = 'M104 90 L116 108 M150 54 L167 46';
  draw('die Rolltreppe', picture(
    pencil(path(STEPS, { fill: P.graphite })),
    pen(path(STEPS), path(treads, { 'stroke-width': 1.6 }), path(a.legs + ' ' + b.legs, { 'stroke-width': 5.5 }), path(a.body, { fill: 'paper' }), path(b.body, { fill: 'paper' }), a.head, b.head),
    pencil(path(a.body, { fill: P.coral }), path(b.body, { fill: P.coral }), path(a.hair, { fill: P.brown }), path(b.hair, { fill: P.brown })),
    pen(path(a.body), path(b.body), path(a.hair), path(b.hair), path(arms, { 'stroke-width': 4 }), path(BAG, { fill: 'paper' }), path('M112 108 C112 100 120 100 120 108', { 'stroke-width': 2 }),
      path(CASE, { fill: 'paper' }), path('M164 54 V46 H171 V54 M165 60 V72 M170 60 V72', { 'stroke-width': 2 }), circle(162, 79, 2, { 'stroke-width': 1.8 }), circle(173, 79, 2, { 'stroke-width': 1.8 }),
      path('M40 146 L56 134 M50 156 L62 147 M186 66 L196 58', { 'stroke-width': 1.3 }), path(RAIL, { 'stroke-width': 5.5 }), path(RAIL2, { 'stroke-width': 5.5 }), path(ARROW, { fill: 'paper' })),
    pencil(path(ARROW, { fill: P.coral })),
    pen(path(ARROW)),
  ));
}

{
  // The flea market: a trestle table of old odds and ends, a gramophone, a worn teddy,
  // an old lamp, a framed picture, price tags, and a crate of records under it.
  const CLOTH = 'M14 118 H226 V134 C216 130 208 138 198 134 C190 130 182 138 174 134 H14 Z';
  const HORN = 'M64 96 C58 80 30 78 14 58 C26 38 60 30 76 40 C72 58 74 78 80 90 Z';
  const MOUTH = 'M14 58 C28 66 66 54 76 40 C66 28 24 38 14 58 Z';
  const GBOX = 'M44 98 H98 V118 H44 Z';
  const TED = 'M108 118 C100 114 100 100 110 96 C100 88 104 76 112 74 C106 62 122 58 124 68 C128 66 136 66 140 68 C142 58 158 62 152 74 C160 76 164 88 154 96 C164 100 164 114 156 118 Z';
  const SHADE = 'M166 60 H192 L202 88 H156 Z';
  const FRAME = 'M196 82 H228 V118 H196 Z';
  const CRATE = 'M88 150 H152 V176 H88 Z';
  const records = 'M94 150 L98 138 H122 L124 150 M116 150 L120 134 H142 L142 150';
  const tag = (x: number, y: number) => d`M${x} ${y} L${x - 7} ${y + 8} V${y + 22} H${x + 7} V${y + 8} Z`;
  draw('der Flohmarkt', picture(
    pencil(path(HORN, { fill: P.ochre }), path(GBOX, { fill: P.brown }), path(TED, { fill: P.camel }), path(SHADE, { fill: P.brown }), path(CRATE, { fill: P.camel })),
    pen(path(HORN), path(MOUTH, { fill: 'paper' }), path(GBOX), ellipse(78, 98, 17, 3.5, { fill: 'paper', 'stroke-width': 1.8 }), path('M72 90 L78 98', { 'stroke-width': 4 }), path('M98 108 H105 V101', { 'stroke-width': 2.2 }),
      path(TED), circle(122, 80, 1.8, { 'stroke-width': 2.2 }), circle(140, 80, 1.8, { 'stroke-width': 2.2 }), ellipse(131, 87, 7, 5, { 'stroke-width': 1.6 }), path('M129 85 H133', { 'stroke-width': 3 }), path('M122 100 L130 108 M130 100 L122 108', { 'stroke-width': 1.6 }),
      path('M179 88 V112 M166 118 C166 108 192 108 192 118', { 'stroke-width': 3 }), path(SHADE), path(FRAME, { fill: 'paper' }), path('M201 87 H223 V113 H201 Z M201 108 L209 96 L214 104 L218 100 L223 108', { 'stroke-width': 1.6 })),
    pen(path(CLOTH, { fill: 'paper' }), path('M28 136 L20 176 M28 136 L38 176 M208 136 L200 176 M208 136 L218 176', { 'stroke-width': 3 }), path(records, { fill: 'paper', 'stroke-width': 2 }), path(CRATE), path('M88 162 H152 M104 150 V176 M136 150 V176', { 'stroke-width': 1.6 })),
    pen(path('M60 118 L58 138 M182 118 L184 138', { 'stroke-width': 1.3 }), path(tag(58, 138) + ' ' + tag(184, 138), { fill: 'paper', 'stroke-width': 2 }), circle(58, 146, 1.6, { 'stroke-width': 1.6 }), circle(184, 146, 1.6, { 'stroke-width': 1.6 }), ground(8, 232, 178)),
  ));
}

// ====================================================================================
// The bathroom shelf.

{
  // Perfume: a faceted glass flacon with its bulb spray, a puff of scent.
  const BOTTLE = 'M84 92 H142 C156 98 162 110 162 124 V158 C162 170 152 176 140 176 H86 C74 176 64 170 64 158 V124 C64 110 70 98 84 92 Z';
  const LIQUID = 'M68 126 C90 120 130 132 158 124 V158 C158 168 150 172 140 172 H86 C76 172 68 168 68 158 Z';
  const NECK = 'M100 92 V78 H126 V92 Z';
  const CAP = 'M94 62 H132 V78 H94 Z';
  const BULB = 'M186 66 C200 60 214 68 214 82 C214 98 196 102 188 92 C180 84 178 72 186 66 Z';
  draw('das Parfüm', picture(
    pencil(shadow(114, 62), path(LIQUID, { fill: P.coral }), path(CAP, { fill: P.ochre }), path(BULB, { fill: P.coral }), path(NECK, { fill: P.ochre })),
    pen(path(BOTTLE), path(LIQUID, { 'stroke-width': 1.6 }), path('M84 92 L90 112 V170 M142 92 L136 112 V170', { 'stroke-width': 1.3 }), path(NECK), path(CAP, { fill: 'none' }),
      path('M132 70 C150 70 154 90 168 88 C176 86 178 80 184 80', { 'stroke-width': 4 }), path(BULB), path('M94 70 H84', { 'stroke-width': 5 }),
      path('M70 62 L50 54 M68 72 H44 M70 82 L50 92', { 'stroke-width': 1.8 }),
      circle(34, 50, 2, { 'stroke-width': 1.8 }), circle(28, 70, 2.6, { 'stroke-width': 1.8 }), circle(36, 96, 2, { 'stroke-width': 1.8 }), circle(44, 40, 1.5, { 'stroke-width': 1.8 })),
  ));
}

{
  // Soap: a fat bar in its dish, foam heaped at its end and bubbles rising.
  const BAR = 'M54 112 C54 94 66 86 84 84 L150 76 C172 74 188 86 188 104 V118 C188 132 176 140 160 142 L90 150 C68 152 54 140 54 126 Z';
  const TOP = 'M54 112 C58 124 72 126 90 124 L160 116 C176 114 188 110 188 102';
  const DISH = 'M28 140 C32 166 70 176 120 176 C170 176 208 166 212 140 C196 150 164 156 120 156 C76 156 44 150 28 140 Z';
  const FOAM = [[46, 136, 12], [62, 146, 14], [82, 150, 10], [66, 128, 9], [186, 136, 9], [174, 146, 11]].map(([x, y, r]) => circle(x, y, r, { fill: 'paper', 'stroke-width': 2.2 })).join('');
  draw('die Seife', picture(
    pencil(ellipse(122, 177, 74, 4.5, { fill: P.graphite }), path(DISH, { fill: P.sky })),
    pen(path(DISH), ellipse(120, 140, 92, 16), path(BAR, { fill: 'paper' })),
    pencil(path(BAR, { fill: P.leaf })),
    pen(path(BAR), path(TOP, { 'stroke-width': 1.8 }), path('M92 106 C92 96 148 90 152 98 C156 108 96 116 92 106 Z', { 'stroke-width': 1.6 }), FOAM,
      circle(162, 48, 17), circle(128, 40, 10), circle(186, 24, 8), circle(106, 60, 7),
      path('M152 44 C152 39 156 36 160 36 M122 39 C122 36 124 34 127 34', { 'stroke-width': 1.6 })),
  ));
}

{
  // Cream for the skin: a low open jar, the cream level with its rim with one swipe out
  // of it, the screw lid leaning against it, the dab on a fingertip above.
  const JAR = 'M62 122 V158 C62 170 84 176 114 176 C144 176 166 170 166 158 V122 Z';
  const BAND = 'M62 138 C80 150 148 150 166 138 V156 C148 168 80 168 62 156 Z';
  const SWIPE = 'M86 122 C96 112 122 112 140 118 C132 126 106 132 86 122 Z';
  const LID = mapPath('M16 138 C16 98 50 98 50 138 C50 178 16 178 16 138 Z', turn([34, 140], 20));
  const LIDSIDE = mapPath('M33 108 H45 C56 108 64 122 64 138 C64 154 56 168 45 168 H33 C44 168 50 154 50 138 C50 122 44 108 33 108 Z', turn([34, 140], 20));
  const FINGER = 'M128 86 C130 78 136 74 142 72 L168 52 C176 44 184 40 194 36 L214 22 L232 50 L212 62 C206 74 196 82 184 80 C178 84 170 82 168 74 L146 90 C140 96 126 96 128 86 Z';
  const DAB = 'M122 98 C114 92 118 82 128 84 C130 76 142 78 142 86 C148 90 144 100 136 98 C134 104 124 104 122 98 Z';
  draw('die Creme', picture(
    pen(path(JAR, { fill: 'paper' })),
    pencil(path(JAR, { fill: P.sky })),
    pen(path(JAR), ellipse(114, 122, 52, 15, { fill: 'paper' }), ellipse(114, 122, 45, 11, { 'stroke-width': 1.6 }), path(SWIPE, { 'stroke-width': 2.2 }),
      path(BAND, { fill: 'paper' }), path(LIDSIDE, { fill: 'paper' }), path(LID, { fill: 'paper' })),
    pencil(path(BAND, { fill: P.ochre }), path(LID + ' ' + LIDSIDE, { fill: P.sky })),
    pen(path(BAND), path(LID), path(LIDSIDE), path(mapPath('M46 116 H58 M50 128 H63 M50 140 H64 M49 152 H61 M44 162 H55', turn([34, 140], 20)), { 'stroke-width': 1.6 }), path(mapPath('M24 138 C24 114 42 114 42 138 C42 162 24 162 24 138 Z', turn([34, 140], 20)), { 'stroke-width': 1.3 }), path(FINGER, { fill: 'paper' })),
    pencil(path(FINGER, { fill: P.skin1 })),
    pen(path(FINGER), path('M168 74 C162 66 164 58 172 56 M184 80 C178 72 180 66 188 62', { 'stroke-width': 1.8 }), path(DAB, { fill: 'paper' }), path('M128 90 C130 88 134 88 136 90', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Sewing.

{
  // Sewing: a button half sewn on the cloth, the needle going down into it, pinched by
  // the hand, the thread swung out from its eye to the other hole; stitches behind.
  const CLOTH = 'M14 118 C60 106 110 128 150 116 C176 108 204 114 226 122 L218 176 C160 166 90 186 22 174 Z';
  const h = hand(160, 98, P.skin2, -1);
  const big = (m: string) => scaled(1.4, [160, 98], m);
  const NEEDLE = 'M123 145 L127 132 L168 40 C171 32 180 36 177 43 L133 135 Z';
  const THREAD = 'M105 144 C78 112 76 62 108 48 C132 36 154 40 171 47';
  draw('nähen', picture(
    pencil(path(CLOTH, { fill: P.sky })),
    pen(path(CLOTH), path('M26 150 H38 M46 152 H58 M66 152 H78 M158 150 H170 M178 148 H190 M198 148 H210', { 'stroke-width': 3 }),
      circle(114, 150, 24, { fill: 'paper' })),
    pencil(circle(114, 150, 24, { fill: P.coral })),
    pen(circle(114, 150, 24), circle(114, 150, 17, { 'stroke-width': 1.6 }), circle(105, 144, 2.6, { 'stroke-width': 2.2 }), circle(123, 144, 2.6, { 'stroke-width': 2.2 }), circle(105, 157, 2.6, { 'stroke-width': 2.2 }), circle(123, 157, 2.6, { 'stroke-width': 2.2 }),
      path('M105 157 L123 144', { 'stroke-width': 3 }), path(NEEDLE, { fill: 'paper', 'stroke-width': 2.2 }), path('M168 50 L173 40', { 'stroke-width': 3 })),
    pencil(path(THREAD, { fill: 'none', stroke: P.coral, 'stroke-width': 5 })),
    pen(path(THREAD, { 'stroke-width': 2.2 }), big(h.mask)),
    pencil(big(h.fill)),
    pen(big(h.ink)),
  ));
}

{
  // The needle: long and tapered with its eye, the thread run through and lying in loops.
  const NEEDLE = 'M52 176 C70 148 148 62 180 28 C188 20 204 24 204 36 C204 42 200 46 192 54 C160 86 80 156 52 176 Z';
  const EYE = 'M172 48 C176 40 188 28 192 32 C196 36 184 48 176 52 C172 54 170 52 172 48 Z';
  const THREAD = 'M186 38 C198 48 222 66 208 92 C194 116 150 90 142 116 C134 144 188 140 184 162 C180 182 134 172 104 178';
  draw('die Nadel', picture(
    pencil(path(NEEDLE, { fill: P.graphite })),
    pen(path(NEEDLE), path(EYE, { fill: 'paper', 'stroke-width': 2.2 }), path('M70 160 C100 130 140 88 162 64', { 'stroke-width': 1.3 })),
    pencil(path(THREAD, { fill: 'none', stroke: P.coral, 'stroke-width': 5 })),
    pen(path(THREAD, { 'stroke-width': 1.8 }), path('M186 38 C180 36 176 40 174 46', { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// Gold and treasure.

{
  // Gold: three bars stacked, gleaming.
  const bar = (x: number, y: number) => ({
    front: d`M${x} ${y + 40} L${x + 12} ${y + 14} H${x + 68} L${x + 80} ${y + 40} Z`,
    top: d`M${x + 12} ${y + 14} L${x + 24} ${y} H${x + 76} L${x + 68} ${y + 14} Z`,
    side: d`M${x + 68} ${y + 14} L${x + 76} ${y} L${x + 90} ${y + 24} L${x + 80} ${y + 40} Z`,
  });
  const bars = [bar(30, 134), bar(120, 134), bar(74, 94)];
  const all = bars.map((b) => `${b.front} ${b.top} ${b.side}`);
  draw('das Gold', picture(
    pencil(shadow(122, 100, 176), ...all.map((s) => path(s, { fill: P.ochre }))),
    ...bars.slice(0, 2).map((b) => pen(path(`${b.front} ${b.top} ${b.side}`), path(b.front.replace('Z', ''), { 'stroke-width': 1.3 }))),
    pen(path(all[2], { fill: 'paper' })),
    pencil(path(all[2], { fill: P.ochre })),
    pen(path(all[2]), path(bars.map((b, i) => d`M${[30, 120, 74][i] + 24} ${[134, 134, 94][i] + 28} H${[30, 120, 74][i] + 54}`).join(' '), { 'stroke-width': 1.8 }),
      path(spark(64, 74, 16) + ' ' + spark(182, 92, 12) + ' ' + spark(130, 48, 9), { 'stroke-width': 2 })),
  ));
}

{
  // The treasure: an old chest thrown open, heaped with coins, a pearl string and jewels
  // spilling over its rim.
  const LID = 'M52 82 C48 40 70 24 120 24 C170 24 192 40 188 82 Z';
  const INNER = 'M62 82 C60 52 80 36 120 36 C160 36 180 52 178 82 Z';
  const HEAP = 'M54 116 C60 92 80 98 88 88 C96 74 116 76 124 86 C132 72 156 76 160 92 C176 88 184 102 186 116 Z';
  const BOX = 'M48 114 H192 L186 176 H54 Z';
  const coins: Pt[] = [[76, 104], [100, 96], [126, 104], [150, 94], [168, 108], [112, 110], [88, 110], [36, 170], [206, 172], [222, 168]];
  const GEM = 'M134 90 L142 82 H154 L160 90 L147 106 Z';
  const pearls: Pt[] = [[66, 112], [64, 122], [66, 132], [72, 140], [81, 142], [89, 137], [93, 128], [94, 119], [95, 111]];
  draw('der Schatz', picture(
    pencil(path(LID, { fill: P.brown }), path(BOX, { fill: P.brown }), path(HEAP, { fill: P.ochre })),
    pen(path(LID), path(INNER, { 'stroke-width': 1.8 }), path(HEAP), path(BOX), path('M70 114 V176 M170 114 V176 M50 126 H190 M52 164 H188', { 'stroke-width': 2.2 }),
      coins.map(([x, y]) => ellipse(x, y, 10, 6, { fill: 'paper', 'stroke-width': 2 })).join(''), path(GEM, { fill: 'paper' })),
    pencil(coins.map(([x, y]) => ellipse(x, y, 10, 6, { fill: P.ochre })).join(''), path(GEM, { fill: P.coral }), path('M108 126 H132 V148 H108 Z', { fill: P.ochre })),
    pen(coins.map(([x, y]) => ellipse(x, y, 10, 6, { 'stroke-width': 2 })).join(''), path(GEM), path('M134 90 H160 M142 82 L147 106 L154 82', { 'stroke-width': 1.3 }),
      path('M108 126 H132 V144 C132 148 108 148 108 144 Z', { fill: 'paper' }), path('M120 132 V140', { 'stroke-width': 3 }), pearls.map(([x, y]) => circle(x, y, 4.5, { fill: 'paper', 'stroke-width': 2 })).join(''),
      path(spark(30, 60, 11) + ' ' + spark(212, 46, 9) + ' ' + spark(210, 120, 7), { 'stroke-width': 1.8 }), ground(14, 232)),
  ));
}

// ====================================================================================
// At work.

{
  // The hairdresser: he stands behind a customer in a wide cape, the open scissors held
  // clear above the hair, the comb in his other hand, a snipped lock falling.
  const CAPE = 'M134 112 C142 106 158 106 166 112 C188 120 200 134 208 152 C180 160 120 160 92 152 C100 134 112 120 134 112 Z';
  const HAIR = 'M126 92 C118 56 184 54 176 92 C178 100 176 108 170 110 C172 94 168 86 162 82 C152 88 140 90 130 86 C128 94 128 102 132 110 C126 108 122 100 126 92 Z';
  const BHAIR = 'M62 48 C56 20 100 18 98 46 C92 38 84 36 78 34 C74 42 68 46 62 48 Z';
  const BODY = 'M60 70 C66 64 92 64 100 70 L108 130 H56 Z';
  const LOCKS = 'M196 104 C204 108 204 118 198 124 C200 116 198 110 192 108 Z M206 134 C212 140 210 148 204 152 C208 144 206 140 202 138 Z';
  draw('der Friseur', picture(
    pen(path('M70 130 L66 172 M94 130 L96 172', { 'stroke-width': 5.5 }), shoe([66, 170], -1), shoe([96, 170], 1),
      path('M151 156 V170', { 'stroke-width': 5.5 }), ellipse(151, 172, 30, 5, { fill: 'paper' }), path('M130 154 L126 164 M172 154 L176 164', { 'stroke-width': 5.5 }), shoe([126, 164], -1, 15), shoe([176, 164], 1, 15),
      path(BODY, { fill: 'paper' }), circle(80, 46, 17, { fill: 'paper' }), path(CAPE, { fill: 'paper' }), circle(151, 90, 23, { fill: 'paper' })),
    pencil(path(CAPE, { fill: P.coral }), circle(151, 90, 23, { fill: P.skin2 }), circle(80, 46, 17, { fill: P.skin2 })),
    pencil(path(HAIR + ' ' + BHAIR + ' ' + LOCKS, { fill: P.brown })),
    pen(path(BODY), circle(80, 46, 17), path(BHAIR), path(CAPE), path('M136 118 C132 130 124 142 118 154 M164 118 C168 130 176 142 182 154', { 'stroke-width': 1.6 }),
      path('M138 112 C146 118 156 118 164 112', { 'stroke-width': 2.2 }), circle(151, 90, 23), path(HAIR), path(LOCKS, { 'stroke-width': 1.8 })),
    pen(path('M66 74 C52 90 54 104 76 108', { 'stroke-width': 5 }), path('M94 74 C116 60 128 46 134 36', { 'stroke-width': 5 }),
      path('M76 102 H114 V109 H76 Z', { fill: 'paper', 'stroke-width': 2 }), path('M84 109 V117 M90 109 V117 M96 109 V117 M102 109 V117 M108 109 V117', { 'stroke-width': 1.8 }),
      circle(78, 108, 5, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M146 40 L182 58 M146 40 L188 38', { 'stroke-width': 3.5 }), path('M134 36 L146 40', { 'stroke-width': 3.5 }),
      circle(130, 28, 6.5, { fill: 'paper', 'stroke-width': 2.6 }), circle(128, 44, 6.5, { fill: 'paper', 'stroke-width': 2.6 }), circle(146, 40, 2, { fill: 'paper', 'stroke-width': 2 }), ground(30, 226, 177)),
  ));
}

{
  // The cashier, a woman, behind her belt: she passes a carton over the scanner, the
  // shopping waiting on the belt, the till beside her.
  const COUNTER = 'M16 130 H224 V176 H16 Z';
  const BELT = 'M16 118 H150 V130 H16 Z';
  const BODY = 'M94 130 C92 96 100 84 120 84 C140 84 150 96 148 130 Z';
  const HAIR = 'M99 62 C94 30 146 30 141 62 C142 76 146 86 154 94 C144 98 136 94 134 86 H106 C104 94 96 98 86 94 C94 86 98 76 99 62 Z';
  const CAP = 'M103 58 C104 38 136 38 137 58 C128 56 122 52 120 46 C116 54 110 58 103 58 Z';
  const BOTTLE = 'M28 118 V90 C28 84 34 82 34 76 V68 H42 V76 C42 82 48 84 48 90 V118 Z';
  const APPLE = 'M70 102 C62 96 54 102 56 110 C58 118 64 120 70 117 C76 120 82 118 84 110 C86 102 78 96 70 102 Z';
  const CARTON = 'M138 90 L146 80 H162 L170 90 V118 H138 Z';
  const till = 'M174 100 H216 V130 H174 Z';
  const SCREEN = 'M180 62 H214 V86 H180 Z';
  draw('die Kassiererin', picture(
    pen(path(HAIR, { fill: 'paper' }), path(BODY, { fill: 'paper' }), circle(120, 62, 18, { fill: 'paper' })),
    pencil(path(HAIR, { fill: P.brown }), path(BODY, { fill: P.coral }), circle(120, 62, 18, { fill: P.skin2 }), path(CAP, { fill: P.brown })),
    pen(path(HAIR), path(BODY), circle(120, 62, 18), path(CAP), path('M110 86 L120 98 L130 86', { 'stroke-width': 2 }),
      path(till, { fill: 'paper' }), path(SCREEN, { fill: 'paper' }), path('M197 86 V100 M186 70 H208 M186 78 H200', { 'stroke-width': 2.2 }), path('M180 108 H210 M180 116 H210', { 'stroke-width': 1.8 }),
      path(COUNTER, { fill: 'paper' }), path(BELT, { fill: 'paper' }), path(BOTTLE, { fill: 'paper' }), path(APPLE, { fill: 'paper' }), path(CARTON, { fill: 'paper' })),
    pencil(path(APPLE, { fill: P.coral }), path('M138 100 H170 V110 H138 Z', { fill: P.coral }), path(BOTTLE, { fill: P.brown })),
    pen(path(COUNTER), path(BELT), path('M24 118 L20 130 M44 118 L40 130 M64 118 L60 130 M84 118 L80 130 M104 118 L100 130', { 'stroke-width': 1.3 }), path(BOTTLE), path(APPLE), path('M70 102 C70 96 72 94 76 92', { 'stroke-width': 2 }),
      path(CARTON), path('M146 80 V90 M138 90 H170 M138 100 H170 M138 110 H170', { 'stroke-width': 1.6 }),
      path('M100 92 C90 110 94 116 130 108 M140 92 C158 84 180 90 170 106', { 'stroke-width': 5 }), circle(137, 107, 4.5, { fill: 'paper', 'stroke-width': 2.2 }), circle(170, 106, 4.5, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M140 126 H170', { 'stroke-width': 4 }), path('M148 122 L144 114 M155 122 V112 M162 122 L166 114', { 'stroke-width': 1.6 }), path('M60 144 V176', { 'stroke-width': 1.3 }), ground(6, 234)),
  ));
}

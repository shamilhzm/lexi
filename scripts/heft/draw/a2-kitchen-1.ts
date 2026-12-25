// A2 kitchen 1: the pots and boxes of the kitchen, what goes into them, and what is done
// there. Vessels are empty, so the picture names the vessel. Built to differ from the near
// neighbours: the pan is empty and cold (braten has flame and food), the lid is the thing
// in colour over a plain pot, the scales stand alone (wiegen stands on them), the crate is
// slatted wood and the carton has open flaps.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect,
  hand, figure, person, layers3, scaled, steam, drop, gleam, mapPath, turn, warp, counter, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const speck = (pts: Pt[], r = 1.6) => pts.map(([x, y]) => circle(x, y, r, { 'stroke-width': 1.3 })).join('');

// ====================================================================================
// Vessels.

{
  // A big enamel cooking pot, empty: two loop handles, a paper rim, the dark inside.
  const BODY = 'M50 74 C50 100 51 130 52 150 C53 166 64 174 82 174 H158 C176 174 187 166 188 150 C189 130 190 100 190 74 C190 96 50 96 50 74 Z';
  const HL = 'M51 90 C22 84 20 122 52 116 L52 106 C36 110 36 95 51 100 Z';
  const HR = 'M189 90 C218 84 220 122 188 116 L188 106 C204 110 204 95 189 100 Z';
  draw('der Topf', picture(
    pencil(shadow(120, 76, 174)),
    pen(path(BODY, { fill: 'paper' }), path(HL, { fill: 'paper' }), path(HR, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.brick }), path(HL + ' ' + HR, { fill: P.graphite })),
    pen(path(BODY), path(HL), path(HR), ellipse(120, 74, 70, 17, { fill: 'paper' })),
    pencil(ellipse(120, 76, 60, 12, { fill: P.graphite })),
    pen(ellipse(120, 75, 61, 12.5), thin('M62 79 C76 66 164 66 178 79'), thin('M52 144 C80 156 160 156 188 144'),
      gleam(66, 104, 68, 138, 3)),
  ));
}

{
  // The lid alone, tilted, its round knob on top, floating just above the plain pot with
  // the steam between: the lid is the thing in colour.
  const t = turn([120, 68], -12);
  const RIM = mapPath('M42 78 C42 64 198 64 198 78 C198 96 42 96 42 78 Z', t);
  const DOME = mapPath('M52 76 C58 48 88 38 120 38 C152 38 182 48 188 76 C170 90 70 90 52 76 Z', t);
  const KNOB = mapPath('M110 39 C110 35 114 34 114 31 C100 28 102 14 120 14 C138 14 140 28 126 31 C126 34 130 35 130 39 C124 42 116 42 110 39 Z', t);
  const POT = 'M62 128 C62 146 63 160 65 164 C68 173 76 176 86 176 H154 C164 176 172 173 175 164 C177 160 178 146 178 128 C178 144 62 144 62 128 Z';
  draw('der Deckel', picture(
    pen(path(POT, { fill: 'paper' }), ellipse(120, 128, 58, 12, { fill: 'paper' }), ellipse(120, 129, 49, 8, { 'stroke-width': 1.6 }),
      path(POT), path('M63 138 C46 134 46 156 64 153 M177 138 C194 134 194 156 176 153', { 'stroke-width': 3.5 }), thin('M66 162 C90 169 150 169 174 162'),
      path('M94 122 C88 114 100 110 94 100 M146 118 C140 110 152 106 146 96 M120 126 C114 118 126 114 120 104', { 'stroke-width': 1.8 })),
    pencil(path(RIM, { fill: P.coral })),
    pen(path(RIM), path(DOME, { fill: 'paper', stroke: 'none' })),
    pencil(path(DOME, { fill: P.coral })),
    pen(path(DOME), path(KNOB, { fill: 'paper' })),
    pencil(path(KNOB, { fill: P.graphite })),
    pen(path(KNOB)),
  ));
}

{
  // An empty frying pan from a little above: the dark floor inside a low rim, the long
  // handle with its hanging hole.
  const SIDE = 'M20 108 C20 112 26 134 34 140 C50 156 130 156 146 140 C154 134 160 112 160 108 Z';
  const HANDLE = 'M154 96 C172 88 196 74 212 62 C220 56 230 60 228 68 C228 72 226 76 220 80 C202 92 180 102 158 112 Z';
  draw('die Pfanne', picture(
    pencil(shadow(96, 62, 160)),
    pen(path(SIDE, { fill: 'paper' }), path(HANDLE, { fill: 'paper' })),
    pencil(path(SIDE, { fill: P.graphite }), path(HANDLE, { fill: P.brown })),
    pen(path(SIDE), path(HANDLE), circle(214, 69, 4, { fill: 'paper' }), ellipse(90, 108, 70, 34, { fill: 'paper' })),
    pencil(ellipse(90, 111, 57, 24, { fill: P.graphite })),
    pen(ellipse(90, 110, 59, 26), thin('M46 116 C58 93 122 93 134 116'), thin('M58 120 C62 126 70 129 78 130', 1.8)),
  ));
}

{
  // A wide, empty mixing bowl with two bands round it.
  const BODY = 'M36 84 C38 136 70 164 98 168 H142 C170 164 202 136 204 84 C190 112 50 112 36 84 Z';
  const BAND = 'M42 110 C66 134 174 134 198 110 L193 124 C166 148 74 148 47 124 Z';
  draw('die Schüssel', picture(
    pencil(shadow(120, 62, 176)),
    pen(path(BODY, { fill: 'paper' }), path('M96 167 L94 175 H146 L144 167', { fill: 'paper' })),
    pencil(path(BODY, { fill: P.leaf })),
    pen(path(BODY), path(BAND, { fill: 'paper' }), ellipse(120, 84, 84, 22, { fill: 'paper' })),
    pen(ellipse(120, 84, 84, 22), ellipse(120, 85, 76, 17, { 'stroke-width': 1.6 }), thin('M46 89 C70 108 170 108 194 89'), gleam(52, 116, 74, 146, 1)),
  ));
}

{
  // A tall porcelain coffee pot: long curved spout, high handle, a lid with its knob.
  const BODY = 'M96 62 C96 80 80 100 78 128 C76 156 86 172 100 172 H142 C156 172 166 156 164 128 C162 100 146 80 146 62 Z';
  const SPOUT = 'M84 118 C62 116 62 84 40 66 L52 58 C72 70 74 98 92 98 Z';
  const HANDLE = 'M148 74 C196 62 202 142 160 148 L159 136 C186 130 182 80 149 87 Z';
  const LID = 'M94 62 C96 44 108 40 121 40 C134 40 146 44 148 62 Z';
  draw('die Kanne', picture(
    pencil(shadow(122, 50, 175)),
    pen(path(SPOUT, { fill: 'paper' }), path(HANDLE, { fill: 'paper' })),
    pencil(path(SPOUT, { fill: P.sky }), path(HANDLE, { fill: P.sky })),
    pen(path(SPOUT), path(HANDLE), path(BODY, { fill: 'paper' }), path(LID, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.sky }), path(LID, { fill: P.sky })),
    pen(path(BODY), path(LID), circle(121, 33, 7, { fill: 'paper' }), thin('M94 70 H148'), thin('M80 148 C100 154 142 154 162 148'), gleam(92, 110, 94, 150, 3)),
  ));
}

{
  // The crockery, washed and stacked: plates, soup bowls on top, cups beside them.
  const plates = [166, 152, 138].map((y) => ellipse(92, y, 66, 10, { fill: 'paper' })).join('');
  const bowlA = 'M50 108 C52 128 68 136 92 136 C116 136 132 128 134 108 C120 118 64 118 50 108 Z';
  const bowlB = 'M50 86 C52 106 68 114 92 114 C116 114 132 106 134 86 C120 96 64 96 50 86 Z';
  const cupAt = (y: number) => d`M166 ${y} C166 ${y + 24} 174 ${y + 30} 190 ${y + 30} C206 ${y + 30} 214 ${y + 24} 214 ${y} Z`;
  const ear = (y: number) => d`M214 ${y + 6} C228 ${y + 3} 228 ${y + 23} 210 ${y + 21}`;
  draw('das Geschirr', picture(
    pencil(shadow(122, 108, 176)),
    pen(plates, thin('M36 166 C60 172 124 172 148 166 M36 152 C60 158 124 158 148 152'), ellipse(92, 137, 46, 5, { 'stroke-width': 1.6 })),
    pen(path(bowlA, { fill: 'paper' })),
    pencil(path(bowlA, { fill: P.sky })),
    pen(path(bowlA), path(bowlB, { fill: 'paper' })),
    pencil(path(bowlB, { fill: P.sky }), path(cupAt(144), { fill: P.coral }), path(cupAt(110), { fill: P.coral })),
    pen(path(bowlB), ellipse(92, 86, 42, 9, { fill: 'paper' }), path(cupAt(144)), path(ear(144)), path(cupAt(110)), path(ear(110)),
      ellipse(190, 110, 24, 5, { fill: 'paper' })),
  ));
}

{
  // A wooden chopping board with its grip and hanging hole, the cuts left on it, and a
  // kitchen knife laid beside.
  const BOARD = 'M30 62 C30 54 36 50 44 50 H160 C168 50 172 56 176 66 C180 74 186 78 196 78 H214 C226 78 226 122 214 122 H196 C186 122 180 126 176 134 C172 144 168 150 160 150 H44 C36 150 30 146 30 138 Z';
  const SIDE = 'M30 138 C30 146 36 150 44 150 H160 C168 150 172 144 176 134 C180 126 186 122 196 122 H214 C218 122 221 118 222 114 V124 C221 129 218 132 214 132 H196 C186 132 180 136 176 144 C172 154 168 160 160 160 H44 C36 160 30 156 30 148 Z';
  draw('das Schneidebrett', picture(
    pencil(shadow(122, 92, 164)),
    pen(path(SIDE, { fill: 'paper' }), path(BOARD, { fill: 'paper' })),
    pencil(path(BOARD, { fill: P.camel }), path(SIDE, { fill: P.brown })),
    pen(path(BOARD), path(SIDE), circle(206, 100, 8, { fill: 'paper' }),
      thin('M42 66 C80 62 120 70 160 64 M42 132 C76 136 110 128 158 134 M44 82 C58 80 70 82 82 81', 1.4),
      thin('M70 92 L100 112 M86 90 L112 108 M108 98 L132 116 M64 106 L84 120', 1.3)),
  ));
}

// ====================================================================================
// Doing.

{
  // Cutting: a chef's knife goes down through the cucumber on its board, one hand holding
  // the cucumber still, slices already off.
  const BOARD = 'M20 150 H220 C226 150 230 154 230 160 V166 C230 172 226 175 220 175 H20 C14 175 10 172 10 166 V160 C10 154 14 150 20 150 Z';
  const CUKE = 'M24 144 C24 126 40 124 60 124 H126 V164 H60 C40 164 24 162 24 144 Z';
  const BLADE = 'M174 90 C140 96 106 114 78 148 C112 148 150 136 182 112 Z';
  const HANDLE = mapPath(roundRect(174, 96, 54, 14, 6), turn([176, 103], -22));
  const c: Pt = [199, 94];
  const f = (p: Pt) => turn(c, -22)([c[0] + (p[0] - c[0]) * 1.25, c[1] + (p[1] - c[1]) * 1.25]);
  const big = (m: string) => warp(m, f, () => 1.25);
  const cut = hand(c[0], c[1], P.skin2, -1);
  const hold = hand(60, 122, P.skin2, 1);
  const slices: Pt[] = [[158, 148], [183, 152], [208, 154]];
  const seeds = (x: number, y: number) => [[0, -6], [-1, 1], [1, 7]].map(([dx, dy]) => circle(x + dx, y + dy, 1.3, { 'stroke-width': 1.3 })).join('');
  draw('schneiden', picture(
    pencil(path(BOARD, { fill: P.skin2 })),
    pen(path(BOARD), path(CUKE, { fill: 'paper' }), ellipse(126, 144, 9, 20, { fill: 'paper' }), ...slices.map(([x, y]) => ellipse(x, y, 10, 17, { fill: 'paper' }))),
    pencil(path(CUKE, { fill: P.leaf }), ...slices.map(([x, y]) => ellipse(x, y, 10, 17, { fill: P.leaf }))),
    pen(path(CUKE), ellipse(126, 144, 9, 20, { fill: 'paper' }), ...slices.map(([x, y]) => ellipse(x, y, 10, 17) + ellipse(x, y, 6.5, 12.5, { fill: 'paper', 'stroke-width': 1.3 }) + seeds(x, y)),
      thin('M38 148 L44 148 M52 156 L58 156 M76 152 L82 152'), hold.mask, path(BLADE, { fill: 'paper' }), path(HANDLE, { fill: 'paper' })),
    pencil(path(HANDLE, { fill: P.brown }), hold.fill),
    pen(path(BLADE), thin('M166 96 C140 104 116 118 96 138'), path(HANDLE), hold.ink, big(cut.mask)),
    pencil(big(cut.fill)),
    pen(big(cut.ink)),
  ));
}

{
  // Baking: a Gugelhupf tin pushed into the open oven with oven gloves.
  const who = { skin: P.skin1, hair: 'bun' as const, hairPencil: P.ochre, top: P.coral, garment: 'shirt' as const };
  const f = figure({
    head: [50, 58], neck: [50, 76], hip: [42, 122], tilt: 14,
    farArm: [[50, 80], [68, 100], [94, 104]], nearArm: [[50, 80], [62, 108], [90, 112]],
    farLeg: [[42, 122], [32, 148], [28, 168]], nearLeg: [[42, 122], [56, 146], [56, 168]],
    hands: { far: false, near: false },
  }, who);
  const OVEN = 'M130 44 H226 V176 H130 Z';
  const HOLE = 'M140 72 H216 V134 H140 Z';
  const DOOR = 'M140 134 H216 L228 154 H116 Z';
  const CAKE = 'M104 104 C104 82 116 76 130 76 C144 76 156 82 156 104 Z';
  const TIN = 'M98 104 H162 L158 110 H102 Z';
  const MITT = 'M86 102 C90 98 104 100 108 106 C110 114 104 118 96 117 C88 118 84 112 86 102 Z';
  draw('backen', picture(
    pen(path(OVEN, { fill: 'paper' }), path(HOLE), circle(150, 58, 4.5), circle(170, 58, 4.5), thin('M188 58 H214'),
      thin('M146 116 H214 M146 128 H214'), thin('M140 164 H216'), ground(10, 232), path(DOOR, { fill: 'paper' }), thin('M140 140 H214 L220 148 H128 Z', 1.6)),
    pencil(path(HOLE, { fill: P.coral })),
    ...layers3(f),
    pen(path(CAKE, { fill: 'paper' }), path(TIN, { fill: 'paper' })),
    pencil(path(CAKE, { fill: P.ochre }), path(MITT, { fill: P.coral })),
    pen(path(CAKE), path(TIN), thin('M116 102 C114 92 118 82 124 78 M130 102 V77 M144 102 C146 92 142 82 136 78'), path(MITT)),
  ));
}

{
  // Frying: two sausages and an egg spitting in the pan over a gas flame, a hand on the
  // handle.
  const SIDE = 'M24 106 C28 126 40 134 58 134 H128 C146 134 158 126 162 106 Z';
  const HANDLE = 'M158 108 L226 96 C232 96 234 108 228 110 L156 122 Z';
  const flame = (x: number) => d`M${x} 164 C${x - 13} 164 ${x - 14} 150 ${x - 8} 138 C${x - 7} 146 ${x - 4} 148 ${x - 2} 146 C${x - 6} 140 ${x} 136 ${x + 2} 130 C${x + 3} 140 ${x + 14} 148 ${x + 11} 156 C${x + 10} 161 ${x + 6} 164 ${x} 164 Z`;
  const flames = [62, 93, 124].map(flame).join(' ');
  const s1 = 'M44 106 C40 96 46 92 56 94 C68 98 82 98 92 92 C102 88 108 98 100 104 C86 114 56 114 44 106 Z';
  const s2 = 'M52 92 C50 82 58 80 66 82 C78 86 92 84 100 78 C110 74 114 86 106 90 C90 102 62 100 52 92 Z';
  const EGG = 'M110 104 C108 94 118 90 128 92 C140 90 152 96 148 104 C146 112 114 114 110 104 Z';
  const h = hand(206, 107, P.skin2, -1);
  draw('braten', picture(
    pencil(path(flames, { fill: P.coral })),
    pen(path(flames), path('M46 168 H140 M56 168 V176 M130 168 V176', { 'stroke-width': 3 }),
      path(SIDE, { fill: 'paper' }), path(HANDLE, { fill: 'paper' }), ellipse(93, 106, 69, 17, { fill: 'paper' })),
    pencil(path(SIDE, { fill: P.graphite }), path(HANDLE, { fill: P.graphite })),
    pen(path(SIDE), path(HANDLE), ellipse(93, 106, 69, 17), path(s2, { fill: 'paper' }), path(s1, { fill: 'paper' }), path(EGG, { fill: 'paper' })),
    pencil(path(s1, { fill: P.skin2 }), path(s2, { fill: P.skin2 }), circle(130, 101, 7, { fill: P.coral })),
    pen(path(s1), path(s2), path(EGG), circle(128, 99, 7), thin('M60 101 L64 108 M76 102 L79 110 M68 86 L72 93 M84 85 L87 92'),
      thin('M38 82 L28 70 M70 68 L68 52 M108 64 L114 50 M140 78 L150 66', 2.2), speck([[50, 58], [92, 48], [134, 54], [58, 44]], 2), h.mask),
    pencil(h.fill),
    pen(h.ink),
  ));
}

{
  // Tasting at the stove: the head tipped back, the wooden spoon's bowl at the mouth,
  // the other hand cupped under it. The counter hides the rest of the cook.
  const who = { skin: P.skin3, hair: 'short' as const, hairPencil: P.camel, top: P.sky };
  const o: Pt = [60, 150];
  const down = ([x, y]: Pt): Pt => [o[0] + (x - o[0]) / 1.5, o[1] + (y - o[1]) / 1.5];
  const f = figure({
    head: down([62, 58]), neck: down([60, 86]), hip: down([60, 156]), tilt: -18,
    farArm: [down([64, 94]), down([76, 126]), down([88, 100])], nearArm: [down([58, 96]), down([102, 128]), down([130, 90])],
    farLeg: [down([60, 156]), down([60, 160]), down([60, 164])], nearLeg: [down([60, 156]), down([62, 160]), down([62, 164])],
    farFoot: 0, nearFoot: 0, hands: { far: false, near: false },
  }, who);
  const big = (m: string) => scaled(1.5, o, m);
  const SPOON = 'M80 66 C80 56 102 57 106 68 C108 79 82 79 80 66 Z';
  const CUP = 'M86 96 C90 92 96 97 102 97 C108 97 112 93 116 90 C121 92 117 103 104 106 C96 108 88 105 86 96 Z';
  const POT = 'M152 98 L155 128 C156 133 161 136 166 136 H210 C215 136 220 133 221 128 L224 98 Z';
  const h = hand(132, 84, P.skin3, 1);
  const k = counter(12, 232, 136);
  draw('probieren', picture(
    pen(big(f.back)),
    pencil(big(f.fill)),
    pen(big(f.front), path('M104 72 L156 90', { 'stroke-width': 5 }), path(SPOON, { fill: 'paper' }), path(CUP, { fill: 'paper' }), h.mask, drop(94, 82, 0.8),
      k.mask, path(POT, { fill: 'paper' }), ellipse(188, 98, 36, 8, { fill: 'paper' })),
    pencil(path(SPOON, { fill: P.camel }), path(CUP, { fill: P.skin3 }), h.fill, k.fill, path(POT, { fill: P.sky }), ellipse(188, 99, 29, 5, { fill: P.camel })),
    pen(path(SPOON), path(CUP), thin('M102 97 C102 100 106 101 110 99'), h.ink.replace(/(<path[^>]*\/>)<path[^>]*\/>/, '$1'), k.ink, path(POT), ellipse(188, 98, 36, 8), path('M153 108 C140 106 140 120 154 118 M223 108 C234 106 234 120 222 118'), steam(194, 84, 14)),
  ));
}

{
  // Weighing yourself: both feet on the small bathroom scales, the dial in front of them.
  const who = { skin: P.skin4, hair: 'short' as const, hairPencil: P.skin4, top: P.coral, trousers: P.sky };
  const f = person(120, who, { dy: -23, left: [[94, 63], [80, 77]], right: [[146, 63], [160, 77]] });
  const TOP = 'M96 142 H144 C150 142 152 144 154 148 L162 166 H78 L86 148 C88 144 90 142 96 142 Z';
  const FRONT = 'M78 166 H162 V171 C162 175 158 177 154 177 H86 C82 177 78 175 78 171 Z';
  draw('wiegen', picture(
    pen(path(TOP, { fill: 'paper' }), path(FRONT, { fill: 'paper' })),
    pencil(path(TOP, { fill: P.coral }), path(FRONT, { fill: P.coral })),
    pen(path(TOP), path(FRONT), ellipse(120, 159, 14, 5.5, { fill: 'paper', 'stroke-width': 2.2 }), thin('M110 159 H113 M127 159 H130 M120 155 V157', 1.3), path('M120 163 L125 156', { 'stroke-width': 2.2 })),
    ...layers3(f),
  ));
}

// ====================================================================================
// The book and the scales.

{
  // A thick closed cookbook standing three-quarters on: spine, page edges and a ribbon
  // marker; on its cover a chef's hat over a crossed spoon and whisk. A mixing bowl
  // beside it.
  const COVER = 'M64 44 L166 38 C170 38 172 40 172 44 V170 C172 174 170 176 166 176 L64 172 Z';
  const SPINE = 'M64 44 L42 30 C36 34 34 38 34 44 V154 C34 158 36 160 40 162 L64 172 Z';
  const PAGES = 'M42 30 L144 22 L166 38 L64 44 Z';
  const RIBBON = 'M140 29 C154 28 164 30 166 39 L168 70 L162 64 L156 72 L154 40 C153 35 147 32 140 32 Z';
  const HAT = 'M90 92 C76 92 72 72 88 68 C86 52 108 46 116 58 C126 46 148 54 142 70 C156 74 150 94 136 92 L135 108 H92 Z';
  const BOWL = 'M164 146 C166 166 178 175 192 175 H204 C218 175 230 166 232 146 C218 156 178 156 164 146 Z';
  draw('das Kochbuch', picture(
    pen(path(SPINE, { fill: 'paper' }), path(PAGES, { fill: 'paper' }), path(COVER, { fill: 'paper' })),
    pencil(path(SPINE, { fill: P.coral }), path(COVER, { fill: P.coral })),
    pen(path(SPINE), path(PAGES), path(COVER), thin('M52 34 L150 28 M58 39 L158 33', 1.3), thin('M35 58 L63 72 M35 68 L63 82 M35 136 L63 152', 1.8),
      path(HAT, { fill: 'paper' }), thin('M92 98 H135 M104 92 V80 M122 92 V80'),
      path('M92 158 L134 122 M138 158 L104 128', { 'stroke-width': 4 }),
      ellipse(140, 117, 11, 7.5, { fill: 'paper' }),
      path('M107 131 C92 134 78 112 86 106 C94 100 112 116 107 131 Z', { fill: 'paper', 'stroke-width': 2 }), path('M107 131 C98 124 90 114 86 106 M107 131 C92 128 86 116 86 106 M107 131 C108 118 98 108 86 106', { 'stroke-width': 1.3 }),
      path(RIBBON, { fill: 'paper' }), path(BOWL, { fill: 'paper' }), ellipse(198, 146, 34, 8, { fill: 'paper' })),
    pencil(path(RIBBON, { fill: P.ochre }), path(BOWL, { fill: P.sky }), ellipse(140, 117, 11, 7.5, { fill: P.ochre })),
    pen(path(RIBBON), path(BOWL), ellipse(198, 146, 34, 8), ellipse(140, 117, 11, 7.5)),
  ));
}

{
  // Kitchen scales: an empty pan on top, a big dial with a needle below.
  const BODY = 'M76 82 H164 C172 82 176 88 178 96 L188 164 C189 172 184 176 176 176 H64 C56 176 51 172 52 164 L62 96 C64 88 68 82 76 82 Z';
  const PAN = 'M38 38 C46 62 70 70 120 70 C170 70 194 62 202 38 Z';
  const ticks = Array.from({ length: 9 }, (_, i) => { const a = ((150 + i * 30) * Math.PI) / 180; return d`M${120 + 30 * Math.cos(a)} ${128 + 30 * Math.sin(a)} L${120 + 36 * Math.cos(a)} ${128 + 36 * Math.sin(a)}`; }).join(' ');
  draw('die Waage', picture(
    pen(path(BODY, { fill: 'paper' }), rect(108, 68, 24, 14, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.leaf })),
    pen(path(BODY), circle(120, 128, 40, { fill: 'paper' }), thin(ticks, 1.8), path('M120 128 L142 108', { 'stroke-width': 3 }), circle(120, 128, 4),
      path(PAN, { fill: 'paper' })),
    pencil(path(PAN, { fill: P.graphite }), rect(108, 70, 24, 12, { fill: P.graphite })),
    pen(path(PAN), ellipse(120, 38, 82, 9, { fill: 'paper' }), thin('M50 41 C70 34 170 34 190 41')),
  ));
}

// ====================================================================================
// Boxes and baskets.

{
  // A slatted wooden crate, open on top, standing at an angle.
  const t = (x: number, y: number, w: number) => d`M${x} ${y} H${x + w} V${y + 22} H${x} Z`;
  const slats = [t(34, 86, 128), t(34, 119, 128), t(34, 152, 128)].join(' ');
  const side = 'M162 86 L208 58 V80 L162 108 Z M162 119 L208 91 V113 L162 141 Z M162 152 L208 124 V146 L162 174 Z';
  const posts = 'M34 82 H50 V176 H34 Z M146 82 H162 V176 H146 Z M196 62 L208 56 V150 L196 158 Z';
  const INSIDE = 'M34 86 L80 58 H208 L162 86 Z';
  const FRONT_IN = 'M34 86 H162 L208 58 V146 L162 174 H34 Z';
  draw('die Kiste', picture(
    pencil(shadow(122, 96, 176), path(INSIDE, { fill: P.brown }), path(FRONT_IN, { fill: P.brown })),
    pen(path(INSIDE), path('M80 58 V84', {}), path(side, { fill: 'paper' }), path(slats, { fill: 'paper' })),
    pencil(path(slats, { fill: P.camel }), path(side, { fill: P.camel })),
    pen(path(slats), path(side), path(posts, { fill: 'paper' })),
    pencil(path(posts, { fill: P.camel })),
    pen(path(posts), speck([[42, 97], [42, 130], [42, 163], [154, 97], [154, 130], [154, 163]]), thin('M62 96 C80 94 96 100 116 96 M76 130 C96 134 110 128 132 131 M64 163 H92', 1.3)),
  ));
}

{
  // A cardboard box with its flaps folded out and packing tape down the front.
  const FRONT = 'M44 92 H152 V174 H44 Z';
  const SIDE = 'M152 92 L196 70 V150 L152 174 Z';
  const HOLE = 'M44 92 L88 70 H196 L152 92 Z';
  const BACK = 'M88 70 L82 34 L186 34 L196 70 Z';
  const LFLAP = 'M44 92 L14 66 L60 44 L88 70 Z';
  const RFLAP = 'M152 92 L174 118 L222 92 L196 70 Z';
  const FFLAP = 'M44 92 H152 L146 116 H36 Z';
  const TAPE = 'M84 92 H108 V174 H84 Z';
  draw('der Karton', picture(
    pencil(path(HOLE, { fill: P.ochre })),
    pen(path(HOLE), path(BACK, { fill: 'paper' }), path(LFLAP, { fill: 'paper' }), path(FRONT, { fill: 'paper' }), path(SIDE, { fill: 'paper' })),
    pencil(path(BACK, { fill: P.camel }), path(LFLAP, { fill: P.camel }), path(FRONT, { fill: P.camel }), path(SIDE, { fill: P.camel }), path(TAPE, { fill: P.graphite })),
    pen(path(BACK), path(LFLAP), path(FRONT), path(SIDE), thin(TAPE), ground(16, 224), path(RFLAP, { fill: 'paper' }), path(FFLAP, { fill: 'paper' })),
    pencil(path(RFLAP, { fill: P.camel }), path(FFLAP, { fill: P.camel })),
    pen(path(RFLAP), path(FFLAP), thin('M92 40' + Array.from({ length: 10 }, (_, i) => d` Q${96 + i * 8} ${i % 2 ? 45 : 35} ${100 + i * 8} ${40}`).join(''), 1.3)),
  ));
}

{
  // A round wicker basket, empty, with its high handle.
  const BODY = 'M42 104 C46 130 54 158 62 168 C70 178 170 178 178 168 C186 158 194 130 198 104 C180 126 60 126 42 104 Z';
  const HANDLE = 'M46 104 C46 6 194 6 194 104 H180 C180 26 60 26 60 104 Z';
  const stakes = 'M62 115 L76 170 M90 121 L96 174 M120 122 V175 M150 121 L144 174 M178 115 L164 170';
  const wave = (y: number, sag: number) => d`M50 ${y}` + Array.from({ length: 10 }, (_, i) => d` Q${57 + i * 14} ${y + sag * Math.sin(((i + 0.5) / 10) * Math.PI) + (i % 2 ? -6 : 8)} ${64 + i * 14} ${y + sag * Math.sin(((i + 1) / 10) * Math.PI)}`).join('').replace(/Q183 [^Q]*$/, '');
  const weave = wave(134, 10) + ' ' + wave(150, 9).replace('M50', 'M57');
  draw('der Korb', picture(
    pencil(shadow(120, 72, 176)),
    pen(path(HANDLE, { fill: 'paper' })),
    pencil(path(HANDLE, { fill: P.ochre })),
    pen(path(HANDLE), thin('M56 72 L66 80 M68 46 L76 56 M92 32 L96 42 M148 32 L144 42 M172 46 L164 56 M184 72 L174 80'), path(BODY, { fill: 'paper' }), ellipse(120, 104, 80, 19, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.ochre }), ellipse(120, 106, 68, 12, { fill: P.graphite })),
    pen(path(BODY), ellipse(120, 104, 80, 19), ellipse(120, 105, 68, 13), thin(stakes), thin(weave, 1.8),
      path('M46 102 C46 6 194 6 194 102 M60 98 C62 26 178 26 180 98', { fill: 'none', 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// What goes in.

{
  // A paper bag of flour with an ear of wheat on it, and a heap with a wooden scoop.
  const BAG = 'M52 62 C68 58 120 58 136 62 L144 170 C144 174 140 176 136 176 H52 C48 176 44 174 44 170 Z';
  const TOP = 'M52 62 L56 36 H132 L136 62 C120 58 68 58 52 62 Z';
  const HEAP = 'M140 176 C154 172 164 148 180 146 C196 148 206 172 224 176 Z';
  const SCOOP = 'M172 142 C170 158 196 164 206 150 L204 140 Z';
  const ear = [96, 110, 124].map((y) => d`M94 ${y} C82 ${y} 76 ${y - 8} 76 ${y - 16} C86 ${y - 16} 94 ${y - 10} 94 ${y} C106 ${y} 112 ${y - 8} 112 ${y - 16} C102 ${y - 16} 94 ${y - 10} 94 ${y} Z`).join(' ')
    + ' M94 80 C88 74 88 66 94 62 C100 66 100 74 94 80 Z';
  draw('das Mehl', picture(
    pencil(shadow(96, 58, 176)),
    pen(path(BAG, { fill: 'paper' }), path(TOP, { fill: 'paper' })),
    pencil(path(BAG, { fill: P.camel }), path(TOP, { fill: P.camel })),
    pen(path(BAG), path(TOP), thin('M56 44 H132'), ellipse(94, 108, 36, 52, { fill: 'paper' })),
    pencil(path(ear, { fill: P.ochre })),
    pen(thin(ear), thin('M94 80 V150', 2.2), path(HEAP, { fill: 'paper' }), path('M202 144 L224 124', { 'stroke-width': 5 }), path(SCOOP, { fill: 'paper' })),
    pencil(path(SCOOP, { fill: P.ochre })),
    pen(path(SCOOP), path('M172 142 C174 128 202 126 204 140', { fill: 'paper' }), speck([[152, 160], [218, 164], [168, 168], [196, 166], [212, 156]], 1.3)),
  ));
}

{
  // A wooden pepper mill, a few corns beside it.
  const MILL = 'M96 62 H144 C146 76 134 90 134 104 C134 122 154 138 152 166 C152 172 148 174 142 174 H98 C92 174 88 172 88 166 C86 138 106 122 106 104 C106 90 94 76 96 62 Z';
  const CAP = 'M96 60 C96 34 144 34 144 60 Z';
  const corns: [number, number][] = [[46, 168], [62, 171], [56, 157], [170, 170], [186, 166], [180, 154], [198, 172]];
  draw('der Pfeffer', picture(
    pencil(shadow(120, 48, 175)),
    pen(path(MILL, { fill: 'paper' }), path(CAP, { fill: 'paper' })),
    pencil(path(MILL, { fill: P.brown }), path(CAP, { fill: P.brown })),
    pen(path(MILL), path(CAP), rect(94, 58, 52, 8, { rx: 2, fill: 'paper' }), circle(120, 34, 7, { fill: 'paper' }), thin('M108 104 H132 M90 158 H150'), gleam(100, 136, 98, 154, 2), gleam(108, 68, 114, 96, 1)),
    pencil(rect(94, 58, 52, 8, { fill: P.graphite }), ...corns.map(([x, y]) => circle(x, y, 6, { fill: P.brown }))),
    pen(corns.map(([x, y]) => circle(x, y, 6)).join('') + thin(corns.map(([x, y]) => d`M${x - 3} ${y - 1} Q${x} ${y - 4} ${x + 2} ${y}`).join(' '), 1.3)),
  ));
}

{
  // Mustard squeezed from its tube in one line down onto a Bratwurst on a paper tray.
  const t = turn([164, 98], 38);
  const TUBE = mapPath('M157 87 C146 85 139 80 139 72 L143 30 H185 L189 72 C189 80 182 85 171 87 Z', t);
  const CRIMP = mapPath('M141 20 H187 V30 H141 Z', t);
  const NOZZLE = mapPath('M160 98 L157 87 H171 L168 98 Z', t);
  const SAUS = 'M46 152 C38 136 54 128 70 134 C104 146 146 146 180 132 C200 126 214 146 194 154 C158 176 82 176 46 152 Z';
  // The line: down from the nozzle, then waves along the sausage.
  const c: Pt[] = [[164, 98], [165, 114], [164, 130], [160, 144], [150, 151], [136, 146], [122, 154], [108, 148], [94, 154], [80, 147], [66, 148]];
  const side = (k: number) => c.map(([x, y], i): Pt => {
    const a = c[Math.max(0, i - 1)]; const b = c[Math.min(c.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [x - ((b[1] - a[1]) / len) * k, y + ((b[0] - a[0]) / len) * k];
  });
  const one = side(3.6); const two = side(-3.6).reverse();
  const RIBBON = one.map(([x, y], i) => (i ? d`L${x} ${y}` : d`M${x} ${y}`)).join(' ') + d` C${60} ${151} ${60} ${143} ${two[0][0]} ${two[0][1]} ` + two.slice(1).map(([x, y]) => d`L${x} ${y}`).join(' ') + ' Z';
  const TRAY = 'M26 148 H220 L206 176 H40 Z';
  draw('der Senf', picture(
    pencil(path(TRAY, { fill: P.graphite })),
    pen(path(TRAY), path(SAUS, { fill: 'paper' })),
    pencil(path(SAUS, { fill: P.brick })),
    pen(path(SAUS), path(RIBBON, { fill: 'paper' }), path(TUBE, { fill: 'paper' }), path(CRIMP, { fill: 'paper' }), path(NOZZLE, { fill: 'paper' })),
    pencil(path(TUBE, { fill: P.ochre }), path(CRIMP, { fill: P.ochre }), path(RIBBON, { fill: P.ochre })),
    pen(path(RIBBON, { 'stroke-width': 1.8 }), path(TUBE), path(CRIMP), path(NOZZLE)),
  ));
}

{
  // Sauce leaving the lip of the tipped gravy boat and landing on the sliced roast.
  const BOAT = 'M34 40 C62 40 120 70 144 90 C132 108 102 116 76 106 C48 94 34 70 34 40 Z';
  const OPEN = 'M34 40 C66 38 122 68 144 90 C104 84 54 66 34 40 Z';
  const FOOT = 'M66 101 L54 116 L92 128 L94 111';
  const ROAST = 'M178 164 V142 C178 128 192 124 204 126 C220 128 226 142 224 154 C222 164 214 168 204 168 H188 C182 168 178 167 178 164 Z';
  const END = 'M178 128 C168 130 166 144 168 154 C170 166 178 170 184 166 C190 160 190 136 186 130 C184 127 181 127 178 128 Z';
  const SL1 = 'M124 148 C132 134 150 134 154 144 C158 156 146 170 132 170 C118 170 116 160 124 148 Z';
  const SL2 = 'M146 146 C156 134 172 136 174 148 C176 160 164 172 152 170 C142 168 140 156 146 146 Z';
  const POUR = 'M136 84 C160 84 170 102 171 144 C180 144 186 150 182 154 C176 156 174 164 168 162 C162 160 164 152 156 154 C148 154 146 146 161 144 C160 112 154 97 138 94 Z';
  draw('die Soße', picture(
    pen(ellipse(170, 162, 66, 17, { fill: 'paper' }), path('M40 46 C10 40 14 86 56 84', { 'stroke-width': 4 }), path(FOOT, { fill: 'paper' }),
      path(ROAST, { fill: 'paper' }), path(SL1, { fill: 'paper' })),
    pencil(path(ROAST, { fill: P.brown }), path(SL1, { fill: P.camel })),
    pen(path(ROAST), path(END, { fill: 'paper' }), path(SL1), path(SL2, { fill: 'paper' }), path(BOAT, { fill: 'paper' })),
    pencil(path(BOAT, { fill: P.sky }), path(END, { fill: P.camel }), path(SL2, { fill: P.camel })),
    pen(path(BOAT), path(END), path(SL2), thin('M130 156 C136 150 142 150 146 154 M152 160 C158 156 164 156 168 152'), path(OPEN, { fill: 'paper' }), path(POUR, { fill: 'paper' })),
    pencil(path(OPEN, { fill: P.brown }), path(POUR, { fill: P.brown })),
    pen(path(OPEN), path(POUR)),
  ));
}

{
  // The ingredients set out before the baking: flour, milk, eggs and butter round an
  // empty bowl with its whisk.
  const BAG = 'M24 74 H76 L80 140 H20 Z';
  const BOTTLE = 'M172 140 V84 C172 70 184 68 184 56 V44 H204 V56 C204 68 216 70 216 84 V140 Z';
  const BOWL = 'M62 122 C64 156 84 174 104 174 H136 C156 174 176 156 178 122 C164 140 76 140 62 122 Z';
  const eggs: [number, number][] = [[24, 166], [46, 168]];
  const BUTTER = 'M180 156 H222 V176 H180 Z';
  draw('die Zutat', picture(
    pen(path(BAG, { fill: 'paper' }), path(BOTTLE, { fill: 'paper' })),
    pencil(path(BAG, { fill: P.camel }), path('M172 98 H216 V126 H172 Z', { fill: P.coral }), rect(183, 36, 22, 9, { fill: P.coral })),
    pen(path(BAG), path(BOTTLE), rect(183, 36, 22, 9, { fill: 'none' }), thin('M24 84 H76 M172 98 H216 M172 126 H216'), thin('M50 126 V94 M50 102 L42 94 M50 102 L58 94 M50 114 L42 106 M50 114 L58 106', 2.2),
      path('M128 114 C108 102 118 74 140 86 C154 98 146 116 128 114 M128 114 C126 100 130 90 140 86 M128 114 C142 108 146 96 140 86', { 'stroke-width': 1.8 }), path('M141 84 L156 52', { 'stroke-width': 5 }), ellipse(120, 122, 58, 12, { fill: 'paper' }), path(BOWL, { fill: 'paper' })),
    pencil(path(BOWL, { fill: P.coral }), path(BUTTER, { fill: P.ochre }), ...eggs.map(([x, y]) => ellipse(x, y, 10, 12, { fill: P.camel }))),
    pen(path(BOWL), path(BUTTER), thin('M180 164 H222'), ...eggs.map(([x, y]) => ellipse(x, y, 10, 12))),
  ));
}

// ====================================================================================
// Fire.

{
  // A pocket lighter with its flame.
  const BODY = 'M86 100 H150 V162 C150 170 144 176 136 176 H100 C92 176 86 170 86 162 Z';
  const HOOD = 'M90 72 H122 V100 H90 Z';
  const FLAME = 'M106 66 C90 64 88 48 96 36 C100 28 108 22 108 10 C122 22 132 40 126 54 C122 64 114 66 106 66 Z';
  const CORE = 'M108 62 C100 60 100 52 108 40 C116 50 118 60 108 62 Z';
  draw('das Feuerzeug', picture(
    pencil(shadow(118, 46, 176), path(FLAME, { fill: P.ochre }), ),
    pen(path(FLAME), thin(CORE), path(BODY, { fill: 'paper' }), path(HOOD, { fill: 'paper' }), path('M122 84 H146 V100 H122 Z', { fill: 'paper' })),
    pencil(path(BODY, { fill: P.leaf }), path(HOOD, { fill: P.graphite })),
    pen(path(BODY), path(HOOD), thin('M86 108 H150'), circle(96, 82, 3, { fill: 'paper' }), circle(108, 82, 3, { fill: 'paper' }),
      circle(132, 80, 11, { fill: 'paper' }), thin('M132 69 V91 M121 80 H143 M124 72 L140 88 M140 72 L124 88', 1.3), gleam(96, 118, 96, 162, 3)),
  ));
}

{
  // A great cloud of smoke billowing from a small chimney.
  const SMOKE = 'M74 126 C56 124 50 104 66 96 C58 76 78 62 96 70 C92 46 118 34 134 48 C140 24 176 18 188 40 C212 36 228 60 214 76 C226 96 204 112 188 102 C182 118 156 118 148 104 C140 116 120 114 118 102 C106 110 98 118 94 126 Z';
  const ROOF = 'M22 176 L76 148 L150 176 Z';
  const CHIM = 'M66 134 H104 V166 L66 154 Z';
  draw('der Rauch', picture(
    pencil(path(SMOKE, { fill: P.graphite })),
    pen(path(SMOKE), thin('M96 70 C106 70 112 78 112 86 M134 48 C132 58 138 66 146 68 M188 40 C182 46 180 54 184 62 M148 104 C146 96 150 90 158 88 M214 76 C204 76 198 82 198 88', 1.8)),
    pencil(path(ROOF, { fill: P.brick })),
    pen(path(ROOF), path(CHIM, { fill: 'paper' })),
    pencil(path(CHIM, { fill: P.brick }), path('M62 126 H108 V136 H62 Z', { fill: P.brown })),
    pen(path(CHIM), path('M62 126 H108 V136 H62 Z', { fill: 'none' }), thin('M66 144 H104 M84 134 V144 M76 144 V156 M94 144 V163', 1.3)),
  ));
}

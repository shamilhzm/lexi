// A2 feasts, fairy tales and toys: Christmas, Easter and New Year, the circus and the
// swing, the figures of a storybook, and what lies in a child's room. The warmest chunk:
// generous round shapes, one small detail to like in each.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, person, child,
  gleam, hand, figure, circlePath, roundRect, mapPath, turn, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw, skip } = c;

const paper = (dd: string, w?: number) => path(dd, { fill: 'paper', 'stroke-width': w });
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
/** A five-pointed star. */
function star(x: number, y: number, r: number): string {
  const p = [...Array(10)].map((_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180; const k = i % 2 ? r * 0.48 : r;
    return d`${x + k * Math.cos(a)} ${y + k * Math.sin(a)}`;
  });
  return `M${p.join(' L')} Z`;
}
/** A candle flame standing on (x, y). */
const flame = (x: number, y: number, k = 1) =>
  d`M${x} ${y} C${x - 6 * k} ${y - 2 * k} ${x - 4 * k} ${y - 8 * k} ${x} ${y - 14 * k} C${x + 4 * k} ${y - 8 * k} ${x + 6 * k} ${y - 2 * k} ${x} ${y} Z`;
/** A wrapped present: box, ribbon and bow. */
function present(x: number, y: number, w: number, h: number, box: string, rib: string) {
  const m = x + w / 2;
  const bow = d`M${m} ${y} C${m - 8} ${y - 14} ${m - 20} ${y - 8} ${m - 13} ${y - 2} C${m - 9} ${y + 1} ${m - 4} ${y} ${m} ${y} C${m + 4} ${y} ${m + 9} ${y + 1} ${m + 13} ${y - 2} C${m + 20} ${y - 8} ${m + 8} ${y - 14} ${m} ${y} Z`;
  return {
    mask: rect(x, y, w, h, { fill: 'paper', stroke: 'none' }) + path(bow, { fill: 'paper', stroke: 'none' }),
    fill: rect(x, y, w, h, { fill: box }) + rect(m - 4, y, 8, h, { fill: rib }) + path(bow, { fill: rib }),
    ink: rect(x, y, w, h) + thin(d`M${m - 4} ${y} V${y + h} M${m + 4} ${y} V${y + h}`) + path(bow, { 'stroke-width': 2.2 }),
  };
}

// ====================================================================================
// Christmas.

{
  // Father Christmas: the bobble cap, the great white beard, the red coat with its fur
  // trim, black belt, boots, and the full sack over his shoulder.
  const SACK = 'M142 66 C150 56 158 58 164 62 C170 56 178 58 180 64 L170 76 C196 86 214 112 210 140 C208 164 194 174 170 174 C146 174 136 160 140 136 C142 112 148 90 160 76 Z';
  const COAT = 'M84 80 C74 86 68 108 66 130 L60 156 C78 164 130 164 148 156 L142 130 C140 108 134 86 124 80 Z';
  const ARM = 'M84 86 C72 94 62 110 58 128 L72 134 C76 122 82 114 90 108 Z';
  const ARM2 = 'M124 86 C140 86 152 76 156 66 L170 72 C166 90 148 106 128 108 Z';
  const HEM = 'M60 152 C80 160 128 160 148 152 L150 162 C128 172 80 172 58 162 Z';
  const BOOTS = 'M80 164 H100 V176 H68 C68 168 74 166 80 168 Z M108 164 H128 V168 C134 166 140 168 140 176 H108 Z';
  const BEARD = 'M84 66 C78 74 80 84 86 88 C84 98 92 106 98 104 C98 114 110 118 114 108 C122 112 130 102 126 92 C132 86 132 74 124 66 C118 74 90 74 84 66 Z';
  const CAP = 'M82 46 C86 24 100 14 116 16 C136 18 148 32 150 48 C140 38 134 38 128 40 L126 46 Z';
  const BRIM = 'M82 44 C96 38 114 38 126 44 C130 46 130 56 124 55 C110 50 96 50 84 55 C78 56 78 46 82 44 Z';
  const MITT = 'M58 126 C50 130 52 146 62 146 C72 146 78 136 72 130 Z';
  draw('der Weihnachtsmann', picture(
    pen(paper(SACK)),
    pencil(path(SACK, { fill: P.camel })),
    pen(path(SACK), thin('M162 62 C164 68 168 72 172 74 M160 100 C156 116 156 140 162 160 M198 122 C202 134 200 148 194 156'),
      paper(`${BOOTS} ${COAT}`), paper(`${ARM} ${ARM2}`)),
    pencil(path(`${COAT} ${ARM} ${ARM2} ${CAP}`, { fill: P.brick }), circle(105, 62, 17, { fill: P.skin1 })),
    pen(path(COAT), path(ARM), path(ARM2), path(BOOTS, { 'stroke-width': 3 }), path('M87 165 V172 M121 165 V172', { 'stroke-width': 4 }),
      paper(HEM), thin('M100 110 V152 M110 112 V152'), path('M70 134 C88 140 122 140 140 134 L142 142 C122 148 88 148 68 142 Z', { fill: 'paper' }),
      rect(98, 133, 16, 14, { fill: 'paper' }), circle(105, 62, 17), paper(BEARD), thin('M94 90 C96 94 96 96 95 98 M106 94 C108 100 108 102 107 106 M118 90 C118 94 117 96 115 98'),
      paper('M105 72 C100 66 90 68 88 76 C94 80 102 78 105 74 C108 78 116 80 122 76 C120 68 110 66 105 72 Z'), circle(105, 66, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      paper(CAP, 2.6), paper(MITT)),
    pencil(path(CAP, { fill: P.brick })),
    pen(path(CAP), paper(BRIM), circle(150, 52, 8, { fill: 'paper' }), ground(36, 214)),
  ));
}

{
  // The Christmas tree: decked with candles and baubles, the star on top, presents under.
  const TREE = 'M120 34 C112 48 100 60 90 66 C96 68 102 67 106 66 C96 84 80 98 66 104 C76 107 86 105 92 102 C82 122 62 138 46 144 C70 154 96 150 120 148 C144 150 170 154 194 144 C178 138 158 122 148 102 C154 105 164 107 174 104 C160 98 144 84 134 66 C138 67 144 68 150 66 C140 60 128 48 120 34 Z';
  const a = present(52, 150, 38, 26, P.coral, P.ochre); const b = present(148, 156, 46, 20, P.ochre, P.coral);
  const candles: Pt[] = [[104, 66], [138, 66], [86, 102], [154, 102], [66, 141], [174, 141]];
  const balls: Pt[] = [[120, 62], [108, 92], [134, 98], [86, 130], [120, 122], [156, 132]];
  draw('der Weihnachtsbaum', picture(
    pencil(path(TREE, { fill: P.leaf })),
    pen(path(TREE), rect(112, 149, 16, 26),
      thin('M94 112 C106 122 130 126 150 114 M78 134 C96 140 108 140 118 138', 1.8),
      ...balls.map(([x, y]) => circle(x, y, 7, { fill: 'paper' })),
      ...candles.map(([x, y]) => rect(x - 3, y - 14, 6, 14, { fill: 'paper', 'stroke-width': 2 })), paper(star(120, 27, 17))),
    pencil(...balls.map(([x, y], i) => circle(x, y, 7, { fill: i % 2 ? P.ochre : P.coral })), path(star(120, 27, 17), { fill: P.ochre }), ...candles.map(([x, y]) => path(flame(x, y - 16), { fill: P.ochre }))),
    pen(...candles.map(([x, y]) => thin(flame(x, y - 16))), ...balls.map(([x, y]) => thin(d`M${x - 3} ${y - 1} C${x - 3} ${y - 3} ${x - 1} ${y - 4} ${x} ${y - 4}`, 1.3)), a.mask, b.mask),
    pencil(a.fill, b.fill),
    pen(a.ink, b.ink, ground(32, 210)),
  ));
}

{
  // The fir: nothing on it but its own cones, a smaller one beside it.
  const BIG = 'M104 16 C96 34 84 46 70 54 C76 57 84 56 88 54 C80 74 66 90 50 98 C60 101 70 99 76 96 C66 120 46 140 28 150 C40 158 58 156 68 150 C74 160 92 160 104 152 C116 160 134 160 140 150 C150 156 168 158 180 150 C162 140 142 120 132 96 C138 99 148 101 158 98 C142 90 128 74 120 54 C124 56 132 57 138 54 C124 46 112 34 104 16 Z';
  const SMALL = 'M192 90 C188 102 182 108 176 112 C180 114 183 113 185 112 C181 126 172 136 164 140 C170 143 176 142 179 140 C175 150 168 158 160 162 C170 167 180 165 184 161 C188 166 196 166 200 161 C204 165 214 167 224 162 C216 158 209 150 205 140 C208 142 214 143 220 140 C212 136 203 126 199 112 C201 113 204 114 208 112 C202 108 196 102 192 90 Z';
  const cone = (x: number, y: number) => d`M${x} ${y} C${x - 9} ${y + 4} ${x - 7} ${y + 19} ${x} ${y + 22} C${x + 7} ${y + 19} ${x + 9} ${y + 4} ${x} ${y} Z`;
  const cones: Pt[] = [[76, 118], [132, 120], [104, 76]];
  draw('der Tannenbaum', picture(
    pencil(rect(96, 150, 16, 26, { fill: P.brown }), rect(187, 156, 10, 20, { fill: P.brown })),
    pen(rect(96, 150, 16, 26), rect(187, 156, 10, 20), paper(`${BIG} ${SMALL}`)),
    pencil(path(`${BIG} ${SMALL}`, { fill: P.leaf })),
    pen(path(BIG), path(SMALL), thin('M88 54 C96 60 112 60 120 54 M76 96 C90 106 118 106 132 96 M185 112 C190 115 194 115 199 112 M179 140 C188 145 196 145 205 140', 2.2),
      thin('M76 112 V118 M132 114 V120 M104 70 V76'), ...cones.map(([x, y]) => paper(cone(x, y)))),
    pencil(...cones.map(([x, y]) => path(cone(x, y), { fill: P.brown }))),
    pen(...cones.map(([x, y]) => path(cone(x, y), { 'stroke-width': 2.2 }) + thin(d`M${x - 6} ${y + 8} L${x} ${y + 11} L${x + 6} ${y + 8} M${x - 5} ${y + 14} L${x} ${y + 17} L${x + 5} ${y + 14}`, 1.3)), ground(14, 232)),
  ));
}

{
  // Decorating: a child on tiptoe hangs a bauble on the tree; the box of baubles waits.
  const TREE = 'M158 18 C150 34 138 46 128 52 C134 54 140 53 144 52 C136 70 122 84 108 90 C118 93 126 91 132 88 C124 108 108 124 94 130 C114 140 140 136 158 134 C176 136 198 140 218 130 C204 124 190 108 182 88 C188 91 198 93 208 90 C194 84 180 70 172 52 C176 53 182 54 188 52 C178 46 166 34 158 18 Z';
  const kid = child(68, { skin: P.skin2, hair: 'bun', hairPencil: P.coral, top: P.coral }, { right: [[99, 62], [120, 46]], left: [[48, 86], [44, 106]], hands: { right: true } }, 1.4);
  const BOX = 'M14 158 H50 V176 H14 Z';
  const FLAPS = 'M14 158 L6 150 M50 158 L58 150';
  draw('schmücken', picture(
    pencil(path(TREE, { fill: P.leaf })),
    pen(path(TREE), rect(150, 135, 16, 41), circle(158, 78, 8, { fill: 'paper' }), circle(178, 112, 8, { fill: 'paper' }), thin('M158 70 V64 M178 104 V98'), kid.back),
    pencil(kid.fill, circle(158, 78, 8, { fill: P.coral }), circle(178, 112, 8, { fill: P.coral })),
    pen(kid.front, thin('M131 68 V76'), circle(131, 85, 9, { fill: 'paper' })),
    pencil(circle(131, 85, 9, { fill: P.coral })),
    pen(circle(131, 85, 9), circle(23, 154, 8, { fill: 'paper' }), circle(41, 154, 8, { fill: 'paper' }), paper(BOX), ground(8, 224)),
    pencil(circle(23, 154, 8, { fill: P.coral }), circle(41, 154, 8, { fill: P.coral })),
    pen(thin(FLAPS, 2.6), circle(23, 154, 8, { fill: 'none' }), circle(41, 154, 8, { fill: 'none' }), paper(BOX)),
  ));
}

// ====================================================================================
// Easter, Advent, New Year.

/** An egg standing on (x, y), r wide each side. */
const egg = (x: number, y: number, r: number) =>
  d`M${x} ${y} C${x - r * 1.35} ${y} ${x - r * 1.1} ${y - r * 2.6} ${x} ${y - r * 2.6} C${x + r * 1.1} ${y - r * 2.6} ${x + r * 1.35} ${y} ${x} ${y} Z`;
const zig = (x: number, y: number, r: number) =>
  d`M${x - r * 0.9} ${y} L${x - r * 0.45} ${y - r * 0.4} L${x} ${y} L${x + r * 0.45} ${y - r * 0.4} L${x + r * 0.9} ${y}`;

{
  // The Easter hare: upright, long ears, a basket of painted eggs on his back, one more
  // egg held out in his paws.
  const EARS = 'M126 56 C114 42 106 16 116 12 C128 8 138 34 138 54 Z M142 54 C144 34 156 12 166 16 C174 24 162 44 154 60 Z';
  const INNER = 'M129 50 C122 38 117 22 119 20 C125 20 132 36 134 50 Z M147 50 C149 38 156 24 161 22 C164 27 157 40 152 52 Z';
  const HEAD = 'M118 76 C118 60 130 52 144 52 C156 52 164 60 166 70 C176 74 176 88 166 92 C158 102 134 102 126 94 C120 90 118 84 118 76 Z';
  const BODY = 'M124 92 C106 106 100 134 108 154 C112 164 120 168 130 168 L150 168 C164 162 170 144 166 122 C164 108 160 100 154 96 Z';
  const FOOT = 'M112 164 C120 158 136 158 148 166 C160 166 174 168 174 172 C174 176 168 176 160 176 L118 176 C108 176 106 168 112 164 Z';
  const BASKET = 'M54 92 L114 92 L104 150 C90 156 76 156 64 150 Z';
  const ARM = 'M144 108 C152 118 160 124 172 120 C180 122 178 134 168 134 C156 136 140 130 134 118 Z';
  const E: [number, number, number][] = [[68, 92, 12], [101, 92, 12], [84, 90, 14]];
  draw('der Osterhase', picture(
    pencil(path(BASKET, { fill: P.camel })),
    pen(...E.map(([x, y, r]) => paper(egg(x, y, r))), path(BASKET), thin('M59 112 H110 M61 130 H108 M72 98 L78 150 M90 98 L88 154', 1.8),
      rect(50, 88, 68, 9, { rx: 4, fill: 'paper' }), paper(`${EARS}`), paper(BODY), paper(HEAD), paper(FOOT), circle(104, 144, 10, { fill: 'paper' })),
    pencil(path(`${EARS} ${BODY} ${HEAD}`, { fill: P.camel }), path(FOOT, { fill: P.camel }), ...E.map(([x, y, r], i) => path(egg(x, y - 8, r - 1), { fill: i === 2 ? P.coral : P.sky }))),
    pen(path(EARS), thin(INNER), path(HEAD), path(BODY), path(FOOT), thin('M114 96 C112 112 116 118 122 130', 2.2),
      circle(152, 72, 2.6, { 'stroke-width': 2.6 }), thin('M168 80 C170 84 168 86 165 86 M165 86 C163 90 158 90 156 88'), thin('M164 90 L182 94 M162 93 L178 101', 1.3),
      thin(`${E.map(([x, y, r]) => zig(x, y - r * 1.5, r)).join(' ')}`), paper(egg(182, 130, 15)), paper(ARM)),
    pencil(path(egg(182, 130, 15), { fill: P.coral }), path(ARM, { fill: P.camel })),
    pen(path(egg(182, 130, 15)), thin(`${zig(182, 112, 14)} ${zig(182, 122, 14)}`), path(ARM), ground(36, 206)),
  ));
}

{
  // Easter: the Easter bouquet, bare twigs in a jug hung with painted eggs, pussy
  // willows out, more eggs at its foot.
  const VASE = 'M104 122 H136 C132 132 148 138 148 154 C148 166 142 176 134 176 H106 C98 176 92 166 92 154 C92 138 108 132 104 122 Z';
  const TWIGS = 'M118 124 C114 96 92 70 54 56 M104 86 C94 68 94 46 100 24 M120 124 C122 90 126 50 138 18 M122 124 C132 92 156 66 192 50 M150 76 C168 76 180 82 196 94 M82 68 C68 76 56 80 40 82';
  const buds: Pt[] = [[70, 62], [96, 46], [97, 32], [134, 30], [130, 46], [170, 58], [184, 54], [176, 80], [48, 80]];
  const hung: [number, number, number, string][] = [[58, 92, 11, P.coral], [96, 82, 11, P.sky], [126, 76, 11, P.ochre], [162, 100, 11, P.coral], [196, 124, 11, P.sky]];
  const ties: [number, number][] = [[58, 58], [96, 58], [126, 45], [162, 67], [196, 94]];
  const floor: [number, number, number, string][] = [[64, 176, 14, P.ochre], [176, 176, 14, P.coral]];
  draw('Ostern', picture(
    pen(path(TWIGS), ...buds.map(([x, y]) => ellipse(x, y, 3, 4.5, { fill: 'paper', 'stroke-width': 1.8 })),
      thin(hung.map(([x, y, r], i) => d`M${ties[i][0]} ${ties[i][1]} L${x} ${y - r * 2.6}`).join(' ')),
      ...hung.map(([x, y, r]) => paper(egg(x, y, r))), paper(VASE)),
    pencil(path(VASE, { fill: P.sky }), ...[...hung, ...floor].map(([x, y, r, col]) => path(egg(x, y, r), { fill: col }))),
    pen(path(VASE), thin('M96 148 C110 154 130 154 145 148 M97 162 C110 167 130 167 143 162'), rect(100, 118, 40, 7, { rx: 3, fill: 'paper' }),
      ...[...hung, ...floor].map(([x, y, r]) => path(egg(x, y, r), { 'stroke-width': 2.2 }) + thin(`${zig(x, y - r, r)} ${zig(x, y - r * 1.6, r)}`)), ground(30, 212)),
  ));
}

{
  // Advent: the wreath of fir with its four candles, two of them already lit.
  const cx = 120; const cy = 136;
  const RING = `M${[...Array(36)].map((_, i) => {
    const a = (i / 36) * Math.PI * 2; const k = i % 2 ? 1.07 : 0.94;
    return d`${cx + 94 * k * Math.cos(a)} ${cy + 40 * k * Math.sin(a)}`;
  }).join(' L')} Z`;
  const HOLE = 'M72 132 C72 120 96 116 120 116 C144 116 168 120 168 132 C168 144 144 148 120 148 C96 148 72 144 72 132 Z';
  const needles: string[] = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2; const x = cx + 74 * Math.cos(a); const y = cy + 28 * Math.sin(a);
    needles.push(d`M${x - 7} ${y - 5} L${x} ${y + 2} L${x + 7} ${y - 5}`);
  }
  const can: [number, number][] = [[96, 108], [164, 118], [70, 146], [140, 160]];
  const lit = [2, 3];
  const body = ([x, y]: [number, number]) => d`M${x - 9} ${y - 46} H${x + 9} V${y} C${x + 9} ${y + 6} ${x - 9} ${y + 6} ${x - 9} ${y} Z`;
  const bow = 'M104 170 C86 156 76 170 84 176 C90 180 98 174 104 170 C110 174 118 180 124 176 C132 170 122 156 104 170 Z M101 172 L90 188 L97 187 L100 192 L105 174 L112 191 L115 185 L122 187 L108 171 Z';
  draw('der Advent', picture(
    pencil(path(RING, { fill: P.leaf })),
    pen(path(RING), paper(HOLE), thin(needles.join(' '))),
    pen(...can.map((p) => paper(body(p)))),
    pencil(...can.map((p) => path(body(p), { fill: P.coral })), ...lit.map((i) => path(flame(can[i][0], can[i][1] - 52, 1.5), { fill: P.ochre }))),
    pen(...can.map((p) => path(body(p)) + ellipse(p[0], p[1] - 46, 9, 3) + path(d`M${p[0]} ${p[1] - 46} V${p[1] - 52}`, { 'stroke-width': 2 })),
      ...lit.map((i) => path(flame(can[i][0], can[i][1] - 52, 1.5), { 'stroke-width': 2 })), paper(bow, 2.2)),
    pencil(path(bow, { fill: P.coral })),
    pen(path(bow, { 'stroke-width': 2.2 }), circle(104, 171, 4, { fill: 'paper', 'stroke-width': 2 })),
  ));
}

{
  // Fireworks: three bursts high over the roofs of the town.
  const burst = (x: number, y: number, r: number, n: number, off = 0) => {
    let long = ''; let dots = '';
    for (let i = 0; i < n; i++) {
      const a = ((i + off) / n) * Math.PI * 2; const k = i % 2 ? 0.74 : 1;
      long += d`M${x + r * 0.3 * Math.cos(a)} ${y + r * 0.3 * Math.sin(a)} L${x + r * k * Math.cos(a)} ${y + r * k * Math.sin(a)}`;
      dots += circle(x + (r * k + 6) * Math.cos(a), y + (r * k + 6) * Math.sin(a), 1.6);
    }
    return { long, dots };
  };
  const A = burst(92, 64, 46, 14); const B = burst(176, 46, 32, 12); const C = burst(184, 112, 22, 10);
  const ROOFS = 'M14 182 V158 L36 138 L58 158 V148 H92 V164 L112 146 L132 164 V154 H146 V142 H156 V154 H172 L196 136 L226 160 V182 Z';
  draw('das Feuerwerk', picture(
    pencil(path(A.long, { fill: 'none', stroke: P.coral, 'stroke-width': 7 }), path(B.long, { fill: 'none', stroke: P.sky, 'stroke-width': 7 }), path(C.long, { fill: 'none', stroke: P.ochre, 'stroke-width': 7 })),
    pen(path(`${A.long} ${B.long} ${C.long}`, { 'stroke-width': 1.8 }), A.dots, B.dots, C.dots, thin('M92 134 C90 120 94 108 92 100', 1.8), path(ROOFS, { fill: 'paper' })),
    pencil(path('M28 162 H42 V174 H28 Z M70 158 H80 V170 H70 Z M106 164 H118 V176 H106 Z M190 156 H204 V170 H190 Z', { fill: P.ochre })),
    pen(rect(28, 162, 14, 12), rect(70, 158, 10, 12), rect(106, 164, 12, 12), rect(190, 156, 14, 14)),
  ));
}

{
  // Decoration: a paper-chain garland looped across, paper lanterns hung under it.
  const links: string[] = []; const cols: string[] = [];
  const at2 = (t: number): Pt => [12 + 216 * t, 22 + 30 * Math.abs(Math.sin(t * Math.PI * 2))];
  for (let i = 0; i < 12; i++) {
    const p = at2(i / 12); const q = at2((i + 1) / 12);
    const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const deg = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
    const oval = i % 2 ? roundRect(m[0] - 12, m[1] - 3, 24, 6, 3) : roundRect(m[0] - 12, m[1] - 8, 24, 16, 8);
    links.push(mapPath(oval, turn(m, deg)));
    cols.push([P.coral, P.ochre, P.leaf][i % 3]);
  }
  const lantern = (x: number, y: number, rx: number, ry: number) => ({
    body: d`M${x - rx * 0.4} ${y - ry} C${x - rx * 1.33} ${y - ry * 0.8} ${x - rx * 1.33} ${y + ry * 0.8} ${x - rx * 0.4} ${y + ry} H${x + rx * 0.4} C${x + rx * 1.33} ${y + ry * 0.8} ${x + rx * 1.33} ${y - ry * 0.8} ${x + rx * 0.4} ${y - ry} Z`,
    ribs: d`M${x - rx * 0.88} ${y - ry * 0.45} C${x - rx * 0.3} ${y - ry * 0.3} ${x + rx * 0.3} ${y - ry * 0.3} ${x + rx * 0.88} ${y - ry * 0.45} M${x - rx} ${y} C${x - rx * 0.3} ${y + ry * 0.18} ${x + rx * 0.3} ${y + ry * 0.18} ${x + rx} ${y} M${x - rx * 0.88} ${y + ry * 0.45} C${x - rx * 0.3} ${y + ry * 0.66} ${x + rx * 0.3} ${y + ry * 0.66} ${x + rx * 0.88} ${y + ry * 0.45}`,
    ink: rect(x - rx * 0.45, y - ry - 5, rx * 0.9, 6, { fill: 'paper', 'stroke-width': 2.2 }) + rect(x - rx * 0.45, y + ry - 1, rx * 0.9, 6, { fill: 'paper', 'stroke-width': 2.2 })
      + thin(d`M${x} ${y + ry + 5} V${y + ry + 14} M${x - 4} ${y + ry + 22} L${x} ${y + ry + 14} L${x + 4} ${y + ry + 22} M${x} ${y + ry + 14} V${y + ry + 23}`, 2),
  });
  const L = [lantern(48, 102, 25, 30), lantern(120, 126, 29, 32), lantern(192, 96, 25, 28)];
  draw('die Dekoration', picture(
    pen(thin('M48 52 V68 M120 24 V90 M192 52 V64'), ...L.map((l) => paper(l.body))),
    pencil(...links.map((l, i) => path(l, { fill: cols[i] })), path(L[0].body, { fill: P.ochre }), path(L[1].body, { fill: P.coral }), path(L[2].body, { fill: P.leaf })),
    pen(...links.map((l) => path(l, { 'stroke-width': 2.2 })), ...L.map((l) => path(l.body) + thin(l.ribs) + l.ink)),
  ));
}

{
  // The balloon: one great balloon, its knot and string, held in a fist.
  const BALL = 'M120 14 C156 14 176 40 176 68 C176 100 144 122 120 126 C96 122 64 100 64 68 C64 40 84 14 120 14 Z';
  const KNOT = 'M120 126 L112 138 C116 141 124 141 128 138 Z';
  const STR = 'M120 140 C104 148 136 156 122 166';
  const fist = hand(120, 174, P.skin2);
  draw('der Luftballon', picture(
    pencil(path(BALL, { fill: P.coral }), path(KNOT, { fill: P.coral })),
    pen(path(BALL), path(KNOT), path(STR, { 'stroke-width': 2.2 }), gleam(98, 34, 82, 68, -6), thin('M94 36 C86 44 82 54 82 64', 2.2), fist.mask),
    pencil(fist.fill),
    pen(fist.ink, thin('M120 183 C120 186 118 188 116 190', 2.2)),
  ));
}

// ====================================================================================
// Giving, the circus, the swing.

{
  // Giving: one holds out a wrapped present, the other reaches to take it, delighted.
  const a = person(58, { skin: P.skin2, hair: 'short', hairPencil: P.sky, top: P.sky, trousers: P.sky },
    { left: [[42, 88], [40, 108]], right: [[80, 96], [98, 104]], hands: { right: true } });
  const b = person(182, { skin: P.skin2, hair: 'long', hairPencil: P.coral, garment: 'dress' },
    { left: [[160, 94], [142, 104]], right: [[204, 90], [208, 108]], hands: { left: true } });
  const g1 = present(97, 82, 46, 38, P.coral, P.sky);
  draw('schenken', picture(
    pen(a.back, b.back), pencil(a.fill, b.fill), pen(a.front, b.front, g1.mask), pencil(g1.fill),
    pen(g1.ink, circle(99, 108, 4.5, { fill: 'paper', 'stroke-width': 2.2 }), circle(141, 108, 4.5, { fill: 'paper', 'stroke-width': 2.2 }),
      thin('M104 62 L98 54 M120 56 V46 M136 62 L142 54', 2), ground(22, 220)),
  ));
}

{
  // The circus: the striped big top with its scalloped valance, open flaps and pennants.
  const ROOF = 'M120 38 C104 62 66 84 24 94 H216 C174 84 136 62 120 38 Z';
  const WALL = 'M36 104 H204 L210 176 H30 Z';
  const DOOR = 'M120 112 C112 136 98 158 82 176 H158 C142 158 128 136 120 112 Z';
  const VAL = 'M24 94 H216 V104 C208 116 192 116 184 104 C176 116 160 116 152 104 C144 116 128 116 120 104 C112 116 96 116 88 104 C80 116 64 116 56 104 C48 116 32 116 24 104 Z';
  const roofStripes = 'M120 38 C112 60 94 80 72 94 H104 C112 78 118 60 120 38 Z M120 38 C122 60 128 78 136 94 H168 C146 80 128 60 120 38 Z';
  const wallStripes = 'M58 104 H86 L82 176 H52 Z M154 104 H182 L188 176 H158 Z';
  const FLAG = 'M120 14 C132 12 138 20 150 16 L146 28 C136 32 130 24 120 27 Z';
  draw('der Zirkus', picture(
    pencil(path(`${ROOF} ${WALL}`, { fill: P.ochre })),
    pencil(path(`${roofStripes} ${wallStripes} ${VAL} ${FLAG}`, { fill: P.coral })),
    pen(path(ROOF), path(WALL), thin(roofStripes, 2), thin(wallStripes, 2), paper(DOOR)),
    pencil(path(DOOR, { fill: P.brown })),
    pen(path(DOOR), thin('M120 118 C112 140 108 150 102 156 C96 150 94 146 92 162 M120 118 C128 140 132 150 138 156 C144 150 146 146 148 162'),
      path(VAL), path('M120 38 V14', { 'stroke-width': 2.6 }), path(FLAG, { 'stroke-width': 2.2 }), path(star(40, 46, 9), { 'stroke-width': 1.8 }), path(star(200, 46, 9), { 'stroke-width': 1.8 }), ground(14, 228)),
  ));
}

{
  // The swing: a plank on two ropes from a stout bough, in mid-swing.
  const BOUGH = 'M12 30 C50 22 90 38 140 28 C170 22 200 30 226 20 L228 34 C202 44 172 38 142 44 C94 54 52 38 14 46 Z';
  const t = turn([120, 38], 17);
  const ROPES = mapPath('M98 38 L98 142 M142 38 L142 142', t);
  const SEAT = mapPath(roundRect(84, 140, 72, 13, 4), t);
  const leaf = (x: number, y: number, dx: number, dy: number) =>
    d`M${x} ${y} C${x + dx * 0.2 - dy * 0.5} ${y + dy * 0.2 + dx * 0.5} ${x + dx * 0.8 - dy * 0.4} ${y + dy * 0.8 + dx * 0.4} ${x + dx} ${y + dy} C${x + dx * 0.8 + dy * 0.4} ${y + dy * 0.8 - dx * 0.4} ${x + dx * 0.2 + dy * 0.5} ${y + dy * 0.2 - dx * 0.5} ${x} ${y} Z`;
  const leaves = [leaf(36, 42, -12, 24), leaf(52, 40, 8, 26), leaf(194, 34, -4, 28), leaf(212, 28, 12, 22), leaf(178, 30, -20, 18)].join(' ');
  draw('die Schaukel', picture(
    pencil(path(BOUGH, { fill: P.brown })),
    pen(path(BOUGH), thin('M30 36 C50 32 60 36 76 36 M150 36 C166 32 180 36 196 32')),
    pencil(path(leaves, { fill: P.leaf }), path(SEAT, { fill: P.camel })),
    pen(path(leaves, { 'stroke-width': 2 }), path(ROPES, { 'stroke-width': 3 }), path(SEAT), circle(t([98, 147])[0], t([98, 147])[1], 2.5), circle(t([142, 147])[0], t([142, 147])[1], 2.5),
      path('M132 122 C144 126 154 134 160 144 M136 108 C154 114 166 126 174 140', { 'stroke-width': 1.8 }), ground(40, 200)),
  ));
}

// ====================================================================================
// Out of the storybook.

{
  // The fairy tale: a great book lies open and a castle rises out of it, under a
  // crescent moon and stars.
  const BOOK = 'M22 138 C56 128 96 132 120 146 C144 132 184 128 218 138 L228 172 C190 162 146 168 120 180 C94 168 50 162 12 172 Z';
  const CASTLE = 'M66 140 V74 H92 V96 H102 V88 H108 V96 H116 V88 H124 V96 H132 V88 H138 V96 H148 V74 H174 V140 C150 136 132 140 120 148 C108 140 90 136 66 140 Z';
  const ROOFS = 'M60 74 L79 36 L98 74 Z M142 74 L161 36 L180 74 Z M100 70 L120 26 L140 70 Z';
  const MID = 'M108 70 H132 V88 H108 Z';
  const MOON = 'M36 20 C58 22 62 54 38 60 C30 62 22 58 18 52 C38 56 50 34 36 20 Z';
  const DOOR = 'M110 140 V122 C110 108 130 108 130 122 V140 C126 142 122 145 120 147 C118 145 114 142 110 140 Z';
  draw('das Märchen', picture(
    pencil(path(BOOK, { fill: P.brown })),
    pen(path(BOOK), paper('M28 134 C58 126 96 130 120 144 C144 130 182 126 212 134 L220 164 C188 156 144 162 120 174 C96 162 52 156 20 164 Z'), thin('M120 146 V174'), thin('M34 146 C50 142 62 144 76 146 M30 156 C46 152 60 152 72 154 M168 146 C180 143 194 142 206 144 M170 156 C182 153 198 153 210 154'), paper(`${CASTLE} ${MID}`)),
    pencil(path(`${ROOFS}`, { fill: P.sky }), path(DOOR, { fill: P.brown }), path(MOON, { fill: P.ochre }), path(`${star(206, 34, 11)} ${star(198, 76, 7)} ${star(32, 96, 8)}`, { fill: P.ochre })),
    pen(path(CASTLE), path(MID), paper(ROOFS), path(DOOR, { 'stroke-width': 2.2 }), thin('M79 36 V24 L90 28 L79 31 M161 36 V24 L172 28 L161 31 M120 26 V12 L133 17 L120 21', 2),
      thin('M76 96 V88 C76 84 82 84 82 88 V96 Z M158 96 V88 C158 84 164 84 164 88 V96 Z M117 82 V76 C117 72 123 72 123 76 V82 Z', 2),
      path(MOON, { 'stroke-width': 2.2 }), path(`${star(206, 34, 11)} ${star(198, 76, 7)} ${star(32, 96, 8)}`, { 'stroke-width': 1.8 })),
  ));
}

{
  // The witch: pointed hat and streaming cloak, riding her broom across the moon with
  // her cat behind her.
  const f = figure({
    head: [134, 78], neck: [126, 92], hip: [112, 122],
    farArm: [[128, 96], [146, 110], [166, 108]], nearArm: [[124, 96], [138, 116], [160, 112]],
    farLeg: [[112, 122], [142, 132], [146, 160]], nearLeg: [[112, 122], [136, 140], [134, 168]],
    tilt: -6,
  }, { skin: P.skin1, hair: 'none', top: P.graphite, garment: 'coat' });
  const MOON = circlePath(114, 92, 78);
  const HAIR = 'M126 70 C108 72 96 84 72 82 C88 90 92 90 100 92 C88 98 80 102 70 102 C94 110 114 98 128 88 Z';
  const CLOAK = 'M124 92 C100 90 80 112 36 98 C50 114 48 118 56 128 C44 128 36 132 28 140 C62 146 96 138 114 122 Z';
  const HAT = 'M126 62 C122 44 110 28 88 22 C114 10 146 28 152 62 Z';
  const BRIM = 'M110 66 C112 57 162 52 166 61 C164 68 116 73 110 66 Z';
  const STICK = 'M58 134 L218 104';
  const small = ([x, y]: Pt): Pt => [62 + (x - 80) * 0.75, 132 + (y - 130) * 0.75];
  const STRAW = 'M62 133 C46 130 26 132 10 144 L18 148 L12 156 L24 156 L20 166 C38 164 52 154 64 138 Z';
  const CAT = mapPath('M70 130 C64 118 68 108 74 104 L70 90 L80 96 C84 94 88 94 90 96 L98 88 L96 104 C100 110 98 114 94 116 C98 122 96 130 92 130 Z', small);
  draw('die Hexe', picture(
    pencil(path(MOON, { fill: P.ochre })),
    pen(path(MOON, { 'stroke-width': 1.8 }), paper(`${HAIR}`), paper(CLOAK), f.back),
    pencil(path(`${CLOAK} ${HAT} ${BRIM}`, { fill: P.graphite }), f.fill, path(STRAW, { fill: P.ochre })),
    pen(path(HAIR, { 'stroke-width': 2.2 }), path(CLOAK), path(STICK, { 'stroke-width': 5 }), f.front, paper(STRAW), paper(CAT)),
    pencil(path(STRAW, { fill: P.ochre }), path(`${CAT} ${HAT} ${BRIM}`, { fill: P.graphite })),
    pen(path(STRAW), thin('M60 136 L24 150 M60 134 L20 142 M62 138 L32 160 M62 128 L60 142'), path(mapPath('M70 122 C54 122 46 108 54 98', small), { 'stroke-width': 3 }), path(CAT), ...([[78, 104], [90, 104]] as Pt[]).map((q) => circle(small(q)[0], small(q)[1], 1.4)), thin(mapPath('M84 108 L86 109 M76 109 L66 108 M92 109 L102 106', small), 1.3), path(HAT), path(BRIM), thin('M126 58 C134 61 146 58 150 55', 3), path(star(196, 40, 9), { 'stroke-width': 1.8 }), path(star(40, 46, 7), { 'stroke-width': 1.8 })),
  ));
}

{
  // The princess: a girl with very long golden hair, a little tiara and a wide gown.
  const f = child(120, { skin: P.skin1, hair: 'long', hairPencil: P.ochre, top: P.sky },
    { left: [[96, 86], [84, 102]], right: [[144, 86], [156, 102]], sleeves: 'short', hands: { left: true, right: true } }, 1.55);
  const HAIR = 'M104 40 C88 56 98 74 88 92 C80 108 88 118 80 130 C94 134 106 124 106 108 L134 108 C134 124 146 134 160 130 C152 118 160 108 152 92 C142 74 152 56 136 40 Z';
  const GOWN = 'M107 106 C102 126 76 146 62 168 C70 176 82 168 90 174 C100 180 110 170 120 176 C130 170 140 180 150 174 C158 168 170 176 178 168 C164 146 138 126 133 106 Z';
  const TIARA = 'M106 36 L104 22 L113 29 L120 16 L127 29 L136 22 L134 36 C126 32 114 32 106 36 Z';
  draw('die Prinzessin', picture(
    pen(paper(HAIR)), pencil(path(HAIR, { fill: P.ochre })),
    pen(path(HAIR), thin('M94 96 C98 108 92 118 88 126 M146 96 C142 108 148 118 152 126'), f.back),
    pencil(f.fill),
    pen(f.front, paper(GOWN), paper(TIARA)),
    pencil(path(GOWN, { fill: P.sky }), path(TIARA, { fill: P.ochre })),
    pen(path(GOWN), thin('M112 108 C108 132 96 152 90 170 M128 108 C132 132 144 152 150 170 M120 126 V172'), path('M106 107 C114 111 126 111 134 107', { 'stroke-width': 3.4 }),
      path(TIARA), circle(120, 27, 2.4, { fill: 'paper', 'stroke-width': 1.8 }), ground(48, 192), path(`${star(48, 60, 9)} ${star(196, 44, 11)} ${star(188, 96, 6)}`, { 'stroke-width': 1.8 })),
  ));
}

{
  // The queen: a grown woman in a tall arched crown, long golden hair, a necklace, a
  // closed gown to the floor under the ermine-edged cloak, sceptre and orb.
  const f = person(120, { skin: P.skin3, hair: 'long', hairPencil: P.ochre, garment: 'dress' },
    { left: [[96, 92], [90, 100]], right: [[144, 90], [156, 92]], hands: { left: true, right: true } });
  const CLOAK = 'M106 62 C86 70 74 104 46 172 C70 180 170 180 194 172 C166 104 154 70 134 62 Z';
  const FUR = 'M106 62 C100 96 92 138 82 176 L98 177 C102 140 108 100 114 66 Z M134 62 C140 96 148 138 158 176 L142 177 C138 140 132 100 126 66 Z';
  const CAPE = 'M102 62 C110 76 130 76 138 62 L148 72 C136 90 104 90 92 72 Z';
  const CROWN = 'M104 36 L100 16 C106 20 108 24 110 26 C110 16 114 12 120 8 C126 12 130 16 130 26 C132 24 134 20 140 16 L136 36 Z';
  const GOWN = 'M108 108 C106 130 96 156 86 176 C98 180 108 176 120 179 C132 176 142 180 154 176 C144 156 134 130 132 108 Z';
  const LOCKS = [1, -1].map((k) => d`M${120 - 13 * k} ${42} C${120 - 24 * k} ${50} ${120 - 17 * k} ${64} ${120 - 22 * k} ${74} C${120 - 27 * k} ${84} ${120 - 18 * k} ${90} ${120 - 22 * k} ${100} C${120 - 12 * k} ${98} ${120 - 9 * k} ${90} ${120 - 13 * k} ${82} C${120 - 16 * k} ${72} ${120 - 14 * k} ${60} ${120 - 13 * k} ${42} Z`).join(' ');
  draw('die Königin', picture(
    pen(paper(CLOAK)), pencil(path(CLOAK, { fill: P.brick })),
    pen(path(CLOAK), thin('M76 130 C68 148 64 160 62 172 M164 130 C172 148 176 160 178 172'), f.back),
    pencil(f.fill),
    pen(f.front, paper(FUR), paper(CAPE), thin('M94 148 L95 152 M92 164 L93 168 M103 106 L104 110 M146 148 L145 152 M148 164 L147 168 M137 106 L136 110 M100 80 L101 83 M140 80 L139 83', 2.6),
      paper(GOWN), paper(LOCKS), paper(CROWN)),
    pencil(path(`${CROWN} ${GOWN} ${LOCKS}`, { fill: P.ochre }), circle(120, 82, 5, { fill: P.ochre }), circle(159, 36, 8, { fill: P.ochre }), circle(88, 90, 9, { fill: P.ochre })),
    pen(path(GOWN), thin('M114 112 C112 136 106 158 102 175 M126 112 C128 136 134 158 138 175', 1.8), path('M108 108 C116 112 124 112 132 108', { 'stroke-width': 3.4 }), path(LOCKS), thin('M110 68 C112 78 118 80 120 80 C122 80 128 78 130 68', 2.2), circle(120, 82, 5, { 'stroke-width': 2.2 }), path(CROWN), path('M104 30 C114 27 126 27 136 30', { 'stroke-width': 1.8 }), circle(120, 6.5, 2), path('M157 92 L159 44', { 'stroke-width': 3.4 }), circle(159, 36, 8), thin('M159 28 V20 M155 23 H163', 2.2),
      circle(88, 90, 9), thin('M79 90 H97 M88 81 V74 M84 77 H92', 1.8), circle(156, 92, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(90, 100, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(36, 204)),
  ));
}

{
  // The angel: broad feathered wings, a halo, hands together, standing on a cloud.
  const f = person(120, { skin: P.skin2, hair: 'curly', hairPencil: P.ochre, garment: 'dress', top: P.sky },
    { dy: -10, left: [[100, 82], [117, 74]], right: [[140, 82], [123, 74]], leftLeg: [[113, 130], [113, 150]], rightLeg: [[127, 130], [127, 150]] });
  const L = 'M106 66 C90 36 54 22 20 34 C28 44 34 46 30 52 C24 56 28 62 40 66 C34 74 40 80 52 82 C48 90 56 96 68 94 C68 104 80 108 90 100 C98 96 104 88 108 78 Z';
  const R = mapPath(L, ([x, y]) => [240 - x, y]);
  const CLOUD = 'M50 176 C36 176 34 158 50 156 C50 142 70 138 80 148 C88 134 112 136 118 148 C128 134 154 136 160 150 C172 140 192 146 190 158 C206 158 206 176 192 176 C184 184 168 180 160 176 C150 186 130 182 122 176 C112 186 90 184 84 176 C72 184 58 182 50 176 Z';
  const feathers = 'M36 42 C56 40 76 48 94 66 M46 62 C62 60 76 66 92 76 M62 80 C72 78 80 80 88 86';
  draw('der Engel', picture(
    pen(paper(`${L} ${R}`), path(L), path(R), thin(`${feathers} ${mapPath(feathers, ([x, y]) => [240 - x, y])}`), f.back),
    pencil(f.fill, ellipse(120, 10, 17, 5, { fill: 'none', stroke: P.ochre, 'stroke-width': 7 })),
    pen(f.front, circle(120, 74, 5, { fill: 'paper', 'stroke-width': 2.2 }), ellipse(120, 10, 17, 5, { 'stroke-width': 2.2 }), paper(CLOUD)),
  ));
}

// ====================================================================================
// The nursery.

{
  // The monster: a round shaggy beast, two horns, three eyes, a wide grin with two
  // fangs, stubby arms up and big feet. Friendly enough to meet again.
  const fur: string[] = [];
  const pts = [...Array(22)].map((_, i) => { const a = (i / 22) * Math.PI * 2 - Math.PI / 2; return [120 + 60 * Math.cos(a), 104 + 62 * Math.sin(a)] as Pt; });
  pts.forEach((q, i) => {
    const r = pts[(i + 1) % 22]; const a = ((i + 0.5) / 22) * Math.PI * 2 - Math.PI / 2;
    fur.push(d`Q${120 + 70 * Math.cos(a)} ${104 + 72 * Math.sin(a)} ${r[0]} ${r[1]}`);
  });
  const BODY = d`M${pts[0][0]} ${pts[0][1]} ` + fur.join(' ') + ' Z';
  const HORNS = 'M86 56 C70 46 66 28 72 14 C78 30 90 38 104 44 Z M154 56 C170 46 174 28 168 14 C162 30 150 38 136 44 Z';
  const ARMS = 'M64 108 C44 108 30 92 30 74 L22 66 L32 68 L32 58 L40 68 L48 62 L44 76 C46 86 54 92 66 92 Z M176 108 C196 108 210 92 210 74 L218 66 L208 68 L208 58 L200 68 L192 62 L196 76 C194 86 186 92 174 92 Z';
  const FEET = 'M92 156 C76 158 66 168 68 176 H110 C112 168 108 160 100 158 Z M148 156 C164 158 174 168 172 176 H130 C128 168 132 160 140 158 Z';
  const MOUTH = 'M82 118 C96 126 144 126 158 118 C154 146 138 154 120 154 C102 154 86 146 82 118 Z';
  const TEETH = 'M94 122 L100 136 L108 124 Z M132 124 L140 136 L146 122 Z';
  const eyes: [number, number, number][] = [[98, 88, 13], [142, 88, 13], [120, 68, 10]];
  draw('das Monster', picture(
    pencil(path(`${HORNS}`, { fill: P.ochre }), path(ARMS, { fill: P.leaf })),
    pen(path(HORNS), thin('M74 30 L82 28 M78 40 L88 35 M166 30 L158 28 M162 40 L152 35'), path(ARMS), paper(`${BODY}`), paper(FEET)),
    pencil(path(BODY, { fill: P.leaf }), path(FEET, { fill: P.leaf })),
    pen(path(BODY), path(FEET), thin('M80 172 V176 M94 171 V176 M146 171 V176 M160 172 V176 M70 110 L76 118 M168 110 L162 118 M112 162 L116 156 M128 162 L124 156'),
      ...eyes.map(([x, y, r]) => circle(x, y, r, { fill: 'paper' }) + circle(x + 1, y + 2, 3.2, { 'stroke-width': 3.6 })), paper(MOUTH)),
    pencil(path(MOUTH, { fill: P.brick })),
    pen(path(MOUTH), paper(TEETH, 2.2), ground(40, 200)),
  ));
}

{
  // The doll: a rag doll sat down with her legs out, wool plaits with bows, a patched
  // dress, striped stockings, seams where she was sewn.
  const HEAD = circlePath(120, 60, 34);
  const HAIR = 'M86 60 C80 30 100 20 120 20 C142 20 160 32 154 60 C148 48 140 44 132 40 C130 46 122 48 114 42 C108 48 94 46 86 60 Z';
  const plait = (x: number, s: number) => d`M${x} 60 C${x - 16 * s} 62 ${x - 16 * s} 80 ${x - 10 * s} 80 C${x - 20 * s} 84 ${x - 18 * s} 100 ${x - 10 * s} 100 C${x - 16 * s} 108 ${x - 10 * s} 118 ${x - 4 * s} 114 C${x + 4 * s} 106 ${x - 2 * s} 100 ${x - 2 * s} 98 C${x + 6 * s} 92 ${x + 2 * s} 82 ${x - 2 * s} 80 C${x + 6 * s} 74 ${x + 4 * s} 64 ${x} 60 Z`;
  const PLAITS = `${plait(90, 1)} ${plait(150, -1)}`;
  const DRESS = 'M104 92 C114 98 126 98 136 92 C142 108 156 134 172 150 C140 162 100 162 68 150 C84 134 98 108 104 92 Z';
  const ARMS = 'M106 98 C90 102 70 116 62 130 C58 140 70 148 78 140 C86 128 98 120 108 116 Z M134 98 C150 102 170 116 178 130 C182 140 170 148 162 140 C154 128 142 120 132 116 Z';
  const LEGS = 'M92 154 C74 156 54 160 44 162 L42 176 C62 178 90 176 108 170 L112 158 Z M148 154 C166 156 186 160 196 162 L198 176 C178 178 150 176 132 170 L128 158 Z';
  const SHOES = 'M46 158 C34 154 24 160 26 170 C28 180 42 180 48 174 Z M194 158 C206 154 216 160 214 170 C212 180 198 180 192 174 Z';
  const PATCH = 'M128 126 L146 130 L142 148 L124 144 Z';
  const BOWS = [[88, 62], [152, 62]].map(([x, y]) => d`M${x} ${y} L${x - 11} ${y - 8} V${y + 8} Z M${x} ${y} L${x + 11} ${y - 8} V${y + 8} Z`).join(' ');
  draw('die Puppe', picture(
    pen(paper(PLAITS), paper(LEGS), paper(ARMS)),
    pencil(path(PLAITS, { fill: P.brick }), path(ARMS, { fill: P.skin1 })),
    pen(path(PLAITS), thin('M80 80 L90 80 M80 100 L88 98 M160 80 L150 80 M160 100 L152 98'), path(LEGS), thin('M60 160 L62 176 M76 158 L80 174 M180 160 L178 176 M164 158 L160 174', 3.4), paper(SHOES), path(ARMS), paper(HEAD), paper(DRESS)),
    pencil(path(DRESS, { fill: P.coral }), path(HAIR, { fill: P.brick }), path(`${SHOES} ${PATCH} ${BOWS}`, { fill: P.brick }), circle(120, 60, 34, { fill: P.skin1 })),
    pen(path(HEAD), paper(HAIR), path(DRESS), path(PATCH, { 'stroke-width': 1.8 }), thin('M126 132 L130 133 M124 140 L128 141 M144 135 L148 136 M142 144 L146 145 M134 126 L135 122 M132 150 L131 154', 1.3), path(BOWS, { 'stroke-width': 2.2 })),
    pencil(path(HAIR, { fill: P.brick }), path(BOWS, { fill: P.coral })),
    pen(path(HAIR), path(BOWS, { 'stroke-width': 2.2 }), thin('M72 126 L84 138 M70 132 L72 130 M75 137 L78 134 M168 126 L156 138 M170 132 L168 130 M165 137 L162 134', 1.6), thin('M108 100 C114 106 126 106 132 100', 2), ground(14, 228)),
  ));
}

{
  // The teddy bear: sitting, round ears, muzzle and button nose, paw pads, a bow tie.
  const EARS = `${circlePath(82, 40, 20)} ${circlePath(158, 40, 20)}`;
  const HEAD = 'M70 66 C70 38 92 26 120 26 C148 26 170 38 170 66 C170 94 148 106 120 106 C92 106 70 94 70 66 Z';
  const BODY = 'M88 98 C70 116 68 148 80 164 C92 178 148 178 160 164 C172 148 170 116 152 98 Z';
  const ARMS = 'M88 106 C68 108 48 126 46 142 C46 156 62 160 70 150 C76 140 86 132 94 128 Z M152 106 C172 108 192 126 194 142 C194 156 178 160 170 150 C164 140 154 132 146 128 Z';
  const feet = [[70, 156], [170, 156]];
  const PADS = feet.map(([x, y]) => d`M${x - 10} ${y + 8} C${x - 10} ${y - 2} ${x + 10} ${y - 2} ${x + 10} ${y + 8} C${x + 10} ${y + 16} ${x - 10} ${y + 16} ${x - 10} ${y + 8} Z`).join(' ');
  const toes = feet.flatMap(([x, y]) => [circle(x - 11, y - 9, 4), circle(x, y - 13, 4), circle(x + 11, y - 9, 4)]).join('');
  const BOW = 'M120 108 L96 96 C90 104 90 116 96 122 Z M120 108 L144 96 C150 104 150 116 144 122 Z';
  draw('der Teddybär', picture(
    pen(paper(EARS), path(EARS)),
    pencil(path(EARS, { fill: P.camel })),
    pen(circle(82, 41, 9, { fill: 'paper', 'stroke-width': 2 }), circle(158, 41, 9, { fill: 'paper', 'stroke-width': 2 }), paper(BODY), paper(HEAD), paper(ARMS)),
    pencil(path(`${BODY} ${HEAD} ${ARMS}`, { fill: P.camel })),
    pen(path(BODY), path(HEAD), path(ARMS), thin('M120 126 V170', 1.3), ...feet.map(([x, y]) => circle(x, y, 23, { fill: 'paper' }))),
    pencil(...feet.map(([x, y]) => circle(x, y, 23, { fill: P.camel }))),
    pen(...feet.map(([x, y]) => circle(x, y, 23)), paper(PADS, 2.2), toes, ellipse(120, 80, 24, 18, { fill: 'paper' }),
      path('M111 72 C111 66 129 66 129 72 C129 76 123 80 120 80 C117 80 111 76 111 72 Z', { 'stroke-width': 3.4 }), thin('M120 80 V88 M108 87 C112 94 120 92 120 88 C120 92 128 94 132 87', 2),
      circle(100, 60, 3.4, { 'stroke-width': 4 }), circle(140, 60, 3.4, { 'stroke-width': 4 }), paper(BOW), ground(30, 210)),
    pencil(path(BOW, { fill: P.coral }), circle(120, 108, 7, { fill: P.coral })),
  ));
}

{
  // Toys: a stack of building blocks, a spinning top at full tilt and a wooden car.
  const cube = (x: number, y: number, w: number) => ({
    front: d`M${x} ${y} H${x + w} V${y + w} H${x} Z`,
    top: d`M${x} ${y} L${x + 10} ${y - 9} H${x + w + 10} L${x + w} ${y} Z`,
    side: d`M${x + w} ${y} L${x + w + 10} ${y - 9} V${y + w - 9} L${x + w} ${y + w} Z`,
  });
  const A = cube(18, 138, 38); const B = cube(66, 138, 38); const C = cube(40, 100, 38);
  const ROOF = 'M38 92 L63 56 L96 92 Z';
  const TOP = 'M158 46 C182 46 206 58 204 70 C202 86 176 100 162 120 C160 123 156 123 154 120 C142 100 114 86 112 70 C110 58 134 46 158 46 Z';
  const t = turn([158, 122], 10);
  const top = mapPath(TOP, t); const bands = mapPath('M114 66 C130 80 186 80 202 66 M120 82 C138 94 178 94 196 82', t);
  const belt = mapPath('M114 66 C130 80 186 80 202 66 L196 82 C178 94 138 94 120 82 Z', t);
  const knob = mapPath('M153 46 V32 H148 C148 24 168 24 168 32 H163 V46 Z', t);
  const CAR = 'M126 166 V152 C126 148 130 146 134 146 H148 L156 132 H186 L196 146 H214 C220 146 222 150 222 154 V166 Z';
  draw('das Spielzeug', picture(
    pencil(path([A, B].map((q) => q.front).join(' '), { fill: P.sky }), path(C.front, { fill: P.coral }), path(ROOF, { fill: P.ochre }), path(`${belt} ${knob}`, { fill: P.coral }), path(top, { fill: P.ochre })),
    pen(...[A, B, C].map((q) => path(`${q.front} ${q.top} ${q.side}`)), path(ROOF), path(star(37, 157, 10), { 'stroke-width': 2 }), circle(85, 157, 10, { 'stroke-width': 2 }), path('M59 108 L69 128 H49 Z', { 'stroke-width': 2 })),
    pencil(path(belt, { fill: P.coral }), path(CAR, { fill: P.coral })),
    pen(path(top), path(bands), path(knob, { 'stroke-width': 2.2 }), thin('M108 104 C114 112 124 118 134 120 M204 104 C200 112 192 118 182 122', 2), path(CAR), paper('M158 136 H170 V146 H152 Z M175 136 H184 L191 146 H175 Z', 2),
      circle(146, 166, 10, { fill: 'paper' }), circle(202, 166, 10, { fill: 'paper' }), circle(146, 166, 2.5), circle(202, 166, 2.5), ground(10, 232)),
  ));
}

{
  // The pram: the deep German kind, its hood up, big spoked wheels, a long handle.
  const TUB = 'M48 92 H176 C176 124 154 140 112 140 C72 140 50 122 48 92 Z';
  const HOOD = 'M48 92 C44 56 64 34 108 32 L112 92 Z';
  const BLANKET = 'M108 92 C114 78 132 80 142 82 C154 76 170 82 174 92 Z';
  const HANDLE = 'M170 98 L200 60 L218 60';
  const wheel = (x: number, y: number, r: number) => circle(x, y, r, { fill: 'paper', 'stroke-width': 3.5 }) + circle(x, y, r - 6, { 'stroke-width': 1.6 }) + circle(x, y, 3.5)
    + thin(d`M${x - r + 6} ${y} H${x + r - 6} M${x} ${y - r + 6} V${y + r - 6} M${x - (r - 6) * 0.7} ${y - (r - 6) * 0.7} L${x + (r - 6) * 0.7} ${y + (r - 6) * 0.7} M${x + (r - 6) * 0.7} ${y - (r - 6) * 0.7} L${x - (r - 6) * 0.7} ${y + (r - 6) * 0.7}`);
  draw('der Kinderwagen', picture(
    pen(path('M70 132 L150 154 M154 132 L72 154', { 'stroke-width': 4 }), path(HANDLE, { 'stroke-width': 5 })),
    pencil(path(`${TUB} ${HOOD}`, { fill: P.sky }), path(BLANKET, { fill: P.ochre })),
    pen(path(TUB), path(HOOD), thin('M108 32 C84 44 74 64 76 92 M108 32 C100 52 96 70 96 92', 2), paper(BLANKET), thin('M62 108 C90 116 136 116 164 108', 2)),
    pencil(path(BLANKET, { fill: P.ochre })),
    pen(path(BLANKET), thin('M118 86 L124 90 M138 85 L144 89 M158 86 L164 90', 2), wheel(70, 154, 22), wheel(152, 154, 22), ground(28, 212)),
  ));
}

skip('DOUBT', 'A weapon; a playful one is the wrong tone for a learner who has met a real one (PICTOGRAMS Part I, SENSITIVE).', 'die Bombe');

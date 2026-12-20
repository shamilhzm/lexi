// People 01: men, women and children, and the family words a picture can carry. A
// relation is drawn only with the person it relates to: a mother holds her baby, a father
// carries his child, a grandparent walks with a grandchild. A relation with no such
// picture (a brother, an aunt, a nephew) is skipped. Where two cards name one picture
// (die Mutter and die Mama), the standard word is drawn and the other is skipped.
import { P, d, path, circle, ellipse, pen, pencil, picture, ground, person, child, layers3, at, shift } from '../kit.ts';
import type { Pt, FigureParts } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** A walking stick from the hand to the ground. */
const stick = (h: Pt) => path(d`M${h[0]} ${h[1] - 6} C${h[0] - 6} ${h[1] - 8} ${h[0] - 8} ${h[1] - 2} ${h[0] - 6} ${h[1] + 2} M${h[0]} ${h[1] - 6} L${h[0] + 4} 176`, { 'stroke-width': 3 });
/** One figure's three layers, with extra ink after its own. */
const fig = (f: FigureParts, front = '') => layers3(f, { front });

// ====================================================================================
// Grown-ups and children.

{
  // The man: standing, a shirt and trousers.
  const M = person(120, { skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.sky, trousers: P.brown });
  draw('der Mann', picture(...fig(M, ground(80, 160))));
}

{
  // The woman: standing, in a dress, her hair long.
  const F = person(120, { skin: P.skin3, hair: 'long', hairPencil: P.brown, garment: 'dress', top: P.coral });
  draw('die Frau', picture(...fig(F, ground(80, 160))));
}

{
  // The girl: a child in a dress, her hair in two bunches, a balloon on its string.
  const G = child(120, { skin: P.skin1, hair: 'short', hairPencil: P.ochre, garment: 'dress', top: P.coral }, { left: [[98, 52], [96, 36]], hands: { left: true } }, 1.45);
  const BUNCHES = 'M105 55 C96 52 88 60 90 70 C91 77 97 79 100 74 C102 68 103 62 105 58 Z M135 55 C144 52 152 60 150 70 C149 77 143 79 140 74 C138 68 137 62 135 58 Z';
  draw('das Mädchen', picture(
    pencil(path(BUNCHES, { fill: P.ochre })), pen(path(BUNCHES), circle(104, 57, 3, { fill: 'paper' }), circle(136, 57, 3, { fill: 'paper' })),
    ...fig(G, `${path('M70 37 C72 42 86 44 90 49', { 'stroke-width': 1.6 })}${ground(76, 164)}`),
    pencil(path('M70 36 C58 36 54 26 56 18 C58 10 64 6 70 6 C76 6 82 10 84 18 C86 26 82 36 70 36 Z', { fill: P.coral }), circle(104, 57, 3, { fill: P.coral }), circle(136, 57, 3, { fill: P.coral })),
    pen(path('M70 36 C58 36 54 26 56 18 C58 10 64 6 70 6 C76 6 82 10 84 18 C86 26 82 36 70 36 Z M67 40 L70 36 L73 40 Z'), path('M63 14 C65 11 68 10 71 10', { 'stroke-width': 1.6 })),
  ));
}

{
  // The boy (drawing 2): a child in a striped T-shirt and shorts, waving. Drawing 1 wore
  // the man's sky-blue shirt, and side by side the two were told apart only by a guess.
  const B = child(120, { skin: P.skin4, hair: 'short', hairPencil: P.brown, top: P.leaf, trousers: P.brown, shorts: true }, { right: [[146, 52], [152, 34]], hands: { right: true }, sleeves: 'short' }, 1.35);
  draw('der Junge', picture(...fig(B, `${path('M106 96 H134 M105 104 H135 M106 112 H134', { 'stroke-width': 1.6 })}${path('M165 44 C169 41 171 37 171 33 M167 54 C172 52 175 49 177 45', { 'stroke-width': 1.6 })}${ground(80, 160)}`)));
}

{
  // The baby: sitting on its blanket in a romper, a rattle in its hand.
  const BODY = 'M94 146 C88 120 100 100 120 100 C140 100 152 120 146 146 C140 152 100 152 94 146 Z';
  const LEGS = 'M100 142 C94 150 94 158 102 162 C108 164 114 160 114 154 M140 142 C146 150 146 158 138 162 C132 164 126 160 126 154';
  draw('das Baby', picture(
    pencil(ellipse(120, 164, 70, 10, { fill: P.camel })),
    pen(ellipse(120, 164, 70, 10, { 'stroke-width': 2 }), path('M66 160 C80 166 100 168 120 168 M174 160 C160 166 140 168 120 168', { 'stroke-width': 1.3 })),
    pencil(path(BODY, { fill: P.sky }), circle(120, 72, 28, { fill: P.skin1 }), circle(88, 122, 6, { fill: P.skin1 }), circle(150, 118, 6, { fill: P.skin1 }),
      circle(102, 162, 6, { fill: P.skin1 }), circle(138, 162, 6, { fill: P.skin1 })),
    pen(path(BODY), path(LEGS, { 'stroke-width': 2.6 }), circle(102, 162, 6), circle(138, 162, 6), circle(120, 72, 28),
      path('M112 46 C108 38 116 32 122 36 C126 39 124 44 120 44', { 'stroke-width': 2 }), path('M106 110 C98 112 92 116 88 122 M134 110 C142 112 148 114 150 118', { 'stroke-width': 4 }),
      circle(88, 122, 6), circle(150, 118, 6), path('M154 114 L166 98', { 'stroke-width': 2.6 }), circle(170, 92, 8, { fill: 'paper' }), path('M164 92 H176 M170 86 V98', { 'stroke-width': 1.3 }), path('M120 104 V118', { 'stroke-width': 1.6 })),
  ));
}

{
  // People: four grown-ups side by side.
  const W = { skin: P.skin2, hair: 'short' as const, hairPencil: P.skin4 };
  const A = person(42, { ...W, top: P.sky, trousers: P.sky });
  const B2 = person(94, { skin: P.skin4, hair: 'long', hairPencil: P.skin4, garment: 'dress' });
  const C = person(146, { skin: P.skin4, hair: 'curly', hairPencil: P.skin4, top: P.sky, trousers: P.sky });
  const D = person(198, { ...W, hair: 'bun', garment: 'coat', top: P.sky });
  const fs = [A, B2, C, D];
  draw('die Leute', picture(
    pen(...fs.map((f) => f.back)), pencil(...fs.map((f) => f.fill)), pen(...fs.map((f) => f.front), ground(14, 226)),
  ));
}

{
  // The family: father, daughter, son and mother, hand in hand.
  const S = P.skin3; const H = P.brown;
  const dad = person(48, { skin: S, hair: 'short', hairPencil: H, trousers: H }, { right: [[70, 90], [78, 110]], hands: { right: true } });
  const girl = child(100, { skin: S, hair: 'long', hairPencil: H, garment: 'dress', top: P.coral }, { left: [[82, 66], [77, 63]], right: [[120, 76], [126, 83]] });
  const boy = child(140, { skin: S, hair: 'short', hairPencil: H, trousers: H, shorts: true }, { left: [[120, 76], [114, 83]], right: [[162, 66], [169, 63]], sleeves: 'short' });
  const mum = person(192, { skin: S, hair: 'bun', hairPencil: H, garment: 'dress', top: P.coral }, { left: [[172, 90], [164, 110]], hands: { left: true } });
  const fs = [dad, girl, boy, mum];
  draw('die Familie', picture(
    pen(...fs.map((f) => f.back)), pencil(...fs.map((f) => f.fill)), pen(...fs.map((f) => f.front), ground(14, 226)),
  ));
}

// ====================================================================================
// A relation, drawn with the person it relates to.

{
  // The mother: holding her baby, wrapped in its blanket, to her.
  const M = person(120, { skin: P.skin2, hair: 'long', hairPencil: P.brown, garment: 'dress', top: P.sky }, { left: [[104, 96], [112, 100]], right: [[136, 96], [130, 104]], hands: { left: true, right: true } });
  const BUNDLE = 'M100 86 C96 74 110 68 124 70 C140 72 148 84 144 94 C140 106 108 106 100 86 Z';
  draw('die Mutter', picture(
    pen(M.back), pencil(M.fill), pen(M.front, path(BUNDLE, { fill: 'paper' })),
    pencil(circle(112, 80, 9, { fill: P.skin2 }), path('M122 74 C134 74 142 82 142 92', { fill: 'none', stroke: P.sky, 'stroke-width': 5 })),
    pen(path(BUNDLE), circle(112, 80, 9), path('M106 92 C116 96 128 96 138 90', { 'stroke-width': 1.6 }), circle(104, 100, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(134, 102, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(80, 160)),
    pencil(circle(104, 100, 4, { fill: P.skin2 }), circle(134, 102, 4, { fill: P.skin2 })),
  ));
}

{
  // The father: carrying his child on his shoulders, holding its legs.
  const S = P.skin1;
  const dad = person(120, { skin: S, hair: 'short', hairPencil: P.brown, top: P.sky, trousers: P.brown }, { left: [[96, 86], [107, 80]], right: [[144, 86], [133, 80]], hands: { left: true, right: true } });
  const kid = child(120, { skin: S, hair: 'short', hairPencil: P.brown, top: P.sky }, { left: [[94, 80], [86, 64]], right: [[146, 80], [154, 64]], leftLeg: [[100, 138], [100, 138]], rightLeg: [[140, 138], [140, 138]], hands: { left: true, right: true } });
  const UP = -81;
  const THIGHS = 'M115 56 C108 56 104 60 104 68 M125 56 C132 56 136 60 136 68';
  draw('der Vater', picture(...shift(0, 12,
    pen(at(0, UP, kid.back)), pencil(at(0, UP, kid.fill)), pen(at(0, UP, kid.front), dad.back),
    pencil(dad.fill), pen(dad.front),
    pencil(path(THIGHS, { fill: 'none', stroke: P.brown, 'stroke-width': 8 })),
    pen(path(`${THIGHS} M104 68 V84 M136 68 V84`, { 'stroke-width': 5 }), circle(107, 80, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(133, 80, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M108 84 C104 84 98 85 96 88 C95 90 97 91 99 91 L108 91 C110 91 110 84 108 84 Z M132 84 C136 84 142 85 144 88 C145 90 143 91 141 91 L132 91 C130 91 130 84 132 84 Z', { fill: 'paper', 'stroke-width': 2.2 }), ground(80, 160)),
  )));
}

{
  // The grandmother: her hair white, a stick in one hand, her granddaughter at the other.
  const S = P.skin1;
  const gran = person(90, { skin: S, hair: 'bun', garment: 'dress', top: P.leaf }, { right: [[110, 90], [116, 110]], left: [[70, 88], [66, 106]], hands: { left: true, right: true } });
  const kid = child(150, { skin: S, hair: 'long', hairPencil: P.brown, garment: 'dress', top: P.leaf }, { left: [[130, 72], [122, 66]], hands: { left: true } }, 1.1);
  draw('die Großmutter', picture(
    pen(gran.back, kid.back), pencil(gran.fill, kid.fill), pen(gran.front, kid.front, stick([66, 106]), ground(40, 200)),
  ));
}

{
  // The grandfather: his hair white, in a cardigan, a stick in one hand, his grandson at the other.
  const S = P.skin3;
  const gramps = person(90, { skin: S, hair: 'short', top: P.camel, trousers: P.graphite }, { right: [[110, 90], [116, 110]], left: [[70, 88], [66, 106]], hands: { left: true, right: true } });
  const kid = child(150, { skin: S, hair: 'short', hairPencil: P.graphite, top: P.camel, trousers: P.graphite, shorts: true }, { left: [[130, 72], [122, 66]], hands: { left: true }, sleeves: 'short' }, 1.1);
  draw('der Großvater', picture(
    pen(gramps.back, kid.back), pencil(gramps.fill, kid.fill),
    pen(gramps.front, kid.front, path('M84 70 V100 M96 70 V100', { 'stroke-width': 1.3 }), stick([66, 106]), ground(40, 200)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A child is drawn as a girl or a boy: das Mädchen, der Junge.', 'das Kind');
skip('DOUBT', 'Two parents are drawn with their children: die Familie.', 'die Eltern');
skip('DOUBT', 'The same picture as die Mutter, the everyday word for it.', 'die Mama');
skip('DOUBT', 'The same picture as der Vater, the everyday word for it.', 'der Papa');
skip('DOUBT', 'The same picture as die Großmutter, the everyday word for it.', 'die Oma');
skip('DOUBT', 'The same picture as der Großvater, the everyday word for it.', 'der Opa');
skip('DOUBT', 'Two old people side by side are an old couple; with their grandchild they are die Familie.', 'die Großeltern');
skip('DOUBT', 'Any person: a man or a woman, der Mann or die Frau.', 'der Mensch');
skip('DOUBT', 'A grown-up is der Mann or die Frau.', 'der/die Erwachsene');
skip('DOUBT', 'A gentleman is a man: der Mann.', 'der Herr');
skip('DOUBT', 'A late riser is someone asleep: schlafen.', 'der Langschläfer');
skip('DOUBT', 'A family tree is a chart of faces and names.', 'der Stammbaum');
skip('DOUBT', 'Being married is a couple or a ring: das Paar, der Ring.', 'verheiratet');
skip('DOUBT', 'Marrying is the wedding: die Hochzeit.', 'heiraten');
skip('RELATION', 'A relation, not a look: a boy is not a brother until someone else is in the picture.',
  'der Bruder', 'die Schwester', 'die Tochter', 'der Sohn', 'die Tante', 'der Onkel', 'der Neffe', 'der Enkel',
  'die Geschwister', 'das Einzelkind', 'der Freund', 'der Partner', 'der/die Verwandte', 'der/die Bekannte', 'geschieden');

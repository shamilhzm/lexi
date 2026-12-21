// Health 01: the hand, the foot, a tooth, the heart; the doctor, the dentist; being ill,
// smoking and dreaming. A part of the face is skipped (the style draws no faces), and so
// is a part of the figure that a tester would name as the whole person.
import { P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, figure, sideHair, layers3, mapPath, turn, roundRect, gleam, shift } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** The tooth, 96 wide and 136 tall, its crown at the top: der Zahn, and smaller in the
 *  dentist's hand. */
const TOOTH = 'M120 52 C106 40 80 40 74 64 C70 82 78 100 82 118 C86 136 86 160 96 168 C106 176 110 156 112 142 C114 132 118 128 120 128 C122 128 126 132 128 142 C130 156 134 176 144 168 C154 160 154 136 158 118 C162 100 170 82 166 64 C160 40 134 40 120 52 Z';
const toothAt = (cx: number, cy: number, k: number, dd = TOOTH) => mapPath(dd, ([x, y]) => [cx + (x - 120) * k, cy + (y - 108) * k]);

/** The stethoscope round the neck of a figure from `person` at x. */
const stethoscope = (x: number) => [
  path(d`M${x - 9} 61 C${x - 16} 80 ${x - 10} 96 ${x} 96 C${x + 10} 96 ${x + 16} 80 ${x + 9} 61 M${x} 96 V104`, { 'stroke-width': 2 }),
  circle(x, 109, 5, { fill: 'paper', 'stroke-width': 2.2 }),
].join('');
/** The white coat's lapels and breast pocket. */
const lapels = (x: number) => path(d`M${x - 7} 63 L${x} 80 L${x + 7} 63 M${x + 6} 92 H${x + 16} M${x - 16} 120 H${x - 6}`, { 'stroke-width': 1.6 });

// ====================================================================================
// The body.

{
  // The hand, open, palm to us, coming up out of its sleeve.
  const HAND = 'M98 166 L96 156 C92 150 91 142 92 136 C84 132 74 124 66 112 C62 104 68 98 74 102 C80 106 86 112 92 114 L92 96 L88 50 C87 40 101 38 102 48 L106 94 L107 94 L107 42 C107 31 121 31 121 42 L122 94 L124 94 L126 46 C127 36 140 37 139 48 L138 95 L140 96 L144 64 C146 55 157 57 155 67 L151 100 L152 128 C152 146 146 156 142 160 L142 166 Z';
  const SLEEVE = 'M88 158 C108 153 132 153 152 158 L156 194 L84 194 Z';
  draw('die Hand', picture(
    pencil(path(HAND, { fill: P.skin2 })),
    pen(path(HAND), path('M100 124 C112 119 126 121 138 128 M104 138 C116 135 128 137 140 143 M92 114 C96 122 98 130 98 138', { 'stroke-width': 1.3 })),
    pen(path(SLEEVE, { fill: 'paper', stroke: 'none' })), pencil(path(SLEEVE, { fill: P.sky })),
    pen(path(SLEEVE), path('M88 166 C108 161 132 161 153 166', { 'stroke-width': 1.6 })),
  ));
}

{
  // The foot, bare, the trouser rolled up above the ankle.
  const FOOT = 'M88 56 L90 138 C82 146 74 156 76 166 C78 174 92 176 112 176 L182 176 C198 176 206 172 206 164 C206 156 198 152 188 150 C172 146 150 140 134 132 C120 124 112 112 112 96 L112 56 Z';
  const TROUSER = 'M80 18 L82 70 C94 75 108 75 120 70 L118 18 Z';
  draw('der Fuß', picture(
    pencil(shadow(140, 70, 178)),
    pencil(path(FOOT, { fill: P.skin2 })),
    pen(path(FOOT), path('M98 140 C101 135 107 136 108 141 M195 156 C200 155 203 159 202 163 M186 151 C189 157 189 165 186 171 M177 148 C180 154 180 162 177 169', { 'stroke-width': 1.6 })),
    pen(path(TROUSER, { fill: 'paper', stroke: 'none' })), pencil(path(TROUSER, { fill: P.sky })),
    pen(path(TROUSER), path('M82 58 C94 63 108 63 119 58', { 'stroke-width': 1.6 })),
  ));
}

{
  // The tooth: a molar, white and shining.
  draw('der Zahn', picture(
    pencil(path('M154 70 C160 90 154 112 150 132 M146 146 C146 156 144 162 142 166 M98 146 C98 154 98 160 100 164', { fill: 'none', stroke: P.sky, 'stroke-width': 9 }), shadow(120, 40, 180)),
    pen(path(TOOTH), gleam(84, 92, 92, 60, 4), path('M184 50 L196 44 M186 70 L200 70 M180 32 L188 22 M56 50 L44 44 M54 70 L40 70', { 'stroke-width': 2 })),
  ));
}

{
  // The heart.
  const HEART = 'M120 172 C96 150 44 118 44 80 C44 54 64 38 86 38 C102 38 114 48 120 60 C126 48 138 38 154 38 C176 38 196 54 196 80 C196 118 144 150 120 172 Z';
  draw('das Herz', picture(
    pencil(path(HEART, { fill: P.brick })),
    pen(path(HEART), gleam(62, 92, 80, 56, 5)),
  ));
}

// ====================================================================================
// The doctor and the dentist, in white coats.

{
  const M = person(120, { skin: P.skin3, hair: 'short', hairPencil: P.brown, garment: 'coat', trousers: P.sky });
  draw('der Arzt', picture(...layers3(M, { front: `${lapels(120)}${stethoscope(120)}${ground(80, 160)}` })));
}

{
  const F = person(120, { skin: P.skin1, hair: 'long', hairPencil: P.ochre, garment: 'coat', trousers: P.sky });
  draw('die Ärztin', picture(...layers3(F, { front: `${lapels(120)}${stethoscope(120)}${ground(80, 160)}` })));
}

{
  // The dentist: a white coat, a tooth held up in one hand, the mirror in the other.
  const Z = person(120, { skin: P.skin2, hair: 'curly', hairPencil: P.brown, garment: 'coat', trousers: P.sky },
    { left: [[96, 84], [90, 66]], right: [[144, 86], [152, 70]], hands: { left: true, right: true } });
  const SMALL = toothAt(84, 40, 0.3);
  draw('der Zahnarzt', picture(
    ...layers3(Z, { front: `${lapels(120)}${path('M152 70 L160 46', { 'stroke-width': 2.6 })}${circle(162, 41, 6, { fill: 'paper', 'stroke-width': 2.2 })}${ground(80, 160)}` }),
    pen(path(SMALL, { fill: 'paper' }), path(toothAt(84, 40, 0.3, 'M88 66 C90 58 96 54 104 54'), { 'stroke-width': 1.6 }),
      path('M62 22 L56 16 M60 40 H52 M106 22 L112 16', { 'stroke-width': 1.6 })),
    pencil(path(toothAt(84, 40, 0.3, 'M154 70 C160 90 154 112 150 132'), { fill: 'none', stroke: P.sky, 'stroke-width': 4 })),
  ));
}

// ====================================================================================
// In bed: ill, and dreaming. The bed is schlafen's (the pilot), drawn the same way.

const HEADBOARD = 'M30 176 L30 92 C30 86 33 82 37 82 C41 82 44 86 44 92 L44 176 Z';
const FOOTBOARD = 'M196 176 L196 114 C196 110 199 108 202 108 C205 108 208 110 208 114 L208 176 Z';
const BLANKET = 'M84 104 C92 98 104 98 112 104 C124 99 150 100 164 106 C176 103 188 106 194 116 L196 152 C170 155 110 155 84 152 Z';
const PILLOW = 'M48 112 C46 102 56 99 74 100 C90 101 96 105 94 115 C92 123 84 125 70 125 C56 125 50 121 48 112 Z';
const head: Pt = [72, 106];
const capOnPillow = mapPath(sideHair(head, 'short', 1).cap, turn(head, -90));
/** The bed under the sleeper, the sleeper's head on the pillow, the blanket over them. */
function inBed(skin: string, blanket: string, extra = '') {
  return [
    pencil(path(HEADBOARD, { fill: P.brown }), path(FOOTBOARD, { fill: P.brown }), rect(44, 138, 152, 12, { fill: P.brown })),
    pen(path(HEADBOARD), path(FOOTBOARD), rect(44, 138, 152, 12), path(roundRect(44, 124, 152, 14, 4)), ground(20, 220)),
    pen(path(PILLOW, { fill: 'paper' }), circle(head[0], head[1], 12, { fill: 'paper' }), path(BLANKET, { fill: 'paper' })),
    pencil(circle(head[0], head[1], 12, { fill: skin }), path(BLANKET, { fill: blanket })),
    pen(circle(head[0], head[1], 12), path(capOnPillow, { fill: 'paper' }), path(BLANKET),
      path('M86 112 C112 108 150 108 194 121', { 'stroke-width': 1.8 }), path('M120 118 V150 M156 116 V150', { 'stroke-width': 1.3 }), extra),
  ];
}

{
  // Ill in bed, seen close (drawing 2): the head on the pillow, a cold cloth on the
  // forehead, the blanket to the chin; on the bedside table behind, a glass of water, a
  // medicine bottle and two pills. The whole bed, as in schlafen, was too small to read
  // at 96 px; drawing 1 had a thermometer in the mouth, and alone it was named "fever".
  const H: Pt = [90, 104]; const k = 28 / 12;
  const up = turn(H, -90);
  const big = (dd: string) => mapPath(mapPath(dd, ([x, y]) => [H[0] + (x - H[0]) * k, H[1] + (y - H[1]) * k]), up);
  const CAP = big(sideHair(H, 'short', 1).cap);
  const PILLOW_C = 'M14 120 C10 92 30 80 84 80 C136 80 152 92 150 120 C148 138 126 144 84 144 C42 144 16 140 14 120 Z';
  const BED = 'M112 120 C116 100 132 92 152 96 C178 92 210 94 232 100 L232 190 L98 190 C102 170 106 140 112 120 Z';
  const CLOTH = 'M60 94 C63 80 76 72 92 72 L94 82 C81 82 71 89 70 98 Z';
  const TOP = 'M154 72 H230 V80 H154 Z';
  const GLASS = 'M164 44 L167 72 H181 L184 44 Z';
  const WATER = 'M165.3 56 L167 72 H181 L182.7 56 Z';
  const BOTTLE = 'M192 72 V56 C192 52 195 50 198 50 V46 H206 V50 C209 50 212 52 212 56 V72 Z';
  draw('krank', picture(
    pen(path('M160 80 V100 M224 80 V100', { 'stroke-width': 4 }), path(TOP, { fill: 'paper' })),
    pencil(path(WATER, { fill: P.sky })),
    pen(path(GLASS, { fill: 'none' }), path('M166 48 H182', { 'stroke-width': 1.3 }), path(BOTTLE, { fill: 'paper' }), path('M196 40 H208 V46 H196 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M196 59 H208 V67 H196 Z', { 'stroke-width': 1.6 }), path('M199 63 H205', { 'stroke-width': 1.3 }),
      ellipse(218, 69, 4.5, 3, { fill: 'paper', 'stroke-width': 1.8 }), ellipse(225, 74, 4.5, 3, { fill: 'paper', 'stroke-width': 1.8 }),
      path(PILLOW_C, { fill: 'paper' }), path('M30 132 C50 138 70 140 90 140', { 'stroke-width': 1.3 }), circle(H[0], H[1], 28, { fill: 'paper' })),
    pencil(circle(H[0], H[1], 28, { fill: P.skin1 }), path(CLOTH, { fill: P.sky })),
    pen(circle(H[0], H[1], 28), path(CAP, { fill: 'paper' }), path(CLOTH, { fill: 'none' }), path('M66 92 C70 84 78 79 88 78', { 'stroke-width': 1.3 }),
      path(BED, { fill: 'paper' })),
    pencil(path(BED, { fill: P.leaf })),
    pen(path(BED), path('M132 118 C150 112 190 112 230 118 M150 140 V186 M196 136 V186', { 'stroke-width': 1.3 })),
  ));
}

{
  // Dreaming: asleep, and over the sleeper a dream of a boat on the sea.
  const CLOUD = 'M118 70 C108 66 108 50 120 48 C120 34 136 28 146 36 C152 24 174 24 180 36 C192 30 208 40 204 54 C214 60 210 76 198 76 C194 86 178 88 172 80 C162 88 146 88 140 80 C130 84 120 80 118 70 Z';
  const SAIL = 'M160 66 L160 40 L176 62 Z';
  const HULL = 'M146 66 H184 L178 74 H152 Z';
  draw('träumen', picture(...inBed(P.skin2, P.sky,
    `${circle(90, 92, 3.5, { fill: 'paper', 'stroke-width': 1.8 })}${circle(100, 82, 5, { fill: 'paper', 'stroke-width': 2 })}${path(CLOUD, { fill: 'paper' })}${path(SAIL, { fill: 'paper', 'stroke-width': 2 })}${path(HULL, { fill: 'paper', 'stroke-width': 2 })}${path('M130 76 C136 72 142 72 146 75 M184 75 C188 72 194 72 198 76', { 'stroke-width': 1.6 })}`),
    pencil(path(HULL, { fill: P.brown }), path('M128 78 C140 72 190 72 200 78 C190 82 140 82 128 78 Z', { fill: P.sky })),
  ));
}

// ====================================================================================
// Smoking, and the cigarette.

{
  // Smoking (drawing 2), seen close: the head in profile, the cigarette at the lips, the
  // smoke rising. The whole figure (drawing 1) was named "smoker",
  // which is der Raucher.
  const C: Pt = [96, 88]; const k = 34 / 12;
  const CAP = mapPath(sideHair(C, 'short', 1).cap, ([x, y]) => [C[0] + (x - C[0]) * k, C[1] + (y - C[1]) * k]);
  const BUST = 'M44 192 C46 166 62 148 84 144 L110 144 C134 148 150 166 154 192 Z';
  const CIG = 'M126.6 109 L168.6 101 L167.4 95 L125.4 103 Z';
  const EMBER = 'M163.6 101.9 L168.6 101 L167.4 95 L162.4 95.9 Z';
  draw('rauchen', picture(
    pen(path('M82 114 L80 146 M108 118 L110 146')),
    pencil(path(BUST, { fill: P.coral }), circle(C[0], C[1], 34, { fill: P.skin2 }), path(CAP, { fill: P.brown })),
    pen(path(BUST, { fill: 'none' }), path('M84 144 C90 150 102 150 110 144', { 'stroke-width': 1.6 }), circle(C[0], C[1], 34), path(CAP)),
    pen(path(CIG, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M170 92 C164 82 178 74 170 62 C164 52 174 42 180 34 M178 94 C184 86 180 78 188 70', { 'stroke-width': 1.8 })),
    pencil(path(EMBER, { fill: P.coral })),
  ));
}

{
  // The cigarette, lit, lying on the ground, its smoke rising.
  draw('die Zigarette', picture(...shift(0, -14,
    pencil(shadow(118, 86, 166), rect(34, 144, 46, 16, { fill: P.camel }), rect(190, 144, 10, 16, { fill: P.coral }), rect(184, 144, 6, 16, { fill: P.graphite })),
    pen(path(roundRect(34, 144, 166, 16, 3)), path('M80 144 V160 M184 144 V160 M190 144 V160', { 'stroke-width': 1.6 }),
      path('M44 150 H46 M54 154 H56 M64 150 H66 M48 157 H50 M70 156 H72', { 'stroke-width': 1.6 }),
      path('M204 138 C196 126 212 116 204 102 C198 92 208 80 214 72 M196 134 C190 124 198 116 194 106', { 'stroke-width': 1.8 })),
  )));
}

// ====================================================================================
// Skipped, and why.

skip('FACE', 'A part of the face: the style draws no faces.', 'das Auge', 'der Mund', 'das Ohr', 'die Nase', 'das Gesicht');
skip('DOUBT', 'A head with no face is a ball with hair; a tester names the person.', 'der Kopf');
skip('DOUBT', 'A part of the figure, which a tester names as the whole person.', 'der Arm', 'das Bein', 'der Bauch', 'der Rücken', 'der Hals');
skip('DOUBT', 'A finger alone reads as the hand, or as pointing: die Hand, zeigen.', 'der Finger');
skip('DOUBT', 'Hair is on every figure; alone it reads as a wig or a brush.', 'das Haar');
skip('DOUBT', 'Healthy shows as sport or fruit, which a tester names instead.', 'gesund');
skip('DOUBT', 'Sore muscles, pain, fear and stress show in a face, and the style draws none.', 'der Muskelkater', 'wehtun', 'die Angst', 'der Stress');
skip('DOUBT', 'A fever is a thermometer, which a tester names: das Thermometer.', 'das Fieber');
skip('DOUBT', 'Relaxing is lying in a hammock or a deckchair, which a tester names instead.', 'entspannen');
skip('DOUBT', 'A patient is an ill person in a doctor\u2019s care: krank, der Arzt.', 'der Patient');
skip('DOUBT', 'Treating is the doctor at work: der Arzt.', 'behandeln (Arzt)');
skip('DOUBT', 'The same picture as der Arzt, the standard word for it.', 'der Doktor');
skip('DOUBT', 'A nurse is told from a doctor by a cap no nurse wears now, or by a cross that is a protected emblem.', 'die Krankenschwester');
skip('ABSTRACT', 'No thing to draw.', 'motivieren');
skip('TEXT', 'An appointment is a date and a time written down.', 'der Termin');

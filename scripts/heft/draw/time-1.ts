// Time 01 and the small words: what is left of A1. The prepositions of place are a ball
// and a box (or a table), the way a course book draws them; left and right are someone
// seen from behind, pointing; the night is a sky; the seasons are one tree four times.
// A time of day, a day, a month, a number, a question word, an adverb and a word of
// the mind have no picture of their own and are skipped.
import { P, d, path, circle, ellipse, pen, pencil, picture, ground, person, layers3, shadow, table, gleam } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

const spark = (x: number, y: number, r: number) => {
  const k = r * 0.16;
  return d`M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r} Z`;
};

// ====================================================================================
// The ball and the box.

/** A box in three-quarter view: the front face x0..x0+w, y0..y0+h, the depth up and to
 *  the right. */
function box(x0: number, y0: number, w: number, h: number, dep = 16) {
  const front = d`M${x0} ${y0} H${x0 + w} V${y0 + h} H${x0} Z`;
  const top = d`M${x0} ${y0} L${x0 + dep} ${y0 - dep * 0.88} H${x0 + w + dep} L${x0 + w} ${y0} Z`;
  const side = d`M${x0 + w} ${y0} L${x0 + w + dep} ${y0 - dep * 0.88} V${y0 + h - dep * 0.88} L${x0 + w} ${y0 + h} Z`;
  const hatch = [0.3, 0.55, 0.8].map((t) => d`M${x0 + w + dep * 0.5} ${y0 + h * t - dep * 0.44} L${x0 + w + dep * 0.5} ${y0 + h * t + 6 - dep * 0.44}`).join(' ');
  return {
    mask: path(`${front} ${top} ${side}`, { fill: 'paper', stroke: 'none' }),
    fill: path(`${front} ${top} ${side}`, { fill: P.camel }),
    ink: path(front) + path(top) + path(side) + path(hatch, { 'stroke-width': 1.3 }),
  };
}
const ball = (cx: number, cy: number, r = 15) => ({
  mask: circle(cx, cy, r, { fill: 'paper', stroke: 'none' }),
  fill: circle(cx, cy, r, { fill: P.coral }),
  ink: gleam(cx - r * 0.55, cy - r * 0.5, cx - r * 0.6, cy + r * 0.1, 2.4) + circle(cx, cy, r) + path(d`M${cx - r} ${cy - 3} C${cx - r * 0.4} ${cy + r * 0.45} ${cx + r * 0.4} ${cy + r * 0.45} ${cx + r} ${cy - 3}`, { 'stroke-width': 1.8 }),
});

{
  const B = box(84, 112, 64, 58);
  const b = ball(124, 90, 14);
  draw('auf', picture(
    pencil(shadow(128, 66, 172), B.fill), pen(B.ink, b.mask), pencil(b.fill), pen(b.ink, ground(28, 212)),
  ));
}

{
  // In: the box open, its flaps up, the ball inside.
  const x0 = 84; const y0 = 112; const w = 64; const h = 58; const dep = 16;
  const RIM = d`M${x0} ${y0} L${x0 + dep} ${y0 - 14} H${x0 + w + dep} L${x0 + w} ${y0} Z`;
  const BACKFLAP = d`M${x0 + dep} ${y0 - 14} L${x0 + dep + 4} ${y0 - 40} H${x0 + w + dep + 4} L${x0 + w + dep} ${y0 - 14} Z`;
  const LEFTFLAP = d`M${x0} ${y0} L${x0 - 18} ${y0 - 18} L${x0 - 4} ${y0 - 32} L${x0 + dep} ${y0 - 14} Z`;
  const FRONT = d`M${x0} ${y0} H${x0 + w} V${y0 + h} H${x0} Z`;
  const SIDE = d`M${x0 + w} ${y0} L${x0 + w + dep} ${y0 - 14} V${y0 + h - 14} L${x0 + w} ${y0 + h} Z`;
  const b = ball(124, 104, 15);
  draw('in', picture(
    pencil(shadow(128, 66, 172), path(`${BACKFLAP} ${LEFTFLAP} ${RIM}`, { fill: P.camel })),
    pen(path(BACKFLAP), path(LEFTFLAP), path(RIM), b.mask),
    pencil(b.fill), pen(b.ink, path(`${FRONT} ${SIDE}`, { fill: 'paper', stroke: 'none' })),
    pencil(path(`${FRONT} ${SIDE}`, { fill: P.camel })),
    pen(path(FRONT), path(SIDE), path(d`M${x0 + w + 8} ${y0 + 10} V${y0 + 18} M${x0 + w + 8} ${y0 + 26} V${y0 + 34}`, { 'stroke-width': 1.3 }), ground(28, 212)),
  ));
}

{
  const L = box(22, 118, 52, 52, 14); const R = box(152, 118, 52, 52, 14);
  const b = ball(119, 155, 15);
  draw('zwischen', picture(
    pencil(shadow(52, 34, 172), shadow(182, 34, 172), L.fill, R.fill), pen(L.ink, R.ink, b.mask), pencil(b.fill), pen(b.ink, ground(12, 226)),
  ));
}

{
  // Behind: the ball on the floor behind a low box, its top showing over it.
  const B = box(78, 126, 76, 44, 16);
  const b = ball(126, 128, 26);
  draw('hinten', picture(
    pen(b.mask), pencil(b.fill), pen(b.ink, B.mask), pencil(shadow(124, 74, 172), B.fill), pen(B.ink, ground(28, 212)),
  ));
}

{
  // In front of (drawing 2): the ball nearer than the box and across the middle of its
  // front, hiding part of it, on its own shadow. Drawing 1 put the ball at the box's
  // corner, and alone it was named "next to".
  const B = box(84, 98, 68, 62, 16);
  const b = ball(120, 163, 22);
  draw('vor', picture(
    pencil(shadow(132, 66, 162), B.fill), pen(B.ink, b.mask), pencil(shadow(121, 28, 187), b.fill), pen(b.ink),
  ));
}

{
  const B = box(54, 112, 64, 58, 16);
  const b = ball(178, 155, 15);
  draw('daneben', picture(
    pencil(shadow(96, 62, 172), shadow(180, 22, 172), B.fill), pen(B.ink, b.mask), pencil(b.fill), pen(b.ink, ground(20, 220)),
  ));
}

{
  const t = table(52, 188, 112);
  const under = ball(120, 160, 15);
  draw('unter', picture(
    pencil(shadow(120, 22, 176), t.fill), pen(t.ink, under.mask), pencil(under.fill), pen(under.ink, ground(28, 212)),
  ));
  const over = ball(120, 58, 15);
  draw('über', picture(
    pencil(t.fill), pen(t.ink, over.mask), pencil(over.fill, ellipse(120, 111, 14, 2.6, { fill: P.graphite })), pen(over.ink, ground(28, 212)),
  ));
}

// ====================================================================================
// Left and right: seen from behind, so that their left is ours.

{
  const back = (side: 'left' | 'right') => {
    const s = side === 'left' ? -1 : 1;
    const pose = side === 'left' ? { left: [[96, 64], [70, 60]] as [[number, number], [number, number]], hands: { left: true } } : { right: [[144, 64], [170, 60]] as [[number, number], [number, number]], hands: { right: true } };
    const f = person(120, { skin: P.skin2, hair: 'none', top: P.sky, trousers: P.brown }, pose);
    const HAIR = 'M107 48 C105 30 135 30 133 48 C133 58 126 62 120 62 C114 62 107 58 107 48 Z';
    const tip = 120 + s * 104; const tail = 120 + s * 64;
    const ARROW = d`M${tail} 108 H${tip - s * 22} V98 L${tip} 116 L${tip - s * 22} 134 V124 H${tail} Z`;
    return picture(
      ...layers3(f, { front: ground(70, 170) }),
      pen(path(HAIR, { fill: 'paper' })), pencil(path(HAIR, { fill: P.brown })),
      pen(path(HAIR, { fill: 'none' }), path('M114 38 C116 46 116 52 114 58 M120 36 V60 M126 38 C124 46 124 52 126 58', { 'stroke-width': 1.3 }), path(ARROW, { fill: 'paper' })),
      pencil(path(ARROW, { fill: P.sky })),
      pen(path(ARROW, { fill: 'none' })),
    );
  };
  draw('links', back('left'));
  draw('rechts', back('right'));
}

// ====================================================================================
// The night and the seasons.

{
  const SKY = 'M8 8 H232 V150 H8 Z';
  const HOUSES = 'M8 150 V112 L30 92 L52 112 V150 Z M60 150 V100 H104 V150 Z M112 150 V118 L136 96 L160 118 V150 Z M168 150 V106 H200 V150 Z M206 150 V124 L219 112 L232 124 V150 Z';
  const WINDOWS = 'M24 120 H36 V132 H24 Z M70 110 H80 V120 H70 Z M86 126 H96 V136 H86 Z M128 126 H144 V140 H128 Z M178 116 H190 V128 H178 Z';
  const MOON = 'M186 24 C172 26 164 42 170 56 C176 68 192 70 202 62 C188 64 178 54 178 42 C178 34 181 28 186 24 Z';
  const STARS = `${spark(36, 32, 7)} ${spark(84, 56, 5)} ${spark(118, 26, 8)} ${spark(148, 66, 5)} ${spark(216, 92, 6)} ${spark(60, 80, 4)}`;
  draw('die Nacht', picture(
    pencil(path(SKY, { fill: P.graphite })),
    pen(path(HOUSES, { fill: 'paper' }), path(MOON, { fill: 'paper', stroke: 'none' }), path(STARS, { fill: 'paper', stroke: 'none' })),
    pencil(path(`${MOON} ${STARS} ${WINDOWS}`, { fill: P.ochre })),
    pen(path(MOON), path(STARS, { 'stroke-width': 1.6 }), path(WINDOWS, { 'stroke-width': 1.8 }), path('M8 150 H232', { 'stroke-width': 2 })),
  ));
}

{
  // The seasons: one tree four times, in blossom, in leaf, turning and bare in the snow.
  const xs = [36, 92, 148, 204];
  const FRAMES = xs.map((x) => d`M${x - 26} 52 H${x + 26} V152 H${x - 26} Z`).join(' ');
  const crown = (x: number) => d`M${x - 18} 96 C${x - 24} 84 ${x - 16} 70 ${x - 6} 72 C${x - 4} 62 ${x + 10} 62 ${x + 12} 72 C${x + 22} 72 ${x + 26} 86 ${x + 18} 96 C${x + 16} 104 ${x - 14} 104 ${x - 18} 96 Z`;
  const trunk = (x: number) => d`M${x - 3} 150 V100 M${x + 3} 150 V100 M${x} 112 L${x - 8} 102 M${x} 106 L${x + 9} 98`;
  const blossoms = [[-8, 80], [6, 76], [12, 88], [-12, 92], [0, 92], [-2, 70]].map(([dx, y]) => circle(36 + dx, y, 3.2, { fill: P.coral })).join('');
  const fall = 'M138 118 C140 114 144 114 144 118 C142 122 138 122 138 118 Z M158 130 C160 126 164 126 164 130 C162 134 158 134 158 130 Z M150 142 C152 138 156 138 156 142 C154 146 150 146 150 142 Z';
  const BARE = 'M204 150 V100 M204 116 L192 100 M204 108 L216 94 M192 100 L186 92 M192 100 L194 88 M216 94 L222 86 M216 94 L214 84 M204 100 L204 84';
  const SNOW = 'M180 150 C190 144 218 144 228 150 Z';
  draw('die Jahreszeit', picture(
    pen(path(FRAMES, { fill: 'paper', 'stroke-width': 2 })),
    pencil(path(crown(92), { fill: P.leaf }), path(crown(148), { fill: P.ochre }), path(fall, { fill: P.ochre }), blossoms),
    pen(path(crown(36)), path(crown(92)), path(crown(148)), path(`${trunk(36)} ${trunk(92)} ${trunk(148)}`, { 'stroke-width': 2.2 }),
      ...[[-8, 80], [6, 76], [12, 88], [-12, 92], [0, 92], [-2, 70]].map(([dx, y]) => circle(36 + dx, y, 3.2, { 'stroke-width': 1.4 })),
      path(fall, { 'stroke-width': 1.4 }), path(BARE, { 'stroke-width': 2.2 }), path(SNOW, { fill: 'paper', 'stroke-width': 1.8 }),
      path('M190 66 L192 68 M206 60 L208 62 M220 72 L222 74 M184 84 L186 86 M222 104 L224 106 M196 120 L198 122', { 'stroke-width': 2.4 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('TIME', 'A time of day, a day, a week, a month or a year is a clock, a calendar or a sky, which a tester names as the clock, the calendar or the sun.',
  'der Tag', 'die Woche', 'der Monat', 'das Jahr', 'die Zeit', 'heute', 'morgen', 'die Stunde', 'die Minute', 'der Morgen', 'der Abend', 'gestern', 'die Uhrzeit', 'der Wochentag',
  'der Vormittag', 'das Wochenende', 'das Datum', 'der Feiertag', 'später', 'der Moment', 'zurzeit', 'der Anfang', 'enden', 'lange',
  'die Sekunde', 'der Nachmittag', 'früher', 'die Mitternacht', 'der Mittag', 'der Werktag', 'übermorgen', 'vorgestern', 'schon', 'noch', 'täglich', 'früh', 'spät',
  'der Montag', 'der Dienstag', 'der Mittwoch', 'der Donnerstag', 'der Freitag', 'der Samstag', 'der Sonntag',
  'der Januar', 'der Februar', 'der März', 'der April', 'der Mai', 'der Juni', 'der Juli', 'der August', 'der September', 'der Oktober', 'der November', 'der Dezember',
  'immer', 'oft', 'manchmal', 'selten', 'nie', 'jetzt', 'dann', 'bald', 'sofort', 'endlich', 'wieder', 'einmal', 'meist');
skip('NUMBER', 'A number, an order or a measure is a figure.', 'die Zahl', 'das Prozent', 'der Meter', 'der Zentimeter', 'der Kilometer', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte',
  'die Hälfte', 'das Viertel');
skip('FUNCTION', 'A question word, a preposition of time or direction, or an adverb of degree or mood has no picture of its own.',
  'wo', 'wann', 'wie', 'warum', 'woher', 'wohin', 'seit', 'ab', 'bis', 'von', 'zu', 'aus', 'mit', 'nach', 'bei', 'ohne', 'für', 'gegen', 'an', 'durch',
  'hier', 'auch', 'gern', 'vielleicht', 'leider', 'sogar', 'wirklich', 'zum Glück', 'hoffentlich', 'gern — lieber', 'mal', 'nur', 'sehr', 'so', 'bisschen', 'mehr', 'weiter', 'weg');
skip('DOUBT', 'Up and down, near and far, many and few are seen only against their opposite.', 'oben', 'unten', 'weit', 'nah', 'viel', 'wenig');
skip('DOUBT', 'Outside, a corner and the middle are a whole scene, named for the scene.', 'draußen', 'die Ecke', 'die Mitte');
skip('DOUBT', 'Together and alone are two people or one, named as the people.', 'zusammen', 'allein');
skip('TEXT', 'A word, a mark of right or wrong, or an engaged sign is writing.', 'das Wort', 'falsch', 'besetzt');
skip('ABSTRACT', 'No thing to draw.', 'das Ende', 'die Geschichte', 'die Hilfe', 'die Nationalität', 'schwierig', 'gleich', 'die Lösung', 'die Vorsicht', 'der Gruß', 'der Dank',
  'die Aussage', 'gültig', 'willkommen', 'der Vorschlag', 'das Leben', 'das Ergebnis');

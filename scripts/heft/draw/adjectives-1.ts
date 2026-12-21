// Adjectives 01: a property drawn where it is the point. Opposites share one object (the
// nass shoe old and new, one plate clean and dirty, one glass full and empty), so that a
// pair test turns on the property alone. A colour is three plain things in that pencil.
// A size, a speed or a weight is seen only against another, a feeling needs a face, and
// a colour the box has no pencil for is skipped.
import { P, d, path, circle, ellipse, at, mapPath, pen, pencil, picture, ground, person, layers3, steam, drop, gleam, shadow } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** A four-pointed sparkle, r from its centre to a point. */
const spark = (x: number, y: number, r: number) => {
  const k = r * 0.16;
  return d`M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r} Z`;
};

// ====================================================================================
// Colours: a balloon, a ball and a mug, all in the one pencil.

{
  const BALLOON = 'M66 34 C50 34 42 48 42 62 C42 80 56 92 66 94 C76 92 90 80 90 62 C90 48 82 34 66 34 Z';
  const STRING = 'M66 100 C60 112 74 124 66 136 C60 148 70 158 66 168';
  const MUG = 'M164 112 H204 V162 C204 169 200 172 194 172 H174 C168 172 164 169 164 162 Z';
  const HANDLE = 'M204 124 C222 124 222 154 204 154';
  const colour = (c: string) => picture(
    pencil(path(BALLOON, { fill: c }), circle(118, 148, 26, { fill: c }), path(MUG, { fill: c }), path(HANDLE, { fill: 'none', stroke: c, 'stroke-width': 7 })),
    pen(gleam(54, 46, 52, 68, 3), gleam(102, 130, 98, 146, 3), gleam(172, 120, 172, 156, 2.5),
      path(BALLOON, { fill: 'none' }), path('M66 94 L61 100 H71 Z', { fill: 'paper', 'stroke-width': 2 }), path(STRING, { 'stroke-width': 1.6 }),
      circle(118, 148, 26, { fill: 'none' }), path('M93 142 C106 152 130 152 143 142', { 'stroke-width': 2 }),
      path(MUG, { fill: 'none' }), path(HANDLE, { 'stroke-width': 4 }), path('M164 120 H204', { 'stroke-width': 1.6 }),
      ground(30, 222)),
  );
  // Red (drawing 2): the balloon, a strawberry and a ladybird, all in the brick pencil.
  // Drawing 1 was the balloon, the ball and the mug, and in brick it was named "orange";
  // a strawberry and a ladybird are red before they are anything else.
  const BERRY = 'M122 174 C110 171 98 156 98 142 C98 132 108 127 122 129 C136 127 146 132 146 142 C146 156 134 171 122 174 Z';
  const CALYX = 'M122 132 L106 129 L114 125 L110 118 L120 122 L122 114 L124 122 L134 118 L130 125 L138 129 Z';
  const seeds = [[110, 141], [121, 140], [133, 141], [115, 151], [127, 151], [121, 162], [106, 150], [137, 150]].map(([x, y]) => d`M${x} ${y} L${x + 1} ${y + 2.5}`).join(' ');
  const HEAD = 'M176 131 C176 122 196 122 196 131 Z';
  const spots = [[176, 143], [196, 143], [172, 157], [200, 157], [180, 167], [192, 167]].map(([x, y]) => d`M${x} ${y} L${x + 0.5} ${y}`).join(' ');
  draw('rot', picture(
    pencil(path(BALLOON, { fill: P.brick }), path(BERRY, { fill: P.brick }), path(CALYX, { fill: P.leaf }), path(HEAD, { fill: P.graphite }), circle(186, 152, 22, { fill: P.brick })),
    pen(gleam(54, 46, 52, 68, 3), path(BALLOON, { fill: 'none' }), path('M66 94 L61 100 H71 Z', { fill: 'paper', 'stroke-width': 2 }), path(STRING, { 'stroke-width': 1.6 }),
      path(BERRY, { fill: 'none' }), path(CALYX, { fill: 'none', 'stroke-width': 2 }), path('M122 116 C122 112 124 108 127 106', { 'stroke-width': 2 }), path(seeds, { 'stroke-width': 1.6 }),
      path(HEAD, { fill: 'none' }), path('M181 124 C179 118 175 116 172 116 M191 124 C193 118 197 116 200 116', { 'stroke-width': 1.6 }),
      circle(186, 152, 22, { fill: 'none' }), path('M186 131 V174', { 'stroke-width': 2 }), path(spots, { 'stroke-width': 5.5 }),
      path('M165 144 L158 140 M164 154 L157 154 M166 164 L160 168 M207 144 L214 140 M208 154 L215 154 M206 164 L212 168', { 'stroke-width': 2 }),
      ground(30, 222)),
  ));
  draw('blau', colour(P.sky));
  draw('grün', colour(P.leaf));
  draw('gelb', colour(P.ochre));
  draw('braun', colour(P.brown));
  draw('grau', colour(P.graphite));
}

{
  // Colour, the paint: three open tins and a brush dipped in the middle one.
  const tins = [[62, P.coral], [120, P.sky], [178, P.leaf]] as const;
  const BODY = (cx: number) => d`M${cx - 24} 116 V164 C${cx - 24} 172 ${cx + 24} 172 ${cx + 24} 164 V116`;
  const MASK = (cx: number) => d`M${cx - 24} 116 C${cx - 24} 108 ${cx + 24} 108 ${cx + 24} 116 V164 C${cx + 24} 172 ${cx - 24} 172 ${cx - 24} 164 Z`;
  const DRIP = (cx: number) => d`M${cx - 15} 120 C${cx - 16} 128 ${cx - 16} 136 ${cx - 13} 140 C${cx - 10} 143 ${cx - 7} 139 ${cx - 8} 133 C${cx - 8} 128 ${cx - 7} 124 ${cx - 6} 122 Z`;
  const HANDLE = 'M140 34 L148 37 L136 92 L128 90 Z';
  const FERRULE = 'M128 90 L136 92 L134 104 L125 101 Z';
  const BRISTLES = 'M125 101 L134 104 L133 113 L123 110 Z';
  draw('die Farbe', picture(
    pen(path(`${HANDLE} ${FERRULE}`, { fill: 'paper' })),
    pencil(path(BRISTLES, { fill: P.sky })),
    pen(path(HANDLE), path(FERRULE), path(BRISTLES), path('M127 95 L135 97', { 'stroke-width': 1.3 }),
      path(tins.map(([cx]) => MASK(cx)).join(' '), { fill: 'paper', stroke: 'none' })),
    pencil(...tins.flatMap(([cx, c]) => [ellipse(cx, 116, 20, 5, { fill: c }), path(DRIP(cx), { fill: c })])),
    pen(...tins.flatMap(([cx]) => [path(BODY(cx)), ellipse(cx, 116, 24, 7), path(d`M${cx - 24} 126 C${cx - 24} 132 ${cx + 24} 132 ${cx + 24} 126`, { 'stroke-width': 1.3 }), path(DRIP(cx), { 'stroke-width': 1.6 })]),
      ground(26, 214)),
  ));
}

// ====================================================================================
// Opposites on one object.

{
  // Full and empty: the glass brimming over onto the table; the same glass empty, by an
  // empty bottle on its side.
  const GLASS = 'M88 60 L98 166 C99 171 141 171 142 166 L152 60';
  const WATER = 'M88 60 C92 50 148 50 152 60 L142 166 C141 171 99 171 98 166 Z';
  const SPILL = 'M152 60 C158 66 157 84 156 100 C155 108 149 108 150 100 C151 86 151 72 148 64 Z M88 60 C82 68 82 90 84 110 C85 116 90 116 90 110 C89 92 89 76 92 64 Z';
  const PUDDLE = 'M52 174 C52 167 188 167 188 174 C188 180 52 180 52 174 Z';
  draw('voll', picture(
    pencil(path(WATER, { fill: P.sky }), path(SPILL, { fill: P.sky }), path(PUDDLE, { fill: P.sky }), drop(70, 36, 0.7, { fill: P.sky }), drop(168, 40, 0.6, { fill: P.sky })),
    pen(gleam(104, 76, 108, 150, 3), path(GLASS), path('M88 60 C96 65 144 65 152 60', { 'stroke-width': 2 }), path('M88 60 C92 50 148 50 152 60', { 'stroke-width': 2 }),
      path(SPILL, { 'stroke-width': 1.8 }), path(PUDDLE, { 'stroke-width': 1.6 }), drop(70, 36, 0.7, { 'stroke-width': 1.6 }), drop(168, 40, 0.6, { 'stroke-width': 1.6 })),
  ));
  const BOTTLE = 'M118 152 C118 140 124 134 134 134 H184 C192 134 196 138 200 144 H214 C217 144 218 146 218 148 V156 C218 158 217 160 214 160 H200 C196 166 192 170 184 170 H134 C124 170 118 164 118 152 Z';
  draw('leer', picture(
    pencil(shadow(76, 30), shadow(166, 50), drop(224, 164, 0.5, { fill: P.sky })),
    pen(at(-44, 0, path(`${GLASS} M88 60 C96 65 144 65 152 60 M88 60 C96 55 144 55 152 60`, { fill: 'paper' }), gleam(104, 76, 108, 150, 3), path(GLASS)),
      path(BOTTLE, { fill: 'paper' }), path('M200 144 V160 M212 144 V160', { 'stroke-width': 1.6 }), gleam(136, 140, 180, 141, 2.5), drop(224, 164, 0.5, { 'stroke-width': 1.4 }),
      ground(24, 214)),
  ));
}

{
  // Old and new: the nass shoe, larger, worn through, a sock showing at the toe, a patch,
  // the sole come away; and the same shoe new, its tag still on, sparkling.
  const K = 1.4;
  const T = ([x, y]: Pt): Pt => [120 + (x - 90) * K, 170 + (y - 158) * K];
  const m = (s: string) => mapPath(s, T);
  const [hx, hy] = T([126, 137]); const [px, py] = T([52, 134]);
  const SHOE_UP = m('M42 146 V120 C42 112 50 112 56 117 C62 121 68 121 72 115 L78 106 C81 102 87 103 88 108 L90 113 C102 119 114 125 126 129 C136 132 142 138 140 146 Z');
  const SHOE_SOLE = m('M38 146 H142 C147 146 148 157 142 158 H40 C34 158 33 147 38 146 Z');
  const LACES = m('M93 110 L98 118 M101 114 L105 122 M109 118 L113 126');
  const DETAIL = m('M121 128 C117 134 117 140 120 146 M46 118 C52 116 58 120 64 121');
  const HEEL = m('M38 146 H96 V158 H40 C34 158 33 147 38 146 Z');
  const FLAP = m('M96 146 L141 156 C146 158 144 167 138 166 L96 158 Z');
  const GAP = m('M96 146 H140 L141 156 Z');
  const PATCH = m('M62 124 H76 V138 H62 Z');
  // Drawing 2 of alt is the new shoe's own blue, a patch of another cloth sewn on: drawing
  // 1 was all brown, and alone, among the colours, it was named "brown".
  const GAP_HATCH = m('M108 146 V148.7 M116 146 V150.4 M124 146 V152.2 M132 146 V154');
  draw('alt', picture(
    pencil(path(SHOE_UP, { fill: P.sky }), ellipse(hx, hy, 8, 6, { fill: P.coral })),
    pen(path(SHOE_UP), path(HEEL, { fill: 'paper' }), path(FLAP, { fill: 'paper' }), path(GAP, { 'stroke-width': 1.6 }), path(GAP_HATCH, { 'stroke-width': 1.3 }), path(LACES), path(DETAIL),
      ellipse(hx, hy, 8, 6, { 'stroke-width': 2 }), path(d`M${hx - 3} ${hy - 2} C${hx - 1} ${hy - 4} ${hx + 2} ${hy - 4} ${hx + 4} ${hy - 1}`, { 'stroke-width': 1.3 }),
      ellipse(px, py, 4.5, 4, { fill: 'paper', 'stroke-width': 1.8 }), path(PATCH, { fill: 'paper', stroke: 'none' })),
    pencil(path(PATCH, { fill: P.camel })),
    pen(path(PATCH, { fill: 'none', 'stroke-width': 2 }), path(m('M64 122 V126 M69 122 V126 M74 122 V126 M64 136 V140 M69 136 V140 M74 136 V140'), { 'stroke-width': 1.3 }),
      path(m('M84 130 L88 134 L86 139 M104 123 L108 129 M126 132 C130 134 133 138 134 142 M120 136 C124 138 127 141 128 145'), { 'stroke-width': 1.3 }), path(m('M113 126 C120 134 116 142 122 148'), { 'stroke-width': 1.4 }),
      ground(26, 214)),
  ));
  const SPARKS = `${spark(40, 74, 11)} ${spark(214, 130, 8)} ${spark(104, 66, 7)}`;
  const [lx, ly] = T([111, 122]);
  const TAG = d`M${lx + 34} ${ly - 36} L${lx + 50} ${ly - 44} L${lx + 62} ${ly - 30} L${lx + 46} ${ly - 22} Z`;
  draw('neu', picture(
    pencil(path(SHOE_UP, { fill: P.sky }), path(SPARKS, { fill: P.ochre })),
    pen(gleam(...T([118, 131]), ...T([134, 139]), 4), path(SHOE_UP), path(SHOE_SOLE, { fill: 'paper' }), path(LACES), path(DETAIL),
      path(SPARKS, { 'stroke-width': 1.8 }),
      path(d`M${lx} ${ly} C${lx + 10} ${ly - 18} ${lx + 22} ${ly - 30} ${lx + 38} ${ly - 32}`, { 'stroke-width': 1.4 }), path(TAG, { fill: 'paper', 'stroke-width': 2 }), circle(lx + 42, ly - 32, 2, { 'stroke-width': 1.4 }),
      ground(26, 214)),
  ));
}

{
  // Clean and dirty: one plate with a blue rim, shining; and the same plate after the
  // meal, sauce and crumbs on it, the fork dropped across, flies.
  const RIM = ellipse(120, 130, 86, 30, { fill: P.sky });
  const plate = (extra: string[]) => [
    pen(path('M40 136 C52 166 188 166 200 136', { 'stroke-width': 2 })),
    pencil(RIM),
    pen(ellipse(120, 130, 86, 30), ellipse(120, 128, 58, 18, { fill: 'paper' }), ...extra),
  ];
  draw('sauber', picture(
    ...plate([path('M54 118 C62 110 76 106 88 104 M168 150 C178 148 188 144 194 138', { 'stroke-width': 1.8 })]),
    pencil(path(`${spark(100, 122, 9)} ${spark(176, 82, 12)} ${spark(52, 84, 8)}`, { fill: P.ochre })),
    pen(path(`${spark(100, 122, 9)} ${spark(176, 82, 12)} ${spark(52, 84, 8)}`, { 'stroke-width': 1.8 }), ground(24, 216, 168)),
  ));
  const SMEAR = 'M88 124 C90 116 104 114 112 118 C120 114 134 118 132 126 C138 130 132 138 122 136 C114 140 98 140 94 134 C86 134 84 128 88 124 Z M140 122 C144 118 152 120 150 126 C148 130 142 130 140 122 Z';
  const fly = (x: number, y: number) => `${circle(x, y, 2.6, { fill: 'paper', 'stroke-width': 1.8 })}${path(d`M${x - 1} ${y - 2} C${x - 8} ${y - 10} ${x - 2} ${y - 12} ${x} ${y - 3} M${x + 1} ${y - 2} C${x + 8} ${y - 10} ${x + 2} ${y - 12} ${x} ${y - 3}`, { 'stroke-width': 1.4 })}`;
  draw('schmutzig', picture(
    ...plate([]),
    pencil(path(SMEAR, { fill: P.brown }), path('M150 132 C152 130 154 132 152 134 Z M160 126 C162 124 164 126 162 128 Z M80 136 C82 134 84 136 82 138 Z M106 144 C108 142 110 144 108 146 Z', { fill: P.camel, stroke: P.camel, 'stroke-width': 3 })),
    pen(path(SMEAR, { 'stroke-width': 1.6 }), path('M60 108 L150 152 M58 112 L64 100 M62 114 L70 104 M66 116 L74 106', { 'stroke-width': 2.4 }),
      fly(92, 70), fly(152, 56), path('M100 72 C112 64 128 74 140 60', { 'stroke-width': 1.3 }), ground(24, 216, 168)),
  ));
}

{
  // Hot: in shorts under a blazing sun, fanning the face, the sweat flying off.
  const x = 112;
  const f = person(x, { skin: P.skin2, hair: 'short', top: P.coral, trousers: P.ochre, shorts: true }, {
    right: [[142, 62], [124, 38]], hands: { right: true }, sleeves: 'short',
  });
  const rays = [...Array(8)].map((_, i) => {
    const a = (i * Math.PI) / 4; const c = Math.cos(a); const s = Math.sin(a);
    return d`M${196 + c * 24} ${42 + s * 24} L${196 + c * 32} ${42 + s * 32}`;
  }).join(' ');
  draw('heiß', picture(
    pencil(circle(196, 42, 18, { fill: P.ochre })),
    pen(circle(196, 42, 18), path(rays, { 'stroke-width': 2.4 })),
    ...layers3(f, { front: ground(60, 168) }),
    pen(drop(88, 26, 0.6, { fill: 'paper', 'stroke-width': 1.6 }), drop(80, 46, 0.5, { fill: 'paper', 'stroke-width': 1.6 }), drop(98, 12, 0.5, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M28 150 C32 144 36 156 40 150 C44 144 48 156 52 150 M28 130 C32 124 36 136 40 130 C44 124 48 136 52 130 M178 150 C182 144 186 156 190 150 C194 144 198 156 202 150', { 'stroke-width': 1.6 })),
  ));
}

{
  // Cosy: the armchair with a knitted blanket, the lamp on, a hot mug beside it.
  const BACK = 'M70 72 C70 58 150 58 150 72 V118 H70 Z';
  const ARMS = 'M56 102 C56 92 74 92 74 102 V152 H56 Z M146 102 C146 92 164 92 164 102 V152 H146 Z';
  const SEAT = 'M72 118 H148 V134 H72 Z';
  const BASE = 'M56 150 H164 V160 H56 Z';
  const BLANKET = 'M118 66 C128 72 144 70 150 78 L164 100 L166 150 C158 154 152 150 146 156 L140 134 C132 130 124 134 118 128 Z';
  const SHADE = 'M14 58 L44 58 L37 34 L21 34 Z';
  const MUG = 'M188 104 H204 V120 C204 122 202 124 200 124 H192 C190 124 188 122 188 120 Z';
  draw('gemütlich', picture(
    pen(path('M29 58 V170 M18 170 H40', { 'stroke-width': 2.6 }), path('M196 128 V170 M184 170 H208', { 'stroke-width': 2.6 })),
    pencil(path(`${BACK} ${ARMS} ${BASE}`, { fill: P.camel }), path(SHADE, { fill: P.ochre })),
    pen(path(BACK), path(SEAT, { fill: 'paper' }), path(ARMS), path(BASE), path('M64 160 V170 M156 160 V170', { 'stroke-width': 3 }), path(SHADE),
      path('M10 66 L4 72 M29 66 V74 M48 66 L54 72', { 'stroke-width': 1.6 }), ellipse(196, 126, 20, 4, { fill: 'paper' }), path(MUG, { fill: 'paper' }), path('M204 108 C210 108 210 118 204 118', { 'stroke-width': 2 }), steam(196, 98, 5)),
    pencil(path(BLANKET, { fill: P.coral })),
    pen(path(BLANKET), path('M126 76 L130 84 L134 76 L138 84 L142 78 M150 96 L154 104 L158 96 L162 104 M152 120 L156 128 L160 120 L164 128 M126 112 L130 120 L134 114', { 'stroke-width': 1.3 }), ground(8, 220)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A size, a length or a weight is seen only against another of its kind.', 'groß', 'klein', 'lang', 'kurz', 'hoch', 'breit', 'eng', 'dick', 'schwer', 'leicht', 'weit', 'fern');
skip('DOUBT', 'A speed is seen only against another: a fast thing is named as the car, a slow one as the snail.', 'schnell', 'langsam');
skip('DOUBT', 'Young is a baby or a child, which a tester names as the baby or the child.', 'jung');
skip('FACE', 'A feeling or a manner shows in the face, and Heftskizze draws no faces.', 'müde', 'traurig', 'glücklich', 'hungrig', 'lecker', 'zufrieden', 'begeistert', 'lustig', 'langweilig', 'sympathisch', 'freundlich', 'nett', 'lieb', 'höflich', 'herzlich', 'stressig');
skip('DOUBT', 'No pencil in the box has this colour.', 'beige', 'lila', 'rosa', 'türkis', 'pink');
skip('DOUBT', 'Light blue is the sky pencil, which is the picture of blau.', 'hellblau');
skip('DOUBT', 'The ink is blue and the paper is the page: no pencil is black or white.', 'schwarz', 'weiß');
skip('DOUBT', 'Three pencils cannot make a picture colourful.', 'bunt');
skip('TEXT', 'A price is a figure on a tag.', 'teuer', 'billig');
skip('DOUBT', 'Warm sits between heiß and kalt; a picture of it reads as hot or sunny.', 'warm');
skip('DOUBT', 'Dark and bright are a night or a lamp, which a tester names instead.', 'dunkel', 'hell');
skip('DOUBT', 'A sound has no picture; a loudspeaker or a finger on the lips is named for itself.', 'laut', 'leise', 'ruhig');
skip('DOUBT', 'An open or a closed door is named as a door.', 'offen', 'geschlossen', 'geöffnet');
skip('DOUBT', 'Sweet is sweets or a kitten, which a tester names instead.', 'süß');
skip('DOUBT', 'Blond is someone with fair hair, whom a tester names as a woman or a man.', 'blond');
skip('DOUBT', 'Half is half an apple or a cake, which a tester names instead.', 'halb');
skip('DOUBT', 'A dead thing is a sad picture to meet a hundred times.', 'tot');
skip('DOUBT', 'A nation is a flag, which is an emblem, or an outline that needs a map round it.', 'deutsch', 'englisch', 'europäisch', 'ausländisch',
  'Deutschland', 'Österreich', 'die Schweiz', 'Frankreich', 'England', 'die USA', 'China', 'Polen');
skip('RELATION', 'A European or a foreigner is one only against a home.', 'der Europäer', 'der Ausländer');
skip('ABSTRACT', 'No thing to draw.', 'gut', 'schlecht', 'schön', 'richtig', 'wichtig', 'interessant', 'möglich', 'natürlich', 'toll', 'separat', 'korrekt', 'erlaubt', 'optimal', 'wunderbar',
  'ziemlich', 'ledig', 'bekannt', 'fremd', 'einfach', 'selbstständig', 'beliebt', 'modern', 'pünktlich', 'vorsichtig', 'alle', 'ganz', 'genau', 'letzte', 'klar', 'normal', 'eilig', 'bar',
  'fertig', 'frei', 'gebraucht', 'automatisch', 'anstrengend', 'kulturell');
skip('FUNCTION', 'A word that points or negates has no picture of its own.', 'dort', 'nicht', 'erst');

// Social 01: celebrations and an evening out. A word that is a feeling, a wish or a
// relation between people is skipped; so is a word whose picture would be another card's
// (feiern is the party, einladen the invitation).
import { P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, layers3, mapPath, turn, hand } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** A candle flame standing on (x, y). */
const flame = (x: number, y: number) => d`M${x} ${y} C${x - 5} ${y - 5} ${x - 3} ${y - 11} ${x} ${y - 16} C${x + 3} ${y - 11} ${x + 5} ${y - 5} ${x} ${y} Z`;
/** A balloon: its body centred at (x, y), 18 wide, the knot below and a string to (sx, sy). */
const balloon = (x: number, y: number, sx: number, sy: number) => ({
  body: d`M${x} ${y + 22} C${x - 14} ${y + 16} ${x - 18} ${y + 4} ${x - 18} ${y - 6} C${x - 18} ${y - 18} ${x - 10} ${y - 24} ${x} ${y - 24} C${x + 10} ${y - 24} ${x + 18} ${y - 18} ${x + 18} ${y - 6} C${x + 18} ${y + 4} ${x + 14} ${y + 16} ${x} ${y + 22} Z`,
  knot: d`M${x - 3} ${y + 26} L${x} ${y + 22} L${x + 3} ${y + 26} Z`,
  string: d`M${x} ${y + 26} C${x - 6} ${y + 40} ${sx + 6} ${sy - 20} ${sx} ${sy}`,
  shine: d`M${x - 11} ${y - 8} C${x - 11} ${y - 14} ${x - 7} ${y - 18} ${x - 2} ${y - 19}`,
});
/** Confetti: short strokes and dots scattered over the given points. */
const confetti = (pts: Pt[]) => path(pts.map(([x, y], i) => (i % 2 ? `M${x} ${y} L${x + 4} ${y - 3}` : `M${x} ${y} L${x + 1} ${y + 4}`)).join(' '), { 'stroke-width': 2.2 });

// ====================================================================================
// Celebrations.

{
  // The birthday: a cake with its candles lit.
  const SIDE = 'M60 110 L60 150 C60 164 180 164 180 150 L180 110 Z';
  const ICING = 'M60 110 C60 100 180 100 180 110 L180 116 C178 124 170 124 168 118 C164 128 154 128 152 120 C146 126 138 126 134 120 C128 130 118 130 116 120 C110 126 102 126 98 120 C94 128 84 128 82 118 C78 124 66 124 62 118 C60 116 60 112 60 110 Z';
  const xs = [86, 106, 134, 154];
  const candles = xs.map((x) => rect(x - 3, 82, 6, 24));
  draw('der Geburtstag', picture(
    pen(ellipse(120, 160, 74, 10, { fill: 'paper' })),
    pencil(path(SIDE, { fill: P.camel }), ...xs.map((x) => rect(x - 3, 82, 6, 24, { fill: P.sky })), ...xs.map((x) => path(flame(x, 76), { fill: P.ochre }))),
    pen(path(SIDE, { fill: 'none' }), path(ICING, { fill: 'paper' }), path('M72 140 L74 136 M96 146 L99 143 M128 142 L130 146 M150 138 L153 141 M166 146 L168 142', { 'stroke-width': 2 }),
      ...candles, path(xs.map((x) => `M${x} 82 V77`).join(' '), { 'stroke-width': 1.6 }), ...xs.map((x) => path(flame(x, 76), { 'stroke-width': 1.8 })),
      confetti([[40, 60], [200, 54], [34, 96], [210, 92], [62, 40], [178, 36]])),
  ));
}

{
  // The present: a box tied with a ribbon and a bow.
  const BOX = 'M66 98 H174 V170 H66 Z';
  const LID = 'M58 80 H182 V100 H58 Z';
  const BOW = 'M120 80 C104 58 80 60 88 76 C92 84 108 82 120 80 Z M120 80 C136 58 160 60 152 76 C148 84 132 82 120 80 Z';
  const TAILS = 'M116 80 L104 96 M124 80 L136 96';
  draw('das Geschenk', picture(
    pencil(shadow(120, 66, 174), path(BOX, { fill: P.coral }), path(LID, { fill: P.coral }), rect(112, 80, 16, 90, { fill: P.sky }), path(BOW, { fill: P.sky })),
    pen(path(BOX), path(LID, { fill: 'none' }), path('M112 80 V170 M128 80 V170', { 'stroke-width': 2 }), path(BOW, { fill: 'none' }), path(TAILS), circle(120, 79, 5, { fill: 'paper' }),
      path('M42 64 L34 58 M44 84 H34 M198 64 L206 58 M196 84 H206', { 'stroke-width': 2 })),
  ));
}

{
  // The wedding: the bride in white with her veil and flowers, the groom in a dark suit,
  // hand in hand.
  const bride = person(98, { skin: P.skin2, hair: 'bun', garment: 'dress' }, { right: [[112, 90], [118, 108]], left: [[86, 92], [98, 104]], hands: { left: true, right: true } });
  const groom = person(146, { skin: P.skin2, hair: 'short', hairPencil: P.graphite, top: P.graphite, trousers: P.graphite }, { left: [[132, 90], [124, 108]], hands: { left: true } });
  const VEIL = 'M98 30 C84 32 70 70 64 112 C78 117 118 117 132 112 C126 70 112 32 98 30 Z';
  const flowers: Pt[] = [[92, 98], [100, 95], [104, 102], [95, 105]];
  draw('die Hochzeit', picture(
    pen(path(VEIL, { fill: 'paper' }), path('M84 60 C80 80 76 96 74 110 M112 60 C116 80 120 96 122 110', { 'stroke-width': 1.3 }), bride.back, groom.back),
    pencil(bride.fill, groom.fill),
    pen(bride.front, groom.front, path('M146 63 L143 70 L146 84 L149 70 Z', { fill: 'paper', 'stroke-width': 1.6 }), path('M139 63 L146 74 L153 63', { 'stroke-width': 1.6 }),
      path('M90 106 L86 116 M98 107 V118 M104 106 L108 116', { 'stroke-width': 1.6 }), ...flowers.map(([x, y]) => circle(x, y, 5, { fill: 'paper', 'stroke-width': 2 })), ground(40, 200)),
    pencil(...flowers.map(([x, y]) => circle(x, y, 5, { fill: P.coral }))),
  ));
}

{
  // The party: bunting across the room, balloons, confetti in the air.
  const flags: Pt[] = [[26, 30], [50, 38], [74, 44], [98, 48], [122, 49], [146, 47], [170, 43], [194, 37], [218, 29]];
  const pennant = ([x, y]: Pt) => d`M${x - 9} ${y - 3} L${x + 9} ${y + 1} L${x - 1} ${y + 20} Z`;
  const b1 = balloon(46, 104, 52, 170); const b2 = balloon(78, 92, 60, 170); const b3 = balloon(170, 100, 176, 170); const b4 = balloon(200, 112, 188, 170);
  const bs = [b1, b2, b3, b4];
  draw('die Party', picture(
    pencil(...flags.map((p, i) => path(pennant(p), { fill: i % 2 ? P.sky : P.coral })), path(b1.body, { fill: P.ochre }), path(b2.body, { fill: P.coral }), path(b3.body, { fill: P.sky }), path(b4.body, { fill: P.coral })),
    pen(path('M10 26 C60 48 180 50 230 24', { 'stroke-width': 1.8 }), ...flags.map((p) => path(pennant(p), { 'stroke-width': 2 })),
      ...bs.map((b) => path(b.body)), ...bs.map((b) => path(b.knot, { fill: 'paper', 'stroke-width': 1.6 })), path(bs.map((b) => b.string).join(' '), { 'stroke-width': 1.3 }), path(bs.map((b) => b.shine).join(' '), { 'stroke-width': 2 }),
      confetti([[112, 80], [134, 96], [100, 118], [142, 128], [120, 140], [98, 150], [136, 160], [116, 104], [150, 76], [92, 84]]), ground(24, 216)),
  ));
}

{
  // Clinking glasses: two hands reach in from the sides, the glasses of Sekt meet.
  const BOWL = 'M-18 -40 C-18 -10 -10 0 0 0 C10 0 18 -10 18 -40 Z';
  const SEKT = 'M-16.4 -26 C-15 -8 -8 -1.5 0 -1.5 C8 -1.5 15 -8 16.4 -26 Z';
  const STEM = 'M0 0 V34 M-14 36 C-14 33 14 33 14 36 C14 39 -14 39 -14 36 Z';
  const glass = (o: Pt, deg: number) => (dd: string) => mapPath(dd, (p) => { const q = turn([0, 0], deg)(p); return [q[0] + o[0], q[1] + o[1]]; });
  const L = glass([93, 120], 14); const R = glass([147, 120], -14);
  const hl = hand(89, 138, P.skin1, 1); const hr = hand(151, 138, P.skin4, -1);
  const SLEEVES = 'M4 124 L61 131 L61 145 L4 152 Z M236 124 L179 131 L179 145 L236 152 Z';
  const bubbles: Pt[] = [[-6, -12], [4, -18], [-2, -22], [7, -8]];
  draw('anstoßen', picture(
    pencil(path(L(SEKT), { fill: P.ochre }), path(R(SEKT), { fill: P.ochre }), hl.fill, hr.fill),
    pen(path(L(BOWL), { fill: 'none' }), path(R(BOWL), { fill: 'none' }), path(L(STEM)), path(R(STEM)),
      ...bubbles.flatMap(([x, y]) => { const a = L(`M${x} ${y}`).slice(1).split(' ').map(Number); const b = R(`M${x} ${y}`).slice(1).split(' ').map(Number); return [circle(a[0], a[1], 1.8, { 'stroke-width': 1.3 }), circle(b[0], b[1], 1.8, { 'stroke-width': 1.3 })]; }),
      hl.ink, hr.ink, path(SLEEVES, { fill: 'paper' }), path('M54 130 V146 M186 130 V146', { 'stroke-width': 1.6 }), path('M112 70 L106 60 M120 66 V54 M128 70 L134 60', { 'stroke-width': 2 })),
  ));
}

{
  // The picnic: a checked blanket on the grass, the basket, an apple and a bottle.
  const RUG = 'M20 170 L50 126 H216 L204 170 Z';
  const BASKET = 'M70 150 L76 116 H136 L142 150 Z';
  const APPLE = 'M176 128 C168 120 156 126 158 138 C160 148 170 152 176 148 C182 152 192 148 194 138 C196 126 184 120 176 128 Z';
  draw('das Picknick', picture(
    pencil(path(RUG, { fill: P.coral }), path(BASKET, { fill: P.camel }), path(APPLE, { fill: P.leaf })),
    pen(path(RUG, { fill: 'none' }), path('M36 148 H210 M62 126 L44 170 M98 126 L86 170 M138 126 L130 170 M178 126 L172 170', { 'stroke-width': 1.6 }),
      path(BASKET, { fill: 'none' }), path('M82 116 C84 82 128 82 130 116', { 'stroke-width': 3 }), path('M73 128 H139 M72 139 H141 M92 116 L90 150 M112 116 V150 M132 116 L134 150', { 'stroke-width': 1.3 }),
      path(APPLE, { fill: 'none' }), path('M176 128 C176 122 178 118 182 116 M180 120 C186 116 192 118 194 122 C188 124 184 123 180 120 Z', { 'stroke-width': 1.8 }),
      path('M14 178 L18 170 L22 178 M222 178 L226 168 L230 178 M110 180 L114 172 L118 180', { 'stroke-width': 1.8 })),
  ));
}

{
  // Dancing: arms up, one foot lifted, the music in the air.
  const F = person(120, { skin: P.skin3, hair: 'curly', hairPencil: P.brown, garment: 'dress', top: P.coral },
    { left: [[100, 42], [92, 22]], right: [[146, 62], [168, 52]], leftLeg: [[102, 136], [106, 160]] });
  const note = (x: number, y: number) => [ellipse(x, y, 6, 4.5, { fill: 'paper', 'stroke-width': 2 }), path(d`M${x + 6} ${y} V${y - 24} C${x + 10} ${y - 20} ${x + 16} ${y - 18} ${x + 16} ${y - 10}`, { 'stroke-width': 2 })].join('');
  draw('tanzen', picture(...layers3(F, { front: `${note(50, 64)}${note(186, 104)}${note(198, 40)}${path('M76 30 C70 36 68 44 70 52 M176 68 C182 70 186 74 188 80', { 'stroke-width': 1.6 })}${ground(80, 160)}` })));
}

{
  // The disco: the mirror ball turning, its light flung out.
  const C: Pt = [120, 84]; const R0 = 40;
  const grid = [-24, -8, 8, 24].map((dy) => { const w = Math.sqrt(R0 * R0 - dy * dy); return d`M${C[0] - w} ${C[1] + dy} C${C[0] - w / 2} ${C[1] + dy + 5} ${C[0] + w / 2} ${C[1] + dy + 5} ${C[0] + w} ${C[1] + dy}`; }).join(' ')
    + ' ' + [-24, -8, 8, 24].map((dx) => { const h = Math.sqrt(R0 * R0 - dx * dx); return d`M${C[0] + dx} ${C[1] - h} C${C[0] + dx * 1.3} ${C[1] - 14} ${C[0] + dx * 1.3} ${C[1] + 14} ${C[0] + dx} ${C[1] + h}`; }).join(' ');
  const BEAMS = 'M84 106 L22 160 L40 170 Z M150 112 L206 176 L224 162 Z M96 120 L76 190 L96 192 Z M140 124 L160 192 L178 188 Z';
  draw('die Disco', picture(
    pencil(path(BEAMS, { fill: P.sky }), circle(C[0], C[1], R0, { fill: P.graphite })),
    pen(path('M120 6 V44', { 'stroke-width': 2 }), circle(C[0], C[1], R0, { fill: 'none' }), path(grid, { 'stroke-width': 1.3 }),
      path('M104 66 L110 72 M104 72 L110 66', { 'stroke-width': 2 }),
      path('M30 40 L40 50 M40 40 L30 50 M200 34 L210 44 M210 34 L200 44 M196 120 L204 128 M204 120 L196 128', { 'stroke-width': 2 })),
  ));
}

{
  // Painting: the easel, the canvas half painted, the brush resting on its ledge.
  const EASEL = 'M120 20 L72 182 M120 20 L168 182 M120 20 V150';
  const CANVAS = 'M74 40 H166 V126 H74 Z';
  draw('malen', picture(
    pen(path(EASEL, { 'stroke-width': 5 })),
    pen(path(CANVAS, { fill: 'paper' })),
    pencil(circle(140, 66, 14, { fill: P.ochre }), path('M76 124 C92 100 112 96 130 108 C144 100 156 100 164 106 V124 Z', { fill: P.leaf })),
    pen(path(CANVAS), circle(140, 66, 14), path('M76 124 C92 100 112 96 130 108 C144 100 156 100 164 106', { 'stroke-width': 2 }),
      path('M66 128 H174 V134 H66 Z', { fill: 'paper' }), path('M138 126 L188 110', { 'stroke-width': 3.5 }), path('M188 110 L198 106 C202 105 203 110 199 111 L189 114 Z', { fill: 'paper', 'stroke-width': 1.8 }), ground(50, 190)),
    pencil(path('M190 110.5 L198 107.5 C200 107 201 109.5 199 110 L191 113 Z', { fill: P.ochre })),
  ));
}

{
  // The museum: columns under a pediment, steps up to the door, banners hung between.
  const ROOF = 'M30 70 L120 28 L210 70 Z';
  const BEAM = 'M34 70 H206 V82 H34 Z';
  const cols = [50, 82, 158, 190];
  const STEPS = 'M34 154 H206 V162 H34 Z M26 162 H214 V170 H26 Z M18 170 H222 V178 H18 Z';
  const BANNERS = 'M100 86 H116 V122 L108 116 L100 122 Z M124 86 H140 V122 L132 116 L124 122 Z';
  draw('das Museum', picture(
    pencil(path(ROOF, { fill: P.camel }), path(STEPS, { fill: P.graphite }), path(BANNERS, { fill: P.coral })),
    pen(path(ROOF), path('M58 64 L120 36 L182 64', { 'stroke-width': 1.3 }), path(BEAM, { fill: 'paper' }),
      ...cols.map((x) => path(d`M${x - 8} 82 H${x + 8} V88 H${x + 6} V148 H${x + 8} V154 H${x - 8} V148 H${x - 6} V88 H${x - 8} Z`, { fill: 'paper' })),
      path(cols.map((x) => `M${x - 2} 92 V144 M${x + 2} 92 V144`).join(' '), { 'stroke-width': 1.3 }),
      path('M104 154 V128 C104 120 136 120 136 128 V154', { fill: 'none' }), path(BANNERS), path(STEPS)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'Celebrating is a party: die Party.', 'feiern');
skip('TEXT', 'An invitation is a card with writing on it.', 'die Einladung');
skip('DOUBT', 'Inviting is a card or a call: die Einladung.', 'einladen');
skip('DOUBT', 'A smile and a laugh are faces, and the style draws none.', 'lächeln', 'lachen');
skip('DOUBT', 'Congratulating is a handshake or flowers, which a tester names instead.', 'gratulieren');
skip('DOUBT', 'Introducing oneself is a handshake, which a tester names instead.', 'sich vorstellen');
skip('DOUBT', 'Taking care of someone is helping: helfen.', 'sich kümmern');
skip('DOUBT', 'Luck is a four-leaf clover or a horseshoe, which a tester names instead.', 'das Glück');
skip('DOUBT', 'Getting to know someone is a handshake: treffen.', 'kennenlernen');
skip('DOUBT', 'A reunion is a hug, which a tester names instead.', 'das Wiedersehen');
skip('RELATION', 'A guest, a member or a partner is one only beside the host, the club or the other partner.', 'der Gast', 'das Mitglied', 'die Partnerin');
skip('ABSTRACT', 'No thing to draw.', 'mitmachen', 'das Interesse', 'der Kontakt', 'der Wunsch', 'entschuldigen', 'wünschen', 'der Verein', 'das Gefühl', 'das Hobby', 'die Freizeit', 'der Spaß', 'die Veranstaltung');
skip('DOUBT', 'An artist is a painter at an easel, which a tester names: der Maler, malen.', 'der Künstler');
skip('ABSTRACT', 'Art is any work of it: das Bild, malen.', 'die Kunst');
skip('DOUBT', 'A novel is a book: das Buch.', 'der Roman');
skip('TEXT', 'A poem is writing.', 'das Gedicht');
skip('DOUBT', 'A song is notes, which a tester names as music: die Musik.', 'das Lied');
skip('DOUBT', 'A writer is someone writing: schreiben.', 'der Schriftsteller');
skip('DOUBT', 'A radio play is a radio: das Radio.', 'das Hörspiel');
skip('DOUBT', 'An audience is rows of people facing a stage: das Theater.', 'das Publikum');
skip('DOUBT', 'A premiere is a cinema or a theatre: das Kino, das Theater.', 'die Premiere');
skip('DOUBT', 'Staging a play is the theatre: das Theater.', 'inszenieren');
skip('DOUBT', 'Admission is a ticket: die Eintrittskarte.', 'der Eintritt');
skip('DOUBT', 'A guided tour is a group behind a guide, which a tester names as tourists.', 'die Führung');

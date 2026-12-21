// Sport 01: balls, the sports done in water and outdoors, the team and the winner, and
// children at play. A sport whose picture names its gear or its agent first (jogging is
// running, a fan is a scarf) is skipped.
import { P, d, path, circle, pen, pencil, picture, ground, shadow, person, child, smaller, figure, layers3, gleam, shift, roundRect } from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

const polar = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];
const pentagon = (c: Pt, r: number, rot: number) => `M${[0, 1, 2, 3, 4].map((i) => polar(c, r, rot + 72 * i).map((v) => Math.round(v * 10) / 10).join(' ')).join(' L')} Z`;
/** The football's patches: a pentagon in the middle, five round it, the seams between. */
function football(c: Pt, r: number) {
  const k = r / 56;
  const patches = [pentagon(c, 17 * k, -90), ...[0, 1, 2, 3, 4].map((i) => pentagon(polar(c, 42 * k, -54 + 72 * i), 11 * k, -54 + 72 * i + 36))].join(' ');
  const seams = [0, 1, 2, 3, 4].map((i) => { const a = polar(c, 17 * k, -90 + 72 * i); const b = polar(c, 31 * k, -90 + 72 * i); return d`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`; }).join(' ');
  return { patches, seams };
}

// ====================================================================================
// Balls.

{
  // The ball: a rubber ball, red with a blue band, resting on the ground.
  const BAND = 'M69 112 C100 128 140 128 171 112 L171 132 C140 148 100 148 69 132 Z';
  draw('der Ball', picture(
    pencil(shadow(120, 46, 176), circle(120, 122, 52, { fill: P.coral }), path(BAND, { fill: P.sky })),
    pen(circle(120, 122, 52), path('M69 112 C100 128 140 128 171 112 M69 132 C100 148 140 148 171 132', { 'stroke-width': 2 }), gleam(86, 106, 100, 80, 5), ground(40, 200)),
  ));
}

{
  // The football, on the grass.
  const C: Pt = [120, 112]; const f = football(C, 56);
  draw('der Fußball', picture(
    pencil(shadow(120, 50, 172), path(f.patches, { fill: P.graphite }), path('M44 176 L50 160 L54 176 Z M182 176 L188 158 L194 176 Z M196 176 L200 164 L204 176 Z M30 176 L34 166 L38 176 Z', { fill: P.leaf })),
    pen(circle(C[0], C[1], 56), path(f.patches, { 'stroke-width': 2 }), path(f.seams, { 'stroke-width': 2 }), path('M44 176 L50 160 L54 176 M182 176 L188 158 L194 176 M196 176 L200 164 L204 176 M30 176 L34 166 L38 176', { 'stroke-width': 1.6 }), ground(20, 220)),
  ));
}

// ====================================================================================
// In the water, and out walking.

{
  // Swimming: the crawl, one arm over the water, the cap above it, the feet splashing.
  const WATER = 'M8 118 C30 112 50 124 72 118 C94 112 114 124 136 118 C158 112 178 124 200 118 C214 114 226 116 232 118 V176 H8 Z';
  const CAP = 'M80 112 C80 98 108 98 108 112 Z';
  draw('schwimmen', picture(
    pen(circle(94, 114, 14, { fill: 'paper' }), path('M106 118 L126 80 L152 96', { 'stroke-width': 5 }), circle(152, 96, 4.5, { fill: 'paper', 'stroke-width': 2.2 })),
    pencil(circle(94, 114, 14, { fill: P.skin2 }), path(CAP, { fill: P.coral }), circle(152, 96, 4.5, { fill: P.skin2 })),
    pen(circle(94, 114, 14), path(CAP, { fill: 'none' }), path('M84 104 C90 101 98 101 104 104', { 'stroke-width': 1.3 })),
    pencil(path(WATER, { fill: P.sky })),
    pen(path('M8 118 C30 112 50 124 72 118 C94 112 114 124 136 118 C158 112 178 124 200 118 C214 114 226 116 232 118', { 'stroke-width': 2 }),
      path('M58 128 C72 124 88 124 104 126 M106 124 L82 140', { 'stroke-width': 1.6 }),
      path('M30 108 L24 98 M38 104 V92 M46 108 L52 98 M70 108 C74 104 80 104 82 108 M112 110 C116 106 122 106 124 110', { 'stroke-width': 2 }),
      path('M30 146 C50 142 70 150 90 146 M130 156 C150 152 170 160 190 156 M60 166 C80 162 100 170 120 166', { 'stroke-width': 1.3 })),
  ));
}

{
  // Hiking: up a hill path with a rucksack, a hat and a stick.
  const f = figure({
    head: [124, 46], neck: [120, 60], hip: [114, 104],
    farArm: [[118, 64], [106, 84], [98, 100]], nearArm: [[120, 64], [136, 84], [148, 80]],
    farLeg: [[112, 104], [100, 132], [90, 158]], nearLeg: [[116, 104], [130, 126], [132, 150]],
  }, { skin: P.skin3, hair: 'none', top: P.leaf, trousers: P.brown });
  const PACK = 'M90 62 C90 56 110 56 110 62 L112 98 C112 104 90 104 88 98 Z';
  const HILLS = 'M8 118 C30 98 60 94 84 108 C112 88 160 80 232 96 V128 C160 146 80 166 8 181 Z';
  draw('wandern (Freizeit)', picture(
    pencil(path(HILLS, { fill: P.leaf })),
    pen(path('M8 118 C30 98 60 94 84 108 C112 88 160 80 232 96', { 'stroke-width': 1.8 }), path('M8 181 C80 164 160 146 232 127', { fill: 'none' })),
    pen(f.back), pen(path(PACK, { fill: 'paper' })), pencil(path(PACK, { fill: P.brown }), f.fill), pen(path(PACK), path('M92 76 H110', { 'stroke-width': 1.6 }), f.front,
      path('M108 40 C110 28 138 28 140 40 Z', { fill: 'paper' }), path('M102 41 H146', { 'stroke-width': 2.6 }), path('M148 74 L160 145', { 'stroke-width': 3 })),
  ));
}

{
  // Riding: a rider in the saddle of a walking horse, the reins in hand.
  const HORSE = 'M70 96 C92 88 132 90 150 88 C158 74 166 60 176 48 L178 34 L186 44 C192 48 198 54 204 62 C210 70 216 80 220 88 C222 94 218 98 212 98 C206 98 200 94 196 88 C190 94 184 102 180 112 C178 118 176 124 174 128 L174 170 L180 176 H164 L164 132 C142 136 118 136 100 132 C98 140 92 148 92 156 L94 170 L100 176 H84 L82 156 C80 146 82 138 78 128 C74 120 68 108 70 96 Z';
  const MANE = 'M148 90 C156 76 164 62 174 50 L180 48 C176 62 168 78 162 94 Z M180 46 C188 50 190 56 188 62 C184 58 182 52 180 46 Z';
  const FAR = 'M152 130 L152 170 L158 176 H142 L142 130 Z M118 130 C118 142 114 150 116 158 L118 170 L124 176 H108 L106 158 C106 148 110 140 108 130 Z M72 98 C58 104 52 126 54 154 C58 150 62 150 66 154 C64 132 68 114 76 104 Z';
  const rider = figure({
    head: [114, 30], neck: [110, 44], hip: [106, 84],
    farArm: [[108, 48], [116, 64], [134, 68]], nearArm: [[110, 48], [120, 66], [138, 70]],
    farLeg: [[106, 84], [106, 84], [106, 84]], nearLeg: [[106, 84], [122, 100], [116, 122]], farFoot: 0,
  }, { skin: P.skin1, hair: 'short', top: P.brown });
  draw('reiten', picture(
    pencil(path(FAR, { fill: P.brown })), pen(path(FAR), path(HORSE, { fill: 'paper' })),
    pencil(path(HORSE, { fill: P.camel })), pen(path(HORSE), path(MANE, { fill: 'paper' }), circle(192, 62, 2.5), path('M213 88 C211 86 209 86 208 88', { 'stroke-width': 1.6 })),
    pencil(path(MANE, { fill: P.brown })),
    ...layers3(rider, { front: `${path('M92 90 C98 82 120 82 126 90 Z', { fill: 'paper', 'stroke-width': 2 })}${path('M138 70 C160 76 186 84 208 90', { 'stroke-width': 1.6 })}${ground(40, 210)}` }),
  ));
}

{
  // Rowing: in a rowing boat, leaning back on the oars.
  const HULL = 'M30 130 H210 C204 146 184 154 160 154 H74 C52 154 36 146 30 130 Z';
  const f = figure({
    head: [134, 62], neck: [128, 76], hip: [118, 122], face: -1,
    farArm: [[126, 80], [112, 96], [100, 104]], nearArm: [[128, 80], [114, 98], [102, 106]],
    farLeg: [[116, 122], [98, 106], [82, 124]], nearLeg: [[120, 122], [102, 108], [86, 126]], farFoot: -1, nearFoot: -1,
  }, { skin: P.skin2, hair: 'curly', top: P.coral, face: -1 });
  draw('rudern', picture(
    ...layers3(f),
    pen(path('M96 104 L150 132 L196 166', { 'stroke-width': 3 }), path('M186 160 L210 172 L202 180 L180 168 Z', { fill: 'paper', 'stroke-width': 2 })),
    pen(path(HULL, { fill: 'paper' })), pencil(path(HULL, { fill: P.brown })),
    pen(path(HULL), path('M40 138 H200', { 'stroke-width': 1.3 }), circle(150, 132, 3, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M14 162 C30 158 46 166 62 162 M90 170 C110 166 130 174 150 170 M196 182 C208 178 220 184 230 182 M20 180 C36 176 52 184 68 180', { 'stroke-width': 1.6 })),
  ));
}

{
  // Diving: under the water, a diver with a tank and flippers, the bubbles rising.
  const f = figure({
    head: [162, 92], neck: [150, 94], hip: [106, 102],
    farArm: [[148, 96], [162, 110], [178, 112]], nearArm: [[150, 98], [160, 116], [176, 120]],
    farLeg: [[106, 100], [82, 94], [60, 96]], nearLeg: [[106, 104], [82, 108], [60, 114]], farFoot: 0, nearFoot: 0,
  }, { skin: P.graphite, hair: 'none', top: P.graphite, trousers: P.graphite });
  const SURF = 'M8 30 C30 24 50 36 72 30 C94 24 114 36 136 30 C158 24 178 36 200 30 C214 26 226 28 232 30';
  const SEA = `${SURF} V188 H8 Z`;
  const TANK = 'M112 82 L146 76 C150 76 152 84 148 86 L114 92 C110 92 108 84 112 82 Z';
  const FINS = 'M62 92 L36 82 L34 98 Z M62 112 L38 114 L42 128 Z';
  const FISH = 'M52 154 C60 144 78 144 86 154 C78 164 60 164 52 154 Z M52 154 L42 146 L42 162 Z';
  draw('tauchen', picture(
    pencil(path(SEA, { fill: P.sky })),
    pen(path(SURF, { 'stroke-width': 2 }), path('M196 188 C188 170 204 160 196 140 M212 188 C220 172 208 162 214 148 M30 188 C26 176 36 168 30 156', { 'stroke-width': 2 })),
    pen(f.back, path(TANK, { fill: 'paper' })), pencil(f.fill, path(TANK, { fill: P.graphite }), path(FINS, { fill: P.graphite }), path(FISH, { fill: P.ochre })),
    pen(f.front, path(TANK, { fill: 'none' }), path(FINS, { fill: 'none' }), path(FISH, { fill: 'none' }), circle(74, 152, 1.6),
      path('M164 84 H176 V96 H164 Z', { fill: 'paper', 'stroke-width': 2 }), path('M146 78 C156 70 170 74 172 98', { 'stroke-width': 1.8 }),
      circle(184, 76, 4, { 'stroke-width': 1.8 }), circle(190, 60, 5, { 'stroke-width': 1.8 }), circle(184, 44, 3.5, { 'stroke-width': 1.8 }), circle(194, 28, 4.5, { 'stroke-width': 1.8 })),
  ));
}

{
  // Gymnastics: a handstand on the mat, legs apart.
  const f = figure({
    head: [122, 146], neck: [120, 134], hip: [118, 88], tilt: 180,
    farArm: [[118, 130], [106, 148], [98, 164]], nearArm: [[122, 130], [134, 148], [142, 164]],
    farLeg: [[116, 88], [106, 60], [96, 34]], nearLeg: [[120, 88], [130, 60], [140, 34]], farFoot: 0, nearFoot: 0,
  }, { skin: P.skin4, hair: 'short', top: P.coral });
  draw('turnen', picture(
    pencil(path(roundRect(60, 164, 120, 12, 5), { fill: P.sky })), pen(path(roundRect(60, 164, 120, 12, 5))),
    ...layers3(f, { front: `${path('M86 40 C80 48 80 56 84 62 M150 40 C156 48 156 56 152 62', { 'stroke-width': 1.6 })}${ground(40, 200)}` }),
  ));
}

// ====================================================================================
// Sport, the team, the winner, and play.

{
  // Sport: a football, a racket and its ball, a dumbbell.
  const fb = football([76, 74], 30);
  const RACKET = 'M172 26 C186 26 196 40 196 60 C196 80 186 94 172 94 C158 94 148 80 148 60 C148 40 158 26 172 26 Z';
  const STRINGS = 'M158 44 H186 M154 54 H190 M154 64 H190 M156 74 H188 M160 84 H184 M162 32 V90 M172 28 V94 M182 32 V90';
  draw('der Sport', picture(
    pencil(path(fb.patches, { fill: P.graphite }), path('M168 96 L176 96 L178 138 H166 Z', { fill: P.camel }), circle(130, 120, 13, { fill: P.ochre }),
      path('M50 150 H62 V174 H50 Z M126 150 H138 V174 H126 Z M38 156 H50 V168 H38 Z M138 156 H150 V168 H138 Z', { fill: P.graphite })),
    pen(circle(76, 74, 30), path(fb.patches, { 'stroke-width': 1.8 }), path(fb.seams, { 'stroke-width': 1.8 }),
      path(RACKET, { 'stroke-width': 3 }), path(STRINGS, { 'stroke-width': 1.3 }), path('M168 94 L168 138 H178 L176 94', { 'stroke-width': 2.4 }),
      circle(130, 120, 13), path('M120 112 C126 118 126 124 120 130 M140 110 C134 116 134 124 140 130', { 'stroke-width': 1.6 }),
      path('M62 162 H126', { 'stroke-width': 5 }), path('M50 150 H62 V174 H50 Z M126 150 H138 V174 H126 Z M38 156 H50 V168 H38 Z M138 156 H150 V168 H138 Z', { 'stroke-width': 2.2 }), ground(24, 216)),
  ));
}

{
  // The team: three players in the same shirts, their ball in front.
  const kit = { garment: 'shirt' as const, top: P.coral, sleeves: 'short' as const };
  const a = person(66, { skin: P.skin1, hair: 'short', ...kit }, { sleeves: 'short' });
  const b = person(120, { skin: P.skin4, hair: 'curly', ...kit }, { sleeves: 'short' });
  const c = person(174, { skin: P.skin1, hair: 'long', ...kit }, { sleeves: 'short' });
  const fs = [a, b, c];
  const fb = football([150, 166], 10);
  draw('die Mannschaft', picture(
    pen(...fs.map((f) => f.back)), pencil(...fs.map((f) => f.fill)),
    pen(...fs.map((f) => f.front), path('M54 100 H78 M108 100 H132 M162 100 H186', { 'stroke-width': 1.6 }), circle(150, 166, 10, { fill: 'paper' }), path(fb.patches, { 'stroke-width': 1.3 }), ground(20, 220)),
  ));
}

{
  // The winner: on the top step of the podium, arms up in a V, the medal on the chest.
  const W = smaller(0.72, 120, person(120, { skin: P.skin3, hair: 'short', top: P.coral }, { left: [[100, 44], [88, 18]], right: [[140, 44], [152, 18]] }));
  const STEPS = 'M88 140 H152 V176 H88 Z M36 154 H88 V176 H36 Z M152 162 H204 V176 H152 Z';
  draw('der Sieger', picture(
    pen(path(STEPS, { fill: 'paper' })),
    ...shift(0, -36, pen(W.back), pencil(W.fill), pen(W.front)),
    pen(path('M113 56 L120 68 L127 56', { 'stroke-width': 1.6 }), circle(120, 75, 7, { fill: 'paper', 'stroke-width': 2 })),
    pencil(circle(120, 75, 7, { fill: P.ochre })),
    pen(circle(120, 75, 7, { 'stroke-width': 2 }), path('M60 40 L52 32 M62 62 H50 M180 40 L188 32 M178 62 H190', { 'stroke-width': 2 }), ground(24, 216)),
  ));
}

{
  // Playing: two children throwing a ball to each other.
  const k1 = child(70, { skin: P.skin2, hair: 'short', top: P.sky, trousers: P.sky, shorts: true }, { right: [[94, 52], [100, 34]], hands: { right: true }, sleeves: 'short' }, 1.2);
  const k2 = child(170, { skin: P.skin2, hair: 'long', garment: 'dress', top: P.coral }, { left: [[146, 70], [136, 60]], right: [[194, 70], [186, 60]], hands: { left: true, right: true } }, 1.2);
  draw('spielen', picture(
    pen(k1.back, k2.back), pencil(k1.fill, k2.fill), pen(k1.front, k2.front,
      path('M100 70 C101 66 102 63 104 60 M107 55 C109 52 111 50 113 48 M136 42 C139 43 142 45 144 46 M147 49 C148 50 149 51 150 52', { 'stroke-width': 1.6 }), circle(124, 40, 9, { fill: 'paper' }), path('M116 36 C121 40 127 40 132 36', { 'stroke-width': 1.6 }), ground(30, 210)),
    pencil(circle(124, 40, 9, { fill: P.coral })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'The same picture as die Mannschaft; das Team is the word for a team at work too.', 'das Team');
skip('DOUBT', 'Winning is the winner on the podium: der Sieger.', 'gewinnen', 'der Sieg');
skip('DOUBT', 'Training is the sport itself: der Sport.', 'das Training', 'trainieren');
skip('DOUBT', 'A player is named for the game: der Fußball, die Mannschaft.', 'der Spieler');
skip('DOUBT', 'A fan is a scarf and a flag, and in English the word is also a machine that blows air.', 'der Fan');
skip('ABSTRACT', 'A record is a number.', 'der Rekord');
skip('DOUBT', 'A game is a board game or a match: each is its own word.', 'das Spiel');
skip('DOUBT', 'Jogging is running, which a tester names: laufen.', 'joggen');
skip('DOUBT', 'A bike tour is a cyclist, which a tester names: das Fahrrad, Rad fahren.', 'die Fahrradtour');
skip('DOUBT', 'A goal is a target, a finish line or a destination; the football goal is das Tor.', 'das Ziel');
skip('DOUBT', 'A gym is its machines and weights, which a tester names instead.', 'das Fitnessstudio');

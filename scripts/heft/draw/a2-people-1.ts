// A2 people 01: people known by their work, and what a body does. One figure (or two,
// where the word takes two) at the most legible moment, with one prop. Pairs drawn to be
// told apart: der Dieb / stehlen, klettern / steigen, die Polizistin / der Polizist,
// küssen / das Paar.
import { P, d, path, circle, pen, pencil, picture, ground, person, figure, layers3, hand, counter, speed, drop, warp, scaled, turn, mapPath, shoe, sideHair, roundRect, gleam } from '../kit.ts';
import type { Pt, FigureParts } from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A shoe tipped by deg about its ankle. */
const tipped = (a: Pt, deg: number) => warp(shoe(a, 1), turn(a, deg), () => 1);
/** A heart, its point at (x, y + s), about 2s wide. */
const heart = (x: number, y: number, s: number) =>
  d`M${x} ${y + s} C${x - s * 0.6} ${y + s * 0.5} ${x - s * 1.1} ${y} ${x - s} ${y - s * 0.5} C${x - s * 0.8} ${y - s * 1.1} ${x - s * 0.1} ${y - s * 0.9} ${x} ${y - s * 0.3} C${x + s * 0.1} ${y - s * 0.9} ${x + s * 0.8} ${y - s * 1.1} ${x + s} ${y - s * 0.5} C${x + s * 1.1} ${y} ${x + s * 0.6} ${y + s * 0.5} ${x} ${y + s} Z`;

/** One outline round a limb bent at b: no seam at the joint. `round` closes the shoulder
 *  end in a curve, where it would show as a box corner. */
const limb = (a: Pt, b: Pt, e: Pt, w: number, round = false) => {
  const nrm = (p: Pt, q: Pt): Pt => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(-(q[1] - p[1]) / l) * (w / 2), ((q[0] - p[0]) / l) * (w / 2)]; };
  const n1 = nrm(a, b); const n2 = nrm(b, e); const h = (w / 2) ** 2;
  const k = Math.min(1.8, h / Math.max(1, (h + n1[0] * n2[0] + n1[1] * n2[1]) / 2) / 2);
  const m: Pt = [(n1[0] + n2[0]) * k, (n1[1] + n2[1]) * k];
  const l = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1; const ux = ((e[0] - b[0]) / l) * w * 0.6; const uy = ((e[1] - b[1]) / l) * w * 0.6;
  const j = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const vx = ((b[0] - a[0]) / j) * w * 0.6; const vy = ((b[1] - a[1]) / j) * w * 0.6;
  return d`M${a[0] + n1[0]} ${a[1] + n1[1]} Q${b[0] + m[0]} ${b[1] + m[1]} ${e[0] + n2[0]} ${e[1] + n2[1]} C${e[0] + n2[0] + ux} ${e[1] + n2[1] + uy} ${e[0] - n2[0] + ux} ${e[1] - n2[1] + uy} ${e[0] - n2[0]} ${e[1] - n2[1]} Q${b[0] - m[0]} ${b[1] - m[1]} ${a[0] - n1[0]} ${a[1] - n1[1]}` + (round ? d`C${a[0] - n1[0] - vx} ${a[1] - n1[1] - vy} ${a[0] + n1[0] - vx} ${a[1] + n1[1] - vy} ${a[0] + n1[0]} ${a[1] + n1[1]}` : '') + ' Z';
};
/** A figure to the hips, drawn large: the legs and shoes left off. */
const big = (m: string) => scaled(1.75, [120, 30], m);
function bust(who: Parameters<typeof person>[1]): FigureParts {
  const f = person(120, who, { left: [[112, 74], [114, 80]], right: [[128, 74], [126, 80]] });
  const trim = (m: string) => m.replace(/<path [^>]*stroke-width="5\.5"\/>/g, '').replace(/<path [^>]*fill="paper" stroke-width="2\.2"\/>/g, '')
    .replace(/<path [^>]*stroke-width="(5|10)"\/>/g, '');
  return { back: big(trim(f.back)), fill: big(trim(f.fill)), front: big(trim(f.front)) };
}
/** A sleeved arm of a large figure, one outline. */
const sleeve = (a: Pt, b: Pt, e: Pt) => limb(a, b, e, 19, true);
/** The open hand at the large figure's size, its wrist at (x, y). */
const bigPalm = (x: number, y: number) => mapPath(palm(0, 0), ([px, py]) => [x + px * 1.6, y + py * 1.6 + 4]);
/** An open hand, palm out: the wrist's middle at (x, y). */
const palm = (x: number, y: number) => mapPath('M80 52 L78 34 C78 30 83 30 83 34 L84 42 V30 C84 26 89 26 89 30 V42 V31 C89 27 94 27 94 31 V43 L95 35 C95 31 100 31 100 35 L98 52 C96 60 83 60 80 52 Z', ([px, py]) => [px - 89 + x, py - 57 + y]);
/** A figure at k of its size about the ground under x. */
const bigger = (k: number, x: number, f: FigureParts): FigureParts => ({ back: scaled(k, [x, 176], f.back), fill: scaled(k, [x, 176], f.fill), front: scaled(k, [x, 176], f.front) });

// ====================================================================================
// Taking what is not yours.

{
  // The thief: creeping on tiptoe in a mask, a cap and a striped jumper, the loot sack
  // over his shoulder.
  const f = figure({
    head: [142, 62], neck: [134, 75], hip: [112, 116],
    farArm: [[132, 80], [154, 100], [172, 92]], nearArm: [[132, 82], [116, 102], [116, 80]],
    farLeg: [[110, 116], [92, 140], [66, 156]], nearLeg: [[114, 116], [148, 126], [142, 160]],
    farFoot: 0, nearFoot: 0,
  }, { skin: P.skin2, hair: 'none', trousers: P.brown });
  const SACK = 'M112 72 C100 62 90 44 66 48 C38 52 28 82 38 102 C48 122 84 124 100 106 C110 96 106 82 116 78 Z';
  const CAP = 'M127 59 C124 38 159 37 157 58 Z';
  const MASK = 'M130 59 C138 57 148 57 154 59 L154 66 C148 68 138 68 130 65 Z';
  const STRIPES = 'M123 80 L140 89 M119 89 L134 97 M114 98 L128 106 M110 107 L122 114';
  const big = (s: string) => scaled(1.1, [118, 172], s);
  const [back, fill, front] = [
    pen(path(SACK, { fill: 'paper' })),
    pencil(path(SACK, { fill: P.camel })),
    pen(path(SACK), path('M108 68 L118 84 M60 62 C50 70 46 82 48 92 M92 104 C86 110 76 112 68 110', { 'stroke-width': 1.6 }))].map((l) => `<g>${big(l.slice(3, -4))}</g>`);
  draw('der Dieb', picture(
    back, fill, front,
    ...layers3({ back: big(f.back), fill: big(f.fill), front: big(f.front) }, {
      fill: big(path(STRIPES, { fill: 'none', stroke: P.brown, 'stroke-width': 5 }) + path(MASK, { fill: P.brown })),
      front: big(path(STRIPES, { 'stroke-width': 1.8 }) + path(CAP) + path(MASK, { 'stroke-width': 2.2 })
        + path('M133 62.5 C139 61 146 61 151 62.5', { 'stroke-width': 5.5 }) + path('M127 53 C137 50 148 50 157 52', { 'stroke-width': 1.8 })
        + path('M131 62 L123 57 M131 62 L124 68', { 'stroke-width': 2 })
        + tipped([66, 156], 38) + tipped([142, 160], 30)
        + path('M48 166 C54 162 56 158 56 154 M166 172 C172 170 176 166 178 160', { 'stroke-width': 1.6 }) + ground(30, 206)),
    }),
  ));
}

{
  // Stealing: from behind, a wallet drawn out of someone's back pocket by another's hand
  // in a striped sleeve.
  const JEANS = 'M50 58 H146 C150 92 154 130 150 182 H108 L100 122 C99 118 97 118 96 122 L88 182 H46 C42 130 46 92 50 58 Z';
  const BELT = 'M50 58 H146 L147 70 H49 Z';
  const SHIRT = 'M56 58 C54 42 52 30 46 16 M140 58 C142 42 144 30 150 16';
  const POCKET_L = 'M58 82 H88 V108 L73 118 L58 108 Z';
  const POCKET_R = 'M106 82 H140 V110 L123 122 L106 110 Z';
  const WALLET = 'M104 48 C104 44 106 43 108 42 L138 34 C142 33 144 35 145 38 L157 90 L117 101 Z';
  const h = hand(141, 36, P.skin3, -1);
  const SLEEVE = 'M167 27 L222 6 L232 26 L172 46 Z';
  draw('stehlen', picture(
    pencil(path(JEANS, { fill: P.sky }), ),
    pen(path(JEANS), path(BELT), path(SHIRT), path('M98 70 V120', { 'stroke-width': 1.6 }), path('M66 56 V72 M98 56 V72', { 'stroke-width': 2.2 }), path(POCKET_L, { 'stroke-width': 2 }), path(WALLET, { fill: 'paper' })),
    pencil(path(WALLET, { fill: P.brown })),
    pen(path(WALLET), path('M108 58 L147 48 M130 64 C136 61 146 60 150 62 L153 74 C146 76 138 76 133 74 Z', { 'stroke-width': 1.8 }), circle(140, 68, 2), path(POCKET_R, { fill: 'paper', stroke: 'none' })),
    pencil(path(POCKET_R, { fill: P.sky })),
    pen(path(POCKET_R), h.mask, path(SLEEVE, { fill: 'paper', stroke: 'none' })),
    pencil(h.fill),
    pen(h.ink, path(SLEEVE), path('M178 23 L185 41 M191 18 L198 36 M204 13 L211 31 M216 9 L224 28', { 'stroke-width': 3.4 }),
      path('M168 56 C174 54 178 50 180 46 M170 70 C180 66 188 60 192 52', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Up, and down.

{
  // Climbing: a climber in a helmet on a rock face, hands and feet on the holds, the
  // rope running up from the harness.
  const ROCK = 'M54 184 L60 140 L48 112 L62 84 L54 52 L74 30 L70 14 L112 8 L150 16 L188 10 L182 42 L196 70 L184 100 L198 132 L186 156 L194 184 Z';
  const f = person(118, { skin: P.skin4, hair: 'none', top: P.coral }, {
    dy: -4,
    left: [[88, 60], [88, 34]], right: [[152, 72], [164, 50]],
    leftLeg: [[84, 112], [90, 144]], rightLeg: [[146, 126], [138, 158]],
    hands: { left: true, right: true },
  });
  const HELMET = 'M103 42 C102 20 134 20 133 42 Z';
  const HOLDS = 'M76 38 C82 32 96 34 100 38 M154 55 C160 49 172 50 176 55 M78 152 C84 148 98 149 102 152 M126 167 C132 163 146 164 152 167';
  draw('klettern', picture(
    pencil(path(ROCK, { fill: P.graphite })),
    pen(path(ROCK), path('M74 30 L86 56 L80 70 M188 42 L166 26 M62 84 L76 100 M196 132 L170 140 L164 160 M184 100 L170 92', { 'stroke-width': 1.6 }), path(HOLDS, { 'stroke-width': 3.6 })),
    ...layers3(f, {
      fill: path(HELMET, { fill: P.coral }),
      front: path(HELMET) + path('M103 42 H133', { 'stroke-width': 2.6 }) + path('M111 27 L113 36 M123 27 L122 36', { 'stroke-width': 1.6 })
        + path('M105 101 H131 M108 103 L111 114 M128 103 L125 114', { 'stroke-width': 2.6 })
        + path('M118 103 C116 130 122 150 112 184', { 'stroke-width': 2 }) + path('M118 101 C136 90 134 40 140 12', { 'stroke-width': 2 }) + circle(140, 14, 4, { fill: 'paper', 'stroke-width': 2.2 }),
    }),
  ));
}

{
  // Climbing the stairs: one foot up on the next step, the arms swinging.
  const STEPS = 'M40 176 V154 H76 V132 H112 V110 H148 V88 H220 V176 Z';
  const TREADS = 'M40 154 H76 V161 H40 Z M76 132 H112 V139 H76 Z M112 110 H148 V117 H112 Z M148 88 H220 V95 H148 Z';
  const f = figure({
    head: [105, 34], neck: [99, 48], hip: [86, 92],
    farArm: [[97, 52], [112, 66], [128, 62]], nearArm: [[99, 52], [82, 70], [74, 90]],
    farLeg: [[86, 92], [116, 96], [100, 125]], nearLeg: [[84, 92], [72, 120], [56, 147]],
  }, { skin: P.skin1, hair: 'short', hairPencil: P.brown, top: P.coral });
  draw('steigen', picture(
    pen(path(STEPS, { fill: 'paper' })),
    pencil(path(TREADS, { fill: P.brown })),
    pen(path(STEPS), path(TREADS, { 'stroke-width': 2 })),
    ...layers3(f, { front: ground(20, 232) }),
    pen(path('M146 66 L200 34 M200 34 L185 35 M200 34 L194 48', { 'stroke-width': 3.4 })),
  ));
}

{
  // Falling: off a tipping ladder, dropping through the air, arms and legs up.
  const f = figure({
    head: [70, 108], neck: [83, 112], hip: [124, 122], tilt: -65,
    farArm: [[87, 112], [74, 86], [56, 68]], nearArm: [[89, 114], [104, 86], [100, 58]],
    farLeg: [[124, 120], [132, 88], [150, 66]], nearLeg: [[126, 124], [156, 112], [166, 82]],
    farFoot: 0, nearFoot: 0,
  }, { skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.sky, trousers: P.sky });
  const LADDER = 'M162 170 L192 24 L200 26 L170 172 Z M192 176 L222 32 L230 34 L200 178 Z';
  const RUNGS = 'M168 150 L199 156 M174 122 L205 128 M180 94 L211 100 M186 64 L216 70 M191 40 L222 46';
  draw('fallen', picture(
    pen(path(RUNGS, { 'stroke-width': 3.4 }), path(LADDER, { fill: 'paper', 'stroke-width': 2.2 })),
    pencil(path(LADDER, { fill: P.brown })),
    ...layers3(f, { front: tipped([150, 66], -60) + tipped([166, 82], -40) }),
    pen(path('M36 22 V48 M122 16 V42 M76 14 V34 M70 138 V154 M100 144 V166 M130 142 V156', { 'stroke-width': 2.2 }), ground(16, 224)),
  ));
}

{
  // Felling: a wedge cut into the trunk, the axe drawn back from it, chips flying, the
  // tree starting to go.
  const TRUNK = 'M148 176 C154 168 156 162 156 156 L178 138 L158 124 C164 108 170 90 176 70 L198 74 C190 108 180 142 180 160 C182 168 186 172 192 176 Z';
  const CROWN = 'M156 84 C138 86 130 70 140 60 C134 44 150 30 164 34 C168 18 192 12 202 26 C218 24 230 40 222 52 C232 64 224 82 210 80 C204 92 186 90 180 82 C174 90 160 90 156 84 Z';
  const f = figure({
    head: [50, 66], neck: [52, 80], hip: [48, 122], tilt: 8,
    farArm: [[50, 86], [62, 108], [84, 117]], nearArm: [[52, 86], [74, 106], [98, 121]],
    farLeg: [[46, 122], [32, 146], [22, 168]], nearLeg: [[50, 122], [72, 144], [78, 168]],
  }, { skin: P.skin1, hair: 'short', hairPencil: P.brown, trousers: P.brown });
  const BLADE = 'M146 114 L160 116 L160 124 C170 130 176 140 172 151 C161 145 150 143 140 145 C147 139 148 131 147 125 L145 124 Z';
  draw('fällen', picture(
    pencil(path(TRUNK, { fill: P.brown })),
    pen(path(TRUNK), path('M176 144 C178 126 182 110 186 98', { 'stroke-width': 1.6 }), path(CROWN, { fill: 'paper' })),
    pencil(path(CROWN, { fill: P.leaf })),
    pen(path(CROWN)),
    ...layers3(f, { front: path('M47 92 L62 93 M45 102 L60 104 M44 112 L58 114 M56 84 L51 118', { 'stroke-width': 1.6 }) }),
    pen(path('M70 116 L162 121', { 'stroke-width': 4.5 }), path(BLADE, { fill: 'paper' }), path('M145 141 C153 140 161 141 168 145', { 'stroke-width': 1.6 }), circle(84, 117, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(100, 121, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M140 156 L130 160 L138 166 Z M156 108 L146 98 L156 96 Z M124 150 L116 154 L122 158 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M224 92 C228 104 226 116 220 126 M210 100 C212 108 210 114 206 120', { 'stroke-width': 1.8 }), ground(10, 222)),
  ));
}

// ====================================================================================
// With the hands.

{
  // Building: laying a brick on the half-built wall, the trowel in the other hand.
  const bricks = (y: number, edges: number[]) => edges.slice(1).map((x, i) => d`M${edges[i]} ${y} H${x} V${y + 17} H${edges[i]} Z`).join(' ');
  const WALL = [bricks(159, [106, 142, 178, 214]), bricks(142, [106, 124, 160, 196, 214]), bricks(125, [106, 142, 178])].join(' ');
  const BRICK = 'M138 92 H176 V108 H138 Z';
  const f = figure({
    head: [78, 62], neck: [78, 76], hip: [68, 120], tilt: 10,
    farArm: [[76, 82], [92, 112], [112, 110]], nearArm: [[78, 82], [110, 90], [144, 90]],
    farLeg: [[66, 120], [52, 144], [46, 168]], nearLeg: [[70, 120], [82, 144], [84, 168]],
  }, { skin: P.skin3, hair: 'none', top: P.ochre });
  const HAT = 'M65 58 C64 40 92 40 91 58 Z';
  draw('bauen', picture(
    pencil(path(WALL, { fill: P.brick }), path(BRICK, { fill: P.brick })),
    pen(path(WALL), path(BRICK), path('M108 124 C118 121 130 126 142 123 C154 120 164 126 176 123', { 'stroke-width': 1.6 })),
    ...layers3(f, { fill: path(HAT, { fill: P.ochre }), front: path(HAT) + path('M62 58 H97', { 'stroke-width': 3 }) }),
    pen(path('M113 110 L121 110 L124 118', { 'stroke-width': 3.6 }), path('M112 118 L130 116 L156 124 L126 132 Z', { fill: 'paper', 'stroke-width': 2.2 }),
      path('M148 82 V74 M162 83 L165 76', { 'stroke-width': 1.6 }), ground(24, 228)),
  ));
}

{
  // Throwing: the arm at full stretch, the ball just gone from the hand.
  const f = figure({
    head: [96, 62], neck: [91, 76], hip: [78, 118],
    farArm: [[89, 82], [66, 86], [46, 100]], nearArm: [[93, 82], [116, 68], [138, 52]],
    farLeg: [[76, 118], [60, 144], [34, 162]], nearLeg: [[80, 118], [108, 136], [112, 168]],
    farFoot: 0,
  }, { skin: P.skin4, hair: 'curly', top: P.coral });
  draw('werfen', picture(
    ...layers3(f, { front: tipped([34, 162], 40) }),
    pencil(circle(190, 34, 17, { fill: P.coral })),
    pen(circle(190, 34, 17), path('M174 30 C184 38 196 38 206 30', { 'stroke-width': 1.8 }),
      path('M146 40 C152 34 158 31 166 29 M150 52 C158 45 165 42 172 42 M142 30 C148 22 156 18 164 16', { 'stroke-width': 2 }), ground(20, 160)),
  ));
}

{
  // Waving, to the hips: a big open hand going to and fro.
  const f = bust({ skin: P.skin1, hair: 'long', hairPencil: P.brown, top: P.coral });
  const ARM = sleeve([143, 103], [182, 140], [182, 88]); const HAND = bigPalm(180, 84);
  const DOWN = sleeve([97, 103], [78, 130], [76, 156]);
  draw('winken', picture(
    ...layers3(f),
    pen(path(`${ARM} ${DOWN} ${HAND}`, { fill: 'paper' })),
    pencil(path(`${ARM} ${DOWN}`, { fill: P.coral }), path(HAND, { fill: P.skin1 })),
    pen(path(`${ARM} ${DOWN}`), path(HAND, { 'stroke-width': 2.2 }),
      path('M208 34 C218 46 218 64 210 76 M220 24 C234 42 234 70 222 88', { 'stroke-width': 2.6 })),
  ));
}

{
  // Pointing: a straight arm, a big hand with one finger out, at a star.
  const f = figure({
    head: [66, 66], neck: [63, 80], hip: [60, 124], tilt: -14,
    farArm: [[61, 86], [54, 108], [58, 126]], nearArm: [[64, 86], [90, 78], [116, 70]],
    farLeg: [[58, 124], [52, 147], [46, 170]], nearLeg: [[62, 124], [70, 147], [76, 170]],
    hands: { near: false },
  }, { skin: P.skin2, hair: 'bun', hairPencil: P.brown, top: P.ochre, trousers: P.brown });
  const HAND = 'M112 66 C114 60 122 58 128 60 L150 54 C156 53 158 61 152 62 L134 68 C138 70 137 75 132 75 C134 78 132 82 128 82 C122 85 116 83 114 76 Z';
  const STAR = 'M192 16 L199 34 L219 35 L204 48 L209 67 L192 57 L175 67 L180 48 L165 35 L185 34 Z';
  draw('zeigen', picture(
    ...layers3(f, { front: ground(30, 110) }),
    pen(path(HAND, { fill: 'paper' })),
    pencil(path(HAND, { fill: P.skin2 }), path(STAR, { fill: P.ochre })),
    pen(path(HAND, { 'stroke-width': 2.2 }), path('M128 68 H134 M128 75 H132', { 'stroke-width': 1.6 }), path(STAR)),
  ));
}

{
  // Praying: kneeling on a cushion, the head bowed, the palms pressed together.
  const f = figure({
    head: [120, 66], neck: [110, 77], hip: [102, 126], tilt: 20,
    farArm: [[108, 84], [114, 108], [134, 99]], nearArm: [[110, 84], [112, 112], [136, 101]],
    farLeg: [[100, 126], [128, 156], [90, 158]], nearLeg: [[104, 126], [136, 158], [94, 161]],
    farFoot: -1, nearFoot: -1, hands: { near: false, far: false },
  }, { skin: P.skin3, hair: 'short', hairPencil: P.brown, top: P.sky, trousers: P.brown });
  const HANDS = 'M133 97 L134 86 L130 81 C129 77 133 76 136 79 L139 69 C140 65 147 65 147 70 L147 84 L144 98 Z';
  const CUSHION = 'M66 165 C80 159 152 159 166 165 C170 170 168 176 162 176 H70 C64 176 62 170 66 165 Z';
  const big = (s: string) => scaled(1.2, [116, 176], s);
  const bf: FigureParts = { back: big(f.back), fill: big(f.fill), front: big(f.front) };
  draw('beten', picture(
    pencil(path(CUSHION, { fill: P.sky })),
    pen(path(CUSHION), ground(36, 204)),
    ...layers3(bf),
    pen(big(path(HANDS, { fill: 'paper' }))),
    pencil(big(path(HANDS, { fill: P.skin3 }))),
    pen(big(path(HANDS, { 'stroke-width': 2.2 }) + path('M143 68 C143 76 142 86 139 95 M136 79 L138 84', { 'stroke-width': 1.3 }))),
  ));
}

{
  // The kiss: two heads in profile, lips meeting, her arm round his neck, a heart over them.
  const HIM = 'M116 76 C116 46 78 40 64 62 C54 78 60 98 74 108 L72 122 C50 126 38 146 36 186 H112 C114 156 110 132 94 122 L94 112 C106 110 112 102 112 94 L118 92 C122 88 118 84 116 76 Z';
  const HER = 'M118 82 C120 56 154 48 170 68 C180 84 176 106 160 116 L162 128 C184 132 198 152 200 186 H126 C124 160 128 140 142 130 L142 120 C130 118 122 108 122 100 L117 98 C114 94 117 88 118 82 Z';
  const HIS_HAIR = 'M112 66 C106 44 70 40 60 66 C54 82 60 100 74 108 C72 98 76 92 80 90 C84 86 82 78 88 74 C96 72 106 72 112 66 Z';
  const HER_HAIR = 'M122 72 C130 48 172 46 178 80 C182 100 178 124 190 140 C176 146 164 138 160 126 C160 112 156 100 152 92 C152 80 136 76 122 72 Z';
  // Her sleeve grows out of her shoulder: two edges and no end.
  const ARM = 'M184 138 C164 150 128 142 98 120 L90 130 C112 156 144 170 182 164 Z';
  const ARM_INK = 'M188 140 C166 150 128 142 98 120 M90 130 C112 154 140 168 170 164';
  draw('küssen', picture(
    pen(path(HIM, { fill: 'paper' }), path(HER, { fill: 'paper' })),
    pencil(path(HIM, { fill: P.skin2 }), path(HER, { fill: P.skin2 }), path('M72 122 C50 126 38 146 36 186 H112 C114 156 110 132 94 122 C88 128 78 128 72 122 Z', { fill: P.brown }),
      path('M142 130 C128 140 124 160 126 186 H200 C198 152 184 132 162 128 C158 134 148 135 142 130 Z', { fill: P.coral }), path(HIS_HAIR, { fill: P.brown }), path(HER_HAIR, { fill: P.brown })),
    pen(path(HIM), path(HER), path(HIS_HAIR), path(HER_HAIR), path('M72 122 C78 128 88 128 94 122 M142 130 C148 135 158 134 162 128', { 'stroke-width': 2 }),
      path(ARM, { fill: 'paper', stroke: 'none' })),
    pencil(path(ARM, { fill: P.coral })),
    pen(path(ARM_INK), circle(93, 124, 7, { fill: 'paper', 'stroke-width': 2.2 })),
    pencil(path(heart(118, 30, 15), { fill: P.coral }), circle(93, 124, 7, { fill: P.skin2 })),
    pen(path(heart(118, 30, 15))),
  ));
}

{
  // The couple: a man and a woman hand in hand, leaning together, a small heart between.
  const M = person(96, { skin: P.skin1, hair: 'short', hairPencil: P.brown, top: P.brown, trousers: P.brown }, { right: [[112, 90], [120, 106]], hands: { right: true } });
  const F = person(146, { skin: P.skin1, hair: 'long', hairPencil: P.brown, garment: 'dress', top: P.coral }, { left: [[130, 90], [120, 106]] });
  const m = bigger(1.1, 121, M); const w = bigger(1.1, 121, F);
  draw('das Paar', picture(
    pen(m.back, w.back), pencil(m.fill, w.fill, path(heart(121, 22, 11), { fill: P.coral })),
    pen(m.front, w.front, path(heart(121, 22, 11)), ground(50, 192)),
  ));
}

{
  // Crying: the face buried in both hands, the shoulders sunk, tears falling.
  const SHOULDERS = 'M56 184 C58 140 76 120 106 114 H134 C164 120 182 140 184 184 Z';
  const HAIR_BACK = 'M76 70 C68 30 172 30 164 70 C168 96 170 116 178 130 C162 138 148 132 146 120 H94 C92 132 78 138 62 130 C70 116 72 96 76 70 Z';
  const HAIR = 'M80 78 C76 30 164 30 160 78 C150 68 142 58 138 48 C124 62 102 70 80 78 Z';
  const HAND_L = 'M86 66 C90 60 96 62 98 68 C100 62 108 62 108 70 C112 68 118 70 118 78 V100 C118 112 110 120 100 118 C90 116 86 106 86 96 Z';
  const HAND_R = mapPath(HAND_L, ([x, y]) => [240 - x, y]);
  const ARM_L = 'M90 108 C82 130 72 150 62 164 C66 176 78 180 86 174 C96 156 106 136 112 116 Z';
  const ARM_R = mapPath(ARM_L, ([x, y]) => [240 - x, y]);
  draw('weinen', picture(
    pen(path(HAIR_BACK, { fill: 'paper' })),
    pencil(path(HAIR_BACK, { fill: P.brown })),
    pen(path(HAIR_BACK), path(SHOULDERS, { fill: 'paper' }), circle(120, 82, 38, { fill: 'paper' })),
    pencil(path(SHOULDERS, { fill: P.sky }), circle(120, 82, 38, { fill: P.skin1 }), path(HAIR, { fill: P.brown })),
    pen(path(SHOULDERS), circle(120, 82, 38), path(HAIR), path(`${ARM_L} ${ARM_R} ${HAND_L} ${HAND_R}`, { fill: 'paper' })),
    pencil(path(`${ARM_L} ${ARM_R}`, { fill: P.sky }), path(`${HAND_L} ${HAND_R}`, { fill: P.skin1 }), drop(78, 100, 1.1, { fill: P.sky }), drop(164, 106, 1.1, { fill: P.sky }), drop(52, 124, 1.3, { fill: P.sky }), drop(190, 132, 1.3, { fill: P.sky })),
    pen(path(`${ARM_L} ${ARM_R} ${HAND_L} ${HAND_R}`), path('M98 68 V84 M108 70 V84 M142 68 V84 M132 70 V84', { 'stroke-width': 1.6 }),
      drop(78, 100, 1.1, { 'stroke-width': 1.8 }), drop(164, 106, 1.1, { 'stroke-width': 1.8 }), drop(52, 124, 1.3, { 'stroke-width': 1.8 }), drop(190, 132, 1.3, { 'stroke-width': 1.8 }),
      path('M58 48 L50 42 M54 66 H44 M182 48 L190 42 M186 66 H196', { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// On two wheels.

/** Spokes of a wheel at (cx, cy). */
const spokes = (cx: number, cy: number, r: number) => [15, 60, 105, 150].map((a) => {
  const t = (a * Math.PI) / 180;
  return d`M${cx - r * Math.cos(t)} ${cy - r * Math.sin(t)} L${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`;
}).join(' ');

{
  // The cyclist: helmet on, leaning into the handlebar, the wind behind.
  const f = figure({
    head: [146, 46], neck: [134, 56], hip: [96, 88], tilt: 6,
    farArm: [[132, 62], [146, 82], [160, 88]], nearArm: [[134, 62], [142, 88], [164, 90]],
    farLeg: [[94, 88], [128, 104], [112, 124]], nearLeg: [[98, 88], [126, 116], [118, 152]],
  }, { skin: P.skin2, hair: 'none', top: P.coral });
  const FRAME = 'M68 142 L98 98 L156 102 L116 142 Z M98 98 L96 92 M68 142 H116 L98 98 M156 102 L176 142 M156 102 L154 90 H166';
  const HELMET = 'M132 44 C132 24 164 26 161 44 L150 40 Z';
  draw('der Radfahrer', picture(
    pen(circle(68, 142, 32), circle(176, 142, 32), path(`${spokes(68, 142, 32)} ${spokes(176, 142, 32)}`, { 'stroke-width': 1.3 })),
    pencil(path(FRAME, { fill: 'none', stroke: P.graphite, 'stroke-width': 7 })),
    pen(path(FRAME), path('M88 92 H108', { 'stroke-width': 4 }), circle(116, 142, 7, { fill: 'paper' }), path('M116 142 L110 126 M116 142 L122 156', { 'stroke-width': 2.2 })),
    ...layers3(f, {
      fill: path(HELMET, { fill: P.coral }),
      front: path(HELMET) + path('M140 32 L146 38 M148 29 L154 36', { 'stroke-width': 1.6 }) + speed(78, 46, [34, 40, 22]) + ground(24, 220),
    }),
  ));
}

{
  // The motorcyclist: full helmet, leather jacket, low over the tank of a big machine.
  const f = figure({
    head: [134, 56], neck: [124, 72], hip: [92, 108],
    farArm: [[122, 78], [138, 98], [160, 92]], nearArm: [[124, 80], [134, 108], [164, 94]],
    farLeg: [[90, 108], [126, 114], [128, 148]], nearLeg: [[94, 110], [130, 118], [126, 152]],
  }, { skin: P.skin1, hair: 'none', top: P.graphite, trousers: P.graphite });
  const BODY = 'M58 112 C70 108 86 114 102 112 C114 98 142 92 154 106 L164 120 C156 128 150 132 148 144 L104 148 C94 138 80 124 58 112 Z';
  const HELMET = 'M118 54 C116 30 154 30 154 54 C154 64 150 70 142 70 H128 C122 68 118 62 118 54 Z';
  const VISOR = 'M138 46 C146 46 152 48 154 54 C154 57 152 60 150 60 H138 C134 56 134 50 138 46 Z';
  const wheel = (cx: number) => circle(cx, 148, 23, { fill: 'none', 'stroke-width': 2.6 }) + circle(cx, 148, 13) + circle(cx, 148, 4);
  draw('der Motorradfahrer', picture(
    pen(wheel(58), wheel(184), circle(58, 148, 28), circle(184, 148, 28), path('M184 148 L160 88 L170 84', { 'stroke-width': 4 })),
    ...layers3(f, { front: '' }),
    pen(path(HELMET, { fill: 'paper', stroke: 'none' }), path(BODY, { fill: 'paper' }), path('M66 156 H118 C124 156 124 164 118 164 H66 Z', { fill: 'paper' })),
    pencil(path(BODY, { fill: P.coral }), path(HELMET, { fill: P.coral })),
    pen(path(BODY), path('M104 148 L112 132 H140', { 'stroke-width': 1.6 }), path('M168 98 C180 96 184 104 176 108 L164 108 Z', { fill: 'paper' }),
      path('M94 110 L130 118 L126 152', { 'stroke-width': 5.5 }), shoe([126, 152], 1),
      path(HELMET), path(VISOR, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M22 164 C14 168 8 162 14 158 C8 150 20 146 24 152', { 'stroke-width': 1.8 }), speed(62, 58, [34, 40, 26]), ground(12, 228)),
  ));
}

// ====================================================================================
// Known by what they can do, and by their work.

{
  // Strong: a great barbell held high, the bar bending under its plates.
  const f = person(120, { skin: P.skin3, hair: 'short', hairPencil: P.brown, top: P.coral }, {
    left: [[112, 74], [114, 80]], right: [[128, 74], [126, 80]],
    leftLeg: [[100, 138], [92, 167]], rightLeg: [[140, 138], [148, 167]],
    sleeves: 'short',
  });
  const BAR = 'M20 50 C60 36 90 40 120 40 C150 40 180 36 220 50';
  const PLATES = [roundRect(32, 14, 16, 60, 6), roundRect(192, 14, 16, 60, 6), roundRect(16, 26, 14, 40, 5), roundRect(210, 26, 14, 40, 5)].join(' ');
  // Each arm one outline: the upper arm with its bulge, the forearm up to the bar.
  const ARM = 'M108 80 C98 86 80 88 71 80 C66 72 72 56 79 40 L93 43 C90 51 88 58 87 65 C90 50 108 50 110 64 Z';
  const BICEPS = `${ARM} ${mapPath(ARM, ([x, y]) => [240 - x, y])}`;
  const CHEST = 'M113 62 C116 66 124 66 127 62 C140 62 146 68 143 76 C138 86 134 96 133 109 C124 112 116 112 107 109 C106 96 102 86 97 76 C94 68 100 62 113 62 Z';
  draw('stark', picture(
    pen(path(BAR, { 'stroke-width': 4 })),
    ...layers3(f, { front: ground(64, 176) }),
    pen(path(`${BICEPS} ${CHEST} ${PLATES}`, { fill: 'paper' })),
    pencil(path(`${PLATES} ${CHEST}`, { fill: P.coral }), path(BICEPS, { fill: P.skin3 })),
    pen(path(`${PLATES} ${BICEPS} ${CHEST}`), circle(86, 39, 7, { fill: 'paper', 'stroke-width': 2.2 }), circle(154, 39, 7, { fill: 'paper', 'stroke-width': 2.2 }), path('M110 80 C114 85 118 85 120 80 C122 85 126 85 130 80', { 'stroke-width': 1.8 })),
  ));
}

{
  // The astronaut: a puffy suit and a round helmet, afloat among stars by a ringed planet.
  const ARMS = [limb([102, 100], [72, 90], [62, 64], 20), limb([138, 100], [168, 112], [187, 95], 20)].join(' ');
  const LEGS = [limb([110, 134], [90, 152], [88, 174], 23), limb([130, 134], [150, 152], [170, 164], 23)].join(' ');
  const TORSO = 'M98 92 C108 84 132 84 142 92 C146 108 144 128 140 142 C128 148 112 148 100 142 C96 128 94 108 98 92 Z';
  const GLOVES = 'M54 58 C50 46 62 40 70 48 L72 58 C68 66 58 66 54 58 Z M182 92 C184 82 198 82 198 92 L194 102 C188 104 182 100 182 92 Z';
  const BOOTS = 'M76 174 H98 V184 H76 Z M164 156 L182 166 L176 176 L160 168 Z';
  const star = (x: number, y: number, s: number) => d`M${x} ${y - s} C${x + 1} ${y - 1} ${x + 1} ${y - 1} ${x + s} ${y} C${x + 1} ${y + 1} ${x + 1} ${y + 1} ${x} ${y + s} C${x - 1} ${y + 1} ${x - 1} ${y + 1} ${x - s} ${y} C${x - 1} ${y - 1} ${x - 1} ${y - 1} ${x} ${y - s} Z`;
  const STARS = [star(26, 40, 9), star(206, 148, 8), star(32, 150, 7), star(164, 20, 6)].join(' ');
  draw('der Astronaut', picture(
    pencil(circle(206, 38, 20, { fill: P.ochre }), path(STARS, { fill: P.ochre })),
    pen(circle(206, 38, 20), path('M188 32 C174 42 176 50 196 48 C214 46 234 36 232 28 C230 24 224 24 222 25', { 'stroke-width': 2 }), path(STARS, { 'stroke-width': 1.6 }),
      path('M100 108 C70 120 40 100 12 116', { 'stroke-width': 1.8 }), path(`${ARMS} ${LEGS}`, { fill: 'paper' }), path(TORSO, { fill: 'paper' })),
    pencil(path(`${GLOVES} ${BOOTS}`, { fill: P.graphite }), path('M108 108 H132 V126 H108 Z', { fill: P.graphite })),
    pen(path(`${GLOVES} ${BOOTS}`), path('M108 108 H132 V126 H108 Z', { 'stroke-width': 2 }), path('M112 114 H118 M112 120 H128', { 'stroke-width': 1.6 }), circle(126, 114, 2.5), path('M100 136 H140', { 'stroke-width': 1.6 }),
      circle(120, 62, 31, { fill: 'paper' }), path(roundRect(100, 48, 40, 29, 13), { fill: 'paper' })),
    pencil(path(roundRect(100, 48, 40, 29, 13), { fill: P.sky })),
    pen(path(roundRect(100, 48, 40, 29, 13)), gleam(107, 71, 114, 53, 3), path('M102 89 C112 96 128 96 138 89', { 'stroke-width': 3 })),
  ));
}

{
  // The firefighter: helmet with visor, jacket and trousers with reflective bands, boots,
  // the jet breaking into spray over the flames.
  const f = figure({
    head: [70, 58], neck: [68, 72], hip: [62, 114],
    farArm: [[66, 78], [70, 100], [92, 104]], nearArm: [[68, 78], [86, 98], [112, 96]],
    farLeg: [[60, 114], [48, 140], [40, 166]], nearLeg: [[64, 114], [80, 140], [84, 166]],
    farFoot: 0, nearFoot: 0,
  }, { skin: P.skin2, hair: 'none', top: P.brick, trousers: P.brick });
  const HELMET = 'M54 54 C54 34 86 34 86 52 L96 56 C86 58 72 56 66 56 L58 66 C52 68 48 64 54 54 Z';
  const BOOTS = 'M34 158 H46 V167 L52 168 C57 169 57 176 52 176 H34 Z M78 158 H90 V166 L98 168 C103 169 103 176 98 176 H78 Z';
  const WATER = 'M126 90 C152 76 178 82 192 102 L204 110 L192 112 L194 126 L184 116 L176 128 L174 108 C164 96 146 94 128 98 Z';
  const FLAMES = 'M152 176 C136 162 140 142 150 130 C150 142 156 146 160 148 C154 132 166 122 172 110 C176 130 188 134 190 148 C198 142 200 132 198 124 C216 136 226 162 208 176 Z';
  const CORE = 'M168 176 C158 166 166 156 174 144 C176 156 188 160 186 168 C186 172 184 174 182 176 Z';
  draw('der Feuerwehrmann', picture(
    pencil(path(FLAMES, { fill: P.brick })),
    pen(path(FLAMES), path(CORE, { fill: 'paper', 'stroke-width': 2 }), path('M90 106 C86 140 60 180 14 170', { 'stroke-width': 4.5 })),
    ...layers3(f, {
      front: path(HELMET, { fill: 'paper' }) + path('M56 42 C58 28 80 28 84 42', { 'stroke-width': 4.5 }) + path('M55 50 H86', { 'stroke-width': 2 }) + path('M76 52 L88 53 L86 64 L76 62 Z', { 'stroke-width': 1.8 })
        + path('M55 92 L73 94 M55 99 L72 101 M39 146 L50 150 M74 146 L86 144', { 'stroke-width': 1.8 }) + path(BOOTS, { fill: 'paper', 'stroke-width': 2.2 }),
    }),
    pencil(path(WATER, { fill: P.sky })),
    pen(path(WATER, { 'stroke-width': 2 }), path('M90 104 L112 97 L126 90 L130 98 L116 104', { fill: 'paper', 'stroke-width': 2.4 }), circle(92, 104, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(112, 97, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      drop(204, 96, 0.8), drop(210, 114, 0.8), drop(160, 100, 0.8), ground(16, 230)),
  ));
}

/** The police cap: a wide flat crown, a band and a peak, the badge a plain ring. */
function cap(x: number, y: number) {
  const CROWN = d`M${x - 19} ${y - 12} C${x - 18} ${y - 24} ${x + 18} ${y - 24} ${x + 19} ${y - 12} L${x + 13} ${y - 7} H${x - 13} Z`;
  const PEAK = d`M${x - 13} ${y - 7} C${x - 8} ${y - 1} ${x + 8} ${y - 1} ${x + 13} ${y - 7} Z`;
  return { fill: path(CROWN, { fill: P.sky }), ink: path(CROWN, { fill: 'paper' }), line: path(CROWN) + path(PEAK, { fill: 'paper' }) + path(d`M${x - 14} ${y - 11} H${x + 14}`, { 'stroke-width': 1.8 }) + circle(x, y - 16, 2.6, { fill: 'paper', 'stroke-width': 1.8 }) };
}
/** Tie, pockets, belt: the uniform's marks on a figure centred at x. */
const uniform = (x: number) => path(d`M${x - 6} 62 L${x} 68 L${x + 6} 62 M${x} 68 L${x - 3} 84 L${x} 89 L${x + 3} 84 Z`, { 'stroke-width': 2 })
  + path(d`M${x - 12} 77 H${x - 5} M${x + 5} 77 H${x + 12} M${x - 16} 69 L${x - 9} 66 M${x + 16} 69 L${x + 9} 66`, { 'stroke-width': 1.8 })
  + path(d`M${x - 13} 101 H${x + 13} M${x - 14} 107 H${x + 14}`, { 'stroke-width': 2 });
/** The police Haltekelle: a disc with a red ring on a short handle, held at its foot. */
const kelle = (x: number, y: number) => ({
  ink: path(d`M${x} ${y + 3} V${y - 14}`, { 'stroke-width': 3.6 }) + circle(x, y - 28, 14, { fill: 'paper' }),
  fill: path(d`M${x + 14} ${y - 28} C${x + 14} ${y - 9.4} ${x - 14} ${y - 9.4} ${x - 14} ${y - 28} C${x - 14} ${y - 46.6} ${x + 14} ${y - 46.6} ${x + 14} ${y - 28} Z M${x + 7} ${y - 28} C${x + 7} ${y - 37} ${x - 7} ${y - 37} ${x - 7} ${y - 28} C${x - 7} ${y - 19} ${x + 7} ${y - 19} ${x + 7} ${y - 28} Z`, { fill: P.brick }),
  line: circle(x, y - 28, 14) + circle(x, y - 28, 7, { 'stroke-width': 1.8 }),
});

{
  // The policewoman, to the hips: peaked cap over long hair, uniform, the Haltekelle.
  const f = bust({ skin: P.skin2, hair: 'long', hairPencil: P.brick, top: P.sky });
  const k = cap(120, 46); const ARM = sleeve([143, 103], [186, 146], [190, 94]); const s = kelle(190, 90);
  draw('die Polizistin', picture(
    ...layers3(f, { front: big(uniform(120)) }),
    pen(big(k.ink), path(ARM, { fill: 'paper' })),
    pencil(big(k.fill), s.fill, path(ARM, { fill: P.sky }), circle(188, 88, 9, { fill: P.skin2 })),
    pen(big(k.line), path(ARM), s.ink.replace(/<circle[^>]*\/>/, ''), s.line, circle(188, 88, 9, { fill: 'none' }), path(sleeve([97, 103], [78, 130], [76, 156]), { fill: 'paper' })),
    pencil(path(sleeve([97, 103], [78, 130], [76, 156]), { fill: P.sky })),
    pen(path(sleeve([97, 103], [78, 130], [76, 156]))),
  ));
}

{
  // The policeman, to the hips: peaked cap on short hair, uniform, one palm up to stop.
  const f = bust({ skin: P.skin3, hair: 'short', hairPencil: P.brick, top: P.sky });
  const k = cap(120, 46); const ARM = sleeve([97, 103], [54, 146], [50, 94]); const HAND = bigPalm(52, 90);
  const DOWN = sleeve([143, 103], [162, 130], [164, 156]);
  draw('der Polizist', picture(
    ...layers3(f, { front: big(uniform(120)) }),
    pen(big(k.ink), path(`${ARM} ${DOWN} ${HAND}`, { fill: 'paper' })),
    pencil(big(k.fill), path(`${ARM} ${DOWN}`, { fill: P.sky }), path(HAND, { fill: P.skin3 })),
    pen(big(k.line), path(`${ARM} ${DOWN}`), path(HAND, { 'stroke-width': 2.2 })),
  ));
}

{
  // The judge: black robe and white jabot, seated at the raised bench, the scales
  // of justice on it.
  const f = person(84, { skin: P.skin1, hair: 'short', garment: 'shirt', top: P.graphite }, {
    left: [[60, 88], [74, 100]], right: [[108, 88], [94, 100]], hands: { left: true, right: true },
  });
  const big = (s: string) => scaled(1.35, [84, 30], s);
  const trim = (m: string) => m.replace(/<path [^>]*stroke-width="5\.5"\/>/g, '').replace(/<path [^>]*fill="paper" stroke-width="2\.2"\/>/g, '');
  const desk = counter(26, 214, 124, P.brown, P.brown);
  draw('der Richter', picture(
    ...layers3({ back: big(trim(f.back)), fill: big(f.fill), front: big(f.front) }, {
      front: path('M76 68 L84 76 L92 68 L98 106 H86 L84 82 L82 106 H70 Z', { fill: 'paper', 'stroke-width': 2 })
        + path('M58 92 L64 118 M110 92 L104 118', { 'stroke-width': 1.6 }),
    }),
    pen(desk.mask), pencil(desk.fill), pen(desk.ink, path('M44 140 H84 V166 H44 Z M156 140 H196 V166 H156 Z', { 'stroke-width': 1.8 }),
      path('M176 124 V60 M164 124 H188', { 'stroke-width': 3.6 }), path('M148 70 C160 62 192 62 204 70', { 'stroke-width': 3 }), circle(176, 58, 4, { fill: 'paper' }),
      path('M148 70 L136 98 M148 70 L160 98 M204 70 L192 98 M204 70 L216 98', { 'stroke-width': 1.6 }),
      path('M134 98 H162 C160 112 136 112 134 98 Z M190 98 H218 C216 112 192 112 190 98 Z', { fill: 'paper' }), ground(14, 228)),
  ));
}

{
  // Pregnant: in profile, a great round belly under the dress, one hand on top of it and
  // one beneath.
  const DRESS = 'M94 68 C104 62 114 66 116 76 C118 88 122 90 130 96 C144 106 144 124 132 132 C128 138 130 146 134 154 C114 160 94 160 80 154 C86 134 90 118 88 100 C86 86 86 74 94 68 Z';
  const { cap: hcap, behind } = sideHair([108, 46], 'long', 1);
  const big = (s: string) => scaled(1.2, [108, 46], s);
  const HC = big(path(hcap)).match(/d="([^"]*)"/)![1];
  const HB = big(path(behind)).match(/d="([^"]*)"/)![1];
  draw('schwanger', picture(
    pen(path('M102 154 L100 170 M118 154 L122 170', { 'stroke-width': 5.5 }), shoe([100, 170], 1), shoe([122, 170], 1), path(HB, { fill: 'paper' })),
    pencil(path(HB, { fill: P.brown })),
    pen(path(HB), path(DRESS, { fill: 'paper' }), circle(108, 46, 15, { fill: 'paper' })),
    pencil(path(DRESS, { fill: P.coral }), circle(108, 46, 15, { fill: P.skin3 }), path(HC, { fill: P.brown })),
    pen(path(DRESS), circle(108, 46, 15), path(HC), path('M105 60 L103 66', { 'stroke-width': 2.6 }),
      path('M102 78 L103 110 L131 110', { 'stroke-width': 5 }), circle(135, 110, 6, { fill: 'paper', 'stroke-width': 2.2 }), ground(62, 170)),
    pencil(circle(135, 110, 6, { fill: P.skin3 })),
  ));
}

{
  // Blind: dark glasses, and the long white cane sweeping the ground ahead.
  const f = figure({
    head: [80, 50], neck: [78, 64], hip: [74, 112],
    farArm: [[76, 70], [70, 94], [72, 114]], nearArm: [[78, 70], [90, 96], [112, 94]],
    farLeg: [[72, 112], [64, 140], [54, 168]], nearLeg: [[76, 112], [88, 138], [94, 168]],
  }, { skin: P.skin4, hair: 'short', hairPencil: P.brown, top: P.leaf, trousers: P.brown });
  const LENS = 'M84 45 H95 C96 52 93 56 89.5 56 C86 56 83 52 84 45 Z';
  draw('blind', picture(
    ...layers3(f, {
      fill: path(LENS, { fill: P.brown }),
      front: path(LENS, { 'stroke-width': 2.6 }) + path('M87.5 49 H91.5 M88 52 H91', { 'stroke-width': 5 }) + path('M84 47 L74 50', { 'stroke-width': 2.6 }),
    }),
    pen(path('M109 89 L206 169 L202 174 L106 94 Z', { fill: 'paper', 'stroke-width': 2 }), path('M184 154 L194 162', { 'stroke-width': 5.5 }), circle(112, 94, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(205, 172, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M214 160 C220 156 222 150 222 146 M218 170 C226 168 230 162 232 158', { 'stroke-width': 1.8 }), ground(28, 232)),
  ));
}

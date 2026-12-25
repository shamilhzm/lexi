// A2 clothes 01: the parts of a shirt, jackets, footwear, night things, swim things,
// patterns, the costumes of a feast, and jewellery. Each special feature is drawn large:
// a hand out of the sleeve, the Friesennerz in the rain, the moon on the night things.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, hanger, mapPath, circlePath, roundRect, turn,
} from '../kit.ts';
import type { Pt } from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const thin = (w = 1.4) => ({ 'stroke-width': w });
const P_ = (fill: string) => ({ fill });
const line = (dd: string, stroke: string, w: number) => path(dd, { fill: 'none', stroke, 'stroke-width': w });
const flip = (dd: string, cx = 120) => mapPath(dd, ([x, y]) => [2 * cx - x, y]);

/** Flatten an M L H V C Z path to a polygon, for filling stripes inside it. */
function poly(dd: string): Pt[] {
  const tok = dd.match(/[MLHVCZ]|-?\d+(?:\.\d+)?/g) ?? [];
  const out: Pt[] = []; let x = 0; let y = 0; let cmd = ''; let i = 0;
  while (i < tok.length) {
    if (/[A-Z]/.test(tok[i])) cmd = tok[i++];
    if (cmd === 'Z') continue;
    if (cmd === 'H') { x = +tok[i++]; out.push([x, y]); continue; }
    if (cmd === 'V') { y = +tok[i++]; out.push([x, y]); continue; }
    if (cmd === 'C') {
      const v = tok.slice(i, i + 6).map(Number); i += 6;
      for (let s = 1; s <= 8; s++) {
        const t = s / 8; const m = 1 - t;
        out.push([m * m * m * x + 3 * m * m * t * v[0] + 3 * m * t * t * v[2] + t * t * t * v[4],
          m * m * m * y + 3 * m * m * t * v[1] + 3 * m * t * t * v[3] + t * t * t * v[5]]);
      }
      x = v[4]; y = v[5]; continue;
    }
    x = +tok[i++]; y = +tok[i++]; out.push([x, y]);
  }
  return out;
}
/** Where the line `axis = at` runs inside the polygon: pairs along the other axis. */
function chords(p: Pt[], at: number, axis: 0 | 1): [number, number][] {
  const o = axis === 0 ? 1 : 0; const xs: number[] = [];
  p.forEach((a, k) => {
    const b = p[(k + 1) % p.length];
    if ((a[axis] <= at) !== (b[axis] <= at)) xs.push(a[o] + ((at - a[axis]) / (b[axis] - a[axis])) * (b[o] - a[o]));
  });
  xs.sort((a, b) => a - b);
  const out: [number, number][] = [];
  for (let k = 0; k + 1 < xs.length; k += 2) out.push([xs[k], xs[k + 1]]);
  return out;
}

// ====================================================================================
// Parts of a shirt.

{
  // A sleeve: the shirt's shoulder in plain ink, one long sleeve in colour, bent at the
  // elbow, a buttoned cuff and the hand coming out of it.
  const BODY = 'M24 188 V70 C26 48 42 36 62 30 C68 44 88 44 94 30 C106 34 118 38 126 46';
  const SLEEVE = 'M96 40 C118 30 140 36 154 52 C172 74 186 96 192 114 C196 126 190 132 180 138 L158 152 L140 122 L154 112 C142 98 126 90 112 90 C100 76 94 58 96 40 Z';
  const CUFF = 'M137 125 L161 109 L180 139 L156 155 Z';
  // The hand hangs from the cuff: thumb, then four fingers held together.
  const HAND = mapPath('M-11 0 C-14 8 -22 14 -23 22 C-23 28 -17 28 -14 22 L-10 17 C-11 26 -12 36 -8 41 C-5 45 6 45 10 40 C15 34 14 14 11 0 Z', (q) => turn([168, 147], -32)([q[0] + 168, q[1] + 147]));
  const fingers = mapPath('M-3 42 V28 M4 42 V28', (q) => turn([168, 147], -32)([q[0] + 168, q[1] + 147]));
  draw('der Ärmel', picture(
    pen(path(BODY), path('M112 90 V188', thin(2.6)), path('M62 30 L72 50 L80 40 L94 30', thin(2)), path('M80 46 V188', thin(1.6)),
      ...[76, 106, 136, 166].map((y) => circle(88, y, 2.4, thin(1.6)))),
    pen(path(SLEEVE, P_('paper'))),
    pencil(path(SLEEVE, P_(P.sky)), path(HAND, P_(P.skin2))),
    pen(path(HAND), path(fingers, thin(1.6)), path(SLEEVE), path(CUFF, P_('paper'))),
    pencil(path(CUFF, P_(P.sky))),
    pen(path(CUFF), circle(166, 140, 3, thin(2)), path('M154 82 C144 86 134 84 128 80 M154 112 C160 106 170 102 176 96 M148 104 C154 100 158 94 160 88', thin())),
  ));
}

{
  // The collar, close up and huge: two points turned down over the shoulders of a shirt
  // that stays plain.
  const SHIRT = 'M24 196 C24 140 34 108 66 94 L94 80 M146 80 L174 94 C206 108 216 140 216 196';
  const BACK = 'M82 70 C82 36 158 36 158 70 L150 92 C146 60 94 60 90 92 Z';
  const LEFT = 'M84 62 C74 82 60 104 50 126 C68 132 86 138 100 146 C106 128 114 108 120 100 C106 92 92 78 84 62 Z';
  const RIGHT = flip(LEFT);
  draw('der Kragen', picture(
    pen(path(SHIRT)),
    pencil(path(BACK, P_(P.coral))),
    pen(path(BACK), path('M90 92 C96 106 108 108 120 100 C132 108 144 106 150 92', thin(2))),
    pen(path(`${LEFT} ${RIGHT}`, P_('paper'))),
    pencil(path(LEFT, P_(P.coral)), path(RIGHT, P_(P.coral))),
    pen(path(LEFT), path(RIGHT), path('M86 74 C78 90 68 106 58 122 C72 126 86 132 97 138 M154 74 C162 90 172 106 182 122 C168 126 154 132 143 138', thin(1.3)),
      path('M110 108 V196 M130 108 V196', thin(1.8)), circle(120, 122, 5, P_('paper')), circle(120, 160, 5, P_('paper')),
      path('M118 122 H122 M118 160 H122', thin(1.6)), path('M52 166 C58 174 58 186 56 196 M188 166 C182 174 182 186 184 196', thin())),
  ));
}

{
  // One big button, four holes and the thread crossed through them, a loose end where
  // it came off.
  const holes = [[107, 81], [133, 81], [107, 107], [133, 107]];
  draw('der Knopf', picture(
    pencil(shadow(122, 62, 172), circle(120, 94, 70, P_(P.brick))),
    pen(circle(120, 94, 70), circle(120, 94, 52, thin(2)), path('M66 72 C72 58 84 46 98 40', thin(1.6))),
    pen(...holes.map(([x, y]) => circle(x, y, 9, P_('paper')))),
    pencil(line('M107 81 L133 107 M133 81 L107 107', P.ochre, 7)),
    pen(path('M104 84 L130 110 M110 78 L136 104 M130 78 L104 104 M136 84 L110 110', thin(1.8)),
      path('M133 107 C150 126 150 150 170 156 C186 160 196 148 206 154', thin(2.2))),
  ));
}

// ====================================================================================
// Jackets.

{
  // The leather biker jacket: wide lapels with snaps, the zip running askew, zipped
  // pockets, a buckled belt, and a shine on the leather.
  const J = 'M94 46 C84 50 70 52 62 60 C50 90 42 126 38 160 L60 164 C66 140 70 118 76 102 C76 122 78 144 78 172 C106 176 134 176 162 172 C162 144 164 122 164 102 C170 118 174 140 180 164 L202 160 C198 126 190 90 178 60 C170 52 156 50 146 46 C134 56 106 56 94 46 Z';
  const LL = 'M94 46 L76 70 L90 78 L80 90 L120 122 C112 96 102 72 94 46 Z';
  const RL = 'M146 46 L166 70 L150 78 L158 88 L120 122 C128 96 138 72 146 46 Z';
  const BELT = 'M77 152 H163 V167 H77 Z';
  draw('die Lederjacke', picture(
    pencil(path(J, P_(P.brown))),
    pen(hanger(120, 32), path(J), path(BELT), path(`${LL} ${RL}`, P_('paper'))),
    pencil(path(LL, P_(P.brown)), path(RL, P_(P.brown))),
    pen(path(LL), path(RL), circle(84, 70, 2.6, P_('paper')), circle(156, 70, 2.6, P_('paper')), circle(91, 90, 2.6, P_('paper')),
      path('M120 122 L142 152 M124 120 L146 150', thin(1.8)), path('M126 128 L130 126 M131 135 L135 133 M136 142 L140 140', thin()),
      path('M86 128 L106 142 M134 112 L154 100 M148 132 L152 146', thin(2.6)),
      rect(110, 150, 20, 19, { rx: 3, fill: 'paper' }), path('M120 160 H136', thin(2.6)),
      path('M42 148 L62 152 M198 148 L178 152 M58 82 C54 94 52 106 50 116 M182 82 C184 90 186 96 187 102', thin(1.8))),
  ));
}

{
  // The yellow Friesennerz with its hood up, press studs, flap pockets, and the rain.
  const J = 'M92 68 C78 70 66 76 60 86 C50 108 44 130 40 154 L62 160 C66 142 70 128 76 116 C76 138 74 160 70 182 C100 188 140 188 170 182 C166 160 164 138 164 116 C170 128 174 142 178 160 L200 154 C196 130 190 108 180 86 C174 76 162 70 148 68 Z';
  const HOOD = 'M90 72 C80 40 96 14 120 14 C144 14 160 40 150 72 C140 86 100 86 90 72 Z';
  const HOLE = 'M102 66 C96 46 106 30 120 30 C134 30 144 46 138 66 C132 76 108 76 102 66 Z';
  const drop = (x: number, y: number) => d`M${x} ${y} C${x + 2} ${y + 5} ${x + 7} ${y + 9} ${x + 6} ${y + 13} C${x + 5} ${y + 18} ${x - 5} ${y + 18} ${x - 6} ${y + 13} C${x - 7} ${y + 9} ${x - 2} ${y + 5} ${x} ${y} Z`;
  const drops = [[38, 34], [66, 16], [56, 54], [202, 34], [174, 16], [186, 58], [218, 92], [22, 94]].map(([x, y]) => drop(x, y)).join(' ');
  draw('die Regenjacke', picture(
    pencil(path(J, P_(P.ochre))),
    pen(path(J)),
    pen(path(HOOD, P_('paper'))),
    pencil(path(HOOD, P_(P.ochre)), path(HOLE, P_(P.graphite)), path(drops, P_(P.sky))),
    pen(path(HOOD), path(HOLE), path('M120 80 V185', thin(1.8)), ...[96, 118, 140, 162].map((y) => circle(128, y, 3.4, P_('paper'))),
      path('M104 76 C102 88 104 96 100 106 M136 76 C138 86 136 94 140 102', thin(2)), circle(100, 109, 3, thin(2)), circle(140, 105, 3, thin(2)),
      path('M82 140 H108 V148 C100 154 90 154 82 148 Z M136 140 H162 V148 C154 154 144 154 136 148 Z', thin(1.8)),
      path('M43 144 L65 149 M197 144 L175 149', thin(1.8)), path(drops, thin(1.8))),
  ));
}

// ====================================================================================
// What goes on the feet.

{
  // The sandal in profile: a cork footbed on a dark sole, two buckled straps across a
  // foot's worth of air, and a heel strap.
  const BED = 'M34 144 C50 136 68 148 92 148 C130 148 160 146 184 140 C198 136 210 144 208 154 L206 160 H34 C28 156 28 148 34 144 Z';
  const SOLE = 'M32 160 H208 C208 170 200 174 190 174 H42 C34 174 30 168 32 160 Z';
  const HEEL = 'M38 144 C30 116 36 88 54 82 L70 88 C58 96 52 116 62 144 Z';
  const ANK = 'M50 82 C76 76 112 88 140 100 L128 114 C104 100 76 92 52 98 Z';
  const S1 = 'M96 148 C100 116 116 100 130 100 L142 104 C128 112 120 126 118 148 Z';
  const S2 = 'M144 148 C148 122 160 108 172 110 C182 112 192 126 196 142 L172 145 C170 134 168 128 164 130 C160 132 158 140 158 148 Z';
  draw('die Sandale', picture(
    pencil(shadow(122, 90, 178), path(HEEL, P_(P.brown)), path(ANK, P_(P.brown)), path(S1, P_(P.brown)), path(S2, P_(P.brown))),
    pen(path(HEEL), path(ANK), path(S1), path(S2)),
    pen(path(BED, P_('paper')), path(SOLE, P_('paper'))),
    pencil(path(BED, P_(P.camel)), path(SOLE, P_(P.brown))),
    pen(path(BED), path(SOLE), path('M38 152 H204', thin()), rect(62, 79, 15, 17, { rx: 3, fill: 'paper' }), path('M70 87 H82', thin(2.2)),
      rect(108, 114, 17, 14, { rx: 3, fill: 'paper' }), path('M116 121 H130', thin(2.2)),
      path('M52 168 H58 M82 168 H92 M120 168 H128 M156 168 H166 M186 168 H190', thin())),
  ));
}

{
  // A winter boot: tall shaft, a thick fur cuff, laces up the front, a chunky sole.
  const B = 'M78 56 H132 C132 80 128 102 132 118 C138 132 154 134 172 140 C190 146 198 154 196 166 H74 C70 150 74 132 78 116 C80 100 78 78 78 56 Z';
  const SOLE = 'M70 164 H198 C200 174 194 180 186 180 H152 V174 H112 V180 H78 C70 180 68 172 70 164 Z';
  const FUR = 'M72 60 C62 54 66 42 76 42 C74 30 88 24 96 32 C102 22 118 22 122 32 C132 26 144 34 138 44 C148 48 146 62 136 62 C132 72 118 70 112 64 C104 74 90 72 86 64 C80 70 70 68 72 60 Z';
  draw('der Stiefel', picture(
    pencil(shadow(134, 76, 184), path(B, P_(P.brown)), path(SOLE, P_(P.graphite))),
    pen(path(B), path(SOLE)),
    pen(path(FUR, P_('paper'))),
    pencil(path(FUR, P_(P.camel))),
    pen(path(FUR), path('M84 46 L88 52 M100 40 L102 48 M118 42 L116 50 M132 48 L126 52', thin()),
      path('M116 84 L132 96 M132 84 L116 96 M116 100 L132 112 M132 100 L118 112 M122 116 L144 130 M140 118 L126 130', thin(2)),
      path('M88 74 C86 100 90 130 82 160 M150 138 C142 148 146 160 156 165', thin()),
      path('M82 172 V178 M92 172 V178 M102 172 V178 M162 172 V178 M174 172 V178', thin(1.6))),
  ));
}

{
  // A trainer: a thick white sole with tread, a toe bumper, laces crossing, two swept
  // bands on the side and a pull tab at the heel.
  const UP = 'M36 152 C32 130 34 104 44 90 C56 86 62 98 78 98 C88 98 94 88 102 84 C118 100 142 112 170 118 C194 122 208 136 208 152 Z';
  const SOLE = 'M32 148 C70 152 160 154 208 146 C216 160 210 176 194 176 H48 C34 176 28 162 32 148 Z';
  const TAB = 'M44 92 C40 78 48 72 56 76 L56 94 Z';
  const TOE = 'M178 120 C196 124 208 136 208 152 H170 C168 140 170 128 178 120 Z';
  draw('der Turnschuh', picture(
    pencil(shadow(122, 90, 178), path(TAB, P_(P.coral)), path(UP, P_(P.sky))),
    pen(path(TAB), path(UP)),
    pen(path(SOLE, P_('paper'))),
    pencil(path(TOE, P_(P.graphite)), line('M36 164 C80 168 160 168 208 162', P.coral, 7),
      path('M54 150 C80 148 104 136 122 114 L136 120 C118 146 92 156 70 154 Z', P_(P.coral))),
    pen(path(SOLE), path(TOE), path('M54 150 C80 148 104 136 122 114 L136 120 C118 146 92 156 70 154', thin(1.8)),
      path('M106 90 L98 104 M94 92 L112 106 M122 102 L114 114 M110 100 L128 116 M138 110 L132 120 M128 110 L144 122', thin(2.4)),
      path('M50 168 V176 M66 170 V176 M82 170 V176 M98 170 V176 M114 170 V176 M130 170 V176 M146 170 V176 M162 170 V176 M178 170 V176 M194 168 V174', thin(1.6)),
      path('M106 86 C92 70 88 86 104 88 M106 86 C118 70 128 80 108 90', thin(2))),
  ));
}

{
  // A pair of plush house slippers seen from above: a soft closed toe with a pompom, a
  // fleece edge, and the open back with its insole.
  const S = 'M84 30 C110 30 122 54 120 84 C118 108 112 124 114 144 C116 168 104 182 84 182 C64 182 52 168 54 144 C56 124 50 108 48 84 C46 54 58 30 84 30 Z';
  const HOLE = 'M84 100 C100 100 106 112 104 130 C102 144 104 156 102 162 C98 174 70 174 66 162 C64 156 66 144 64 130 C62 112 68 100 84 100 Z';
  const FLEECE = 'M50 96 C50 88 58 84 64 90 C66 82 78 82 80 90 C84 82 96 82 96 90 C104 84 112 88 110 94 C120 90 124 102 118 106 C110 112 100 104 94 108 C88 102 80 112 74 106 C68 112 58 104 54 108 C48 108 46 100 50 96 Z';
  const POM = 'M96 61 Q101 65.2 94.6 66.6 Q97.1 72.6 90.8 70.9 Q90.2 77.4 85.4 72.9 Q81.9 78.4 79.7 72.2 Q74.1 75.4 75 69 Q68.5 69.1 72.3 63.9 Q66.5 61 72.3 58.1 Q68.5 52.9 75 53 Q74.1 46.6 79.7 49.8 Q81.9 43.6 85.4 49.1 Q90.2 44.6 90.8 51.1 Q97.1 49.4 94.6 55.4 Q101 56.8 96 61 Z';
  const left = turn([84, 106], -9); const right = turn([156, 106], 9);
  const one = (f: (q: Pt) => Pt) => ({ S: mapPath(S, f), H: mapPath(HOLE, f), F: mapPath(FLEECE, f), P: mapPath(POM, f) });
  const a = one((q) => left([q[0] - 7, q[1]])); const b = one((q) => right([q[0] + 79, q[1]]));
  draw('der Hausschuh', picture(
    pencil(path(`${a.S} ${b.S}`, P_(P.coral))),
    pen(path(a.S), path(b.S)),
    pen(path(a.H, P_('paper')), path(b.H, P_('paper'))),
    pencil(path(`${a.H} ${b.H}`, P_(P.camel))),
    pen(path(a.H), path(b.H)),
    pen(path(a.F, P_('paper')), path(b.F, P_('paper')), path(a.P, P_('paper')), path(b.P, P_('paper')),
      ...[77, 163].map((x) => path(d`M${x - 6} 56 L${x - 2} 59 M${x + 3} 53 L${x + 2} 58 M${x + 7} 64 L${x + 2} 63 M${x - 5} 68 L${x - 1} 65`, thin()))),
  ));
}

// ====================================================================================
// For the night and for the water.

{
  // Pyjamas, top and trousers, soft and loose, printed with little moons.
  const TOP = 'M100 16 C90 20 74 22 68 30 C58 46 52 64 48 82 L68 86 C72 74 76 62 82 54 C84 66 82 76 80 92 C104 98 136 98 160 92 C158 76 156 66 158 54 C164 62 168 74 172 86 L192 82 C188 64 182 46 172 30 C166 22 150 20 140 16 C132 26 108 26 100 16 Z';
  const LEGS = 'M88 100 C108 104 132 104 152 100 C158 126 162 156 164 188 L134 190 C130 168 126 140 120 128 C114 140 110 168 106 190 L76 188 C78 156 82 126 88 100 Z';
  const moon = (x: number, y: number) => d`M${x} ${y - 6} C${x - 9} ${y - 5} ${x - 9} ${y + 7} ${x} ${y + 7} C${x + 4} ${y + 7} ${x + 6} ${y + 5} ${x + 7} ${y + 2} C${x} ${y + 5} ${x - 4} ${y - 2} ${x} ${y - 6} Z`;
  draw('der Schlafanzug', picture(
    pencil(path(TOP, P_(P.sky)), path(LEGS, P_(P.sky))),
    pen(path(TOP), path(LEGS)),
    pen(path([[96, 48], [146, 42], [100, 80], [144, 78], [65, 56], [176, 56], [96, 126], [146, 136], [90, 164], [150, 168]].map(([x, y]) => moon(x, y)).join(' '), { fill: 'paper', 'stroke-width': 1.6 }),
      path('M100 16 L104 32 L120 42 L136 32 L140 16 M120 42 V96', thin(2)),
      circle(125, 54, 2.6, thin(1.8)), circle(125, 70, 2.6, thin(1.8)), circle(125, 86, 2.6, thin(1.8)),
      path('M50 72 L70 76 M190 72 L170 76 M77 178 L107 180 M163 178 L133 180', thin(1.8)),
      path('M88 108 C108 112 132 112 152 108 M118 110 C112 118 110 124 112 130 M122 110 C128 118 130 124 128 130', thin(1.8))),
  ));
}

{
  // The nightie: loose from a yoke, puffed sleeves, a frilled hem, and the moon and
  // stars at its shoulder.
  const G = 'M102 46 C96 50 84 50 76 56 C64 62 62 78 70 86 C76 90 84 88 90 82 C90 110 76 148 62 172 C68 182 78 172 86 180 C96 188 104 176 114 182 C124 188 132 176 142 182 C152 186 160 172 170 178 C176 178 178 174 178 172 C164 148 150 110 150 82 C156 88 164 90 170 86 C178 78 176 62 164 56 C156 50 144 50 138 46 C130 60 110 60 102 46 Z';
  const MOON = 'M202 20 C182 22 178 48 196 56 C206 60 216 56 220 48 C206 52 192 38 202 20 Z';
  const star = (x: number, y: number, r: number) => d`M${x} ${y - r} C${x + r * 0.2} ${y - r * 0.2} ${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y} C${x + r * 0.2} ${y + r * 0.2} ${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r} C${x - r * 0.2} ${y + r * 0.2} ${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y} C${x - r * 0.2} ${y - r * 0.2} ${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r} Z`;
  const stars = `${star(38, 34, 11)} ${star(52, 104, 7)} ${star(194, 108, 8)}`;
  draw('das Nachthemd', picture(
    pencil(path(G, P_(P.coral)), path(MOON, P_(P.ochre)), path(stars, P_(P.ochre))),
    pen(hanger(120, 32), path(G), path(MOON), path(stars, thin(1.8))),
    pen(path('M90 82 C98 92 142 92 150 82', thin(2)), path('M100 90 C98 120 90 146 84 168 M120 92 V174 M140 90 C142 120 150 146 156 168', thin()),
      path('M120 74 C110 66 104 74 110 78 C114 80 118 76 120 74 C130 66 136 74 130 78 C126 80 122 76 120 74 M120 74 L114 90 M120 74 L126 90', thin(2)),
      path('M70 76 C76 80 84 80 90 76 M170 76 C164 80 156 80 150 76', thin())),
  ));
}

{
  // Underpants: white briefs with a ribbed elastic waistband, the Y-front seam, round
  // leg openings.
  const B = 'M48 56 C92 62 148 62 192 56 C192 80 190 96 188 108 C164 116 146 138 138 166 C126 170 114 170 102 166 C94 138 76 116 52 108 C50 96 48 80 48 56 Z';
  const WAIST = 'M48 56 C92 62 148 62 192 56 L191.5 76 C148 82 92 82 48.5 76 Z';
  draw('die Unterhose', picture(
    pencil(path(B, P_(P.graphite))),
    pen(path(B)),
    pen(path(WAIST, P_('paper'))),
    pencil(line('M50 64 C92 70 148 70 190 64 M50 70 C92 76 148 76 190 70', P.brick, 3.5)),
    pen(path(WAIST), path('M96 82 C104 100 112 110 120 116 C128 110 136 100 144 82 M120 116 C118 132 116 150 114 167 M120 116 C126 134 128 150 126 169', thin(2.2)),
      path('M53 101 C78 108 98 130 108 164 M187 101 C162 108 142 130 132 164', thin(1.8)),
      path('M62 58 V75 M80 60 V77 M160 60 V77 M178 58 V75', thin(1.3))),
  ));
}

{
  // Swimming trunks, dripping, above the waves: a drawstring, a fish on one leg.
  const B = 'M70 32 H170 C174 62 182 96 190 124 C172 134 150 136 132 132 C128 114 124 102 120 92 C116 102 112 114 108 132 C90 136 68 134 50 124 C58 96 66 62 70 32 Z';
  const W = 'M16 170 C28 158 40 158 52 170 C64 182 76 182 88 170 C100 158 112 158 124 170 C136 182 148 182 160 170 C172 158 184 158 196 170 C206 180 216 180 224 172 C222 190 200 182 180 190 C150 182 130 192 100 186 C70 192 46 182 30 190 C20 190 16 182 16 170 Z';
  const fish = (x: number, y: number) => d`M${x - 12} ${y} C${x - 6} ${y - 9} ${x + 6} ${y - 9} ${x + 11} ${y} C${x + 6} ${y + 9} ${x - 6} ${y + 9} ${x - 12} ${y} Z M${x + 11} ${y} L${x + 19} ${y - 7} V${y + 7} Z`;
  const fishes = `${fish(84, 72)} ${fish(148, 98)} ${fish(78, 112)}`;
  draw('die Badehose', picture(
    pencil(path(B, P_(P.coral))),
    pen(path(B), path('M69 46 H171', thin(2)), path(fishes, { fill: 'paper', 'stroke-width': 2 }),
      circle(78, 72, 1.3, thin(1.3)), circle(142, 98, 1.3, thin(1.3)), circle(72, 112, 1.3, thin(1.3)),
      path('M116 46 C108 60 104 66 108 78 M124 46 C132 58 136 68 130 80', thin(2.4)), circle(116, 46, 2.4, thin(1.8)), circle(124, 46, 2.4, thin(1.8)),
      path('M55 114 C72 124 92 126 110 122 M185 114 C168 124 148 126 130 122', thin())),
    pencil(path(W, P_(P.sky))),
    pen(path('M16 170 C28 158 40 158 52 170 C64 182 76 182 88 170 C100 158 112 158 124 170 C136 182 148 182 160 170 C172 158 184 158 196 170 C206 180 216 180 224 172'),
      path('M62 144 C58 150 58 154 62 154 C66 154 66 150 62 144 Z M180 140 C176 146 176 150 180 150 C184 150 184 146 180 140 Z', thin(1.8))),
  ));
}

// ====================================================================================
// Patterns. One garment is named as the garment, so each pattern is shown on three
// different things in the same pencil: what they share is the word.

/** Bands `w` wide along x = const (axis 0) or y = const (axis 1), filling a shape. */
function bands(shape: string, axis: 0 | 1, starts: number[], w: number, color: string): string {
  const p = poly(shape); let out = '';
  for (const s of starts) {
    for (let k = 0; k < w; k += 4) {
      const at = s + k + 2;
      for (const [a, b] of chords(p, at, axis)) {
        if (b - a < 5) continue;
        out += axis === 0 ? d`M${at} ${a + 2} V${b - 2} ` : d`M${a + 2} ${at} H${b - 2} `;
      }
    }
  }
  return out ? line(out.trim(), color, 5) : '';
}
const every = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

const TEE = 'M50 20 L14 44 L30 72 L46 64 V124 C70 129 104 129 128 124 V64 L144 72 L160 44 L124 20 L106 18 C102 34 72 34 68 18 Z';

{
  // Striped: a T-shirt, a sock and a long scarf in the same stripes.
  const SOCK = 'M178 18 H216 V84 C216 110 202 124 188 134 C176 144 156 140 156 124 C156 112 170 108 176 100 C180 94 178 88 178 80 Z';
  const SCARF = 'M30 142 C68 130 108 156 150 146 C172 140 194 140 210 144 L212 174 C194 170 172 172 152 176 C110 186 70 162 32 172 Z';
  draw('gestreift', picture(
    pencil(bands(TEE, 1, every(30, 110, 20), 10, P.leaf), bands(SOCK, 1, every(30, 110, 20), 10, P.leaf), bands(SCARF, 0, every(40, 190, 24), 12, P.leaf)),
    pen(path(TEE), path('M68 18 C72 28 102 28 106 18 M22 40 L37 68 M152 40 L137 68', thin(1.8))),
    pen(path(SOCK), path('M178 28 H216 M158 118 C170 120 174 130 172 139', thin(1.8))),
    pen(path(SCARF), path('M30 147 L18 146 M31 154 L18 155 M31 160 L19 163 M32 167 L20 171 M210 149 L224 148 M211 156 L224 157 M211 163 L224 165 M212 170 L223 173', thin(2))),
  ));
}

{
  // Checked: a shirt, a cushion and a flat cap in the same check.
  const CUSHION = 'M162 50 C178 60 210 60 232 52 C222 76 222 122 233 152 C210 142 186 144 160 156 C170 128 170 80 162 50 Z';
  const CAP = 'M26 178 C22 154 48 140 78 140 C108 140 128 156 138 170 C152 172 158 180 152 184 C136 188 116 184 106 178 C80 176 52 182 26 178 Z';
  const check = (shape: string, xs: number[], ys: number[]) => {
    const p = poly(shape); let cross = '';
    for (const x of xs) for (const y of ys) {
      const inside = (at: number) => chords(p, at, 0).some(([a, b]) => y > a + 1 && y + 10 < b - 1);
      if (inside(x + 1) && inside(x + 9)) cross += rect(x, y, 10, 10, { fill: P.brick });
    }
    return bands(shape, 0, xs, 10, P.coral) + bands(shape, 1, ys, 10, P.coral) + cross;
  };
  draw('kariert', picture(
    pencil(check(TEE, every(34, 134, 24), every(34, 106, 24)), check(CUSHION, every(176, 218, 24), every(68, 140, 24)), check(CAP, every(40, 136, 22), every(152, 174, 20))),
    pen(path(TEE), path('M68 18 L72 40 L87 28 L102 40 L106 18 C98 28 76 28 68 18 M87 28 V126 M22 40 L37 68 M152 40 L137 68', thin(1.8)),
      ...[46, 66, 86, 106].map((y) => circle(87, y, 2.6, { fill: 'paper', 'stroke-width': 1.8 }))),
    pen(path(CUSHION), path('M170 62 C184 68 208 68 222 63 M170 144 C186 137 210 137 224 143', thin())),
    pen(path(CAP), path('M106 178 C108 166 124 166 138 170 M74 140 C74 134 86 134 86 140', thin(2.2))),
  ));
}

// ====================================================================================
// Feast clothes.

/** A Dirndl drawn around x = 120: white blouse, laced bodice, full skirt and apron. */
function dirndl() {
  const BLOUSE = 'M104 30 C94 34 80 32 72 42 C62 52 66 68 78 70 C84 70 90 66 94 62 L98 80 H142 L146 62 C150 66 156 70 162 70 C174 68 178 52 168 42 C160 32 146 34 136 30 C134 52 106 52 104 30 Z';
  const BODICE = 'M98 40 L106 40 C106 62 134 62 134 40 L142 40 C146 62 144 82 140 96 H100 C96 82 94 62 98 40 Z';
  const SKIRT = 'M100 96 H140 C152 120 168 150 180 172 C150 188 90 188 60 172 C72 150 88 120 100 96 Z';
  const APRON = 'M103 100 H137 C142 122 148 150 152 170 C132 176 108 176 88 170 C92 150 98 122 103 100 Z';
  const BAND = 'M99 94 H141 L142 104 H98 Z';
  return { BLOUSE, BODICE, SKIRT, APRON, BAND,
    lace: 'M113 62 L127 72 M127 62 L113 72 M113 74 L127 84 M127 74 L113 84',
    folds: 'M94 122 L76 172 M146 122 L164 172 M112 110 L104 168 M128 110 L136 168',
    bow: 'M134 100 C146 90 154 98 146 104 C142 106 138 102 134 100 C146 104 148 114 144 126 M134 100 C136 112 134 122 130 130' };
}
{
  const q = dirndl();
  draw('das Dirndl', picture(
    pencil(path(q.SKIRT, P_(P.leaf))),
    pen(path(q.SKIRT)),
    pen(path(q.BLOUSE, P_('paper'))),
    pencil(path(q.BODICE, P_(P.brown))),
    pen(path(q.BODICE)),
    pen(path(q.APRON, P_('paper')), path(q.BAND, P_('paper'))),
    pencil(path(q.APRON, P_(P.coral)), path(q.BAND, P_(P.coral))),
    pen(path(q.APRON), path(q.BAND), path(q.lace, thin(2)), path(q.folds, thin()), path(q.bow, thin(2.2)),
      path('M72 56 C78 60 86 58 92 52 M168 56 C162 60 154 58 148 52 M106 44 C112 56 128 56 134 44', thin())),
  ));
}

{
  // Traditional dress: the Lederhosen with their braces beside a Dirndl.
  const q = dirndl();
  const s = (dd: string) => mapPath(dd, ([x, y]) => [176 + (x - 120) * 0.78, 24 + (y - 30) * 0.96]);
  const HOSE = 'M32 96 H98 C102 114 106 134 108 150 L76 154 C72 142 68 132 65 126 C62 132 58 142 54 154 L22 150 C24 134 28 114 32 96 Z';
  const STRAPS = 'M38 96 L40 44 H50 L50 96 Z M80 96 L80 44 H90 L92 96 Z';
  const CHEST = 'M49 64 H81 V80 H49 Z';
  draw('die Tracht', picture(
    pencil(path(s(q.SKIRT), P_(P.leaf)), path(HOSE, P_(P.brown)), path(STRAPS, P_(P.brown)), path(CHEST, P_(P.brown))),
    pen(path(s(q.SKIRT)), path(HOSE), path(STRAPS), path(CHEST)),
    pen(path(s(q.BLOUSE), P_('paper'))),
    pencil(path(s(q.BODICE), P_(P.leaf))),
    pen(path(s(q.BODICE))),
    pen(path(s(q.APRON), P_('paper')), path(s(q.BAND), P_('paper'))),
    pencil(path(s(q.APRON), P_(P.coral)), path(s(q.BAND), P_(P.coral))),
    pen(path(s(q.APRON)), path(s(q.BAND)), path(s(q.lace), thin(1.8)), path(s(q.bow), thin(1.8)),
      path('M32 106 H98', thin(1.8)), path('M48 106 V120 C56 126 74 126 82 120 V106', thin(1.8)),
      path('M53 72 C57 66 61 78 65 72 C69 66 73 78 77 72', thin(1.6)),
      path('M24 140 L56 145 M106 140 L74 145', thin(1.6)), circle(45, 100, 2.4, thin(1.8)), circle(85, 100, 2.4, thin(1.8))),
  ));
}

{
  // A clown's costume on its hanger: ruff collar, pompoms, patches, and the pointed hat.
  const SUIT = 'M82 52 C68 56 58 66 54 80 C48 92 44 104 40 116 L60 126 C66 112 70 102 74 94 C78 108 72 132 64 172 L96 178 C100 158 102 142 106 130 C110 142 112 158 116 178 L148 172 C140 132 134 108 138 94 C142 102 146 112 152 126 L172 116 C168 104 164 92 158 80 C154 66 144 56 130 52 Z';
  const RUFF = 'M70 50 C60 62 72 74 82 66 C80 80 98 84 102 70 C104 84 122 84 122 70 C128 82 146 76 138 64 C150 70 158 56 144 50 C128 40 86 40 70 50 Z';
  const HALF = 'M106 52 L130 52 C144 56 154 66 158 80 C164 92 168 104 172 116 L152 126 C146 112 142 102 138 94 C134 108 140 132 148 172 L116 178 C112 158 110 142 106 130 Z';
  const HAT = 'M164 70 L196 16 L224 80 C206 90 180 84 164 70 Z';
  const puff = (x: number, y: number) => circlePath(x, y, 7);
  draw('das Kostüm', picture(
    pencil(path(SUIT, P_(P.sky)), path(HALF, P_(P.coral))),
    pen(hanger(106, 36), path(SUIT), path('M106 82 V130', thin(1.8))),
    pencil(path(HAT, P_(P.ochre))),
    pen(path(HAT), path('M178 46 C190 54 202 58 212 54', thin(2))),
    pen(path(RUFF, P_('paper'))),
    pencil(path(RUFF, P_(P.ochre)), path(`${puff(106, 92)} ${puff(106, 114)} ${puff(196, 16)}`, P_(P.ochre))),
    pen(path(RUFF), path(`${puff(106, 92)} ${puff(106, 114)} ${puff(196, 16)}`, P_('none')),
      path('M42 108 C46 118 50 112 52 120 C56 126 58 118 62 122 M170 108 C166 118 162 112 160 120 C156 126 154 118 150 122 M66 164 C70 172 76 166 80 172 C86 178 90 170 96 172 M146 164 C142 172 136 166 132 172 C126 178 122 170 116 172', thin(2))),
  ));
}

{
  // A carnival mask on its stick, with plumes.
  const M = 'M34 86 C36 66 62 60 88 68 C102 72 112 78 120 78 C128 78 138 72 152 68 C178 60 204 66 206 86 C208 110 188 130 164 130 C142 130 134 108 120 108 C106 108 98 130 76 130 C52 130 32 110 34 86 Z';
  const EYE = 'M60 94 C68 80 90 80 98 96 C88 106 70 106 60 94 Z';
  const F1 = 'M160 70 C150 44 160 20 184 12 C188 34 182 56 170 68 Z';
  const F2 = 'M174 70 C176 46 196 32 220 34 C212 54 198 68 182 74 Z';
  draw('die Maske', picture(
    pencil(path(F1, P_(P.leaf)), path(F2, P_(P.sky))),
    pen(path(F1), path(F2), path('M166 66 C168 48 174 32 182 16 M178 70 C190 56 204 44 216 38', thin())),
    pen(path('M188 122 L210 178', thin(5.5))),
    pen(path(M, P_('paper'))),
    pencil(path(`${M} ${EYE} ${flip(EYE)}`, P_(P.coral))),
    pen(path(M), path(EYE, P_('paper')), path(flip(EYE), P_('paper')),
      path('M52 80 C62 72 76 72 88 76 M188 80 C178 72 164 72 152 76', thin(2)),
      circle(120, 90, 4, { fill: 'paper', 'stroke-width': 2 }), circle(50, 104, 2.4, thin(1.6)), circle(62, 118, 2.4, thin(1.6)), circle(190, 104, 2.4, thin(1.6)), circle(178, 118, 2.4, thin(1.6))),
  ));
}

// ====================================================================================
// Glasses and jewellery.

{
  // Sunglasses: big dark lenses with a clean glint each, and the sun above them.
  const L = 'M36 96 C50 88 94 88 108 98 C112 122 98 148 74 148 C50 148 34 124 36 96 Z';
  const R = flip(L);
  draw('die Sonnenbrille', picture(
    pencil(shadow(120, 80, 172), circle(120, 36, 18, P_(P.ochre))),
    pen(circle(120, 36, 18), path('M120 8 V12 M92 36 H96 M144 36 H148 M100 16 L104 20 M140 16 L136 20 M100 56 L104 52 M140 56 L136 52', thin(2.2))),
    pencil(path(L, P_(P.brown)), path(R, P_(P.brown))),
    pen(path(L, thin(5)), path(R, thin(5)), path('M106 100 C112 90 128 90 134 100', thin(4.5)), path('M36 98 L18 88 L14 112 M204 98 L222 88 L226 112', thin(4))),
    pen(path('M52 106 L68 100 M56 118 L86 104 M148 106 L164 100 M152 118 L182 104', thin(2.6))),
  ));
}

{
  // A ring standing up: a gold band with a faceted stone set on top, and its sparkle.
  const BAND = `${circlePath(120, 122, 52)} ${circlePath(120, 122, 37, true)}`;
  const GEM = 'M98 44 L108 30 H132 L142 44 L120 72 Z';
  const SET = 'M106 66 L134 66 L132 78 H108 Z';
  draw('der Ring', picture(
    pencil(shadow(122, 46, 178), path(BAND, P_(P.ochre))),
    pen(circle(120, 122, 52), circle(120, 122, 37), path('M78 122 C78 102 92 86 108 82', thin(1.4))),
    pen(path(SET, P_('paper')), path(GEM, P_('paper'))),
    pencil(path(GEM, P_(P.sky)), path(SET, P_(P.ochre))),
    pen(path(SET), path(GEM), path('M98 44 H142 M108 30 L112 44 L120 72 L128 44 L132 30', thin())),
    pen(path('M76 30 L86 36 M70 52 H82 M164 30 L154 36 M170 52 H158 M120 12 V20', thin(2.4))),
  ));
}

{
  // A pair of earrings on their hooks: a small pearl, then a drop that swings.
  const DROP = 'M76 100 C84 122 100 136 100 154 C100 170 90 178 76 178 C62 178 52 170 52 154 C52 136 68 122 76 100 Z';
  const one = (dx: number, dy: number) => {
    const m = (s: string) => mapPath(s, ([x, y]) => [x + dx, y + dy]);
    return {
      drop: m(DROP),
      hook: m('M76 66 V50 C76 22 100 18 102 40 C103 48 100 54 100 60'),
      link: m('M76 90 V100'),
      pearl: [76 + dx, 78 + dy] as const,
      glint: m('M64 154 C64 146 68 140 72 136'),
    };
  };
  const a = one(0, 0); const b = one(82, -8);
  draw('der Ohrring', picture(
    pencil(path(a.drop, P_(P.sky)), path(b.drop, P_(P.sky))),
    pen(path(a.drop), path(b.drop), path(`${a.glint} ${b.glint}`, thin(2))),
    pencil(circle(a.pearl[0], a.pearl[1], 12, P_(P.ochre)), circle(b.pearl[0], b.pearl[1], 12, P_(P.ochre))),
    pen(circle(a.pearl[0], a.pearl[1], 12), circle(b.pearl[0], b.pearl[1], 12), path(`${a.hook} ${b.hook} ${a.link} ${b.link}`)),
  ));
}

/** Links along a cubic: every other one flat and every other one edge-on. */
function chain(p0: Pt, p1: Pt, p2: Pt, p3: Pt, count: number, size = 6.4): string {
  const at = (t: number): Pt => {
    const m = 1 - t;
    return [0, 1].map((k) => m * m * m * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t * t * t * p3[k]) as Pt;
  };
  let out = '';
  for (let i = 0; i <= count; i++) {
    const [x, y] = at(i / count); const [ax, ay] = at(Math.max(0, i / count - 0.01)); const [bx, by] = at(Math.min(1, i / count + 0.01));
    const deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
    const rx = size; const ry = i % 2 ? size * 0.25 : size * 0.62;
    const oval = d`M${x - rx} ${y} C${x - rx} ${y - ry * 1.33} ${x + rx} ${y - ry * 1.33} ${x + rx} ${y} C${x + rx} ${y + ry * 1.33} ${x - rx} ${y + ry * 1.33} ${x - rx} ${y} Z`;
    out += mapPath(oval, turn([x, y], deg)) + ' ';
  }
  return out.trim();
}

{
  // A gold necklace of links on a jeweller's bust, with a heart hanging from it.
  const BUST = 'M98 14 C100 36 100 48 92 56 C78 64 54 66 42 84 C38 110 52 140 70 162 H170 C188 140 202 110 198 84 C186 66 162 64 148 56 C140 48 140 36 142 14 C128 20 112 20 98 14 Z';
  const FOOT = 'M96 162 H144 L150 184 H90 Z';
  const HEART = 'M120 134 C112 124 98 126 98 138 C98 150 112 156 120 166 C128 156 142 150 142 138 C142 126 128 124 120 134 Z';
  const links = chain([93, 56], [84, 110], [104, 126], [120, 128], 9) + ' ' + chain([147, 56], [156, 110], [136, 126], [120, 128], 9);
  draw('die Kette', picture(
    pencil(path(BUST, P_(P.graphite)), path(FOOT, P_(P.brown))),
    pen(path(BUST), path(FOOT), ellipse(120, 14, 22, 5, thin(2))),
    pencil(line(links, P.ochre, 6), path(HEART, P_(P.ochre))),
    pen(path(links, thin(1.8)), path(HEART), path('M105 138 C105 134 108 132 111 133', thin())),
  ));
}

{
  // Jewellery: an open casket with a mirrored lid, holding a pearl necklace that spills
  // over the front, a ring and a pair of drops.
  const LID = 'M54 100 L46 34 C46 28 50 24 56 24 H184 C190 24 194 28 194 34 L186 100 Z';
  const INSIDE = 'M54 100 H186 L204 118 H36 Z';
  const BOX = 'M36 118 H204 L198 174 C198 178 194 180 190 180 H50 C46 180 42 178 42 174 Z';
  const pearls: Pt[] = [[70, 108], [76, 119], [84, 129], [93, 138], [104, 144], [116, 146], [128, 142], [137, 133], [142, 122], [145, 111]];
  const drop = (x: number) => d`M${x} 62 C${x + 4} 70 ${x + 9} 74 ${x + 9} 80 C${x + 9} 90 ${x - 9} 90 ${x - 9} 80 C${x - 9} 74 ${x - 4} 70 ${x} 62 Z`;
  draw('der Schmuck', picture(
    pencil(path(LID, P_(P.brick)), path(INSIDE, P_(P.ochre))),
    pen(path(LID), path(INSIDE), path('M60 92 L54 36 H186 L180 92', thin(1.8))),
    pencil(path(`${drop(84)} ${drop(156)}`, P_(P.sky))),
    pen(path(`${drop(84)} ${drop(156)}`), path('M84 62 V44 M156 62 V44', thin(2)), circle(84, 44, 4, P_('paper')), circle(156, 44, 4, P_('paper'))),
    pencil(path(BOX, P_(P.brick)), path(`${circlePath(180, 112, 17)} ${circlePath(180, 112, 10, true)}`, P_(P.ochre))),
    pen(path(BOX), circle(180, 112, 17), circle(180, 112, 10), path('M172 94 L176 86 H184 L188 94 L180 100 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M42 134 H198', thin(1.6)), rect(176, 146, 14, 18, { rx: 3 }), ...pearls.map(([x, y]) => circle(x, y, 6.4, { fill: 'paper', 'stroke-width': 2.2 }))),
  ));
}

// A2 verbs 1: talking, hurrying, handling things, a few states, the direction words and
// the plain shapes. A verb is the one moment that cannot be anything else, the body or
// the hands large; a direction word is a still thing and one bold pencil arrow.
import {
  P, d, path, circle, pen, pencil, picture, ground, shadow, figure, layers3,
  roundRect, mapPath, turn, drop, gleam, onEllipse, arc, circlePath, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const paper = (dd: string, w?: number) => path(dd, { fill: 'paper', 'stroke-width': w });
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const limb = (dd: string, w = 5) => path(dd, { 'stroke-width': w });
/** A fist or open mitt: a skin dot. */
const dot = (x: number, y: number, r: number, skin: string) => ({
  mask: circle(x, y, r, { fill: 'paper', stroke: 'none' }),
  fill: circle(x, y, r, { fill: skin }),
  ink: circle(x, y, r, { 'stroke-width': 2.4 }),
});

type Style = 'short' | 'bun' | 'long' | 'curly';
/** Hair seen from the front round a head of radius r. */
function hairOf(x: number, y: number, r: number, style: Style) {
  const k = r / 13;
  const X = (v: number) => x + v * k; const Y = (v: number) => y + v * k;
  const cap = style === 'curly'
    ? d`M${X(-14)} ${Y(3)} C${X(-19)} ${Y(-1)} ${X(-18)} ${Y(-10)} ${X(-12)} ${Y(-12)} C${X(-12)} ${Y(-19)} ${X(-4)} ${Y(-22)} ${X(1)} ${Y(-18)} C${X(6)} ${Y(-22)} ${X(14)} ${Y(-19)} ${X(13)} ${Y(-12)} C${X(18)} ${Y(-10)} ${X(19)} ${Y(-1)} ${X(14)} ${Y(3)} C${X(12)} ${Y(-4)} ${X(7)} ${Y(-9)} ${X(1)} ${Y(-9)} C${X(-5)} ${Y(-9)} ${X(-11)} ${Y(-4)} ${X(-14)} ${Y(3)} Z`
    : d`M${X(-13.6)} ${Y(1)} C${X(-15)} ${Y(-12)} ${X(-6)} ${Y(-17.5)} ${X(1)} ${Y(-16.8)} C${X(10)} ${Y(-16)} ${X(15)} ${Y(-10)} ${X(13.6)} ${Y(1)} C${X(12)} ${Y(-5)} ${X(8)} ${Y(-9.5)} ${X(3)} ${Y(-10)} C${X(1)} ${Y(-6)} ${X(-4)} ${Y(-5)} ${X(-8)} ${Y(-6)} C${X(-11)} ${Y(-5)} ${X(-13)} ${Y(-2)} ${X(-13.6)} ${Y(1)} Z`;
  const behind = style === 'long'
    ? d`M${X(-13)} ${Y(-5)} C${X(-18)} ${Y(6)} ${X(-15)} ${Y(16)} ${X(-19)} ${Y(22)} C${X(-8)} ${Y(26)} ${X(8)} ${Y(26)} ${X(19)} ${Y(22)} C${X(15)} ${Y(16)} ${X(18)} ${Y(6)} ${X(13)} ${Y(-5)} Z`
    : style === 'bun' ? d`M${X(-7)} ${Y(-14)} C${X(-12)} ${Y(-28)} ${X(12)} ${Y(-28)} ${X(7)} ${Y(-14)} Z` : '';
  return { cap, behind };
}
/** A big head and shoulders, running off the lower edge. */
function bust(x: number, hy: number, skin: string, style: Style, hp: string, top: string, r = 22, half = 38, bottom = 194) {
  const n0 = hy + r - 3; const s = hy + r + 8;
  const torso = d`M${x - 8} ${s - 1} C${x - 4} ${s + 4} ${x + 4} ${s + 4} ${x + 8} ${s - 1} C${x + half * 0.7} ${s} ${x + half} ${s + 8} ${x + half} ${s + 26} L${x + half - 2} ${bottom} L${x - half + 2} ${bottom} L${x - half} ${s + 26} C${x - half} ${s + 8} ${x - half * 0.7} ${s} ${x - 8} ${s - 1} Z`;
  const hair = hairOf(x, hy, r, style);
  const neck = d`M${x - 8} ${n0} L${x + 8} ${n0} L${x + 8} ${s} C${x + 4} ${s + 5} ${x - 4} ${s + 5} ${x - 8} ${s} Z`;
  return {
    s,
    back: (hair.behind ? paper(hair.behind) : '') + path(torso, { fill: 'paper', stroke: 'none' }),
    fill: (hair.behind ? path(hair.behind, { fill: hp }) : '') + (top ? path(torso, { fill: top }) : '')
      + path(neck, { fill: skin }) + circle(x, hy, r, { fill: skin }) + path(hair.cap, { fill: hp }),
    front: path(torso) + path(d`M${x - 8} ${n0} V${s} M${x + 8} ${n0} V${s}`) + circle(x, hy, r) + path(hair.cap),
  };
}

// ====================================================================================
// Talking and calling.

{
  // Talking: one person doing all of it, mouth open and a palm held out to explain,
  // with one big speech bubble full of lines. Nobody answers.
  const k = (q: Pt): Pt => [8 + (q[0] - 8) * 0.86, 194 + (q[1] - 194) * 0.86];
  const HEAD = mapPath('M70 30 C96 30 112 50 112 70 L122 88 C124 92 120 94 114 94 L113 101 C110 103 104 104 98 105 C103 108 108 112 112 116 C112 124 106 130 96 128 L86 126 L88 142 L50 146 L48 118 C34 108 26 92 26 76 C26 50 46 30 70 30 Z', k);
  const HAIR = mapPath('M26 82 C18 50 40 24 70 24 C96 24 112 38 113 62 C98 62 86 56 76 46 C72 62 62 68 54 70 C60 84 56 96 48 104 C38 102 30 94 26 82 Z', k);
  const BODY = mapPath('M50 134 C26 138 10 158 8 194 H110 C108 164 100 144 86 136 C76 148 60 148 50 134 Z', k);
  const BUBBLE = 'M130 14 H216 C226 14 232 20 232 30 V92 C232 102 226 108 216 108 H152 L112 118 L130 96 C122 94 118 88 118 80 V30 C118 20 122 14 130 14 Z';
  const ARM = 'M62 160 L90 174 L132 146 L142 162 L98 188 C92 191 86 190 80 186 L52 176 Z';
  const HAND = 'M132 146 C142 138 156 140 170 142 L186 134 C198 130 202 140 196 148 C188 158 170 168 156 168 C150 168 146 166 142 162 Z';
  const THUMB = 'M144 143 C142 132 146 122 153 122 C160 124 156 136 157 143 Z';
  const wave = (y: number, x1: number) => {
    let w = d`M132 ${y}`;
    for (let x = 132; x < x1; x += 14) w += d` C${x + 4} ${y - 6} ${x + 10} ${y + 6} ${x + 14} ${y}`;
    return w;
  };
  draw('reden', picture(
    pen(paper(BODY), paper(HEAD)),
    pencil(path(BODY, { fill: P.sky }), path(HEAD, { fill: P.skin2 }), path(HAIR, { fill: P.brown })),
    pen(path(BODY), path(HEAD), path(HAIR), paper(BUBBLE), thin(`${wave(34, 210)} ${wave(52, 214)} ${wave(70, 206)} ${wave(88, 176)}`, 2.4), paper(ARM), paper(THUMB), paper(HAND)),
    pencil(path(ARM, { fill: P.sky }), path(THUMB, { fill: P.skin2 }), path(HAND, { fill: P.skin2 })),
    pen(path(ARM), path(THUMB), path(HAND), thin('M170 150 L194 141 M168 158 L188 151', 1.8)),
  ));
}

{
  // Calling out: a big head in profile, mouth open, a flat hand raised beside it to
  // carry the voice, the shout going out in widening arcs.
  const HEAD = 'M70 30 C96 30 112 50 112 70 L122 88 C124 92 120 94 114 94 L113 101 C110 103 104 104 98 105 C103 108 108 112 112 116 C112 124 106 130 96 128 L86 126 L88 142 L50 146 L48 118 C34 108 26 92 26 76 C26 50 46 30 70 30 Z';
  const HAIR = 'M26 82 C18 50 40 24 70 24 C96 24 112 38 113 62 C98 62 86 56 76 46 C72 62 62 68 54 70 C60 84 56 96 48 104 C38 102 30 94 26 82 Z';
  const BODY = 'M50 134 C26 138 10 158 8 194 H110 C108 164 100 144 86 136 C76 148 60 148 50 134 Z';
  const HAND = 'M120 148 C118 138 122 128 130 120 C132 108 142 88 154 76 C160 70 170 74 168 84 C166 104 160 126 152 140 C148 150 146 154 144 160 L124 156 Z';
  const THUMB = 'M128 126 C120 122 118 112 122 108 C128 104 134 112 138 118 Z';
  const ARM = 'M122 152 L148 158 L128 180 C118 188 100 188 92 180 L100 166 C106 172 112 172 116 164 Z';
  draw('rufen', picture(
    pen(paper(BODY), paper(HEAD)),
    pencil(path(BODY, { fill: P.coral }), path(HEAD, { fill: P.skin3 }), path(HAIR, { fill: P.brown })),
    pen(path(BODY), path(HEAD), path(HAIR), paper(ARM), paper(THUMB), paper(HAND)),
    pencil(path(ARM, { fill: P.coral }), path(THUMB, { fill: P.skin3 }), path(HAND, { fill: P.skin3 })),
    pen(path(ARM), path(THUMB), path(HAND), thin('M150 88 C146 104 142 116 138 128 M160 90 C158 106 154 120 148 132', 1.8),
      path('M182 82 C192 96 192 116 182 130 M198 68 C213 90 213 122 198 144 M214 54 C233 84 233 128 214 158', { 'stroke-width': 3 })),
  ));
}

{
  // Arguing: the two of them shaking fists at each other under jagged bubbles with
  // angry knots in them.
  const a = bust(60, 112, P.skin3, 'curly', P.brown, P.coral, 22, 34);
  const b = bust(180, 112, P.skin3, 'bun', P.brown, '', 22, 34);
  const J1 = 'M14 34 L32 34 L30 14 L48 28 L60 10 L70 30 L92 16 L90 36 L112 36 L96 50 L112 66 L88 62 L90 82 L68 66 L52 76 L46 62 L20 70 L30 52 Z';
  const J2 = 'M226 34 L208 34 L210 14 L192 28 L180 10 L170 30 L148 16 L150 36 L128 36 L144 50 L128 66 L152 62 L150 82 L172 66 L188 76 L194 62 L220 70 L210 52 Z';
  const AL = 'M78 148 L90 162 L96 132 L110 134 L104 184 C98 192 90 192 84 186 L68 168 Z';
  const AR = 'M162 148 L150 162 L144 132 L130 134 L136 184 C142 192 150 192 156 186 L172 168 Z';
  const h1 = dot(103, 126, 11, P.skin3); const h2 = dot(137, 126, 11, P.skin3);
  draw('sich streiten', picture(
    pen(a.back, b.back), pencil(a.fill, b.fill),
    pen(a.front, b.front, paper(J1), paper(J2),
      thin('M42 44 C54 32 76 34 74 46 C72 58 46 56 50 44 C56 34 80 48 68 54 C56 60 46 40 62 38 C74 38 80 52 66 50', 2.2),
      thin('M164 44 C176 32 198 34 196 46 C194 58 168 56 172 44 C178 34 202 48 190 54 C178 60 168 40 184 38 C196 38 202 52 188 50', 2.2),
      paper(AL), paper(AR)),
    pencil(path(AL, { fill: P.coral }), h1.fill, h2.fill),
    pen(path(AL), path(AR), h1.mask, h2.mask),
    pencil(h1.fill, h2.fill),
    pen(h1.ink, h2.ink, thin('M97 124 C101 120 107 120 110 125 M143 124 C139 120 133 120 130 125', 1.6),
      path('M123 72 L115 92 L126 98 L117 118', { 'stroke-width': 3.2 })),
  ));
}

// ====================================================================================
// Hurrying, hiding, stopping.

{
  // Hurrying: at a run, eyes on the wristwatch, the briefcase swung out behind and
  // papers flying out of it.
  const who = { skin: P.skin2, hair: 'short' as const, hairPencil: P.brown, top: P.sky };
  const f = figure({
    head: [146, 42], neck: [136, 58], hip: [112, 110],
    farArm: [[132, 66], [104, 66], [74, 82]], nearArm: [[134, 66], [146, 98], [178, 82]],
    farLeg: [[110, 110], [86, 138], [50, 130]], nearLeg: [[116, 110], [152, 130], [144, 168]],
  }, who);
  const BAG = 'M50 94 L96 90 L100 124 L54 128 Z';
  const P1 = 'M18 48 L38 42 L44 64 L24 70 Z';
  const P2 = 'M46 22 L66 26 L60 48 L42 42 Z';
  const STRAP = mapPath('M171 62 H185 L184 78 H172 Z M172 92 H184 L185 108 H171 Z', turn([178, 85], 8));
  draw('sich beeilen', picture(
    ...layers3(f),
    pen(paper(BAG), path('M66 93 C64 80 84 78 86 92'), paper(P1), paper(P2), thin('M25 53 L36 50 M27 60 L38 57 M49 31 L60 33 M47 37 L56 39')),
    pencil(path(BAG, { fill: P.brown })),
    pen(path(BAG), thin('M51 106 L98 102', 1.8), paper(STRAP), circle(178, 85, 17, { fill: 'paper' })),
    pencil(path(STRAP, { fill: P.brown }), circle(178, 85, 17, { fill: P.brown })),
    pen(path(STRAP), circle(178, 85, 17), circle(178, 85, 12, { fill: 'paper' }), path('M178 77 V85 L184 88', { 'stroke-width': 2.4 }),
      ground(30, 196), path('M24 100 H8 M30 138 H10 M38 154 H16', { 'stroke-width': 2.2 })),
  ));
}

{
  // Hiding: a child peeping round a thick tree trunk, fingers curled on the bark, one
  // shoe showing.
  const hx = 152; const hy = 98;
  const hair = hairOf(hx, hy, 27, 'curly');
  const TRUNK = 'M62 176 C76 150 80 100 72 30 H142 C136 100 140 150 156 176 Z';
  const CROWN = 'M20 48 C8 32 22 12 46 16 C56 7 84 7 96 16 C112 7 140 8 150 20 C174 12 204 20 198 42 C200 52 180 60 168 52 C154 64 132 60 124 48 C112 60 88 60 80 48 C66 64 32 64 20 48 Z';
  const BODY = 'M132 122 C158 118 182 128 184 148 L178 160 L136 160 Z';
  const fingers = [124, 135, 146].map((y) => roundRect(130, y, 20, 9, 4.5));
  draw('verstecken', picture(
    pen(paper(BODY), limb('M158 158 L168 170', 5.5), paper('M164 168 C174 166 186 170 188 174 C188 178 184 177 178 177 H164 C160 177 160 169 164 168 Z'), circle(hx, hy, 27, { fill: 'paper' })),
    pencil(circle(hx, hy, 27, { fill: P.skin1 }), path(hair.cap, { fill: P.brown })),
    pen(path(BODY), circle(hx, hy, 27), path(hair.cap), paper(TRUNK)),
    pencil(path(TRUNK, { fill: P.brown })),
    pen(path(TRUNK), thin('M96 62 C92 90 100 110 96 130 M118 100 C122 120 116 140 124 160 M106 56 V72'), paper(CROWN), ...fingers.map((f) => paper(f))),
    pencil(path(CROWN, { fill: P.leaf }), path(fingers.join(' '), { fill: P.skin1 })),
    pen(path(CROWN), ...fingers.map((f) => path(f, { 'stroke-width': 2.2 })), ground(30, 212)),
  ));
}

{
  // Stopping: someone holds out a flat hand, and the car has braked right in front of
  // it, nose dipped, its skid marks still behind.
  const f = figure({
    head: [56, 52], neck: [54, 67], hip: [50, 114],
    farArm: [[52, 74], [46, 96], [50, 116]], nearArm: [[55, 74], [78, 80], [98, 76]],
    farLeg: [[48, 114], [36, 140], [28, 168]], nearLeg: [[52, 114], [64, 140], [70, 170]],
  }, { skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.coral });
  const HAND = mapPath('M88 144 C80 130 66 116 54 104 C46 94 56 84 66 90 L86 108 V48 C86 36 103 36 103 48 V96 H106 V30 C106 18 123 18 123 30 V96 H126 V38 C126 26 143 26 143 38 V100 H146 V58 C146 47 162 47 162 58 V118 C162 134 158 144 152 152 H94 Z',
    (q) => [97 + (q[0] - 86) * 0.33, 78 + (q[1] - 148) * 0.33]);
  const tip = turn([152, 160], -4);
  const CAR = mapPath('M128 160 V136 C128 128 134 126 144 124 L158 102 C160 98 164 96 170 96 H194 C200 96 204 100 206 106 L212 124 C218 126 220 130 220 136 V160 Z', tip);
  const WIN = mapPath('M153 124 L164 105 H178 V124 Z M185 105 H196 L202 124 H185 Z', tip);
  draw('stoppen', picture(
    ...layers3(f),
    pen(paper(HAND), paper(CAR)),
    pencil(path(HAND, { fill: P.skin2 }), path(CAR, { fill: P.brown })),
    pen(path(HAND), path(CAR), paper(WIN), circle(150, 162, 13, { fill: 'paper' }), circle(150, 162, 4), circle(201, 160, 13, { fill: 'paper' }), circle(201, 160, 4),
      path('M216 176 H234 M212 170 H224 M228 170 H234', { 'stroke-width': 4 }),
      thin('M224 156 C232 154 234 146 228 142', 2.2), ground(12, 210)),
  ));
}

// ====================================================================================
// Hands and the thing.

{
  // Breaking: two big fists snapping a branch, the jagged ends apart, splinters flying.
  const L = 'M20 116 L28 98 L104 62 L112 74 L104 76 L118 86 L106 90 L112 98 L36 132 Z';
  const R = 'M220 116 L212 98 L138 62 L130 76 L142 78 L124 90 L136 92 L130 98 L204 132 Z';
  const hand = (x: number, s: number) => {
    const X = (v: number) => x + v * s;
    return {
      sleeve: d`M${X(-18)} 126 L${X(-40)} 190 L${X(8)} 194 L${X(18)} 134 Z`,
      fist: d`M${X(-24)} 100 C${X(-22)} 84 ${X(8)} 76 ${X(22)} 88 C${X(32)} 100 ${X(30)} 126 ${X(18)} 136 C${X(2)} 146 ${X(-20)} 136 ${X(-24)} 122 Z`,
      lines: d`M${X(27)} 100 C${X(16)} 98 ${X(8)} 102 ${X(6)} 108 M${X(29)} 112 C${X(18)} 110 ${X(10)} 114 ${X(8)} 120 M${X(26)} 124 C${X(18)} 122 ${X(12)} 125 ${X(10)} 130 M${X(-18)} 96 C${X(-8)} 92 ${X(4)} 96 ${X(2)} 108`,
    };
  };
  const a = hand(56, 1); const b = hand(184, -1);
  draw('brechen', picture(
    pen(paper(L), paper(R)), pencil(path(L, { fill: P.brown }), path(R, { fill: P.brown })),
    pen(path(L), path(R), paper(a.sleeve), paper(b.sleeve), paper(a.fist), paper(b.fist)),
    pencil(path(a.sleeve, { fill: P.sky }), path(b.sleeve, { fill: P.sky }), path(a.fist, { fill: P.skin3 }), path(b.fist, { fill: P.skin3 })),
    pen(path(a.sleeve), path(b.sleeve), path(a.fist), path(b.fist), thin(a.lines, 1.8), thin(b.lines, 1.8),
      path('M118 52 L114 30 M134 54 L146 36 M104 52 L90 34 M118 112 L114 134 M132 110 L142 128', { 'stroke-width': 3 })),
  ));
}

{
  // Picking up: crouched down, the fingers closing on the cuff of a dropped glove, a
  // short dashed curve showing its way up off the ground.
  const f = figure({
    head: [128, 66], neck: [115, 78], hip: [72, 124],
    farArm: [[112, 86], [128, 116], [148, 138]], nearArm: [[110, 86], [118, 120], [142, 140]],
    farLeg: [[70, 124], [112, 128], [94, 170]], nearLeg: [[74, 124], [104, 152], [56, 168]],
  }, { skin: P.skin3, hair: 'bun', hairPencil: P.brown, top: P.sky });
  const GLOVE = mapPath('M142 136 H158 L160 150 C168 146 176 150 172 156 L164 162 V172 C164 177 158 177 157 172 L156 166 V174 C156 179 149 179 149 174 V166 L147 172 C146 177 140 176 140 171 L141 150 Z', turn([150, 140], -14));
  draw('aufheben', picture(
    ...layers3(f),
    pen(paper(GLOVE)),
    pencil(path(GLOVE, { fill: P.brown })),
    pen(path(GLOVE), thin(mapPath('M142 144 H159', turn([150, 140], -14)), 2),
      circle(146, 138, 5, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M196 170 C198 162 197 156 194 150 M190 142 C186 137 182 134 176 132 M180 126 L174 132 L181 137', { 'stroke-width': 2.4 }),
      ground(34, 204)),
    pencil(circle(146, 138, 5, { fill: P.skin3 })),
    pen(circle(146, 138, 5, { 'stroke-width': 2.2 })),
  ));
}

{
  // Rolling: a striped ball tumbling down a slope, lines of its speed behind it and a
  // curved arrow turning with it.
  const SLOPE = 'M12 62 L228 164 L228 176 L12 176 Z';
  const cx = 148; const cy = 89; const r = 36;
  const t = turn([cx, cy], 35);
  const BAND = mapPath(d`M${cx - r} ${cy} C${cx - r * 0.4} ${cy + 18} ${cx + r * 0.4} ${cy + 18} ${cx + r} ${cy} M${cx - r} ${cy} C${cx - r * 0.4} ${cy - 18} ${cx + r * 0.4} ${cy - 18} ${cx + r} ${cy}`, t);
  draw('rollen', picture(
    pencil(path(SLOPE, { fill: P.graphite })),
    pen(path('M12 62 L228 164'), circle(cx, cy, r, { fill: 'paper' })),
    pencil(circle(cx, cy, r, { fill: P.coral })),
    pen(circle(cx, cy, r), thin(BAND, 2.2),
      path(d`M${cx - 4} ${cy - r - 15}` + arc(cx, cy, r + 15, r + 15, 265, 372), { 'stroke-width': 4 }),
      path('M188 89 L199 103 L209 89', { 'stroke-width': 4 }),
      path('M52 36 L90 54 M36 52 L90 78 M70 24 L102 39', { 'stroke-width': 2.6 })),
  ));
}

// ====================================================================================
// More hands.

/** A sleeve coming in from a side edge to a fist at (x, y); s = 1 from the left. */
function reach(x: number, y: number, s: 1 | -1, skin: string) {
  const X = (v: number) => x + v * s;
  const sleeve = d`M${X(-58)} ${y + 14} L${X(-18)} ${y + 4} L${X(-14)} ${y + 34} L${X(-54)} ${y + 50} Z`;
  const hand = d`M${X(-18)} ${y + 6} C${X(-6)} ${y - 2} ${X(4)} ${y + 4} ${X(20)} ${y + 8} C${X(30)} ${y + 10} ${X(30)} ${y + 20} ${X(22)} ${y + 24} C${X(10)} ${y + 34} ${X(-4)} ${y + 36} ${X(-15)} ${y + 32} Z`;
  return { sleeve, hand, lines: d`M${X(4)} ${y + 14} C${X(10)} ${y + 16} ${X(18)} ${y + 18} ${X(26)} ${y + 17} M${X(2)} ${y + 23} C${X(8)} ${y + 26} ${X(14)} ${y + 27} ${X(20)} ${y + 25}`, skin };
}

{
  // Swapping: an apple held out from one side, a pretzel from the other, two arrows
  // carrying each across.
  const a = reach(64, 126, 1, P.skin1); const b = reach(176, 126, -1, P.skin3);
  const APPLE = 'M64 90 C72 82 90 86 90 104 C90 122 80 136 72 136 C68 136 66 133 62 133 C58 133 56 136 52 136 C44 136 36 122 36 104 C36 86 54 82 64 90 Z';
  const PRETZEL = 'M176 130 C158 128 146 116 146 104 C146 92 154 86 162 88 C172 90 176 100 176 108 C176 100 180 90 190 88 C198 86 208 92 208 104 C208 116 194 128 176 130 Z';
  const HOLE1 = 'M160 96 C155 96 154 102 157 108 C160 112 165 114 170 112 C170 104 167 96 160 96 Z';
  const HOLE2 = 'M193 96 C198 96 199 102 196 108 C193 112 188 114 183 112 C183 104 186 96 193 96 Z';
  draw('tauschen', picture(
    pen(paper(APPLE), paper(PRETZEL)),
    pencil(path(APPLE, { fill: P.coral }), path(PRETZEL, { fill: P.brown })),
    pen(path(APPLE), thin('M63 90 C62 82 64 76 70 72', 2.6), path(PRETZEL), paper(HOLE1), paper(HOLE2), thin('M162 126 L176 112 M190 126 L176 112', 2.2),
      paper(a.sleeve), paper(b.sleeve), paper(a.hand), paper(b.hand)),
    pencil(path(a.hand, { fill: a.skin }), path(b.hand, { fill: a.skin })),
    pen(path(a.sleeve), path(b.sleeve), path(a.hand), path(b.hand), thin(a.lines, 1.8), thin(b.lines, 1.8),
      path('M76 60 C100 30 140 30 162 56', { 'stroke-width': 5 }), path('M148 56 L164 58 L164 42', { 'stroke-width': 5 }),
      path('M164 168 C140 192 100 192 78 172', { 'stroke-width': 5 }), path('M92 172 L76 170 L76 186', { 'stroke-width': 5 })),
  ));
}

{
  // Watering: a hand tips a big can and the water showers on the flowers in their pots.
  const t = turn([92, 74], 24);
  const CAN = mapPath('M52 48 H128 L134 108 H48 Z', t);
  const SPOUT = mapPath('M128 82 L174 54 L180 66 L132 100 Z', t);
  const ROSE = mapPath('M172 48 L190 56 L184 74 L174 68 Z', t);
  const HANDLE = mapPath('M54 52 C40 22 100 14 112 48', t);
  const INNER = mapPath('M66 49 C62 36 92 30 100 48', t);
  const SLEEVE = 'M8 10 L52 16 L48 44 L8 46 Z';
  const HAND = 'M50 18 C60 12 74 14 84 20 C92 26 90 38 80 40 C70 42 58 42 48 40 Z';
  const POT = (x: number) => d`M${x - 18} 150 H${x + 18} L${x + 13} 174 H${x - 13} Z`;
  const flower = (x: number, y: number) => [0, 72, 144, 216, 288].map((a) => { const [px, py] = onEllipse(x, y, 8, 8, a - 90); return circle(px, py, 6, { fill: 'paper' }); }).join('');
  const petals = (x: number, y: number) => [0, 72, 144, 216, 288].map((a) => { const [px, py] = onEllipse(x, y, 8, 8, a - 90); return circle(px, py, 6, { fill: P.coral }); }).join('');
  draw('gießen', picture(
    pen(path(HANDLE, { 'stroke-width': 5 }), paper(CAN), paper(SPOUT), paper(ROSE)),
    pencil(path(CAN, { fill: P.sky }), path(SPOUT, { fill: P.sky }), path(ROSE, { fill: P.sky })),
    pen(path(CAN), path(SPOUT), path(ROSE), thin(INNER, 2.6), paper(SLEEVE), paper(HAND),
      paper(POT(170)), paper(POT(212)), thin('M170 150 V134 M212 150 V140', 2.6), flower(170, 130), flower(212, 136),
      drop(188, 90, 0.9, { fill: 'paper', 'stroke-width': 2 }), drop(176, 100, 0.9, { fill: 'paper', 'stroke-width': 2 }), drop(200, 104, 0.9, { fill: 'paper', 'stroke-width': 2 }), drop(188, 112, 0.9, { fill: 'paper', 'stroke-width': 2 })),
    pencil(path(HAND, { fill: P.skin2 }), path(`${POT(170)} ${POT(212)}`, { fill: P.skin2 }), petals(170, 130), petals(212, 136), circle(170, 130, 4, { fill: P.skin2 })),
    pen(path(SLEEVE), path(HAND), thin('M70 22 C76 26 78 32 76 40 M80 24 C85 28 86 32 85 37', 1.8), path(POT(170)), path(POT(212)), circle(170, 130, 4), circle(212, 136, 4), ground(150, 234)),
  ));
}

{
  // Vacuuming: bent into the push, both hands on the tube, the hose back to the little
  // canister on the floor, the crumbs whirling into the nozzle.
  const f = figure({
    head: [112, 40], neck: [104, 55], hip: [90, 106],
    farArm: [[102, 62], [116, 90], [145, 96]], nearArm: [[100, 64], [100, 94], [133, 84]],
    farLeg: [[88, 106], [76, 138], [62, 166]], nearLeg: [[94, 106], [118, 134], [116, 168]],
  }, { skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.coral });
  const HEAD = 'M172 160 C176 154 196 154 200 160 L210 174 H162 Z';
  const CAN = 'M12 158 C12 138 26 130 40 132 C54 134 62 146 62 164 L60 168 H16 Z';
  draw('saugen', picture(
    ...layers3(f),
    pen(path('M36 134 C32 96 60 60 82 74 C100 90 110 104 133 84', { 'stroke-width': 4 }), path('M124 75 L186 158', { 'stroke-width': 5 }), paper(HEAD), paper(CAN)),
    pencil(path(HEAD, { fill: P.brown }), path(CAN, { fill: P.brown })),
    pen(path(HEAD), path(CAN), circle(26, 168, 8, { fill: 'paper' }), circle(50, 168, 8, { fill: 'paper' }), thin('M22 148 C32 142 44 142 56 150', 1.8),
      circle(133, 84, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(145, 96, 4, { fill: 'paper', 'stroke-width': 2.2 }),
      thin('M234 160 C232 146 218 144 208 156 M230 138 C220 130 204 134 200 146', 2.2), circle(226, 170, 3), circle(217, 162, 2.2), circle(221, 130, 2.6), circle(193, 142, 2),
      ground(8, 232)),
  ));
}

{
  // In love: chin dreaming on both hands, elbows on the table, and hearts floating up.
  const x = 102; const hy = 88; const rr = 29;
  const hair = hairOf(x, hy, rr, 'long');
  const TORSO = `M${x - 10} 124 C${x - 32} 128 ${x - 46} 140 ${x - 48} 166 H${x + 48} C${x + 46} 140 ${x + 32} 128 ${x + 10} 124 Z`;
  const AL = `M${x - 46} 164 L${x - 24} 128 L${x - 8} 137 L${x - 22} 168 Z`;
  const AR = `M${x + 46} 164 L${x + 24} 128 L${x + 8} 137 L${x + 22} 168 Z`;
  const HL = `M${x - 24} 130 C${x - 30} 120 ${x - 30} 110 ${x - 24} 108 C${x - 18} 110 ${x - 14} 116 ${x - 4} 118 C${x + 2} 122 ${x} 132 ${x - 8} 138 Z`;
  const HR = `M${x + 24} 130 C${x + 30} 120 ${x + 30} 110 ${x + 24} 108 C${x + 18} 110 ${x + 14} 116 ${x + 4} 118 C${x - 2} 122 ${x} 132 ${x + 8} 138 Z`;
  const TABLE = 'M28 166 H184 V177 H28 Z';
  const heart = (cx: number, cy: number, k: number) => d`M${cx} ${cy + 16 * k} C${cx - 26 * k} ${cy} ${cx - 20 * k} ${cy - 20 * k} ${cx - 8 * k} ${cy - 17 * k} C${cx - 3 * k} ${cy - 16 * k} ${cx} ${cy - 11 * k} ${cx} ${cy - 8 * k} C${cx} ${cy - 11 * k} ${cx + 3 * k} ${cy - 16 * k} ${cx + 8 * k} ${cy - 17 * k} C${cx + 20 * k} ${cy - 20 * k} ${cx + 26 * k} ${cy} ${cx} ${cy + 16 * k} Z`;
  const hearts = [heart(188, 70, 1.6), heart(38, 56, 1.1), heart(166, 24, 0.75)].join(' ');
  draw('verliebt', picture(
    pen(paper(hair.behind), paper(TORSO)),
    pencil(path(hair.behind, { fill: P.brown }), path(TORSO, { fill: P.coral }), circle(x, hy, rr, { fill: P.skin1 }), path(hair.cap, { fill: P.brown })),
    pen(path(hair.behind), path(TORSO), circle(x, hy, rr), path(hair.cap), paper(AL), paper(AR), paper(HL), paper(HR), paper(hearts)),
    pencil(path(`${AL} ${AR}`, { fill: P.coral }), path(`${HL} ${HR}`, { fill: P.skin1 }), path(hearts, { fill: P.coral })),
    pen(path(AL), path(AR), path(HL), path(HR), paper(TABLE), path(hearts)),
  ));
}

{
  // Romantic: dinner for two by candlelight, two wine glasses touching, a rose, the
  // moon.
  const CLOTH = 'M28 132 H212 L220 180 C206 186 196 176 180 182 C164 188 150 176 134 182 C118 188 104 176 88 182 C72 188 58 176 42 182 C34 184 26 182 20 180 Z';
  const GL = (x: number, s: number) => { const t = turn([x, 130], s * 9); return { bowl: mapPath(d`M${x - 16} 70 H${x + 16} C${x + 17} 90 ${x + 9} 100 ${x} 100 C${x - 9} 100 ${x - 17} 90 ${x - 16} 70 Z`, t), wine: mapPath(d`M${x - 15.5} 82 H${x + 15.5} C${x + 13} 94 ${x + 8} 100 ${x} 100 C${x - 8} 100 ${x - 13} 94 ${x - 15.5} 82 Z`, t), stem: mapPath(d`M${x} 100 V130 M${x - 12} 132 H${x + 12}`, t) }; };
  const L = GL(62, 1); const R = GL(120, -1);
  const CANDLE = 'M160 78 H176 V132 H160 Z';
  const FLAME = 'M168 40 C178 54 180 68 168 72 C156 68 158 54 168 40 Z';
  const HEART = 'M91 52 C68 38 72 20 84 22 C88 23 91 27 91 31 C91 27 94 23 98 22 C110 20 114 38 91 52 Z';
  const MOON = 'M214 18 C194 20 190 46 206 54 C214 58 224 56 228 50 C210 50 200 32 214 18 Z';
  draw('romantisch', picture(
    pen(paper(CLOTH), paper(L.bowl), paper(R.bowl), paper(CANDLE), paper(FLAME), paper(MOON)),
    pencil(path(CLOTH, { fill: P.coral }), path(`${L.wine} ${R.wine}`, { fill: P.brick }), path(`${FLAME} ${MOON}`, { fill: P.ochre })),
    pencil(path(HEART, { fill: P.coral })),
    pen(path(CLOTH), path(L.bowl), path(R.bowl), path(`${L.stem} ${R.stem}`), thin(`${L.wine} ${R.wine}`, 1.6), path(CANDLE), path(FLAME), thin('M168 72 V78', 2.2), path(MOON),
      path('M152 132 H184', { 'stroke-width': 4 }), thin('M192 46 L198 52 M140 56 L150 60 M186 60 L196 56', 1.8), path(HEART)),
  ));
}

{
  // A stroll: out with the dog along the park path, unhurried, past a tree.
  const f = figure({
    head: [100, 54], neck: [98, 69], hip: [98, 116],
    farArm: [[96, 76], [82, 96], [86, 114]], nearArm: [[100, 76], [114, 96], [130, 104]],
    farLeg: [[96, 116], [86, 142], [76, 168]], nearLeg: [[100, 116], [110, 142], [118, 170]],
  }, { skin: P.skin3, hair: 'bun', hairPencil: P.brown, top: P.leaf, garment: 'coat' });
  const DOG = 'M166 146 C176 142 190 144 198 140 C198 130 204 124 212 124 C220 124 224 130 226 136 L232 138 C234 144 230 148 222 148 L214 148 C214 156 210 162 206 164 L206 174 H198 L198 162 L180 162 L178 174 H170 L170 160 C162 156 162 150 166 146 Z';
  const CROWN = 'M10 72 C4 58 8 44 20 44 C20 26 44 20 52 34 C66 30 74 46 66 58 C72 74 58 86 46 78 C36 88 20 86 18 76 C14 78 10 76 10 72 Z';
  draw('der Spaziergang', picture(
    pencil(path(CROWN, { fill: P.leaf }), path('M34 82 L36 176 H46 L44 82 Z', { fill: P.brown })),
    pen(path(CROWN), path('M35 84 L36 176 M45 83 L46 176')),
    ...layers3(f),
    pen(thin('M130 104 C150 110 180 128 200 142', 2.2), paper(DOG)),
    pencil(path(DOG, { fill: P.brown })),
    pen(path(DOG), thin('M208 126 C202 130 200 140 204 146 M166 146 C156 140 156 132 160 128', 2.6), circle(218, 134, 1.8, { 'stroke-width': 1.8 }), ground(12, 232)),
  ));
}

{
  // The lost property office: a shelf of things left behind, each with its tag tied
  // on, and the counter with a bunch of keys and a glove waiting on it.
  const UMB = 'M16 68 C18 20 82 20 84 68 C72 60 66 60 50 68 C34 60 28 60 16 68 Z';
  const HAT = 'M100 66 C100 34 142 34 142 66 L156 68 V76 H86 V68 Z';
  const HEADT = 'M172 40 C166 28 182 22 186 32 C192 30 200 30 204 32 C208 22 224 28 218 40 C224 52 212 62 195 62 C178 62 166 52 172 40 Z';
  const BODYT = 'M180 58 C170 62 160 70 164 76 C168 80 174 74 178 72 L176 86 C168 88 168 94 176 94 H214 C222 94 222 88 214 86 L212 72 C216 74 222 80 226 76 C230 70 220 62 210 58 C202 64 188 64 180 58 Z';
  const MITT = 'M160 132 V104 C160 90 188 90 188 104 V114 C196 104 208 112 200 122 L188 132 Z';
  const TAG = (x: number, y: number) => d`M${x - 7} ${y + 6} L${x} ${y} L${x + 7} ${y + 6} V${y + 22} H${x - 7} Z`;
  const COUNTER = 'M24 140 H216 V188 H24 Z';
  draw('das Fundbüro', picture(
    pen(path('M10 96 H230', { 'stroke-width': 4 }), paper(UMB), paper(HAT), paper(BODYT), paper(HEADT)),
    pencil(path(UMB, { fill: P.sky }), path(HAT, { fill: P.camel }), path(`${HEADT} ${BODYT}`, { fill: P.camel })),
    pen(path(UMB), path('M50 68 V90 C50 96 40 96 40 90 M50 30 V24', { 'stroke-width': 3 }), path(HAT), thin('M100 62 H142', 1.8), path(BODYT), path(HEADT), circle(188, 42, 1.8), circle(202, 42, 1.8), thin('M190 51 C194 54 198 54 200 51'),
      circle(36, 124, 13, { 'stroke-width': 4 }), circle(36, 124, 4), path('M49 124 H96 M82 124 V136 M93 124 V134', { 'stroke-width': 4.5 }), paper(MITT), thin('M70 68 C78 76 82 78 84 80 M140 70 C146 74 148 78 148 80 M36 111 C60 100 96 104 110 114'),
      paper(TAG(84, 78)), paper(TAG(148, 78)), paper(TAG(110, 114)), paper(COUNTER)),
    pencil(path(COUNTER, { fill: P.camel }), path(`${TAG(84, 78)} ${TAG(148, 78)} ${TAG(110, 114)} ${MITT}`, { fill: P.coral })),
    pen(path(COUNTER), path(MITT), thin('M160 124 H190', 1.8), circle(84, 87, 1.8), circle(148, 87, 1.8), circle(110, 123, 1.8), path('M16 140 H224', { 'stroke-width': 4 }), thin('M40 154 H200', 1.6)),
  ));
}

// ====================================================================================
// The direction words: the thing stands still and one bold pencil arrow talks.

/** A fat arrow along the straight line a to b, its head at b. */
function arrow(a: Pt, b: Pt, w = 14, head = 30, span = 36): string {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const u: Pt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const v: Pt = [-u[1], u[0]];
  const p = (t: number, s: number) => d`${b[0] - u[0] * t + v[0] * s} ${b[1] - u[1] * t + v[1] * s}`;
  return `M${p(l, w / 2)} L${p(head, w / 2)} L${p(head, span / 2)} L${p(0, 0)} L${p(head, -span / 2)} L${p(head, -w / 2)} L${p(l, -w / 2)} Z`;
}
/** A house seen from the front, its ground floor x..x+56. */
const house = (x: number) => ({
  wall: d`M${x} 92 H${x + 56} V160 H${x} Z`, roof: d`M${x - 6} 94 L${x + 28} 52 L${x + 62} 94 Z`,
  door: d`M${x + 20} 160 V126 H${x + 36} V160 Z`, windows: d`M${x + 8} 102 H${x + 20} V116 H${x + 8} Z M${x + 36} 102 H${x + 48} V116 H${x + 36} Z`,
});

{
  // Opposite: two houses face each other across the road, one arrow with a head at
  // each end between them.
  const a = house(14); const b = house(170);
  const ROAD = 'M106 62 H134 L164 188 H76 Z';
  const DBL = 'M76 132 L96 114 V125 H144 V114 L164 132 L144 150 V139 H96 V150 Z';
  draw('gegenüber', picture(
    pencil(path(ROAD, { fill: P.graphite })),
    pen(path('M106 62 L76 188 M134 62 L164 188'), path('M120 70 V82 M120 92 V106 M120 158 V178', { 'stroke-width': 2.2 }), paper(`${a.wall} ${a.roof} ${b.wall} ${b.roof}`)),
    pencil(path(`${a.roof} ${b.roof}`, { fill: P.coral }), path(`${a.door} ${b.door}`, { fill: P.ochre })),
    pen(path(a.wall), path(a.roof), path(a.door), thin(a.windows, 2.2), path(b.wall), path(b.roof), path(b.door), thin(b.windows, 2.2), path('M4 160 H82 M158 160 H236', { 'stroke-width': 1.8 }), paper(DBL)),
    pencil(path(DBL, { fill: P.coral })),
    pen(path(DBL)),
  ));
}

{
  // Along: a long fence going away, and the arrow running beside it from end to end.
  const posts = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 20 + i * 32; const y = 130 - i * 13; const h = 66 - i * 5; return d`M${x - 5} ${y} V${y - h} L${x} ${y - h - 8} L${x + 5} ${y - h} V${y} Z`; }).join(' ');
  const RAILS = 'M12 82 L222 26 L222 33 L12 92 Z M12 108 L222 47 L222 54 L12 118 Z';
  const ARW = arrow([22, 170], [222, 90], 18, 36, 46);
  draw('entlang', picture(
    pen(paper(RAILS), path(RAILS)),
    pen(paper(posts)), pencil(path(`${posts} ${RAILS}`, { fill: P.camel })), pen(path(posts)),
    pen(path('M12 133 L224 49', { 'stroke-width': 1.6 }), paper(ARW)),
    pencil(path(ARW, { fill: P.coral })),
    pen(path(ARW)),
  ));
}

{
  // Around: a house, and one arrow going round it, behind at the back and across in
  // front.
  const WALL = 'M86 84 H154 V152 H86 Z';
  const ROOF = 'M76 86 L120 36 L164 86 Z';
  const cx = 120; const cy = 128; const rx = 98; const ry = 44; const w = 8;
  const at = (a: number, k: number) => onEllipse(cx, cy, rx + k, ry + k, a);
  const from = (a: number, k: number) => { const q = at(a, k); return d`M${q[0]} ${q[1]}`; };
  const edge = (a0: number, a1: number, k: number) => from(a0, k) + arc(cx, cy, rx + k, ry + k, a0, a1);
  const band = (a0: number, a1: number) => { const q = at(a1, -w); return edge(a0, a1, w) + d` L${q[0]} ${q[1]}` + arc(cx, cy, rx - w, ry - w, a1, a0) + ' Z'; };
  const tip = at(184, 0); const o = at(148, 20); const i = at(148, -20);
  const HEAD = d`M${o[0]} ${o[1]} L${tip[0]} ${tip[1]} L${i[0]} ${i[1]} Z`;
  draw('um', picture(
    pencil(path(band(206, 362), { fill: P.coral })),
    pen(path(`${edge(206, 362, w)} ${edge(206, 362, -w)} M${at(206, w)[0].toFixed(1)} ${at(206, w)[1].toFixed(1)} L${at(206, -w)[0].toFixed(1)} ${at(206, -w)[1].toFixed(1)}`), paper(`${WALL} ${ROOF}`)),
    pencil(path(ROOF, { fill: P.brown }), path(WALL, { fill: P.ochre })),
    pen(path(WALL), path(ROOF), paper('M110 152 V120 H130 V152 Z'), thin('M92 96 H106 V110 H92 Z M134 96 H148 V110 H134 Z', 2.2), path(band(50, 130), { fill: 'paper', stroke: 'none' })),
    pencil(path(`${band(0, 148)} ${HEAD}`, { fill: P.coral })),
    pen(path(`${edge(0, 148, w)} ${edge(0, 148, -w)}`), paper(HEAD)),
    pencil(path(HEAD, { fill: P.coral })),
    pen(path(HEAD)),
  ));
}

/** A flight of five stairs rising to the right. */
const STAIRS = 'M26 176 V150 H62 V124 H98 V98 H134 V72 H170 V46 H214 V176 Z';

{
  // Up: the stairs, and the arrow climbing over them.
  const ARW = arrow([30, 112], [146, 26], 20, 38, 50);
  draw('rauf', picture(
    pencil(path(STAIRS, { fill: P.camel })), pen(path(STAIRS), thin('M26 157 H62 M62 131 H98 M98 105 H134 M134 79 H170 M170 53 H214'), paper(ARW)),
    pencil(path(ARW, { fill: P.coral })), pen(path(ARW), ground(12, 228)),
  ));
}

{
  // Down: stairs falling to the right, and the arrow going down them.
  const DOWN = mapPath(STAIRS, (q) => [240 - q[0], q[1]]);
  const ARW = arrow([94, 26], [212, 114], 20, 38, 50);
  draw('runter', picture(
    pencil(path(DOWN, { fill: P.camel })), pen(path(DOWN), thin('M178 157 H214 M142 131 H178 M106 105 H142 M70 79 H106 M26 53 H70'), paper(ARW)),
    pencil(path(ARW, { fill: P.sky })), pen(path(ARW), ground(12, 228)),
  ));
}

// ====================================================================================
// Shapes and things.

{
  // A cross: two broad crayon strokes over each other.
  const X = 'M58 30 L120 76 L180 26 L202 52 L148 99 L200 150 L176 176 L121 124 L64 174 L40 148 L94 101 L40 56 Z';
  draw('das Kreuz', picture(
    pencil(path(X, { fill: P.leaf })),
    pen(path(X), thin('M62 48 L84 66 M156 132 L178 154 M172 46 L154 62', 1.6)),
  ));
}

{
  // A circle: one round line, the compass prick in its middle.
  const RING = circlePath(120, 100, 78) + ' ' + circlePath(120, 100, 64, true);
  draw('der Kreis', picture(
    pencil(path(RING, { fill: P.coral })),
    pen(circle(120, 100, 78), circle(120, 100, 64), circle(120, 100, 3.5), thin('M120 90 V95 M120 105 V110 M110 100 H115 M125 100 H130', 1.6)),
  ));
}

{
  // A ball of solid metal, a sphere: hatched round its shaded side, a bright spot, its
  // shadow under it.
  const cx = 120; const cy = 98; const R = 72;
  const hatch = [8, 18, 29, 41].map((k) => {
    const a = onEllipse(cx, cy, R - k * 0.55, R - k * 0.55, -12); const b = onEllipse(cx, cy, R - k * 0.55, R - k * 0.55, 112);
    return d`M${a[0]} ${a[1]} C${a[0] - k * 0.5} ${cy + 44 - k} ${cx + 44 - k} ${b[1] - k * 0.4} ${b[0]} ${b[1]}`;
  }).join(' ');
  draw('die Kugel', picture(
    pencil(shadow(128, 62, 174), circle(cx, cy, R, { fill: P.graphite })),
    pen(gleam(cx - 46, cy - 14, cx - 14, cy - 52, 12), circle(cx, cy, R), thin(hatch, 1.5)),
  ));
}

{
  // A roll of paper: the thick roll lying on its side, its cardboard core showing, the
  // sheet running off it along the floor.
  const BODY = 'M66 48 H170 C190 48 204 74 204 108 C204 142 190 168 170 168 H66 Z';
  const END = d`M${66 + 26} 108` + arc(66, 108, 26, 60, 0, 360) + ' Z';
  const SHEET = 'M140 168 H214 L232 182 H158 Z';
  const CORE = d`M${66 + 10} 108` + arc(66, 108, 10, 22, 0, 360) + ' Z';
  draw('die Rolle', picture(
    pen(paper(BODY), paper(SHEET)), pencil(path(BODY, { fill: P.camel }), path(SHEET, { fill: P.camel })),
    pen(path(BODY), path(SHEET), paper(END), thin(d`M66 ${108 - 44}` + arc(66, 108, 19, 44, 270, 630), 1.6), paper(CORE)),
    pencil(path(CORE, { fill: P.brown })),
    pen(path(END), path(CORE), thin('M100 66 H172 M108 86 H188', 1.6), path('M20 169 H140', { 'stroke-width': 1.6 })),
  ));
}

{
  // The alarm: a red warning light flashing on its box, the noise going out both ways.
  const DOME = 'M72 126 V88 C72 56 94 40 120 40 C146 40 168 56 168 88 V126 Z';
  const BASE = roundRect(56, 126, 128, 24, 7);
  const BOX = 'M74 150 H166 L172 176 H68 Z';
  draw('der Alarm', picture(
    pen(paper(DOME), paper(BASE), paper(BOX)),
    pencil(path(DOME, { fill: P.brick }), path(BASE, { fill: P.graphite }), path(BOX, { fill: P.graphite })),
    pen(path(DOME), path(BASE), path(BOX), gleam(90, 70, 86, 106, 7), thin('M106 124 C104 96 108 66 120 44 M136 124 C138 96 134 66 120 44', 1.8),
      path('M120 26 V10 M74 40 L62 27 M166 40 L178 27 M58 82 L40 78 M182 82 L200 78 M58 112 L42 118 M182 112 L198 118', { 'stroke-width': 4 }),
      path('M30 46 C16 66 16 110 30 132 M210 46 C224 66 224 110 210 132', { 'stroke-width': 3 })),
  ));
}

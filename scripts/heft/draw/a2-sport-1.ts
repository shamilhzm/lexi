// A2 sport 1: sports and their gear, the places for them, music and the fairground. A
// sport is its ball or gear in play; a kind of person stands and faces us with what
// everybody knows them by; a place is its fixed equipment, with the whole board to itself.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, roundRect, person, figure,
  smaller, at, circlePath, onEllipse, mapPath, turn, place, gleam, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const paper = (dd: string, w?: number) => path(dd, { fill: 'paper', 'stroke-width': w });
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const seq = (k: number) => Array.from({ length: k }, (_, i) => i);
/** A thing seen edge on (a post, a rail): ink all round, paper or a pencil inside. */
const bar = (x0: number, y0: number, x1: number, y1: number, w: number) => {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1; const ux = (-(y1 - y0) / l) * (w / 2); const uy = ((x1 - x0) / l) * (w / 2);
  return d`M${x0 + ux} ${y0 + uy} L${x1 + ux} ${y1 + uy} L${x1 - ux} ${y1 - uy} L${x0 - ux} ${y0 - uy} Z`;
};

// ====================================================================================
// Balls and gear.

{
  // The goal: white posts and crossbar, the net sagging back, the ball just in the
  // corner of it, grass.
  const FRAME = 'M26 170 V48 H214 V170 H204 V58 H36 V170 Z';
  const NET = seq(9).map((i) => d`M${36 + 18.7 * (i + 0.5)} 58 L${52 + 17 * i} 76 V150`).join(' ')
    + ' M36 58 L52 76 H188 L204 58 M36 170 L52 150 H188 L204 170 M36 84 L52 96 H188 L204 84 M36 112 L52 116 H188 L204 112 M36 140 L52 134 H188 L204 140';
  const GRASS = 'M8 160 C60 154 180 154 232 160 V188 C160 192 80 192 8 188 Z';
  const B: Pt = [164, 100];
  draw('das Tor', picture(
    pencil(path(GRASS, { fill: P.leaf })),
    pen(thin(NET, 1.3), thin('M8 160 C60 154 180 154 232 160', 1.8), circle(B[0], B[1], 20, { fill: 'paper' })),
    pencil(path('M164 92 L172 98 L169 107 H159 L156 98 Z M157 82 L164 80 L171 82 L164 86 Z M148 102 L152 112 L146 108 Z M180 103 L176 113 L182 108 Z', { fill: P.graphite })),
    pen(circle(B[0], B[1], 20), thin('M164 92 L172 98 L169 107 H159 L156 98 Z M164 92 V86 M172 98 L179 96 M169 107 L173 115 M159 107 L155 115 M156 98 L149 96'),
      thin('M132 88 H118 M136 102 H116 M134 116 H122', 2.2), paper(FRAME)),
  ));
}

{
  // Tennis: the racket, the ball in flight, the net across a clay court.
  const HC: Pt = [88, 76];
  const t = turn(HC, -32);
  const HEAD = mapPath(d`M88 26 C112 26 128 48 128 76 C128 104 112 126 88 126 C64 126 48 104 48 76 C48 48 64 26 88 26 Z`, t);
  const IN = mapPath(d`M88 35 C106 35 119 53 119 76 C119 99 106 117 88 117 C70 117 57 99 57 76 C57 53 70 35 88 35 Z`, t);
  const STR = mapPath('M68 44 V108 M78 37 V115 M88 35 V117 M98 37 V115 M108 44 V108 M64 52 H112 M58 64 H118 M57 76 H119 M58 88 H118 M64 100 H112', t);
  const THROAT = mapPath('M66 116 L84 144 H92 L110 116 C96 130 80 130 66 116 Z', t);
  const GRIP = mapPath('M81 144 H95 V184 C95 188 81 188 81 184 Z', t);
  const B: Pt = [178, 70];
  draw('das Tennis', picture(
    pencil(path('M8 164 C80 158 160 158 232 164 V190 H8 Z', { fill: P.brick })),
    pen(thin('M12 122 H228 M12 132 H228', 2.2), thin(seq(12).map((i) => d`M${18 + 19 * i} 132 V168`).join(' ') + ' M12 144 H228 M12 156 H228', 1.3), thin('M12 118 V172 M228 118 V172', 2.6),
      paper(HEAD), paper(THROAT), paper(GRIP)),
    pencil(path(HEAD + IN, { fill: P.sky }), path(THROAT, { fill: P.sky }), path(GRIP, { fill: P.brick }), circle(B[0], B[1], 24, { fill: P.ochre })),
    pen(path(HEAD), paper(IN), thin(STR, 1.3), path(THROAT), path(GRIP), thin(mapPath('M81 156 L95 150 M81 168 L95 162 M81 180 L95 174', t)),
      circle(B[0], B[1], 24), thin('M160 55 C174 62 176 82 166 89 M196 85 C182 78 180 58 190 51', 2.2), thin('M210 62 H224 M208 76 H228 M206 90 H216', 2.2)),
  ));
}

{
  // Basketball: the ball with its seams dropping into the hoop below the backboard.
  const BOARD = roundRect(40, 14, 160, 100, 6);
  const NET = 'M76 118 L92 168 H148 L164 118';
  const B: Pt = [120, 82]; const r = 40;
  draw('der Basketball', picture(
    pen(paper(BOARD)),
    pencil(path(BOARD + roundRect(48, 22, 144, 84, 4), { fill: P.sky })),
    pen(path(BOARD), path(roundRect(48, 22, 144, 84, 4), { 'stroke-width': 1.6 }), rect(84, 52, 72, 54), circle(B[0], B[1], r, { fill: 'paper' })),
    pencil(circle(B[0], B[1], r, { fill: P.brick })),
    pen(circle(B[0], B[1], r), thin('M80 82 H160 M120 42 V122 M92 54 C108 68 108 96 92 110 M148 54 C132 68 132 96 148 110', 2.2),
    ),
    pen(paper('M72 114 C72 130 168 130 168 114 L160 114 C160 122 80 122 80 114 Z'), thin('M72 114 C74 104 82 102 82 102 M168 114 C166 104 158 102 158 102', 3),
      thin(NET + ' M76 119 L112 168 M92 126 L130 168 M112 127 L148 168 M130 126 L156 144 M164 119 L128 168 M148 126 L110 168 M128 127 L92 168 M110 126 L84 144', 1.3), path('M92 168 H148', { 'stroke-width': 1.6 })),
  ));
}

{
  // Volleyball: the ball with its three swirls of panels, above the net on the sand.
  const C: Pt = [120, 62]; const r = 46;
  const P0 = (a: number, k: number): Pt => [C[0] + k * r * Math.cos((a * Math.PI) / 180), C[1] + k * r * Math.sin((a * Math.PI) / 180)];
  const q = (p: Pt) => `${Math.round(p[0] * 10) / 10} ${Math.round(p[1] * 10) / 10}`;
  const swirl = (a: number) => `M${q(C)} Q${q(P0(a + 5, 0.6))} ${q(P0(a + 52, 1))} M${q(P0(a + 18, 0.36))} Q${q(P0(a + 45, 0.66))} ${q(P0(a + 82, 1))} M${q(P0(a + 45, 0.56))} Q${q(P0(a + 74, 0.74))} ${q(P0(a + 106, 1))}`;
  const WEDGE = (a: number) => `M${q(C)} Q${q(P0(a + 5, 0.6))} ${q(P0(a + 52, 1))} Q${q(P0(a + 67, 1.14))} ${q(P0(a + 82, 1))} Q${q(P0(a + 45, 0.66))} ${q(P0(a + 18, 0.36))} Z`;
  draw('der Volleyball', picture(
    pencil(circle(C[0], C[1], r, { fill: P.ochre }), path([-90, 30, 150].map(WEDGE).join(' '), { fill: P.sky })),
    pen(circle(C[0], C[1], r), thin([-90, 30, 150].map(swirl).join(' '), 2.2)),
    pencil(path('M8 172 C60 166 180 166 232 172 V190 H8 Z', { fill: P.camel })),
    pen(rect(14, 118, 212, 10, { fill: 'paper' }), thin(seq(13).map((i) => d`M${14 + i * 17.7} 128 V156`).join(' ') + ' M14 142 H226 M14 156 H226', 1.3),
      thin('M14 108 V174 M226 108 V174', 3.5), thin('M8 172 C60 166 180 166 232 172', 1.8)),
  ));
}

{
  // The skis: a pair of long slim skis at full length, standing side by side in the
  // snow with their tips just bent, a binding on each, and a pole either side with its
  // round basket.
  const ski = (x: number) => d`M${x - 8} 172 V44 C${x - 8} 30 ${x - 4} 18 ${x + 7} 8 C${x + 9} 16 ${x + 8} 32 ${x + 8} 46 V172 Z`;
  const A = ski(100); const B = ski(132);
  const bind = (x: number) => roundRect(x - 11, 94, 22, 24, 4) + ' ' + roundRect(x - 9, 122, 18, 10, 3);
  const pole = (x0: number, x1: number) => path(d`M${x0} 56 L${x1} 180`, { 'stroke-width': 3.5 }) + path(roundRect(x0 - 5, 40, 10, 22, 4), { fill: 'paper' });
  const basket = (x: number) => ellipse(x, 158, 13, 5, { fill: 'paper' });
  const SNOW = 'M24 184 C46 166 74 168 92 170 C112 160 140 162 156 170 C180 164 204 168 218 184 Z';
  draw('der Ski', picture(
    pen(paper(A), paper(B)), pencil(path(A, { fill: P.coral }), path(B, { fill: P.coral })),
    pen(path(A), path(B), thin('M100 44 V84 M132 44 V84 M100 142 V164 M132 142 V164'), paper(bind(100)), paper(bind(132)),
      pole(58, 68), pole(174, 164), basket(67), basket(165)),
    pencil(path(bind(100), { fill: P.graphite }), path(bind(132), { fill: P.graphite }), path(roundRect(53, 40, 10, 22, 4) + ' ' + roundRect(169, 40, 10, 22, 4), { fill: P.graphite })),
    pen(paper(SNOW), thin('M30 42 V54 M24 48 H36 M206 76 V88 M200 82 H212 M200 20 V30 M195 25 H205', 1.8)),
  ));
}

{
  // The ski boot: the hard shell from the side, its tall cuff leaning forward, three
  // buckles, the flat sole with its lips at toe and heel.
  const SHELL = 'M62 36 C84 30 112 32 130 38 C128 62 128 80 136 96 C148 106 180 110 198 120 C212 128 214 144 210 154 H52 C46 130 48 112 56 96 C60 76 62 56 62 36 Z';
  const LINER = 'M68 36 C66 24 78 20 96 21 C114 22 126 26 124 37 C108 33 84 32 68 36 Z';
  const SOLE = 'M44 154 H220 C224 154 224 164 220 164 H204 L198 174 H166 L160 166 H104 L98 174 H62 L56 164 H44 C40 164 40 154 44 154 Z';
  const buckle = (x: number, y: number, w: number, deg: number) => {
    const t = turn([x, y], deg);
    return { s: mapPath(roundRect(x - w / 2, y - 5, w, 10, 3), t), l: mapPath(roundRect(x + w / 2 - 14, y - 8, 20, 9, 3), t) };
  };
  const B = [buckle(96, 56, 66, 6), buckle(96, 90, 72, 8), buckle(146, 124, 56, 30)];
  draw('der Skischuh', picture(
    pencil(path(LINER, { fill: P.graphite }), path(SHELL, { fill: P.coral }), path(SOLE, { fill: P.graphite })),
    pen(path(LINER), path(SHELL), path(SOLE), thin('M136 96 C112 112 90 118 52 118 M58 140 C100 134 160 138 210 144'),
      ...B.map((b) => paper(b.s, 2.2))),
    pencil(...B.map((b) => path(b.s, { fill: P.ochre }))),
    pen(...B.map((b) => paper(b.l, 2.2)), circle(108, 120, 6, { 'stroke-width': 2.2 })),
  ));
}

{
  // The sledge: the wooden sled with runners curling up at the front, a slatted seat
  // and a pulling rope, on the snow.
  const runner = (dx: number, dy: number) => d`M${38 + dx} ${158 + dy} H${170 + dx} C${204 + dx} ${158 + dy} ${218 + dx} ${130 + dy} ${204 + dx} ${110 + dy} C${196 + dx} ${99 + dy} ${180 + dx} ${104 + dy} ${182 + dx} ${117 + dy} L${190 + dx} ${115 + dy} C${190 + dx} ${110 + dy} ${196 + dx} ${110 + dy} ${199 + dx} ${116 + dy} C${208 + dx} ${132 + dy} ${194 + dx} ${148 + dy} ${170 + dx} ${148 + dy} H${38 + dx} C${32 + dx} ${148 + dy} ${32 + dx} ${158 + dy} ${38 + dx} ${158 + dy} Z`;
  const FAR = runner(8, -20); const NEAR = runner(-6, 8);
  const STRUT = (x: number) => bar(x, 118, x - 4, 160, 10);
  const slat = (x: number) => d`M${x} 92 L${x + 15} 92 L${x + 1} 122 L${x - 14} 122 Z`;
  const SLATS = [56, 78, 100, 122, 144].map(slat).join(' ');
  const RAIL = 'M36 120 H172 V130 H36 Z';
  draw('der Schlitten', picture(
    pencil(path('M10 172 C60 160 180 164 232 174 V190 H10 Z', { fill: P.sky })),
    pen(paper(FAR), paper(bar(64, 108, 60, 140, 8)), paper(bar(170, 108, 166, 140, 8))),
    pencil(path(FAR, { fill: P.camel })),
    pen(path(FAR), paper(SLATS)), pencil(path(SLATS, { fill: P.camel })),
    pen(path(SLATS), paper(STRUT(56)), paper(STRUT(150)), paper(RAIL), paper(NEAR)),
    pencil(path(STRUT(56) + STRUT(150) + RAIL, { fill: P.camel }), path(NEAR, { fill: P.camel })),
    pen(path(STRUT(56)), path(STRUT(150)), path(RAIL), path(NEAR), path('M201 106 C236 70 226 40 190 56 C168 66 170 90 166 94', { 'stroke-width': 3 })),
  ));
}

{
  // The sports bag: a long holdall with two handles and a zip, a towel hanging out,
  // a trainer and a ball beside it.
  const BAG = 'M34 108 C34 88 46 82 64 82 H170 C190 82 200 90 200 110 V150 C200 170 190 176 170 176 H64 C44 176 34 168 34 148 Z';
  const END = 'M64 82 C46 82 34 92 34 110 V148 C34 168 46 176 64 176 C82 176 90 164 90 148 V110 C90 92 80 82 64 82 Z';
  const HANDLES = 'M92 84 C92 34 146 34 146 84 L134 84 C134 50 104 50 104 84 Z';
  const TOWEL = 'M140 86 C140 76 152 74 166 74 C180 74 192 76 192 86 L196 142 H144 Z';
  draw('die Sporttasche', picture(
    pen(paper(HANDLES)), pencil(path(HANDLES, { fill: P.graphite })),
    pen(path(HANDLES), paper(BAG)),
    pencil(path(BAG, { fill: P.sky }), path('M96 122 H134 V158 H96 Z', { fill: P.graphite })),
    pen(path(BAG), path(END), thin('M92 96 H140'), thin(seq(6).map((i) => d`M${98 + i * 8} 93 V99`).join(' '), 1.3),
      circle(62, 129, 15, { 'stroke-width': 1.8 }), path(roundRect(96, 122, 38, 36, 8), { 'stroke-width': 1.8 }), thin('M112 82 V122 M126 82 V122', 1.8),
      paper(TOWEL), thin('M143 122 L194 122 M144 132 L195 132 M166 75 C170 90 168 108 170 118', 1.8),
      thin(seq(8).map((i) => d`M${147 + i * 6.6} 142 V150`).join(' '), 1.6)),
    pencil(path(TOWEL, { fill: P.coral })),
    pen(path(TOWEL), circle(214, 156, 20, { fill: 'paper' }), thin('M214 148 L222 154 L219 163 H209 L206 154 Z M214 148 V137 M222 154 L232 151 M219 163 L225 172 M209 163 L203 172 M206 154 L196 151'), ground(20, 236)),
  ));
}

// ====================================================================================
// Instruments.

/** The acoustic guitar, standing upright: body centred at (0, 0), headstock at the top,
 *  k times its size, turned by deg and laid at c. */
function guitar(c: Pt, deg: number, k = 1, body: string = P.camel, wood: string = P.brown) {
  const f = (dd: string) => mapPath(mapPath(dd, (p) => [p[0] * k, p[1] * k]), place(c, deg));
  const BODY = f('M0 -30 C16 -30 28 -22 28 -9 C28 1 20 5 21 11 C22 17 38 22 38 42 C38 62 20 72 0 72 C-20 72 -38 62 -38 42 C-38 22 -22 17 -21 11 C-20 5 -28 1 -28 -9 C-28 -22 -16 -30 0 -30 Z');
  const NECK = f('M-6 -84 H6 V-4 H-6 Z');
  const HEAD = f('M-9 -84 L-11 -110 C-4 -114 4 -114 11 -110 L9 -84 Z');
  const HOLE = f(circlePath(0, 6, 12));
  const BRIDGE = f('M-14 40 H14 V47 H-14 Z');
  return {
    mask: paper(BODY) + paper(NECK) + paper(HEAD),
    fill: path(BODY, { fill: body }) + path(NECK, { fill: wood }) + path(HEAD, { fill: wood }),
    ink: path(BODY) + paper(HOLE) + path(NECK) + path(HEAD) + path(BRIDGE, { 'stroke-width': 2.2 })
      + thin(f('M-3 -86 V42 M3 -86 V42'), 1.3) + thin(f('M-6 -70 H6 M-6 -56 H6 M-6 -42 H6 M-10 -90 H-18 M-10 -102 H-18 M10 -90 H18 M10 -102 H18'), 2.2),
  };
}

{
  // The guitar: an acoustic guitar leaning, its six-string neck and pegs.
  const g = guitar([104, 112], 36, 1.02, P.camel);
  draw('die Gitarre', picture(
    pencil(shadow(100, 56, 182)),
    pen(g.mask), pencil(g.fill), pen(g.ink),
  ));
}

{
  // The piano: an upright piano with its keys, lid and pedals, a music sheet on it.
  const BODY = 'M38 36 H202 V100 H210 V128 H202 V176 H38 V128 H30 V100 H38 Z';
  const KEYS = 'M32 102 H208 V124 H32 Z';
  const DESK = 'M88 54 H152 V92 H88 Z';
  const whites = seq(10).map((i) => d`M${48 + i * 16} 102 V124`).join(' ');
  draw('das Klavier', picture(
    pencil(path(BODY, { fill: P.brown })),
    pen(path(BODY), rect(28, 28, 184, 9, { fill: 'paper' }), paper(DESK), thin('M84 92 H156', 3),
      thin('M96 64 H144 M96 72 H144 M96 80 H144', 1.3), circle(106, 76, 3.5), circle(130, 68, 3.5), thin('M109.5 76 V60 M133.5 68 V56'),
      paper(KEYS), thin(whites), path([48, 64, 96, 112, 128, 160, 176].map((x) => `M${x} 104 V115`).join(' '), { 'stroke-width': 5.5 }),
      thin('M52 132 V176 M188 132 V176 M38 134 H202'), path('M104 166 V172 M120 166 V172 M136 166 V172', { 'stroke-width': 5 }), ground(18, 222)),
  ));
}

{
  // Instruments, several together: a guitar, a trumpet and a drum.
  const g = guitar([60, 118], -10, 0.82, P.coral);
  const BELL = 'M190 40 C200 50 212 54 226 48 V98 C212 92 200 96 190 106 V84 H118 V72 H190 Z';
  const DRUM = 'M122 130 V168 C122 184 204 184 204 168 V130 Z';
  draw('das Instrument', picture(
    pen(g.mask), pencil(g.fill), pen(g.ink, paper(BELL)), pencil(path(BELL, { fill: P.ochre })),
    pen(path('M132 72 C116 72 114 100 134 100 H168 C188 100 188 86 176 84', { 'stroke-width': 3 }), path(BELL), paper('M118 70 L108 68 V88 L118 86 Z'),
      ...[142, 156, 170].map((x) => paper(roundRect(x - 4, 54, 8, 40, 2), 2.2)), thin('M138 54 H146 M152 54 H160 M166 54 H174', 3.5),
      paper(DRUM)),
    pencil(path(DRUM, { fill: P.coral })),
    pen(path(DRUM), ellipse(163, 130, 41, 11, { fill: 'paper' }), thin('M124 136 L140 176 L156 140 L172 178 L188 138 L202 170', 1.8),
      path('M140 108 L168 128 M194 110 L170 128', { 'stroke-width': 3 }), circle(140, 108, 3, { fill: 'paper' }), circle(194, 110, 3, { fill: 'paper' })),
  ));
}

// ====================================================================================
// Places.

{
  // The sports field: a green pitch inside a running track, seen from above and a
  // little to the front, a goal at each end.
  const o = (dx: number, dy: number) => roundRect(10 + dx, 36 + dy, 220 - 2 * dx, 136 - 2 * dy, 66 - dy);
  const TRACK = o(0, 0); const IN = o(22, 20);
  const PITCH = 'M54 66 H186 V142 H54 Z';
  draw('der Sportplatz', picture(
    pencil(path(TRACK, { fill: P.brick })),
    pen(path(TRACK), paper(IN)),
    pencil(path(IN, { fill: P.leaf })),
    pen(path(IN), thin(o(7, 6.5), 1.3), thin(o(14.5, 13.5), 1.3),
      thin(PITCH + ' M120 66 V142 ' + circlePath(120, 104, 17) + ' M54 84 H74 V124 H54 M186 84 H166 V124 H186', 1.8),
      paper('M54 90 L42 94 V114 L54 118 Z', 2.2), paper('M186 90 L198 94 V114 L186 118 Z', 2.2), thin('M120 158 V172 M108 158 V171', 1.8)),
  ));
}

{
  // The school gym: wall bars, rings hanging from the ceiling, a vaulting box and a
  // mat on the lined floor.
  const WALL = 'M26 16 H214 V140 H26 Z';
  const BARS = seq(9).map((i) => d`M38 ${38 + i * 12} H82`).join(' ');
  const MAT = 'M84 164 H146 L152 178 H78 Z';
  const BOX = 'M160 112 H202 L212 166 H150 Z';
  const TOP = roundRect(156, 98, 50, 14, 6);
  draw('die Turnhalle', picture(
    pencil(path('M26 140 H214 L234 190 H6 Z', { fill: P.camel })),
    pen(path(WALL), thin('M26 140 L6 190 M214 140 L234 190'), thin('M50 140 L38 190 M190 140 L202 190 M14 172 C80 160 160 160 226 172', 1.3),
      path('M40 28 V142 M80 28 V142', { 'stroke-width': 5 }), path(BARS, { 'stroke-width': 3 }),
      thin('M108 16 V86 M132 16 V86', 1.8), path(circlePath(108, 97, 10) + ' ' + circlePath(132, 97, 10), { 'stroke-width': 3.5 }),
      paper(BOX), paper(TOP), paper(MAT)),
    pencil(path(BOX, { fill: P.camel }), path(TOP, { fill: P.brick }), path(MAT, { fill: P.sky })),
    pen(path(BOX), thin('M158 126 H204 M154 144 H208', 2.2), path(TOP), path(MAT)),
  ));
}

// ====================================================================================
// The fairground.

{
  // The carousel: a striped round roof with a pennant, two horses on their poles, the
  // round floor.
  const ROOF = 'M22 66 C62 56 96 40 120 20 C144 40 178 56 218 66 Z';
  const VAL = 'M22 66 H218 V74 ' + seq(7).map((i) => d`Q${204 - i * 28} 88 ${190 - i * 28} 74`).join(' ') + ' Z';
  const FLOOR = 'M28 162 H212 V172 C212 190 28 190 28 172 Z';
  const HORSE = 'M2 8 C10 4 22 6 28 4 C30 -6 34 -16 42 -20 L42 -28 L48 -20 C54 -16 60 -8 58 -2 C54 2 48 0 44 -4 C42 4 40 10 38 16 L46 30 L42 38 L34 36 L38 30 L30 20 C22 22 14 22 8 18 L4 28 L12 34 L8 40 L-4 30 L0 16 C-6 14 -12 22 -16 30 C-16 16 -10 6 2 8 Z';
  const h = (x: number, y: number) => mapPath(HORSE, (p) => [x + p[0], y + p[1]]);
  const H1 = h(46, 108); const H2 = h(150, 122);
  draw('das Karussell', picture(
    pencil(path(ROOF, { fill: P.coral }), path(VAL, { fill: P.sky }), path(FLOOR, { fill: P.sky })),
    pen(path(ROOF), thin('M120 20 C106 40 90 54 70 66 M120 20 C116 40 108 54 96 66 M120 20 C124 40 132 54 144 66 M120 20 C134 40 150 54 170 66'),
      path(VAL), path('M120 20 V6', { 'stroke-width': 3 }), paper('M121 6 L140 11 L121 16 Z', 2.2),
      path('M114 80 V162 M126 80 V162'), thin('M70 82 V162 M174 82 V162', 3), thin('M36 84 V162 M204 84 V162'),
      path(FLOOR), thin('M28 162 H212'), paper(H1), paper(H2)),
    pencil(path(H1, { fill: P.ochre }), path(H2, { fill: P.ochre })),
    pen(path(H1), path(H2), circle(95, 93, 1.8), circle(199, 107, 1.8), thin(d`M70 116 H82 M174 130 H186`, 3.5)),
  ));
}

{
  // The big wheel: its spokes and hanging gondolas on an A-frame.
  const C: Pt = [120, 92]; const R = 68;
  const AT = seq(8).map((i) => onEllipse(C[0], C[1], R, R, -90 + i * 45));
  const gon = (p: Pt) => d`M${p[0] - 12} ${p[1] + 7} H${p[0] + 12} C${p[0] + 12} ${p[1] + 20} ${p[0] + 7} ${p[1] + 23} ${p[0]} ${p[1] + 23} C${p[0] - 7} ${p[1] + 23} ${p[0] - 12} ${p[1] + 20} ${p[0] - 12} ${p[1] + 7} Z`;
  const cap = (p: Pt) => d`M${p[0]} ${p[1]} V${p[1] + 7} M${p[0] - 9} ${p[1] + 7} L${p[0]} ${p[1] - 1} L${p[0] + 9} ${p[1] + 7}`;
  draw('das Riesenrad', picture(
    pen(path(circlePath(C[0], C[1], R), { 'stroke-width': 3 }), thin(circlePath(C[0], C[1], R - 9)),
      thin(AT.map((p) => d`M${C[0]} ${C[1]} L${p[0]} ${p[1]}`).join(' ')),
      path('M120 92 L82 184 M120 92 L158 184', { 'stroke-width': 4.5 }), thin('M96 150 H144', 2.6),
      ...AT.map((p) => paper(gon(p)))),
    pencil(...AT.map((p, i) => path(gon(p), { fill: i % 2 ? P.sky : P.coral }))),
    pen(...AT.map((p) => path(gon(p)) + thin(cap(p))), circle(C[0], C[1], 8, { fill: 'paper' }), ground(46, 194, 185)),
  ));
}

// ====================================================================================
// People drawn close (as in a2-work-1): a head, and shoulders off the lower edge.

interface Who { skin: string; hair?: 'short' | 'long' | 'bun' | 'curly' | 'none'; hp?: string; top?: string }

function hairOf(x: number, y: number, r: number, style: Who['hair']) {
  const k = r / 13;
  const X = (v: number) => x + v * k; const Y = (v: number) => y + v * k;
  const cap = style === 'curly'
    ? d`M${X(-14)} ${Y(3)} C${X(-19)} ${Y(-1)} ${X(-18)} ${Y(-10)} ${X(-12)} ${Y(-12)} C${X(-12)} ${Y(-19)} ${X(-4)} ${Y(-22)} ${X(1)} ${Y(-18)} C${X(6)} ${Y(-22)} ${X(14)} ${Y(-19)} ${X(13)} ${Y(-12)} C${X(18)} ${Y(-10)} ${X(19)} ${Y(-1)} ${X(14)} ${Y(3)} C${X(12)} ${Y(-4)} ${X(7)} ${Y(-9)} ${X(1)} ${Y(-9)} C${X(-5)} ${Y(-9)} ${X(-11)} ${Y(-4)} ${X(-14)} ${Y(3)} Z`
    : d`M${X(-13.6)} ${Y(1)} C${X(-15)} ${Y(-12)} ${X(-6)} ${Y(-17.5)} ${X(1)} ${Y(-16.8)} C${X(10)} ${Y(-16)} ${X(15)} ${Y(-10)} ${X(13.6)} ${Y(1)} C${X(12)} ${Y(-5)} ${X(8)} ${Y(-9.5)} ${X(3)} ${Y(-10)} C${X(1)} ${Y(-6)} ${X(-4)} ${Y(-5)} ${X(-8)} ${Y(-6)} C${X(-11)} ${Y(-5)} ${X(-13)} ${Y(-2)} ${X(-13.6)} ${Y(1)} Z`;
  const behind = style === 'long'
    ? d`M${X(-13)} ${Y(-5)} C${X(-18)} ${Y(6)} ${X(-15)} ${Y(16)} ${X(-19)} ${Y(22)} C${X(-8)} ${Y(26)} ${X(8)} ${Y(26)} ${X(19)} ${Y(22)} C${X(15)} ${Y(16)} ${X(18)} ${Y(6)} ${X(13)} ${Y(-5)} Z`
    : style === 'bun' ? d`M${X(-7)} ${Y(-14)} C${X(-12)} ${Y(-28)} ${X(12)} ${Y(-28)} ${X(7)} ${Y(-14)} Z` : '';
  return { cap: style === 'none' ? '' : cap, behind };
}

/** Head at (x, hy) with radius r; shoulders `half` wide each side, down to `bottom`. */
function big(x: number, hy: number, who: Who, r = 22, half = 42, bottom = 192) {
  const n0 = hy + r - 3; const s = hy + r + 8;
  const torso = d`M${x - 8} ${s - 1} C${x - 4} ${s + 4} ${x + 4} ${s + 4} ${x + 8} ${s - 1} C${x + half * 0.7} ${s} ${x + half} ${s + 8} ${x + half} ${s + 26} L${x + half - 2} ${bottom} L${x - half + 2} ${bottom} L${x - half} ${s + 26} C${x - half} ${s + 8} ${x - half * 0.7} ${s} ${x - 8} ${s - 1} Z`;
  const hair = hairOf(x, hy, r, who.hair ?? 'short');
  const neck = d`M${x - 8} ${n0} L${x + 8} ${n0} L${x + 8} ${s} C${x + 4} ${s + 5} ${x - 4} ${s + 5} ${x - 8} ${s} Z`;
  return {
    s, torso,
    back: (hair.behind ? paper(hair.behind) : '') + path(torso, { fill: 'paper', stroke: 'none' }),
    fill: (hair.behind && who.hp ? path(hair.behind, { fill: who.hp }) : '') + (who.top ? path(torso, { fill: who.top }) : '')
      + path(neck, { fill: who.skin }) + circle(x, hy, r, { fill: who.skin }) + (hair.cap && who.hp ? path(hair.cap, { fill: who.hp }) : ''),
    front: path(torso) + thin(d`M${x - 8} ${n0} V${s} M${x + 8} ${n0} V${s}`, 2.6) + circle(x, hy, r)
      + (hair.cap ? path(hair.cap, who.hp ? {} : { fill: 'paper' }) : ''),
  };
}

/** A sleeve: shoulder, elbow, wrist as one closed shape, w0 wide at the shoulder and
 *  w1 at the cuff. The inside of the elbow is mitred and the outside rounded, so a
 *  bent arm never crosses itself. */
function tube([a, b, e]: Pt[], w0: number, w1: number): string {
  const unit = (p: Pt, q: Pt): Pt => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const u = unit(a, b); const v = unit(b, e);
  const turnSign = Math.sign(u[0] * v[1] - u[1] * v[0]) || 1;
  const off = (p: Pt, dir: Pt, w: number, side: number): Pt => [p[0] - dir[1] * side * w / 2, p[1] + dir[0] * side * w / 2];
  const wm = (w0 + w1) / 2;
  const side = (sg: number) => {
    const a0 = off(a, u, w0, sg); const b1 = off(b, u, wm, sg); const b2 = off(b, v, wm, sg); const c = off(e, v, w1, sg);
    const den = (b1[0] - a0[0]) * (c[1] - b2[1]) - (b1[1] - a0[1]) * (c[0] - b2[0]);
    const t = den ? ((b2[0] - a0[0]) * (c[1] - b2[1]) - (b2[1] - a0[1]) * (c[0] - b2[0])) / den : 1;
    const x: Pt = [a0[0] + (b1[0] - a0[0]) * t, a0[1] + (b1[1] - a0[1]) * t];
    const inner = sg === turnSign;
    return inner ? { a0, b1: x, b2: x, c, inner } : { a0, b1, b2, c, inner };
  };
  const L = side(1); const R = side(-1);
  const bend = (s: ReturnType<typeof side>, from: Pt, to: Pt) => s.inner ? d` L${from[0]} ${from[1]}`
    : d` L${from[0]} ${from[1]} Q${from[0] + to[0] - b[0]} ${from[1] + to[1] - b[1]} ${to[0]} ${to[1]}`;
  return d`M${L.a0[0]} ${L.a0[1]}` + bend(L, L.b1, L.b2)
    + d` L${L.c[0]} ${L.c[1]} Q${e[0] + v[0] * 4} ${e[1] + v[1] * 4} ${R.c[0]} ${R.c[1]}`
    + bend(R, R.b2, R.b1)
    + d` L${R.a0[0]} ${R.a0[1]} C${R.a0[0] - u[0] * w0 * 0.6} ${R.a0[1] - u[1] * w0 * 0.6} ${L.a0[0] - u[0] * w0 * 0.6} ${L.a0[1] - u[1] * w0 * 0.6} ${L.a0[0]} ${L.a0[1]} Z`;
}
/** A fist: skin circle with a thumb crease. */
const fist = (x: number, y: number, skin: string, r = 9) => ({
  mask: circle(x, y, r, { fill: 'paper', stroke: 'none' }),
  fill: circle(x, y, r, { fill: skin }),
  ink: circle(x, y, r) + thin(d`M${x - r * 0.7} ${y - r * 0.15} C${x - r * 0.2} ${y - r * 0.55} ${x + r * 0.45} ${y - r * 0.45} ${x + r * 0.6} ${y}`),
});
/** A handheld microphone, its ball at (x, y), the handle running toward deg. */
function mic(x: number, y: number, deg: number, ball: string = P.graphite) {
  const t = turn([x, y], deg);
  const stem = mapPath(d`M${x + 9} ${y - 5} L${x + 34} ${y - 3} L${x + 34} ${y + 3} L${x + 9} ${y + 5} Z`, t);
  return {
    mask: paper(stem) + circle(x, y, 11, { fill: 'paper' }),
    fill: circle(x, y, 11, { fill: ball }),
    ink: path(stem) + circle(x, y, 11) + thin(mapPath(d`M${x - 8} ${y - 6} L${x + 4} ${y + 9} M${x - 4} ${y - 10} L${x + 9} ${y + 5} M${x - 8} ${y + 6} L${x + 6} ${y - 9}`, t), 1.3),
  };
}

/** A music note: a filled head and its stem with a flag, k times the size. */
function note(x: number, y: number, k = 1) {
  return ellipse(x, y, 7 * k, 5.2 * k, { fill: 'paper', 'stroke-width': 4.5 })
    + path(d`M${x + 7 * k} ${y - 1} V${y - 28 * k} C${x + 9 * k} ${y - 20 * k} ${x + 19 * k} ${y - 20 * k} ${x + 16 * k} ${y - 9 * k}`, { 'stroke-width': 2.6 });
}

// ====================================================================================
// Sportspeople, and the race.

{
  // The footballer: facing us in the kit, shirt, shorts and long striped socks, one
  // boot resting on the ball.
  const x = 108;
  const f = smaller(1.12, x, person(x, { skin: P.skin3, hair: 'short', hairPencil: P.coral, top: P.coral }, {
    sleeves: 'short', left: [[x - 24, 84], [x - 20, 105]], right: [[x + 24, 84], [x + 20, 105]],
    leftLeg: [[x - 11, 138], [x - 14, 167]], rightLeg: [[x + 22, 126], [x + 28, 144]],
  }));
  const B: Pt = [144, 159]; const r = 18;
  const pent = (cx: number, cy: number, k: number) => `M${seq(5).map((i) => onEllipse(cx, cy, k, k, -90 + 72 * i).map((v) => Math.round(v * 10) / 10).join(' ')).join(' L')} Z`;
  const SHORTS = 'M93 108 H123 L133 130 L118 135 L108 120 L104 136 L89 134 Z';
  const SOCK_L = bar(93, 138, 90.6, 162, 11);
  const SOCK_R = bar(135.5, 128, 140.5, 137, 11);
  const GRASS = 'M24 178 C80 172 160 172 216 178 V192 H24 Z';
  draw('der Fußballer', picture(
    pencil(path(GRASS, { fill: P.leaf })),
    pen(thin('M24 178 C80 172 160 172 216 178', 1.8), f.back),
    pencil(f.fill),
    pen(f.front, thin(d`M${x} 70 V110 M${x - 8} 67 L${x - 8} 110 M${x + 8} 67 L${x + 8} 110`, 1.6),
      paper(SHORTS), paper(SOCK_L), thin('M87 144 L98 145 M86.5 149 L97.5 150', 2.2), paper(SOCK_R),
      circle(B[0], B[1], r, { fill: 'paper' }), thin(pent(B[0], B[1], 7) + ' ' + seq(5).map((i) => d`M${onEllipse(B[0], B[1], 7, 7, -90 + 72 * i)[0]} ${onEllipse(B[0], B[1], 7, 7, -90 + 72 * i)[1]} L${onEllipse(B[0], B[1], r, r, -90 + 72 * i)[0]} ${onEllipse(B[0], B[1], r, r, -90 + 72 * i)[1]}`).join(' '))),
  ));
}

{
  // The race: three runners at full stretch on the track, the first breaking the tape.
  const runner = (x: number, top: string | undefined, hair: 'short' | 'bun' | 'curly') => smaller(0.84, x, figure({
    head: [x + 14, 54], neck: [x + 8, 68], hip: [x - 4, 108],
    farArm: [[x + 7, 72], [x - 12, 84], [x - 18, 66]], nearArm: [[x + 8, 72], [x + 22, 94], [x + 38, 78]],
    farLeg: [[x - 4, 108], [x - 20, 138], [x - 44, 140]], nearLeg: [[x - 4, 108], [x + 24, 122], [x + 20, 156]],
  }, { skin: P.skin2, hair, hairPencil: P.brown, top }));
  const a = runner(52, undefined, 'curly'); const b = runner(108, undefined, 'bun'); const c2 = runner(166, P.coral, 'short');
  const TRACK = 'M8 170 H232 V192 H8 Z';
  draw('das Rennen', picture(
    pencil(path(TRACK, { fill: P.brown })),
    pen(thin('M8 170 H232 M8 184 H232', 1.8), a.back, a.front, b.back),
    pencil(a.fill, b.fill),
    pen(b.front, c2.back), pencil(c2.fill),
    pen(c2.front, paper(bar(216, 46, 216, 176, 6)), path('M216 82 C204 90 192 84 181 92 M181 92 C168 96 164 112 146 110', { 'stroke-width': 3.5 }), thin('M10 76 H30 M6 96 H22 M12 116 H26', 2.2)),
  ));
}

{
  // The coach: tracksuit top and cap, the whistle on its cord, the clipboard with the
  // play drawn on the pitch.
  const x = 92; const b = big(x, 66, { skin: P.skin1, hair: 'short', top: P.sky }, 23, 46);
  const CAP = d`M${x - 25} 56 C${x - 25} 34 ${x - 12} 30 ${x} 30 C${x + 12} 30 ${x + 25} 34 ${x + 25} 56 C${x + 10} 50 ${x - 10} 50 ${x - 25} 56 Z`;
  const PEAK = d`M${x - 22} 54 C${x - 6} 48 ${x + 26} 48 ${x + 38} 56 C${x + 20} 58 ${x + 4} 56 ${x - 22} 54 Z`;
  const BOARD = 'M142 92 H222 V188 H142 Z';
  const h = fist(144, 148, P.skin1, 11);
  const ARM = tube([[x + 34, b.s + 14], [126, 176], [140, 152]], 22, 16);
  const WHISTLE = d`M${x - 16} 134 H${x + 14} V144 H${x + 6} C${x + 6} 158 ${x - 16} 158 ${x - 16} 144 Z`;
  draw('der Trainer', picture(
    pen(b.back), pencil(b.fill, path(CAP, { fill: P.sky }), path(PEAK, { fill: P.sky })),
    pen(b.front, path(CAP), path(PEAK), thin(d`M${x - 14} ${b.s} L${x} ${b.s + 18} L${x + 14} ${b.s} M${x} ${b.s + 18} V192`, 1.8),
      thin(d`M${x - 9} ${b.s + 2} L${x - 4} 134 M${x + 9} ${b.s + 2} L${x + 2} 134`, 2.2), paper(WHISTLE), circle(x - 5, 146, 4, { 'stroke-width': 1.8 }),
      paper(BOARD), paper(ARM), h.mask),
    pencil(path(BOARD, { fill: P.ochre }), path(ARM, { fill: P.sky }), h.fill, path(WHISTLE, { fill: P.ochre })),
    pen(path(BOARD), rect(149, 102, 66, 80, { fill: 'paper' }), rect(168, 86, 28, 12, { fill: 'paper' }),
      thin('M149 142 H215 ' + circlePath(182, 142, 11) + ' M166 102 V116 H198 V102 M166 182 V168 H198 V182', 1.3),
      circle(164, 160, 4.5), circle(196, 166, 4.5), path('M190 124 L198 132 M198 124 L190 132', { 'stroke-width': 2.2 }),
      thin('M166 154 C166 134 182 134 182 122 M176 126 L182 120 L187 127', 2.2), h.ink, path(ARM), path(WHISTLE, { fill: 'none' }),
      thin('M62 138 L52 134 M63 148 L52 150', 2.2)),
  ));
}

{
  // The snowboarder: in the air off the ramp, knees bent wide, arms out, the board
  // under both boots; helmet, goggles, a padded jacket.
  const t = turn([116, 156], -9);
  const BOARD = mapPath('M30 140 C32 154 44 152 60 152 H172 C188 152 198 150 204 138 C214 150 204 166 184 166 H54 C38 166 24 154 30 140 Z', t);
  const LEGS = tube([[106, 102], [70, 114], [78, 144]], 24, 20); const LEGR = tube([[130, 102], [166, 108], [154, 134]], 24, 20);
  const BOOTL = mapPath(roundRect(62, 138, 32, 16, 6), t); const BOOTR = mapPath(roundRect(140, 138, 32, 16, 6), t);
  const ARML = tube([[100, 72], [72, 82], [50, 62]], 20, 14); const ARMR = tube([[134, 72], [164, 68], [182, 44]], 20, 14);
  const TORSO = 'M104 60 C112 56 124 56 132 60 C140 64 142 74 140 82 L136 108 C124 114 112 114 100 108 L96 82 C94 72 96 64 104 60 Z';
  const HELMET = 'M98 36 C96 8 140 8 138 36 C124 30 112 30 98 36 Z';
  const RAMP = 'M10 192 C70 190 130 184 170 158 V192 Z';
  const m1 = fist(46, 57, P.skin2, 9); const m2 = fist(185, 38, P.skin2, 9);
  draw('der Snowboarder', picture(
    pencil(path(RAMP, { fill: P.sky })),
    pen(path(RAMP), paper(LEGS), paper(LEGR), paper(ARML), paper(ARMR), paper(TORSO), circle(118, 40, 19, { fill: 'paper' })),
    pencil(path(LEGS, { fill: P.sky }), path(LEGR, { fill: P.sky }), path(ARML, { fill: P.coral }), path(ARMR, { fill: P.coral }), path(TORSO, { fill: P.coral }), circle(118, 40, 19, { fill: P.skin2 }), path(HELMET, { fill: P.coral }), m1.fill, m2.fill),
    pen(path(LEGS), path(LEGR), paper(TORSO), thin('M118 62 V110', 1.8), path(ARML), path(ARMR), m1.ink, m2.ink, circle(118, 40, 19), path(HELMET),
      paper(roundRect(101, 34, 34, 13, 6)), thin('M106 40 H112', 2.2), paper(BOARD), paper(BOOTL), paper(BOOTR)),
    pencil(path(TORSO, { fill: P.coral }), path(BOARD, { fill: P.sky })),
    pen(thin('M118 62 V110', 1.8), path(BOARD), path(BOOTL), path(BOOTR), thin('M28 178 L48 170 M14 166 L30 160 M58 184 L78 178', 2.2), circle(36, 188, 2.5), circle(20, 180, 2.5)),
  ));
}

// ====================================================================================
// Music.

{
  // The band: guitarist, drummer behind the kit, singer at the microphone.
  const who = { skin: P.skin2, hairPencil: P.brown } as const;
  const gt = person(46, { ...who, hair: 'curly' }, { left: [[24, 100], [44, 112]], right: [[72, 92], [78, 80]], hands: { left: true, right: true } });
  const sg = person(196, { ...who, hair: 'long', top: P.coral }, { left: [[176, 92], [188, 76]], right: [[218, 82], [226, 62]], hands: { left: true } });
  const dr = person(122, { ...who, hair: 'short' }, { dy: -4, left: [[92, 78], [84, 98]], right: [[152, 78], [160, 98]], hands: { left: true, right: true } });
  const g2 = guitar([48, 116], 62, 0.56, P.coral, P.brown);
  const KICK = 'M90 144 C90 101 154 101 154 144 C154 187 90 187 90 144 Z';
  draw('die Band', picture(
    pen(dr.back, gt.back, sg.back), pencil(dr.fill, gt.fill, sg.fill),
    pen(dr.front, gt.front, sg.front, path('M84 98 L100 112 M160 98 L144 112', { 'stroke-width': 3 }),
      thin('M84 120V176M162 120V176', 2.2), paper('M70 118 C76 112 96 112 100 118 C94 123 76 123 70 118 Z'), paper('M144 118 C150 112 170 112 174 118 C168 123 150 123 144 118 Z'),
      paper(KICK), g2.mask),
    pencil(path(KICK, { fill: P.coral }), g2.fill),
    pen(path(KICK), circle(122, 144, 20), g2.ink,
      thin('M186 70 V176 M176 176 H198', 2.6), circle(186, 68, 7, { fill: 'paper', 'stroke-width': 3.5 }),
      circle(44, 112, 4, { fill: 'paper', 'stroke-width': 2.2 }), circle(72, 100, 4, { fill: 'paper', 'stroke-width': 2.2 }), ground(14, 228)),
  ));
}

{
  // The concert: a lit stage with curtains and a singer and guitarist, the crowd in
  // front with their arms up.
  const sg = smaller(0.6, 98, person(98, { skin: P.skin3, hair: 'long' }, { left: [[86, 84], [96, 70]], right: [[124, 70], [132, 46]] }));
  const gt = smaller(0.6, 148, person(148, { skin: P.skin3, hair: 'short' }, { left: [[126, 100], [144, 108]], right: [[172, 92], [178, 80]] }));
  const lift = (dy: number, q: { back: string; fill: string; front: string }) => ({ back: at(0, dy, q.back), fill: at(0, dy, q.fill), front: at(0, dy, q.front) });
  const A = lift(-52, sg); const B = lift(-52, gt);
  const GUITAR = 'M134 84 C140 78 147 82 148 86 C153 81 163 82 163 92 C163 101 152 103 147 97 C142 101 132 99 132 92 C132 88 132 86 134 84 Z';
  const NECK = bar(156, 88, 178, 70, 5);
  const CL = 'M8 10 H40 C36 50 40 90 30 124 H8 Z'; const CR = 'M232 10 H200 C204 50 200 90 210 124 H232 Z';
  const BEAMS = 'M52 14 L68 14 L124 122 H66 Z M188 14 L172 14 L116 122 H178 Z';
  const STAGE = 'M8 124 H232 V136 H8 Z';
  const head = (x: number, y: number) => circlePath(x, y, 14);
  const bust = (x: number, y: number) => d`M${x - 22} 192 C${x - 22} ${y + 8} ${x + 22} ${y + 8} ${x + 22} 192 Z`;
  const CROWD: Pt[] = [[30, 162], [74, 170], [120, 158], [166, 172], [210, 160]];
  const arm = (x0: number, y0: number, x1: number, y1: number) => path(d`M${x0} ${y0} L${x1} ${y1}`, { 'stroke-width': 5 }) + circle(x1, y1, 5, { fill: 'paper', 'stroke-width': 2.2 });
  draw('das Konzert', picture(
    pencil(path(BEAMS, { fill: P.ochre }), path(CL + CR + STAGE, { fill: P.brick })),
    pen(path(CL), path(CR), path('M8 10 H232', { 'stroke-width': 4 }), thin('M20 14 V120 M220 14 V120'), paper(STAGE),
      rect(50, 8, 20, 9, { fill: 'paper' }), rect(170, 8, 20, 9, { fill: 'paper' }), A.back, B.back),
    pencil(A.fill, B.fill, path(STAGE, { fill: P.brick })),
    pen(paper(GUITAR), paper(NECK)), pencil(path(GUITAR, { fill: P.brick })),
    pen(A.front, B.front, path(GUITAR), path(NECK), circle(150, 91, 3, { fill: 'paper' }),
      arm(52, 180, 46, 132), arm(146, 180, 156, 128), arm(190, 184, 186, 140),
      ...CROWD.map(([x, y]) => paper(bust(x, y + 4)) + paper(head(x, y)))),
    pencil(path(CROWD.map(([x, y]) => bust(x, y + 4)).join(' '), { fill: P.brick }), path(CROWD.map(([x, y]) => head(x, y)).join(' '), { fill: P.ochre })),
    pen(...CROWD.map(([x, y]) => path(bust(x, y + 4)) + path(head(x, y)))),
  ));
}

{
  // Singing: chin up at the microphone, one arm flung out, the notes rising from her
  // mouth.
  const x = 92; const b = big(x, 76, { skin: P.skin2, hair: 'long', hp: P.brown, top: P.coral }, 24, 40);
  const m = mic(x + 14, 102, 68, P.brown);
  const h = fist(x + 30, 127, P.skin2, 11);
  const ARM = tube([[x + 56, 178], [x + 50, 158], [x + 33, 132]], 20, 14);
  const OUT = tube([[x - 30, b.s + 14], [42, 146], [24, 108]], 20, 13);
  const o = fist(22, 100, P.skin2, 10);
  draw('singen', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, paper(OUT), paper(ARM), m.mask, h.mask, o.mask),
    pencil(path(OUT, { fill: P.coral }), path(ARM, { fill: P.coral }), m.fill, h.fill, o.fill),
    pen(path(OUT), path(ARM), m.ink, h.ink, o.ink),
    pen(note(146, 82, 1), note(176, 54, 1.25), note(208, 92, 1.1), note(194, 134, 0.85), thin('M124 84 L134 81 M122 74 L130 66', 2.2)),
  ));
}

{
  // The musician: playing the violin, the bow across the strings, a music stand
  // beside.
  const x = 106; const b = big(x, 62, { skin: P.skin4, hair: 'short', hp: P.brown, top: P.sky }, 23, 44);
  const c0: Pt = [x + 30, 108];
  const t = place(c0, -14);
  const BODY = mapPath('M-28 -12 C-18 -18 -10 -14 -6 -9 C-2 -7 2 -7 6 -9 C12 -15 26 -14 26 0 C26 14 12 15 6 9 C2 7 -2 7 -6 9 C-10 14 -18 18 -28 12 C-34 6 -34 -6 -28 -12 Z', t);
  const NECK = mapPath('M24 -4 H68 C72 -10 84 -8 80 0 C84 8 72 10 68 4 H24 Z', t);
  const BOW = bar(x - 26, 156, x + 44, 66, 5);
  const h1 = fist(x + 82, 98, P.skin4, 10); const h2 = fist(x - 22, 151, P.skin4, 11);
  const A1 = tube([[x + 34, b.s + 14], [x + 66, 140], [x + 80, 106]], 20, 14);
  const A2 = tube([[x - 34, b.s + 14], [x - 52, 166], [x - 28, 154]], 20, 14);
  draw('der Musiker', picture(
    pen(b.back), pencil(b.fill),
    pen(b.front, paper(A1), paper(BODY), paper(NECK)),
    pencil(path(A1, { fill: P.sky }), path(BODY, { fill: P.brown }), path(NECK, { fill: P.brown })),
    pen(path(A1), path(BODY), path(NECK), thin(mapPath('M-20 -3 H66 M-20 3 H66 M-20 -6 V6 M0 -4 C4 -5 8 -4 9 -2', t), 1.3), h1.mask, paper(A2), paper(BOW), h2.mask),
    pencil(h1.fill, path(A2, { fill: P.sky }), h2.fill),
    pen(h1.ink, path(A2), path(BOW), h2.ink, note(24, 70, 1), note(38, 36, 0.85)),
  ));
}

{
  // The athlete, good at all of it: sweatband and vest, a racket over the shoulder in
  // one hand, a football under the other arm.
  const x = 108; const b = big(x, 62, { skin: P.skin3, hair: 'short', hp: P.brown }, 23, 34);
  const BAND = d`M${x - 23} 46 C${x - 8} 40 ${x + 8} 40 ${x + 23} 46 L${x + 23} 56 C${x + 8} 50 ${x - 8} 50 ${x - 23} 56 Z`;
  const VEST = d`M${x - 22} ${b.s + 3} C${x - 24} ${b.s + 28} ${x - 28} ${b.s + 38} ${x - 33} ${b.s + 42} L${x - 32} 192 H${x + 32} L${x + 33} ${b.s + 42} C${x + 28} ${b.s + 38} ${x + 24} ${b.s + 28} ${x + 22} ${b.s + 3} L${x + 12} ${b.s + 1} C${x + 10} ${b.s + 26} ${x - 10} ${b.s + 26} ${x - 12} ${b.s + 1} Z`;
  const HEAD = mapPath(d`M32 8 C45 8 54 20 54 35 C54 52 45 64 32 64 C19 64 10 52 10 35 C10 20 19 8 32 8 Z`, turn([32, 36], -14));
  const SHAFT = bar(40, 62, 51, 112, 7);
  const B: Pt = [164, 148];
  const h1 = fist(48, 94, P.skin3, 11); const h2 = fist(166, 172, P.skin3, 10);
  const A1 = tube([[x - 30, b.s + 14], [40, 136], [48, 98]], 21, 14);
  const A2 = tube([[x + 30, b.s + 12], [196, 144], [170, 172]], 21, 13);
  const pent = `M${seq(5).map((i) => onEllipse(B[0], B[1], 10, 10, -90 + 72 * i).map((v) => Math.round(v * 10) / 10).join(' ')).join(' L')} Z`;
  const seams = seq(5).map((i) => { const p = onEllipse(B[0], B[1], 10, 10, -90 + 72 * i); const q = onEllipse(B[0], B[1], 25, 25, -90 + 72 * i); return d`M${p[0]} ${p[1]} L${q[0]} ${q[1]}`; }).join(' ');
  draw('der Sportler', picture(
    pen(b.back), pencil(b.fill, path(b.torso, { fill: P.skin3 }), path(VEST, { fill: P.coral }), path(BAND, { fill: P.coral })),
    pen(b.front, path(VEST), paper(BAND), paper(SHAFT), paper(HEAD), thin(mapPath('M23 13 V59 M32 9 V63 M41 13 V59 M13 24 H51 M10 36 H54 M13 48 H51', turn([32, 36], -14)), 1.3),
      circle(B[0], B[1], 25, { fill: 'paper' }), thin(pent + ' ' + seams), paper(A1), paper(A2), h1.mask, h2.mask),
    pencil(path(A1 + A2, { fill: P.skin3 }), h1.fill, h2.fill, path(SHAFT, { fill: P.coral })),
    pen(path(A1), path(A2), h1.ink, h2.ink),
  ));
}

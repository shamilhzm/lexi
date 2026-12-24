// A2 food 1: snacks, meat, cakes, sweets and fruit (field "Food & drink"). Whole things
// on their shadow or plate, drawn big. Pairs: the frankfurters are thin, pink and on a
// paper tray (die Wurst is grilled on a plate); the schnitzel is breaded with lemon and
// the steak seared and cut; the torte is a whole layered cake, the chocolate cake one
// dark slice; cherries hang in a pair, the plum is cut to its stone.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, mapPath, place,
  plate, board, gleam, steam, drop, roundRect, onEllipse, arc, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const P2 = (p: Pt) => d`${p[0]} ${p[1]}`;
const lay = (dd: string, to: Pt, deg = 0) => mapPath(dd, place(to, deg));
const mirror = (dd: string) => mapPath(dd, ([x, y]) => [240 - x, y]);
const paper = { fill: 'paper' };
const thin = { 'stroke-width': 1.6 };
const fine = { 'stroke-width': 1.3 };

{
  // A Laugenbrezel with coarse salt: two eyes above, one below, the ends twisted over.
  const OUT = 'M120 168 C66 168 30 138 32 98 C34 62 58 40 84 40 C104 40 116 50 120 62 C124 50 136 40 156 40 C182 40 206 62 208 98 C210 138 174 168 120 168 Z';
  const EYE = 'M56 98 C56 74 70 60 86 60 C102 60 112 74 111 90 C98 100 80 114 66 128 C59 120 56 110 56 98 Z';
  const LOW = 'M120 116 C136 126 152 136 166 144 C140 158 100 158 74 144 C88 136 104 126 120 116 Z';
  const salt: Pt[] = [[48, 82], [70, 50], [100, 50], [44, 118], [88, 108], [68, 156], [102, 162], [142, 162], [152, 108], [196, 116], [192, 80], [168, 52], [140, 48], [172, 154]];
  draw('die Brezel', picture(
    pencil(shadow(120, 84, 173)),
    pencil(path(OUT, { fill: P.brown })),
    pen(path(EYE, paper), path(mirror(EYE), paper), path(LOW, paper), path(OUT),
      path('M110 76 C110 92 130 100 132 120 M130 76 C130 92 110 100 108 120 M74 144 C66 150 58 148 55 143 M166 144 C174 150 182 148 185 143'),
      ...salt.map(([x, y], i) => path(lay(roundRect(-3, -3, 6, 6, 2), [x, y], i * 37), { fill: 'paper', ...fine }))),
  ));
}

{
  // A burger: sesame bun, a frill of lettuce, a thick patty, the lower bun.
  const TOP = 'M46 96 C44 60 76 36 120 36 C164 36 196 60 194 96 C194 100 190 102 186 102 L54 102 C50 102 46 100 46 96 Z';
  const LEAF = 'M42 108 C46 100 56 102 62 102 L178 102 C186 102 196 102 198 108 C192 118 184 110 178 116 C170 124 162 110 152 114 C144 122 134 122 126 114 C118 110 110 122 100 118 C92 110 84 112 78 118 C68 124 62 110 54 114 C48 116 44 114 42 108 Z';
  const MEAT = 'M54 120 C90 116 150 116 186 120 C196 122 198 140 186 142 C150 146 90 146 54 142 C42 140 44 122 54 120 Z';
  const LOW = 'M50 146 L190 146 C194 162 182 172 166 172 L74 172 C58 172 46 162 50 146 Z';
  const seeds: [number, number, number][] = [[92, 56, -30], [120, 50, 5], [148, 58, 35], [74, 74, -45], [104, 72, 20], [136, 76, -20], [166, 76, 40]];
  draw('der Burger', picture(
    pencil(path(TOP, { fill: P.camel }), path(LOW, { fill: P.camel }), path(MEAT, { fill: P.brown }), path(LEAF, { fill: P.leaf })),
    pen(path(TOP), path(LEAF), path(MEAT), path(LOW),
      ...seeds.map(([x, y, a]) => path(lay('M-5 0 C-3 -3.5 3 -3.5 5 0 C3 3 -3 3 -5 0 Z', [x, y], a), { fill: 'paper', ...fine })),
      path('M68 130 L76 134 M96 128 L102 135 M124 133 L132 129 M150 130 L156 136 M172 130 L178 132', thin)),
  ));
}

{
  // A club sandwich wedge: toasted bread, lettuce, ham, bread, held by a pick with an olive.
  const TOP = 'M32 104 C62 82 92 62 118 50 C122 48 126 49 130 52 C154 70 184 90 208 104 Z';
  const CRUMB = 'M54 97 C76 82 98 68 120 58 C142 72 166 87 186 97 Z';
  const B1 = 'M32 104 L208 104 L208 118 L32 118 Z';
  const SAL = 'M30 118 L210 118 C212 130 202 134 192 128 C182 140 170 126 158 133 C146 140 136 128 122 133 C110 140 98 127 86 134 C74 140 66 127 54 133 C44 138 28 132 30 118 Z';
  const HAM = 'M34 134 C60 142 76 130 94 138 C112 144 130 132 148 138 C170 144 186 132 206 136 L206 150 L34 150 Z';
  const B2 = 'M32 150 L208 150 L208 166 C208 169 205 171 202 171 L38 171 C35 171 32 169 32 166 Z';
  draw('das Sandwich', picture(
    pencil(path(TOP, { fill: P.camel }), path(B1, { fill: P.camel }), path(SAL, { fill: P.leaf }), path(HAM, { fill: P.coral }), path(B2, { fill: P.camel })),
    pen(path(TOP), path(CRUMB, thin), path(B1), path(B2), path(SAL), path(HAM),
      path('M58 111 L62 111 M98 110 L102 110 M146 112 L150 112 M180 110 L184 110 M66 160 L70 160 M116 161 L120 161 M162 159 L166 159', thin),
      path('M120 78 L120 22')),
    pencil(ellipse(120, 38, 11, 13, { fill: P.leaf })),
    pen(ellipse(120, 38, 11, 13), circle(120, 29, 3.5, { fill: 'paper', ...thin })),
  ));
}

{
  // A big golden slice of toast in front of the toaster, a second slice still in it.
  const POP = 'M50 112 L50 82 C40 76 44 62 58 62 C68 58 82 58 92 62 C106 62 110 76 100 82 L100 112 Z';
  const BODY = 'M22 114 C22 102 30 98 42 98 L108 98 C120 98 128 102 128 114 L128 162 C128 168 124 170 118 170 L32 170 C26 170 22 168 22 162 Z';
  const SLICE = 'M116 172 L116 104 C98 96 102 68 128 66 C146 56 182 56 200 66 C226 68 230 96 212 104 L212 172 C212 175 208 176 204 176 L124 176 C120 176 116 175 116 172 Z';
  const INNER = 'M126 165 L126 98 C112 92 116 78 132 76 C148 68 180 68 196 76 C212 78 216 92 202 98 L202 165 C202 166 200 167 198 167 L130 167 C128 167 126 166 126 165 Z';
  draw('der Toast', picture(
    pencil(shadow(122, 108, 174), path(POP, { fill: P.camel }), path(BODY, { fill: P.graphite })),
    pen(path(POP), path(BODY, paper)),
    pencil(path(BODY, { fill: P.graphite })),
    pen(path(BODY), path('M40 106 L110 106', { 'stroke-width': 4 }), path('M36 126 L36 150'), rect(30, 130, 12, 8, { rx: 2, fill: 'paper' }), circle(62, 150, 7), path('M62 150 L62 145', thin), path('M36 170 L36 176 M104 170 L104 176')),
    pen(path(SLICE, paper)),
    pencil(path(SLICE, { fill: P.brown }), path(INNER, { fill: P.camel })),
    pen(path(SLICE), path(INNER, thin), path('M142 96 L146 94 M180 104 L184 107 M150 130 L153 134 M186 140 L190 138 M138 150 L142 152 M170 84 L174 84', thin)),
  ));
}

{
  // Pommes in a striped paper cone with the little wooden fork.
  const fry = (x: number, y: number, a: number, len: number) => lay(roundRect(-5.5, -len, 11, len, 2.5), [x, y], a);
  const fries = [fry(92, 118, -30, 66), fry(102, 110, -17, 70), fry(114, 110, -5, 76), fry(127, 108, 6, 68), fry(139, 110, 17, 74), fry(150, 116, 30, 60)];
  const CONE = 'M68 94 C90 108 150 108 172 94 L126 172 C123 177 117 177 114 172 Z';
  const STR = 'M80 101 L94 105 L114 164 L110 166 Z M112 106 L128 106 L121 170 L119 170 Z M146 105 L160 101 L130 166 L126 164 Z';
  const FORK = lay('M-5 0 C-5 -8 -7 -14 -7 -26 L-4 -26 L-2 -12 L2 -12 L4 -26 L7 -26 C7 -14 5 -8 5 0 Z', [172, 72], 36);
  const FORKH = lay('M-5 0 L5 0 L3 34 L-3 34 Z', [172, 72], 36);
  draw('die Pommes', picture(
    pencil(...fries.map((f) => path(f, { fill: P.ochre })), path(FORK, { fill: P.camel })),
    pen(...fries.map((f) => path(f)), path(FORK, paper)),
    pen(path(FORKH, paper), path(CONE, paper)),
    pencil(path(STR, { fill: P.coral })),
    pen(path(CONE), path(STR, thin)),
  ));
}

{
  // A pair of long slim frankfurters, still joined by their twist, lifted in tongs out of
  // a steaming pot.
  const L = 'M94 50 C74 52 62 76 62 114 C62 128 82 128 82 114 C82 88 90 70 104 66 C116 62 108 48 94 50 Z';
  const R = mirror(L);
  const LINK = 'M108 58 C112 50 118 50 120 56 C122 62 128 62 132 56 M108 56 C112 62 118 62 120 56 C122 50 128 50 132 58';
  const POT = 'M46 142 L194 142 L188 170 C187 174 184 176 178 176 L62 176 C56 176 53 174 52 170 Z';
  const EARS = 'M47 148 C32 146 32 162 50 160 M193 148 C208 146 208 162 190 160';
  draw('das Würstchen', picture(
    pencil(path(POT, { fill: P.graphite }), ellipse(120, 142, 66, 8, { fill: P.sky })),
    pen(path(POT), ellipse(120, 142, 74, 11), ellipse(120, 142, 66, 8, thin), path(EARS, { 'stroke-width': 4 }),
      path('M66 142 C70 139 90 139 94 142 M146 142 C150 139 170 139 174 142', thin), steam(46, 124, 9), steam(194, 124, 9)),
    pencil(path(L, { fill: P.coral }), path(R, { fill: P.coral }), drop(72, 129, 0.7, { fill: P.sky }), drop(168, 129, 0.7, { fill: P.sky })),
    pen(path(L), path(R), gleam(76, 72, 68, 104, 3), gleam(166, 72, 174, 104, 3), drop(72, 129, 0.7), drop(168, 129, 0.7),
      path(LINK, { 'stroke-width': 2.2 })),
    pen(path('M104 16 L117 50 M136 16 L123 50 M104 16 C104 4 136 4 136 16', { 'stroke-width': 5 }),
      path('M114 46 L112 62 M126 46 L128 62', { 'stroke-width': 4 })),
  ));
}

{
  // A breaded schnitzel over the plate, with a wheel of lemon and parsley.
  const S = 'M34 126 C30 110 46 100 62 102 C68 86 94 82 110 90 C126 76 156 80 166 92 C188 90 208 102 204 118 C214 132 198 148 180 146 C170 160 144 162 128 154 C110 166 82 164 74 152 C54 156 36 142 34 126 Z';
  const WEDGE = 'M132 100 C146 92 178 92 196 104 C190 128 170 138 156 134 C144 130 136 118 132 100 Z';
  const crumbs: Pt[] = [[52, 122], [66, 110], [70, 136], [86, 100], [88, 124], [96, 146], [108, 108], [112, 132], [126, 96], [128, 144], [60, 140], [146, 140], [168, 142], [188, 128], [80, 148], [118, 154], [190, 112], [140, 88]];
  const PARS = 'M72 96 C60 92 62 78 74 80 C74 68 92 68 92 80 C104 76 110 90 98 94 C94 102 80 102 72 96 Z';
  draw('das Schnitzel', picture(
    pen(plate(120, 138, 108)),
    pen(path(S, paper)),
    pencil(path(S, { fill: P.camel })),
    pen(path(S), path(crumbs.map(([x, y]) => d`M${x - 3} ${y} C${x - 2} ${y - 4} ${x + 2} ${y - 4} ${x + 3} ${y - 1}`).join(' '), thin), path(WEDGE, paper), path(PARS, paper)),
    pencil(path(WEDGE, { fill: P.ochre }), path(PARS, { fill: P.leaf })),
    pen(path(WEDGE), path('M139 103 C150 98 174 98 188 106 C182 121 168 129 158 127 C149 123 142 114 139 103 Z M163 100 L163 127 M163 100 L147 120 M163 100 L180 122', thin), path(PARS), path('M76 88 L86 94 M84 78 L85 92', fine)),
  ));
}

{
  // A seared steak on a board, grill stripes and a rim of fat; a cut slice shows it pink.
  const bd = board(18, 222, 130, 30, P.camel);
  const TOP = 'M34 104 C36 76 70 66 102 74 C132 72 158 88 154 108 C152 126 124 132 100 126 C74 134 34 130 34 104 Z';
  const BODY = 'M34 104 C36 76 70 66 102 74 C132 72 158 88 154 108 L154 124 C152 142 124 148 100 142 C74 150 34 146 34 120 Z';
  const FAT = 'M44 98 C50 80 76 76 102 82 C124 80 142 88 146 100';
  const SL = 'M168 148 C160 124 164 92 184 88 C204 86 214 118 208 144 C204 156 176 160 168 148 Z';
  const IN = 'M175 141 C170 122 173 100 185 97 C197 96 204 120 200 139 C196 148 180 150 175 141 Z';
  draw('das Steak', picture(
    pencil(bd.fill),
    pen(bd.ink.replace(/<circle[^>]*\/>/, ''), path(BODY, paper)),
    pencil(path(BODY, { fill: P.brown })),
    pen(path(BODY), path(TOP), path(FAT, { 'stroke-width': 1.8 }),
      path('M54 108 L80 88 M68 118 L108 88 M88 120 L128 90 M112 118 L140 98', { 'stroke-width': 4 }), path(SL, paper)),
    pencil(path(SL, { fill: P.brown }), path(IN, { fill: P.coral })),
    pen(path(SL), path(IN, thin), path('M182 114 C188 118 190 126 188 132', fine)),
  ));
}

{
  // Raw mince heaped in the butcher's tray: short curly strands every way, flecks of fat.
  const BACK = 'M22 108 L218 108 L206 128 L34 128 Z';
  const MOUND = 'M36 142 C28 132 36 122 46 120 C40 106 54 96 66 100 C64 84 84 74 98 82 C100 64 128 60 138 74 C152 64 174 72 172 88 C190 82 204 98 194 110 C210 112 214 132 200 144 Z';
  const FRONTW = 'M20 136 L220 136 L206 170 C205 173 202 174 198 174 L42 174 C38 174 35 173 34 170 Z';
  // Strands [x, y, angle], each a small S of mince.
  const bits: [number, number, number][] = [
    [110, 76, 10], [130, 82, -35], [92, 90, 45], [114, 94, -10], [156, 86, 30], [144, 100, -50], [68, 108, -25], [90, 110, 15], [118, 112, 60], [168, 108, -15],
    [186, 104, 40], [52, 130, 20], [78, 128, -45], [102, 128, 30], [134, 124, -20], [156, 128, 45], [184, 126, -30]];
  const strand = ([x, y, a]: [number, number, number]) => lay('M-13 0 C-11 -8 -4 -8 -1 0 C2 7 9 7 12 -1', [x, y], a);
  const patches: [number, number, number, number][] = [[102, 88, 18, 9], [158, 98, 16, 10], [72, 122, 18, 9], [126, 126, 20, 9], [182, 122, 13, 9]];
  draw('das Hackfleisch', picture(
    pen(path(BACK, paper)),
    pencil(path(MOUND, { fill: P.coral }), ...patches.map(([x, y, rx, ry]) => ellipse(x, y, rx, ry, { fill: P.brick }))),
    pen(path(MOUND), path(bits.map(strand).join(' '), { 'stroke-width': 2 }),
      ...[[104, 104], [140, 90], [78, 100], [166, 118], [112, 126], [62, 122]].map(([x, y]) => circle(x, y, 2.5, { fill: 'paper', ...fine }))),
    pen(path(FRONTW, paper)),
    pencil(path(FRONTW, { fill: P.sky })),
    pen(path(FRONTW), path('M22 108 L20 136 M218 108 L220 136'), path('M32 146 L208 146', fine)),
  ));
}

{
  // A stack of thin pancakes, syrup running over the edge, a pat of butter on top.
  const STACK = 'M46 92 C40 70 200 70 194 92 C204 98 190 104 196 108 C206 114 190 118 196 124 C206 130 190 134 194 140 C200 166 40 166 46 140 C50 134 34 130 44 124 C50 118 34 114 44 108 C50 104 36 98 46 92 Z';
  const TOP = 'M46 92 C40 68 200 68 194 92 C200 114 40 114 46 92 Z';
  const SYR = 'M76 88 C84 76 156 76 166 88 C176 96 160 100 154 102 C154 112 154 124 148 124 C141 124 144 110 140 104 C128 106 110 106 102 104 C100 110 102 138 94 138 C87 138 90 114 86 100 C74 98 72 94 76 88 Z';
  const BUT = 'M102 72 L132 68 L142 80 L142 90 L112 94 L102 84 Z';
  draw('der Pfannkuchen', picture(
    pen(plate(120, 152, 106), path(STACK, paper)),
    pencil(path(STACK, { fill: P.camel })),
    pen(path(STACK), path(TOP), path('M44 108 C54 130 186 130 196 108 M44 124 C54 146 186 146 196 124 M46 140 C56 162 184 162 194 140'), path(SYR, paper)),
    pencil(path(SYR, { fill: P.brown })),
    pen(path(SYR), path(BUT, paper)),
    pencil(path(BUT, { fill: P.ochre })),
    pen(path(BUT), path('M102 72 L112 82 L142 80 M112 82 L112 94', thin)),
  ));
}

{
  // A cream torte on a cake stand, rosettes and cherries on top, one slice cut out to
  // show the layers.
  const T = [120, 74, 76, 22] as const; const B = [120, 130, 76, 22] as const;
  const a1 = onEllipse(...T, 112); const a0 = onEllipse(...T, 62);
  const b1 = onEllipse(...B, 112); const b0 = onEllipse(...B, 62);
  const C: Pt = [120, 74];
  const TOP = `M${P2(a1)}${arc(...T, 112, 422)} L${P2(C)} Z`;
  const SIDE = `M44 74 L44 130${arc(...B, 180, 112)} L${P2(a1)}${arc(...T, 112, 180)} Z M196 74 L196 130${arc(...B, 0, 62)} L${P2(a0)}${arc(...T, 62, 0)} Z`;
  const CUTL = `M${P2(a1)} L120 74 L120 130 L${P2(b1)} Z`;
  const CUTR = `M${P2(a0)} L120 74 L120 130 L${P2(b0)} Z`;
  const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const band = (e: Pt, f: Pt, t0: number, t1: number) =>
    `M${P2(lerp(C, [120, 130], t0))} L${P2(lerp(e, f, t0))} L${P2(lerp(e, f, t1))} L${P2(lerp(C, [120, 130], t1))} Z`;
  const bands = [band(a1, b1, 0.2, 0.42), band(a1, b1, 0.64, 0.86), band(a0, b0, 0.2, 0.42), band(a0, b0, 0.64, 0.86)];
  const tops = [150, 190, 230, 270, 310, 350, 30].map((a) => onEllipse(120, 74, 58, 15.5, a));
  const DRIP = `M44 74${arc(...T, 180, 112)} L${P2([a1[0], a1[1] + 8])} C84 106 88 96 76 96 C70 98 74 110 66 108 C60 104 62 94 54 92 C48 92 46 88 44 86 Z M${P2(a0)}${arc(...T, 62, 0)} L196 86 C190 88 190 104 182 102 C176 100 180 92 170 96 C164 100 166 108 ${P2([a0[0], a0[1] + 10])} Z`;
  const STAND = 'M24 130 C24 146 74 160 120 160 C166 160 216 146 216 130 L216 134 C216 150 166 166 120 166 C74 166 24 150 24 134 Z';
  draw('die Torte', picture(
    pen(ellipse(120, 132, 98, 29, paper), path('M110 160 C112 168 104 172 88 175 L152 175 C136 172 128 168 130 160', paper)),
    pen(path(TOP, paper), path(SIDE, paper), path(CUTL, paper), path(CUTR, paper)),
    pencil(path(CUTL, { fill: P.camel }), path(CUTR, { fill: P.camel }), ...bands.map((s) => path(s, { fill: P.coral })), path(DRIP, { fill: P.coral })),
    pen(path(TOP), path(SIDE), path(CUTL), path(CUTR), path(bands.join(' '), fine), path(DRIP, thin),
      ...tops.map(([x, y]) => path(d`M${x - 8} ${y + 2} C${x - 10} ${y - 5} ${x - 4} ${y - 5} ${x - 3} ${y - 4} C${x - 2} ${y - 9} ${x + 3} ${y - 9} ${x + 3} ${y - 4} C${x + 9} ${y - 6} ${x + 11} ${y} ${x + 8} ${y + 2} C${x + 3} ${y + 5} ${x - 3} ${y + 5} ${x - 8} ${y + 2} Z`, paper))),
    pencil(...tops.map(([x, y]) => circle(x, y - 9, 6.5, { fill: P.brick }))),
    pen(...tops.map(([x, y]) => circle(x, y - 9, 6.5))),
  ));
}

{
  // A whole chocolate cake under running glaze, one slice gone and dark inside; in front
  // a bar of chocolate, its wrapper peeled back and a corner broken off.
  const T = [100, 48, 78, 25] as const; const B = [100, 106, 78, 25] as const;
  const a1 = onEllipse(...T, 128); const a0 = onEllipse(...T, 82);
  const b1 = onEllipse(...B, 128); const b0 = onEllipse(...B, 82);
  const TOP = `M${P2(a1)}${arc(...T, 128, 442)} L100 48 Z`;
  const SIDE = `M22 48 L22 106${arc(...B, 180, 128)} L${P2(a1)}${arc(...T, 128, 180)} Z M178 48 L178 106${arc(...B, 0, 82)} L${P2(a0)}${arc(...T, 82, 0)} Z`;
  const CUTL = `M${P2(a1)} L100 48 L100 106 L${P2(b1)} Z`;
  const CUTR = `M${P2(a0)} L100 48 L100 106 L${P2(b0)} Z`;
  // The glaze's lower edge on the side, left of the gap and right of it.
  const DRIPS = `M22 62 C26 60 27 84 34 84 C41 84 38 68 44 70 C48 72 48 80 ${P2([a1[0], a1[1] + 12])} M${P2([a0[0], a0[1] + 14])} C116 84 114 100 122 100 C130 100 127 74 135 74 C143 74 140 88 148 86 C156 84 152 62 160 64 C168 66 166 78 172 74 C176 70 176 62 178 60`;
  const tilt = (dd: string) => lay(dd, [160, 148], -9);
  const BAR = tilt('M-60 -8 L-50 -12 L-48 -22 L-38 -20 L-34 -30 L52 -30 L52 30 L-60 30 Z');
  const SQUARES = ['M-54 4 L-32 4 L-32 24 L-54 24 Z', 'M-26 4 L-4 4 L-4 24 L-26 24 Z', 'M-26 -24 L-4 -24 L-4 -4 L-26 -4 Z'].map(tilt).join(' ');
  const WRAP = tilt('M10 -32 L54 -32 C57 -32 58 -30 58 -28 L58 28 C58 30 57 32 54 32 L10 32 Z');
  const FOIL = tilt('M10 -32 L-1 -23 L8 -14 L-2 -4 L9 6 L-1 16 L7 24 L2 32 L18 32 L18 -32 Z');
  const BIT = lay('M-13 -11 L11 -13 L7 -2 L15 3 L11 13 L-13 13 Z', [68, 168], -16);
  draw('der Schokoladenkuchen', picture(
    pencil(path(SIDE, { fill: P.brown }), path(TOP, { fill: P.brown }), path(CUTL, { fill: P.brown }), path(CUTR, { fill: P.brown })),
    pen(path(SIDE), path(TOP), path(CUTL), path(CUTR), path(DRIPS),
      path('M66 68 L82 74 M66 84 L82 90 M66 100 L78 104 M104 74 L108 72 M104 90 L108 88', fine),
      gleam(46, 38, 88, 30, 3), path('M118 30 C136 32 152 38 160 46', thin)),
    pen(path(BAR, paper), path(BIT, paper)),
    pencil(path(BAR, { fill: P.brown }), path(BIT, { fill: P.brown })),
    pen(path(BAR), path(SQUARES, thin), path(BIT), path(FOIL, paper), path(WRAP, paper)),
    pencil(path(FOIL, { fill: P.graphite }), path(WRAP, { fill: P.coral })),
    pen(path(FOIL), path(WRAP), path(tilt('M27 -32 L27 32 M48 -32 L48 32'), thin)),
  ));
}

{
  // A chocolate-chip cookie with a bite out of it, a Butterkeks leaning behind.
  const tooth = (x: number, y: number, w: number, h: number, nx: number, ny: number) => {
    const pts: string[] = [d`M${x} ${y}`];
    const edge = (ax: number, ay: number, bx: number, by: number, k: number, ox: number, oy: number) => {
      for (let i = 0; i < k; i++) {
        const sx = (bx - ax) / k; const sy = (by - ay) / k;
        pts.push(d`Q${ax + sx * (i + 0.5) + ox} ${ay + sy * (i + 0.5) + oy} ${ax + sx * (i + 1)} ${ay + sy * (i + 1)}`);
      }
    };
    edge(x, y, x + w, y, nx, 0, -8); edge(x + w, y, x + w, y + h, ny, 8, 0);
    edge(x + w, y + h, x, y + h, nx, 0, 8); edge(x, y + h, x, y, ny, -8, 0);
    return `${pts.join(' ')} Z`;
  };
  const KEKS = lay(tooth(-42, -34, 84, 68, 6, 5), [72, 90], -14);
  const COOKIE0 = 'M96 58 C106 57 116 59 124 63 C118 74 126 84 136 82 C134 94 144 102 156 98 C158 104 160 110 160 116 C160 150 130 174 96 174 C60 174 34 148 34 116 C34 84 62 58 96 58 Z';
  const COOKIE = mapPath(COOKIE0, ([x, y]) => [x + 40, y]);
  const chips: [number, number, number][] = [[70, 90, 0], [102, 80, 30], [62, 128, 60], [96, 116, 10], [132, 122, 45], [86, 152, 20], [118, 150, 75]];
  const chip = 'M-8 -3 C-6 -9 4 -9 8 -3 C11 3 4 8 -2 7 C-9 6 -10 1 -8 -3 Z';
  draw('der Keks', picture(
    pencil(shadow(124, 96, 175), path(KEKS, { fill: P.camel })),
    pen(path(KEKS), path(lay(roundRect(-32, -24, 64, 48, 6), [72, 90], -14), thin), ...[[46, 80], [64, 75], [82, 70], [52, 100], [56, 118]].map(([x, y]) => circle(x, y, 2, thin))),
    pen(path(COOKIE, paper)),
    pencil(path(COOKIE, { fill: P.camel })),
    pen(path(COOKIE), path('M92 106 L98 104 M152 98 L156 102 M120 136 L124 134 M158 132 L152 136 M112 156 L116 158', thin)),
    pencil(...chips.map(([x, y, a]) => path(lay(chip, [x + 40, y], a), { fill: P.brown }))),
    pen(...chips.map(([x, y, a]) => path(lay(chip, [x + 40, y], a))), path('M188 76 L192 74 L193 79 Z M180 64 L183 63 M204 88 L208 86', thin)),
  ));
}

{
  // Sweets: a swirled lollipop and two bonbons in twisted wrappers.
  const sweet = (at: Pt, a: number) => ({
    body: lay('M-24 0 C-24 -24 24 -24 24 0 C24 24 -24 24 -24 0 Z', at, a),
    ends: lay('M-23 -3 L-44 -15 C-40 -6 -48 0 -40 4 C-46 8 -42 12 -44 16 L-23 4 Z M23 -3 L44 -15 C40 -6 48 0 40 4 C46 8 42 12 44 16 L23 4 Z', at, a),
    folds: lay('M-23 0 L-38 -7 M-23 1 L-38 7 M23 0 L38 -7 M23 1 L38 7 M-10 -17 C-18 -6 -18 6 -10 17 M10 -17 C2 -6 2 6 10 17', at, a),
  });
  const s1 = sweet([68, 146], -14); const s2 = sweet([170, 148], 18);
  const sp = (cx: number, cy: number) => {
    let s = d`M${cx} ${cy}`; let r = 0; let t = 0;
    for (let i = 0; i < 40; i++) { t += 0.36; r += 0.93; s += d` L${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`; }
    return s;
  };
  draw('die Süßigkeit', picture(
    pen(path(roundRect(116, 98, 8, 76, 4), paper), circle(120, 66, 42, paper)),
    pencil(circle(120, 66, 42, { fill: P.coral })),
    pen(circle(120, 66, 42), path(sp(120, 66), { 'stroke-width': 2.2 })),
    pencil(path(s1.body, { fill: P.sky }), path(s1.ends, { fill: P.sky }), path(s2.body, { fill: P.ochre }), path(s2.ends, { fill: P.ochre })),
    pen(path(s1.body), path(s1.ends), path(s1.folds, thin), path(s2.body), path(s2.ends), path(s2.folds, thin)),
  ));
}

{
  // A bust in profile blowing a big pink bubble. The kit has no close-up, so the bust is
  // drawn here: the hair's outer edge is the head's own circle.
  const H = [64, 76, 36, 36] as const;
  const head = circle(H[0], H[1], H[2]);
  const HAIRLINE = 'C50 98 56 90 56 80 C58 66 68 56 92 53';
  const HAIR = `M${P2(onEllipse(...H, -40))}${arc(...H, -40, -238)} ${HAIRLINE} Z`;
  const NECK = 'M50 108 L50 140 L80 140 L80 108 Z';
  const SHIRT = 'M50 132 C44 142 12 146 10 193 L126 193 C124 148 88 142 80 132 C74 142 58 142 50 132 Z';
  const LIP = 'M96 90 L104 85 L104 107 L96 101 Z';
  const B: [number, number, number] = [154, 96, 52];
  draw('der Kaugummi', picture(
    pencil(path(NECK, { fill: P.skin2 }), path(SHIRT, { fill: P.coral })),
    pen(path('M50 108 L50 132 M80 108 L80 132'), path('M50 132 C44 142 12 146 10 193 M80 132 C88 142 124 148 126 193 M50 132 C58 142 74 142 80 132'), circle(H[0], H[1], H[2], { fill: 'paper', stroke: 'none' })),
    pencil(head.replace('/>', ` fill="${P.skin2}"/>`), path(HAIR, { fill: P.brown })),
    pen(head, path(`M${P2(onEllipse(...H, 122))} ${HAIRLINE}`), path(LIP, paper)),
    pencil(path(LIP, { fill: P.coral }), circle(...B, { fill: P.coral })),
    pen(path(LIP), circle(...B), gleam(134, 68, 118, 94, 8), path('M174 130 C186 122 192 110 193 98', thin)),
  ));
}

{
  // A pineapple with its diamond skin and spiky crown.
  const BODY = 'M120 76 C154 76 168 100 168 126 C168 156 150 174 120 174 C90 174 72 156 72 126 C72 100 86 76 120 76 Z';
  const CROWN = 'M102 80 C92 76 76 72 62 54 C80 56 90 60 98 66 C92 52 88 40 90 24 C102 36 108 46 112 58 C112 40 116 24 124 10 C130 26 130 40 128 58 C134 44 142 34 156 28 C152 46 146 56 142 66 C154 58 166 56 180 58 C166 74 150 76 138 80 Z';
  const lines: string[] = [];
  const inE = (x: number, y: number) => ((x - 120) / 46) ** 2 + ((y - 125) / 48) ** 2 <= 1;
  for (const dir of [1, -1]) for (let k = -72; k <= 72; k += 24) {
    const pts: Pt[] = [];
    for (let t = -70; t <= 70; t += 2) { const x = 120 + t * 0.707 + k * 0.707 * dir; const y = 125 + (t * dir - k) * 0.707; if (inE(x, y)) pts.push([x, y]); }
    if (pts.length > 6) lines.push(`M${P2(pts[0])} L${P2(pts[pts.length - 1])}`);
  }
  draw('die Ananas', picture(
    pencil(shadow(120, 48, 175)),
    pencil(path(BODY, { fill: P.ochre }), path(CROWN, { fill: P.leaf })),
    pen(path(lines.join(' '), thin), path(BODY), path(CROWN, paper)),
    pencil(path(CROWN, { fill: P.leaf })),
    pen(path(CROWN), path('M104 76 L90 66 M112 70 L100 44 M122 68 L123 32 M132 70 L144 48 M138 76 L158 68', fine)),
  ));
}

{
  // Olives on their sprig, narrow silver leaves, and one stuffed olive cut to show it.
  const STEM = 'M22 56 C70 74 130 70 214 36';
  const leaf = (x: number, y: number, a: number) => lay('M0 0 C14 -13 40 -13 58 0 C40 11 14 11 0 0 Z', [x, y], a);
  const leaves = [leaf(52, 66, -52), leaf(108, 69, -68), leaf(160, 58, -40), leaf(176, 52, 30)];
  const oliv = (x: number, y: number, a: number) => lay('M0 -30 C16 -30 24 -16 24 0 C24 18 14 30 0 30 C-14 30 -24 18 -24 0 C-24 -16 -16 -30 0 -30 Z', [x, y], a);
  const o1 = oliv(70, 122, 14); const o2 = oliv(132, 126, -10);
  draw('die Olive', picture(
    pencil(...leaves.map((l) => path(l, { fill: P.leaf }))),
    pen(path(STEM, { 'stroke-width': 4 }), ...leaves.map((l) => path(l)),
      path('M70 72 C72 80 74 86 76 93 M118 69 C124 80 128 88 130 97', thin)),
    pencil(path(o1, { fill: P.leaf }), path(o2, { fill: P.brown })),
    pen(path(o1), path(o2), gleam(58, 108, 56, 130, 4), gleam(120, 112, 120, 134, 4)),
    pencil(ellipse(190, 150, 25, 23, { fill: P.leaf }), circle(190, 150, 9, { fill: P.brick })),
    pen(ellipse(190, 150, 25, 23), ellipse(190, 150, 18, 16.5, thin), circle(190, 150, 9)),
  ));
}

{
  // A bunch of green grapes with a vine leaf and a curling tendril.
  const g: Pt[] = [[74, 82], [105, 80], [136, 82], [167, 80], [89, 109], [120, 108], [151, 109], [104, 136], [136, 135], [120, 162]];
  const LEAF = 'M124 46 C132 40 130 30 140 28 C146 34 150 30 154 18 C162 28 172 22 180 24 C178 34 188 38 198 40 C188 46 190 54 190 60 C178 56 172 62 166 66 C160 56 140 58 124 46 Z';
  draw('die Traube', picture(
    pencil(shadow(120, 40, 176)),
    pencil(...g.map(([x, y]) => circle(x, y, 16, { fill: P.leaf })), path(LEAF, { fill: P.leaf })),
    pen(...g.map(([x, y]) => circle(x, y, 15.5)), path(LEAF),
      path('M124 46 L170 38 M146 42 L156 30 M156 40 L174 52', fine),
      path('M112 64 C112 50 116 38 108 24 M112 48 C116 46 120 46 124 46', { 'stroke-width': 4 }),
      path('M110 40 C92 30 70 36 74 50 C78 60 92 52 84 46', thin),
      ...g.map(([x, y]) => path(d`M${x - 9} ${y - 2} C${x - 9} ${y - 7} ${x - 6} ${y - 9} ${x - 2} ${y - 10}`, thin))),
  ));
}

{
  // A pair of cherries on their joined stalks, one leaf.
  const L = 'M76 112 C86 102 112 108 110 138 C108 164 92 174 76 174 C58 174 42 162 42 138 C42 110 66 102 76 112 Z';
  const R = lay(L, [88, -8]);
  const LEAF = 'M130 36 C144 14 176 12 202 28 C186 50 154 56 130 36 Z';
  draw('die Kirsche', picture(
    pencil(shadow(120, 84, 175)),
    pencil(path(L, { fill: P.brick }), path(R, { fill: P.brick }), path(LEAF, { fill: P.leaf })),
    pen(path(L), path(R), path('M76 112 C82 80 102 52 130 34 M164 104 C158 80 146 56 130 34 M130 34 L126 24', { 'stroke-width': 3.6 }),
      path(LEAF), path('M134 36 C154 34 172 32 190 30', thin), gleam(60, 128, 62, 152, 4), gleam(148, 120, 150, 144, 4),
      path('M70 112 C72 115 80 115 83 112 M158 104 C160 107 168 107 171 104', thin)),
  ));
}

{
  // A walnut whole, and one half open with the crinkled kernel.
  const WHOLE = 'M74 76 C80 84 116 92 116 128 C116 156 96 174 72 174 C46 174 28 156 28 128 C28 92 66 86 74 76 Z';
  const HALF = 'M168 72 C176 82 214 90 214 128 C214 158 192 174 168 174 C144 174 122 158 122 128 C122 90 160 82 168 72 Z';
  const KER = 'M165 94 C156 90 146 96 147 104 C136 106 132 118 140 126 C132 134 136 148 146 148 C146 160 158 164 165 156 Z M171 94 C180 90 190 96 189 104 C200 106 204 118 196 126 C204 134 200 148 190 148 C190 160 178 164 171 156 Z';
  draw('die Nuss', picture(
    pencil(shadow(120, 96, 175)),
    pencil(path(WHOLE, { fill: P.camel }), path(HALF, { fill: P.camel })),
    pen(path(WHOLE), path(HALF), path('M74 78 C66 108 66 146 72 174'),
      path('M46 108 C54 112 48 122 56 126 C48 134 54 142 46 148 M56 98 C62 104 58 108 64 114 M50 158 C56 154 60 158 62 164 M94 102 C86 108 94 118 84 122 C92 130 84 140 94 146 M86 156 C82 160 86 166 80 168 M100 122 C108 126 102 134 108 140', thin),
      ellipse(168, 126, 38, 41, { fill: 'paper', ...thin })),
    pencil(path(KER, { fill: P.brown })),
    pen(path(KER), path('M165 108 C158 106 154 114 160 118 C150 120 148 128 156 132 C150 138 154 144 162 140 M171 108 C178 106 182 114 176 118 C186 120 188 128 180 132 C186 138 182 144 174 140', thin)),
  ));
}

{
  // A blue plum with its crease, and a half cut open: yellow flesh round the stone.
  const W = 'M76 66 C104 60 118 90 116 120 C114 152 98 174 72 174 C46 174 28 150 30 116 C32 84 50 62 76 66 Z';
  const H = 'M168 72 C194 68 212 94 212 124 C212 154 194 174 168 174 C142 174 126 154 126 124 C126 94 144 70 168 72 Z';
  const F = 'M168 82 C188 80 202 100 202 124 C202 148 188 164 169 164 C150 164 136 148 136 124 C136 100 150 82 168 82 Z';
  const ST = 'M169 98 C180 108 184 118 184 126 C184 140 176 150 169 150 C162 150 154 140 154 126 C154 116 160 108 169 98 Z';
  draw('die Pflaume', picture(
    pencil(path(W, { fill: P.sky }), path(H, { fill: P.sky })),
    pen(path(W), path(H), path(F, paper), path('M76 68 C60 90 56 140 72 173'), path('M76 66 C76 56 80 48 88 42', { 'stroke-width': 4 }), gleam(46, 94, 44, 130, 5)),
    pencil(path(F, { fill: P.ochre }), path(ST, { fill: P.brown })),
    pen(path(F), path(ST), path('M164 116 C170 124 162 132 169 142 M176 118 L174 128', fine), path('M168 82 L169 98 M169 150 L169 164', fine)),
  ));
}

{
  // A lemon with its two nubs, a leaf, and a cut half in front.
  const L = 'M28 104 C28 98 34 96 40 96 C52 68 80 54 110 58 C134 60 156 76 164 92 C172 90 180 94 178 102 C176 108 170 108 166 108 C160 140 128 156 98 154 C68 154 44 136 38 112 C32 112 28 110 28 104 Z';
  const LEAF = 'M108 58 C112 32 142 20 170 30 C162 54 134 66 108 58 Z';
  draw('die Zitrone', picture(
    pencil(shadow(124, 90, 174)),
    pencil(path(L, { fill: P.ochre }), path(LEAF, { fill: P.leaf })),
    pen(path(L), path(LEAF), path('M110 56 C128 46 144 40 160 34', thin), gleam(60, 84, 52, 116, 4),
      path('M80 80 L81 80 M106 74 L107 74 M94 98 L95 98 M126 88 L127 88 M70 118 L71 118 M112 136 L113 136 M84 140 L85 140', { 'stroke-width': 2.4 })),
    pen(circle(168, 134, 40, paper)),
    pencil(circle(168, 134, 40, { fill: P.ochre })),
    pen(circle(168, 134, 40), circle(168, 134, 31, { fill: 'paper', ...thin })),
    pencil(...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => path(lay('M6 0 L24 -8 C27 -3 27 3 24 8 Z', [168, 134], a + 22), { fill: P.ochre }))),
    pen(...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => path(lay('M6 0 L24 -8 C27 -3 27 3 24 8 Z', [168, 134], a + 22), thin))),
  ));
}

{
  // A vanilla orchid and two long, dark, wrinkled pods tied with twine.
  const P1 = 'M26 150 C72 132 128 100 168 52 C172 46 180 50 177 56 C146 112 90 148 32 160 C25 161 21 153 26 150 Z';
  const P3 = lay(P1, [36, 18]);
  const petal = (a: number, k = 1) => mapPath('M0 0 C-12 -10 -14 -30 0 -44 C14 -30 12 -10 0 0 Z', ([x, y]) => place([74, 70], a)([x * k, y * k]));
  const petals = [0, 72, 144, 216, 288].map((a) => petal(a));
  const LIP = 'M74 70 C58 76 60 98 74 100 C88 98 90 76 74 70 Z';
  draw('die Vanille', picture(
    pencil(path(P3, { fill: P.brown }), path(P1, { fill: P.brown })),
    pen(path(P3), path(P1), path('M40 154 C90 140 138 108 170 60 M76 172 C126 158 174 126 206 78', fine)),
    pen(...petals.map((p) => path(p, paper))),
    pencil(path(LIP, { fill: P.ochre })),
    pen(path(LIP), circle(74, 76, 5, paper), path('M74 56 L74 40 M87 66 L102 61 M61 66 L46 61', fine)),
  ));
}

{
  // A Steinpilz and a small one beside it, in a tuft of grass.
  const CAP = 'M32 100 C32 58 68 34 106 34 C146 34 180 58 180 100 C180 114 150 112 106 112 C62 112 32 114 32 100 Z';
  const STEM = 'M84 110 C86 128 70 140 72 156 C74 172 90 176 106 176 C122 176 138 172 140 156 C142 140 126 128 128 110 Z';
  const CAP2 = 'M150 140 C150 118 166 108 182 108 C198 108 214 120 214 140 C214 148 198 146 182 146 C166 146 150 148 150 140 Z';
  const STEM2 = 'M172 146 C172 156 166 164 168 170 C170 176 194 176 196 170 C198 164 192 156 192 146 Z';
  const GRASS = 'M22 176 L30 156 L38 172 L46 150 L54 172 L64 160 L72 176 Z M138 176 L146 160 L154 172 L162 156 L170 176 Z M196 176 L206 156 L210 172 L222 162 L222 176 Z';
  draw('der Pilz', picture(
    pen(path(STEM, paper), path(STEM2, paper)),
    pencil(path(STEM, { fill: P.camel }), path(STEM2, { fill: P.camel }), path(CAP, { fill: P.brown }), path(CAP2, { fill: P.brown })),
    pen(path(STEM), path(STEM2), path(CAP), path(CAP2), path('M42 108 C70 100 142 100 170 108', thin),
      path('M94 132 L96 142 M112 136 L111 148 M100 154 L102 162 M122 156 L120 162', fine), gleam(56, 68, 46, 92, 5), path(GRASS, paper)),
    pencil(path(GRASS, { fill: P.leaf })),
    pen(path(GRASS)),
  ));
}

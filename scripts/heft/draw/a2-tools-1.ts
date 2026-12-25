// A2 tools 1: hand tools, hardware, the electrics, the parts of a car, and the people who
// work on them. A tool is its silhouette: big, slanting, from its most familiar side.
// The pairs are built apart: the nail stands in a block and the screw lies loose with its
// thread and cross slot; the wheel is a wooden cart wheel with spokes, the tyre a fat
// rubber ring; the charger is the plug and its lead, charging is the phone filling up.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect,
  hand, person, figure, layers3, gleam, drop, circlePath, mapPath, turn, warp, line,
  type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A shape drawn upright, turned about o. */
const tilt = (o: Pt, deg: number) => (s: string) => mapPath(s, turn(o, deg));

/** The kit's fist without its two cuff strokes, turned and a quarter larger, with a
 *  sleeve running from its wrist to \`to\`, rounded off. */
function reach(at: Pt, deg: number, face: 1 | -1, to: Pt, skin: string) {
  const h = hand(at[0], at[1], skin, face);
  const f = (s: string) => warp(s, (p) => turn(at, deg)([at[0] + (p[0] - at[0]) * 1.3, at[1] + (p[1] - at[1]) * 1.3]), () => 1);
  const ink = h.ink.match(/<path[^>]*\/>/g) ?? [];
  const w = turn(at, deg)([at[0] - 15 * face, at[1]]);
  const dx = to[0] - w[0]; const dy = to[1] - w[1]; const len = Math.hypot(dx, dy);
  const ux = dx / len; const uy = dy / len;
  const q = (o: Pt, side: number, along = 0): Pt => [o[0] - uy * side + ux * along, o[1] + ux * side + uy * along];
  const a = q(w, 10); const b = q(to, 14); const e = q(to, -14); const g = q(w, -10);
  const sleeve = d`M${a[0]} ${a[1]} L${b[0]} ${b[1]} C${q(to, 12, 12)[0]} ${q(to, 12, 12)[1]} ${q(to, -12, 12)[0]} ${q(to, -12, 12)[1]} ${e[0]} ${e[1]} L${g[0]} ${g[1]} Z`;
  return { sleeve, mask: f(h.mask), fill: f(h.fill), ink: f([ink[0], ink[2], ink[3]].join('')) };
}

// ====================================================================================
// Tools and hardware.

{
  // Three tools side by side, fanned: a claw hammer, a screwdriver, an open spanner.
  const L = tilt([66, 150], -14); const R = tilt([174, 150], 14);
  const SHAFT = L('M59 66 H73 L76 168 C76 176 56 176 56 168 Z');
  const HEAD = L('M28 68 C28 46 42 34 60 34 H78 V38 H90 C94 38 96 40 96 44 V60 C96 64 94 66 90 66 H78 V70 H56 V56 C46 54 36 58 28 68 Z');
  const GRIP = 'M108 106 C108 100 132 100 132 106 C136 130 134 156 130 170 C128 176 112 176 110 170 C106 156 104 130 108 106 Z';
  const BLADE = 'M116 102 V44 L113 34 V24 H127 V34 L124 44 V102 Z';
  const SPAN = R('M165 78 C150 72 146 54 154 42 C156 39 159 37 162 36 L162 54 L174 62 L186 54 L186 36 C189 37 192 39 194 42 C202 54 198 72 183 78 L182 142 C190 147 192 160 186 168 C180 176 168 176 162 168 C156 160 158 147 166 142 Z');
  const HOLE = R(circlePath(174, 157, 6, true));
  draw('das Werkzeug', picture(
    pencil(path(SHAFT, { fill: P.camel }), path(HEAD, { fill: P.graphite }), path(GRIP, { fill: P.coral }), path(BLADE, { fill: P.graphite }), path(SPAN + ' ' + HOLE, { fill: P.graphite })),
    pen(path(SHAFT), path(HEAD), path(L('M78 38 V66'), { 'stroke-width': 1.8 }), path(GRIP), path(BLADE), path('M116 112 V160 M124 112 V160', { 'stroke-width': 1.6 }), path(SPAN), path(HOLE)),
  ));
}

{
  // A nail knocked half into a block of wood: the flat head, the ridged neck, the shank
  // going into the split grain. No hammer, so the nail is the subject.
  const BLOCK = 'M36 140 H204 V174 H36 Z';
  const TOP = 'M36 140 L58 122 H214 L204 140 Z';
  const END = 'M204 140 L214 122 V156 L204 174 Z';
  const T = tilt([120, 132], 10);
  const SHANK = T('M113 36 H127 L125.5 132 H114.5 Z');
  const HEAD = T('M94 28 C94 17 146 17 146 28 V32 C146 43 94 43 94 32 Z');
  const CAP = T('M94 29 C96 38 144 38 146 29');
  draw('der Nagel', picture(
    pencil(path(BLOCK, { fill: P.camel }), path(TOP, { fill: P.camel }), path(END, { fill: P.brown })),
    pen(path(BLOCK), path(TOP), path(END), path('M48 152 C78 148 100 158 134 153 S180 150 192 154 M52 164 C80 162 110 168 140 163', { 'stroke-width': 1.5 }),
      path('M104 134 L86 137 M132 132 L150 127 M108 128 L96 125', { 'stroke-width': 1.8 })),
    pen(path(SHANK, { fill: 'paper' }), path(HEAD, { fill: 'paper' })),
    pencil(path(SHANK, { fill: P.graphite }), path(HEAD, { fill: P.graphite })),
    pen(path(SHANK), path(HEAD), path(CAP, { 'stroke-width': 1.8 }), path(T('M114 50 L126 47 M114 58 L126 55 M114 66 L126 63'), { 'stroke-width': 1.8 })),
  ));
}

{
  // A wood screw lying slantwise: the round head with its cross slot, the coarse thread
  // winding down to a sharp point.
  const T = tilt([120, 100], -42);
  const teeth: string[] = [];
  let right = 'M134 74'; let left = '';
  for (let i = 0; i < 6; i++) {
    const y = 80 + i * 17; const w = i < 4 ? 14 : 14 - (i - 3) * 4;
    right += d` L${120 + w} ${y} L${120 + w + 11} ${y + 7} L${120 + w - 1} ${y + 13}`;
    left = d` L${120 - w + 1} ${y + 19} L${120 - w - 11} ${y + 11} L${120 - w} ${y + 4}` + left;
    teeth.push(d`M${120 - w - 6} ${y + 11} L${120 + w + 6} ${y + 6}`);
  }
  const BODY = T(right + ' L120 192' + left + ' L106 74 Z');
  const NECK = T('M84 46 H156 C152 62 140 68 134 76 H106 C100 68 88 62 84 46 Z');
  const HEAD = T('M84 46 C84 16 156 16 156 46 C156 58 84 58 84 46 Z');
  const SLOT = T('M115 27 H125 L124 38 L142 39 V47 L124 46 L125 54 H115 L116 46 L98 47 V39 L116 38 Z');
  const shrink = (s: string) => mapPath(s, ([x, y]) => [120 + (x - 120) * 0.9, 100 + (y - 104) * 0.9]);
  draw('die Schraube', picture(
    pencil(path(shrink(BODY), { fill: P.graphite }), path(shrink(NECK), { fill: P.graphite }), path(shrink(HEAD), { fill: P.ochre })),
    pen(path(shrink(BODY)), path(shrink(T(teeth.join(' '))), { 'stroke-width': 2 }), path(shrink(NECK), { fill: 'paper', stroke: 'none' })),
    pencil(path(shrink(NECK), { fill: P.graphite })),
    pen(path(shrink(NECK)), path(shrink(HEAD), { fill: 'paper' }), path(shrink(SLOT))),
  ));
}

{
  // Household scissors, half open, the two blades crossing at the pivot screw, the big
  // coral rings below.
  const T = tilt([120, 100], 24);
  const BLADE_A = T('M112 108 L74 30 C88 38 114 68 130 96 L128 108 Z');
  const BLADE_B = T('M128 108 L166 30 C152 38 126 68 110 96 L112 108 Z');
  const arm = (m: 1 | -1) => {
    const X = (x: number) => 120 + (x - 120) * m;
    return d`M${X(110)} 96 C${X(114)} 112 ${X(108)} 122 ${X(100)} 130 C${X(84)} 120 ${X(60)} 132 ${X(62)} 154 C${X(64)} 178 ${X(100)} 182 ${X(108)} 162 C${X(113)} 150 ${X(108)} 142 ${X(110)} 138 C${X(118)} 130 ${X(128)} 120 ${X(128)} 108 Z`;
  };
  const eye = (m: 1 | -1) => {
    const x = 120 + (85 - 120) * m;
    return d`M${x - 12} 154 C${x - 12} 136 ${x + 12} 136 ${x + 12} 154 C${x + 12} 172 ${x - 12} 172 ${x - 12} 154 Z`;
  };
  const A = T(arm(1) + ' ' + eye(1)); const B = T(arm(-1) + ' ' + eye(-1));
  const [px, py] = turn([120, 100], 24)([120, 102]);
  draw('die Schere', picture(
    pencil(path(BLADE_A, { fill: P.graphite })),
    pen(path(BLADE_A), path(BLADE_B, { fill: 'paper' })),
    pencil(path(BLADE_B, { fill: P.graphite })),
    pen(path(BLADE_B), path(B, { fill: 'paper', stroke: 'none' })),
    pencil(path(B, { fill: P.coral })),
    pen(path(T(arm(-1))), path(T(eye(-1)), { fill: 'paper' }), path(T(arm(1)), { fill: 'paper' }), path(T(eye(1)))),
    pencil(path(A, { fill: P.coral })),
    pen(path(T(arm(1))), path(T(eye(1)), { fill: 'paper' }), circle(px, py, 5.5, { fill: 'paper' }), circle(px, py, 1.5)),
  ));
}

{
  // A torch switched on: the ribbed grip, the flared head, a wide cone of light.
  const T = tilt([104, 112], -22);
  const BODY = T('M30 99 C30 94 34 92 38 92 H112 V132 H38 C34 132 30 130 30 125 Z');
  const HEAD = T('M112 92 L134 80 H146 V144 H134 L112 132 Z');
  const LENS = T('M146 80 C158 80 158 144 146 144 C138 144 138 80 146 80 Z');
  const BEAM = T('M148 82 L206 56 C216 90 216 134 206 168 L148 142 C156 130 156 94 148 82 Z');
  const SW = T('M66 92 V86 C66 83 86 83 86 86 V92 Z');
  draw('die Taschenlampe', picture(
    pencil(path(BEAM, { fill: P.ochre })),
    pen(path(T('M162 90 L204 72 M164 112 H210 M162 134 L204 152'), { 'stroke-width': 2.2 })),
    pen(path(BODY, { fill: 'paper' }), path(HEAD, { fill: 'paper' }), path(LENS, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.leaf }), path(HEAD, { fill: P.leaf }), path(SW, { fill: P.graphite })),
    pen(path(BODY), path(HEAD), path(LENS), path(SW), path(T('M44 93 V131 M54 93 V131 M122 87 V137'), { 'stroke-width': 1.8 })),
  ));
}

{
  // A wooden walking stick with its crook, its brass bands and rubber foot, standing on
  // its own shadow.
  const STICK = 'M126 170 L108 68 C104 46 116 28 138 28 C160 28 174 42 174 62 C174 70 160 70 160 62 C160 50 152 42 139 42 C126 42 120 52 122 66 L140 168 Z';
  const FOOT = 'M124 162 L141 159 L144 172 C144 178 128 180 127 175 Z';
  draw('der Stock', picture(
    pencil(shadow(136, 40, 176), path(STICK, { fill: P.brown }), path(FOOT, { fill: P.graphite })),
    pen(path(STICK), path(FOOT), path('M118 94 C122 100 122 108 120 112 M128 132 C126 138 128 144 131 147', { 'stroke-width': 1.6 }),
      path('M110 78 L124 76 M111 85 L125 83'), path('M110 72 L123 70', { 'stroke-width': 1.6 })),
  ));
}

{
  // A hole dug in the lawn: the dark shaft seen from a little above, its earth walls,
  // the heap of spoil beside it, tufts of grass.
  const LAWN = 'M14 134 C14 100 70 86 120 86 C176 86 226 102 226 134 C226 166 176 182 120 182 C66 182 14 168 14 134 Z';
  const RIM = 'M42 134 C42 116 68 108 100 108 C134 108 158 118 158 136 C158 154 132 164 98 164 C66 164 42 152 42 134 Z';
  const DEEP = 'M48 144 C52 130 74 126 100 126 C128 126 148 134 152 146 C142 158 122 163 98 163 C74 163 56 156 48 144 Z';
  const HEAP = 'M150 142 C160 134 162 102 182 96 C200 92 202 122 214 132 C222 140 216 150 196 152 C176 154 146 152 150 142 Z';
  draw('das Loch', picture(
    pencil(path(LAWN, { fill: P.leaf })),
    pen(path(LAWN), path(RIM, { fill: 'paper' })),
    pencil(path(RIM, { fill: P.brown }), path(HEAP, { fill: P.camel })),
    pen(path(RIM), path(DEEP, { fill: 'paper' })),
    pencil(path(DEEP, { fill: P.brown })),
    pen(path(DEEP), path('M52 128 L62 132 M76 116 L80 124 M118 115 L116 123 M142 124 L134 130 M72 152 L82 154 M112 150 L124 148', { 'stroke-width': 1.8 }),
      path(HEAP, { fill: 'none' }), path('M172 120 L178 116 M188 134 L196 132 M170 140 L178 138 M188 108 L192 112', { 'stroke-width': 1.8 }),
      path('M28 130 L24 118 M29 130 L34 119 M190 170 L188 158 M192 170 L198 160 M60 100 L58 90 M62 100 L68 92', { 'stroke-width': 1.8 })),
  ));
}

{
  // A padlock with its key still in it: the steel shackle, the brass body, the keyhole.
  const SHACKLE = 'M74 96 V66 C74 8 166 8 166 66 V96 H148 V66 C148 32 92 32 92 66 V96 Z';
  const BODY = roundRect(58, 88, 124, 88, 14);
  const BOW = 'M178 134 C178 110 214 110 214 134 C214 158 178 158 178 134 Z';
  const EYE = circlePath(199, 134, 7, true);
  const SHAFT = 'M128 129 H180 V139 H166 V147 H158 V139 H152 V145 H145 V139 H128 Z';
  draw('das Schloss', picture(
    pencil(path(SHACKLE, { fill: P.graphite })),
    pen(path(SHACKLE), path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.ochre })),
    pen(path(BODY), path('M66 104 H174 M66 162 H174', { 'stroke-width': 1.6 }), path('M110 124 C110 110 134 110 130 126 L126 134 L130 152 H110 L114 134 Z', { fill: 'paper' })),
    pen(path(SHAFT, { fill: 'paper' }), path(BOW, { fill: 'paper' })),
    pencil(path(SHAFT, { fill: P.graphite }), path(BOW + ' ' + EYE, { fill: P.graphite })),
    pen(path(SHAFT), path(BOW), path(EYE), path('M122 122 C118 128 118 140 122 146')),
  ));
}

// ====================================================================================
// The electrics.

{
  // Two round cells: one standing with its nipple and plus, one lying beside it.
  const BODY = 'M52 52 C52 40 116 40 116 52 V162 C116 174 52 174 52 162 Z';
  const BAND = 'M52 52 C52 64 116 64 116 52 V86 C116 98 52 98 52 86 Z';
  const NIP = 'M72 44 V32 C72 28 96 28 96 32 V44 C96 48 72 48 72 44 Z';
  const LIE = 'M134 130 H200 C212 130 212 170 200 170 H134 C122 170 122 130 134 130 Z';
  const LBAND = 'M174 130 H200 C212 130 212 170 200 170 H174 C184 160 184 140 174 130 Z';
  const LNIP = 'M209 142 H214 C219 142 219 158 214 158 H209 Z';
  draw('die Batterie', picture(
    pencil(shadow(126, 92, 174), path(BODY, { fill: P.graphite }), path(BAND, { fill: P.coral }), path(NIP, { fill: P.graphite })),
    pen(path(NIP, { fill: 'paper' }), path(BODY), path('M52 52 C52 64 116 64 116 52 M52 86 C52 98 116 98 116 86'), path('M74 76 H94 M84 66 V86', { 'stroke-width': 3 }),
      path('M74 130 H94', { 'stroke-width': 3 })),
    pen(path(LIE, { fill: 'paper' }), path(LNIP)),
    pencil(path(LIE, { fill: P.graphite }), path(LBAND, { fill: P.coral }), path(LNIP, { fill: P.graphite })),
    pen(path(LIE), path(LNIP), path('M174 130 C184 140 184 160 174 170 M134 130 C146 140 146 160 134 170'), path('M186 150 H200 M193 143 V157', { 'stroke-width': 2.2 })),
  ));
}

/** A tube of width w along a run of cubic segments [p0, c1, c2, p1]: its two edges. */
function tube(segs: [Pt, Pt, Pt, Pt][], w: number): string {
  const L: Pt[] = []; const R: Pt[] = [];
  segs.forEach(([a, b, cc, e], s) => {
    for (let i = s ? 1 : 0; i <= 7; i++) {
      const t = i / 7; const u = 1 - t;
      const at = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * cc[k] + t * t * t * e[k];
      const dv = (k: 0 | 1) => u * u * (b[k] - a[k]) + 2 * u * t * (cc[k] - b[k]) + t * t * (e[k] - cc[k]);
      const len = Math.hypot(dv(0), dv(1)) || 1;
      const nx = (-dv(1) / len) * (w / 2); const ny = (dv(0) / len) * (w / 2);
      L.push([at(0) + nx, at(1) + ny]); R.push([at(0) - nx, at(1) - ny]);
    }
  });
  return line(...L, ...R.reverse()) + ' Z';
}

{
  // A cable wound into a coil and tied, its two ends free, each with a small plug.
  const ring = (cx: number, cy: number, rx: number, ry: number, ccw = false) =>
    mapPath(circlePath(0, 0, 100, ccw), ([x, y]) => [cx + (x * rx) / 100, cy + (y * ry) / 100]);
  const COIL = ring(120, 96, 66, 56) + ' ' + ring(120, 96, 34, 28, true);
  const TAIL1 = tube([[[70, 122], [50, 140], [40, 156], [58, 168]]], 9);
  const TAIL2 = tube([[[170, 122], [190, 140], [200, 156], [182, 168]]], 9);
  const PLUG = 'M58 160 H84 V176 H58 Z'; const TIP = 'M84 163 H96 V173 H84 Z';
  const PLUG2 = 'M156 160 H182 V176 H156 Z'; const TIP2 = 'M144 163 H156 V173 H144 Z';
  const TIE = 'M108 38 H132 L129 70 H111 Z';
  draw('das Kabel', picture(
    pen(path(TAIL1), path(TAIL2)),
    pencil(path(TAIL1, { fill: P.coral }), path(TAIL2, { fill: P.coral })),
    pen(path(COIL, { fill: 'paper' })),
    pencil(path(COIL, { fill: P.coral })),
    pen(path(COIL), path(ring(120, 95, 56, 47)), path(ring(121, 97, 45, 37))),
    pen(path(TIE, { fill: 'paper' }), path(PLUG, { fill: 'paper' }), path(PLUG2, { fill: 'paper' }), path(TIP), path(TIP2)),
    pencil(path(TIE, { fill: P.brown }), path(PLUG, { fill: P.graphite }), path(PLUG2, { fill: P.graphite })),
    pen(path(TIE), path(PLUG), path(PLUG2)),
  ));
}

{
  // The phone charger out of the wall: the block with its two round Euro pins and a bolt,
  // the lead looping from it to the little flat plug.
  const BLOCK = roundRect(38, 62, 72, 74, 14);
  const pinA = 'M54 62 V34 C54 26 66 26 66 34 V62 Z'; const pinB = 'M82 62 V34 C82 26 94 26 94 34 V62 Z';
  const LEAD = tube([
    [[74, 140], [72, 180], [126, 186], [144, 162]],
    [[144, 162], [164, 134], [130, 110], [148, 88]],
    [[148, 88], [158, 74], [180, 76], [186, 92]],
  ], 8);
  const PLUG = 'M176 92 H198 V124 C198 128 176 128 176 124 Z';
  const TIP = 'M180 124 H194 V138 C194 141 180 141 180 138 Z';
  const BOLT = 'M80 76 L60 104 H73 L66 124 L90 94 H76 Z';
  draw('das Ladegerät', picture(
    pen(path(LEAD)),
    pencil(path(LEAD, { fill: P.graphite })),
    pen(path(pinA), path(pinB), path(BLOCK, { fill: 'paper' })),
    pencil(path(BLOCK, { fill: P.sky }), path(pinA + ' ' + pinB, { fill: P.graphite })),
    pen(path(BLOCK), path(BOLT, { fill: 'paper' }), rect(66, 134, 16, 9, { fill: 'paper' })),
    pen(path(PLUG, { fill: 'paper' }), path(TIP, { fill: 'paper' })),
    pencil(path(PLUG, { fill: P.sky }), path(TIP, { fill: P.graphite })),
    pen(path(PLUG), path(TIP)),
  ));
}

{
  // A phone charging: the cell on its screen part full with a bolt over it, the lead
  // plugged in underneath and running to the adapter in the wall socket.
  const PHONE = roundRect(34, 18, 92, 148, 14);
  const SCREEN = roundRect(42, 32, 76, 118, 5);
  const CELL = 'M60 54 H100 V134 H60 Z'; const NUB = 'M71 46 H89 V54 H71 Z';
  const FILL = 'M64 94 H96 V130 H64 Z';
  const BOLT = 'M86 66 L68 98 H80 L74 122 L94 88 H82 Z';
  const LEAD = tube([[[80, 172], [80, 192], [138, 190], [150, 164]], [[150, 164], [160, 142], [152, 118], [178, 118]]], 7);
  const PLATE = roundRect(178, 86, 50, 64, 8);
  const BRICK = roundRect(174, 102, 34, 32, 8);
  draw('aufladen', picture(
    pen(path(PHONE)),
    pencil(path(SCREEN, { fill: P.sky })),
    pen(path(SCREEN), path('M70 25 H90', { 'stroke-width': 1.8 }), path(CELL, { fill: 'paper' }), path(NUB, { fill: 'paper' })),
    pencil(path(FILL, { fill: P.leaf })),
    pen(path(FILL, { 'stroke-width': 1.8 }), path(BOLT, { fill: 'paper' })),
    pen(rect(73, 166, 14, 10), path(LEAD), path(PLATE), path(BRICK, { fill: 'paper' })),
    pencil(path(LEAD, { fill: P.graphite }), path(BRICK, { fill: P.graphite })),
  ));
}

{
  // A memory stick, big and slanting, its cap off beside it: the metal tongue with its two
  // square windows, the ring for a lanyard.
  const T = tilt([108, 100], -30);
  const BODY = T(roundRect(30, 76, 104, 48, 12));
  const METAL = T('M134 82 H178 V118 H134 Z');
  const HOLES = T('M152 87 H166 V97 H152 Z M152 103 H166 V113 H152 Z');
  const CAP = mapPath(roundRect(158, 126, 46, 48, 9), turn([181, 150], -8));
  const MOUTH = mapPath('M164 134 H176 V166 H164 Z', turn([181, 150], -8));
  draw('der USB-Stick', picture(
    pen(path(BODY), path(METAL), path(CAP)),
    pencil(path(BODY, { fill: P.coral }), path(METAL, { fill: P.graphite }), path(CAP, { fill: P.coral })),
    pen(path(BODY), path(METAL), path(HOLES, { fill: 'paper' }), path(T('M120 78 V122'), { 'stroke-width': 1.8 }),
      path(T(circlePath(46, 100, 7)), { fill: 'paper' }), path(T(roundRect(66, 90, 36, 20, 6)), { fill: 'paper', 'stroke-width': 1.8 }),
      path(CAP), path(MOUTH, { fill: 'paper', 'stroke-width': 1.8 })),
  ));
}

{
  // A SIM card: the small card with its one corner cut off and the gold contacts.
  const CARD = 'M70 24 H142 L184 66 V166 C184 172 180 176 174 176 H70 C64 176 60 172 60 166 V34 C60 28 64 24 70 24 Z';
  const CHIP = roundRect(82, 76, 80, 76, 14);
  draw('die SIM-Karte', picture(
    pencil(path(CARD, { fill: P.sky })),
    pen(path(CARD), path(CHIP, { fill: 'paper' })),
    pencil(path(CHIP, { fill: P.ochre })),
    pen(path(CHIP), path('M82 101 H106 M82 127 H106 M162 101 H138 M162 127 H138 M106 76 C106 90 114 88 114 98 V130 C114 140 106 138 106 152 M138 76 C138 90 130 88 130 98 V130 C130 140 138 138 138 152 M114 114 H130', { 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// The machines and the car.

{
  // A friendly tin robot: square head with a visor and an antenna, a chest with dials,
  // jointed arms ending in grippers, big feet.
  const HEAD = roundRect(86, 36, 68, 46, 10);
  const BODY = roundRect(76, 92, 88, 56, 10);
  const VISOR = roundRect(96, 48, 48, 18, 9);
  const FEET = 'M82 176 C82 162 90 160 98 160 C108 160 112 164 112 176 Z M128 176 C128 164 132 160 142 160 C150 160 158 162 158 176 Z';
  const EARS = 'M86 50 H78 V68 H86 Z M154 50 H162 V68 H154 Z';
  const claw = (x: number) => d`M${x - 7} 154 C${x - 18} 156 ${x - 18} 174 ${x - 4} 176 L${x - 5} 168 C${x - 9} 166 ${x - 9} 162 ${x - 4} 161 H${x + 4} C${x + 9} 162 ${x + 9} 166 ${x + 5} 168 L${x + 4} 176 C${x + 18} 174 ${x + 18} 156 ${x + 7} 154 Z`;
  const ARMS = tube([[[78, 104], [56, 102], [48, 120], [48, 154]]], 10) + ' ' + tube([[[162, 104], [186, 102], [196, 80], [194, 56]]], 10);
  const HAND_UP = mapPath(claw(194), ([x, y]) => [x, 56 - (y - 154)]); const HAND_DN = claw(48);
  draw('der Roboter', picture(
    pen(path(ARMS), path('M98 148 V162 M106 148 V162 M134 148 V162 M142 148 V162'), rect(110, 82, 20, 10), path('M120 36 V22'), circle(120, 17, 5.5)),
    pencil(path(ARMS, { fill: P.graphite }), circle(120, 17, 5.5, { fill: P.coral })),
    pen(path(EARS, { fill: 'paper' }), path(HEAD, { fill: 'paper' }), path(BODY, { fill: 'paper' }), path(FEET), path(HAND_DN, { fill: 'paper' }), path(HAND_UP, { fill: 'paper' })),
    pencil(path(HEAD, { fill: P.sky }), path(BODY, { fill: P.sky }), path(FEET, { fill: P.graphite }), path(EARS, { fill: P.coral }), path(HAND_DN, { fill: P.graphite }), path(HAND_UP, { fill: P.graphite })),
    pen(path(HEAD), path(BODY), path(EARS), path(VISOR, { fill: 'paper' }), path('M102 57 H108 L112 52 L120 62 L126 57 H138', { 'stroke-width': 1.6 }),
      circle(100, 112, 9, { fill: 'paper' }), path('M100 112 L105 107', { 'stroke-width': 1.8 }), circle(124, 108, 4, { fill: 'paper' }), circle(140, 108, 4, { fill: 'paper' }),
      path('M94 130 H146 M94 138 H146', { 'stroke-width': 1.8 })),
  ));
}

{
  // A car engine seen from the side: the ribbed rocker cover with its oil cap, the block,
  // the belt running round the pulleys, the fan, the exhaust pipes, the sump.
  const BLOCK = 'M70 84 H190 V144 H176 L166 156 H98 L88 144 H70 Z';
  const COVER = 'M82 84 V66 C82 58 88 54 96 54 H168 C176 54 182 58 182 66 V84 Z';
  const CAP = 'M140 54 V40 H134 V32 H164 V40 H158 V54 Z';
  const SUMP = 'M98 156 H166 L160 174 H104 Z';
  const BELT = 'M44 80 C26 80 24 108 34 118 L44 148 C50 164 74 164 80 148 L84 112 C86 92 70 72 44 80 Z';
  const HOSE = tube([[[96, 62], [70, 36], [44, 42], [30, 62]]], 11);
  const PIPES = tube([[[186, 98], [214, 98], [214, 112], [214, 164]]], 12);
  draw('der Motor', picture(
    pen(path(HOSE), path(PIPES)),
    pencil(path(HOSE, { fill: P.graphite }), path(PIPES, { fill: P.graphite })),
    pen(path(BLOCK, { fill: 'paper' }), path(COVER, { fill: 'paper' }), path(CAP), path(SUMP)),
    pencil(path(BLOCK, { fill: P.graphite }), path(COVER, { fill: P.coral }), path(CAP, { fill: P.graphite }), path(SUMP, { fill: P.graphite })),
    pen(path(BLOCK), path(COVER), path(SUMP), path(CAP), path('M94 66 H170 M94 74 H170', { 'stroke-width': 1.8 }),
      path('M108 96 C108 110 120 110 120 122 V138 M134 96 C134 110 146 110 146 122 V138 M160 96 C160 110 172 110 172 122 V136', { 'stroke-width': 3 })),
    pen(path(BELT, { fill: 'paper' }), circle(56, 102, 20), circle(56, 102, 6), circle(62, 144, 13), circle(62, 144, 3.5),
      circle(56, 102, 13, { 'stroke-width': 1.8 })),
  ));
}

{
  // A car tyre off the car, standing: the fat rubber, the deep tread blocks round its
  // shoulder, nothing in the middle.
  const ell = (cx: number, cy: number, rx: number, ry: number, ccw = false) =>
    mapPath(circlePath(0, 0, 100, ccw), ([x, y]) => [cx + (x * rx) / 100, cy + (y * ry) / 100]);
  const FACE = ell(98, 98, 62, 76) + ' ' + ell(98, 98, 30, 40, true);
  const SIDE = 'M98 22 H134 C176 22 204 56 204 98 C204 140 176 174 134 174 H98 C132 174 160 140 160 98 C160 56 132 22 98 22 Z';
  const tread: string[] = [];
  for (const a of [-66, -44, -22, 0, 22, 44, 66]) {
    const s = Math.sin((a * Math.PI) / 180); const cc = Math.cos((a * Math.PI) / 180);
    const x = 98 + 62 * cc; const y = 98 + 76 * s;
    tread.push(d`M${x + 2} ${y} L${x + 20} ${y + 7} L${x + 40} ${y + 1}`);
  }
  draw('der Reifen', picture(
    pencil(shadow(122, 84, 175), path(SIDE, { fill: P.graphite }), path(FACE, { fill: P.graphite })),
    pen(path(SIDE), path(tread.join(' '), { 'stroke-width': 5 }), path(FACE), path(ell(98, 98, 48, 60), { 'stroke-width': 1.8 }), path(ell(98, 98, 39, 50), { 'stroke-width': 1.8 })),
  ));
}

{
  // A wooden cart wheel: the iron rim, the wooden felloe, eight turned spokes, the hub.
  const C: Pt = [120, 96];
  const RIM = circlePath(120, 96, 78) + ' ' + circlePath(120, 96, 68, true);
  const WOOD = circlePath(120, 96, 68) + ' ' + circlePath(120, 96, 54, true);
  let SPOKES = '';
  for (let a = 0; a < 360; a += 45) SPOKES += ' ' + mapPath('M115 44 H125 L124 80 H116 Z', turn(C, a + 22.5));
  draw('das Rad', picture(
    pencil(shadow(120, 50, 177), path(RIM, { fill: P.graphite }), path(WOOD, { fill: P.camel }), path(SPOKES.trim(), { fill: P.camel })),
    pen(path(RIM), path(circlePath(120, 96, 54)), path(SPOKES.trim()), circle(120, 96, 21, { fill: 'paper' })),
    pencil(circle(120, 96, 21, { fill: P.brown })),
    pen(circle(120, 96, 21), circle(120, 96, 8, { fill: 'paper' })),
  ));
}

{
  // A red petrol can with its carry handle and spout, a pump nozzle's sign on its side
  // and a drop of fuel.
  const CAN = 'M56 66 L80 42 H162 C170 42 174 46 174 54 V164 C174 172 170 176 162 176 H68 C60 176 56 172 56 164 Z';
  const GRIP = 'M94 42 V26 C94 20 98 18 104 18 H156 C162 18 166 20 166 26 V42 H154 V30 H106 V42 Z';
  const SPOUT = 'M60 62 L40 40 L54 28 L74 48 Z';
  const PUMP = 'M90 148 V92 C90 88 92 86 96 86 H122 C126 86 128 88 128 92 V148 Z';
  draw('das Benzin', picture(
    pen(path(GRIP), path(SPOUT), path(CAN)),
    pencil(path(GRIP, { fill: P.brick }), path(SPOUT, { fill: P.graphite }), path(CAN, { fill: P.brick })),
    pen(path(CAN), path(GRIP), path(SPOUT), path(PUMP, { fill: 'paper' }), rect(97, 94, 24, 18), path('M84 148 H134', { 'stroke-width': 3 }),
      path('M128 108 H136 C142 108 140 134 146 134 C154 134 150 110 150 102 L140 90', { 'stroke-width': 3 })),
    pen(drop(204, 122, 2.4, { fill: 'paper' })),
    pencil(drop(204, 122, 2.4, { fill: P.ochre })),
    pen(drop(204, 122, 2.4)),
  ));
}

// ====================================================================================
// What one does.

{
  // Two hands at ten to two on a steering wheel, turning it: the arrow above says which way.
  const RIM = circlePath(120, 106, 72) + ' ' + circlePath(120, 106, 56, true);
  const SPOKES = 'M66 96 C88 94 100 92 120 92 C140 92 152 94 174 96 L174 110 C154 110 140 116 132 130 L128 162 H112 L108 130 C100 116 86 110 66 110 Z';
  const T = turn([120, 106], -24);
  const wheel = (s: string) => mapPath(s, T);
  const on = (deg: number) => turn([120, 106], -24)([120 + 64 * Math.cos((deg * Math.PI) / 180), 106 + 64 * Math.sin((deg * Math.PI) / 180)]);
  const l = reach(on(196), -58, 1, [30, 176], P.skin2); const r = reach(on(-16), 40, -1, [208, 170], P.skin2);
  draw('lenken', picture(
    pen(path(wheel(RIM)), path(wheel(SPOKES))),
    pencil(path(wheel(RIM), { fill: P.graphite }), path(wheel(SPOKES), { fill: P.graphite })),
    pen(path(wheel(circlePath(120, 112, 14)), { fill: 'paper' }), path(l.sleeve, { fill: 'paper' }), path(r.sleeve, { fill: 'paper' }), l.mask, r.mask),
    pencil(path(l.sleeve, { fill: P.sky }), path(r.sleeve, { fill: P.sky }), l.fill, r.fill),
    pen(path(l.sleeve), path(r.sleeve), l.ink, r.ink, path('M78 24 C104 8 140 8 166 24 M166 24 L152 22 M166 24 L162 11', { 'stroke-width': 3 })),
  ));
}

{
  // Measuring a board: the tape's hook caught over its left end, a hand drawing the case
  // out along it.
  const PLANK = 'M18 122 H222 V158 H18 Z';
  const TAPE = 'M18 108 H144 V124 H18 Z';
  const CASE = roundRect(136, 62, 72, 64, 20);
  let ticks = '';
  for (let x = 30, i = 1; x < 136; x += 9, i++) ticks += d`M${x} 108 V${i % 5 === 0 ? 120 : 115} `;
  const r = reach([174, 58], -52, -1, [214, 22], P.skin3);
  draw('messen', picture(
    pencil(path(PLANK, { fill: P.camel })),
    pen(path(PLANK), path('M28 144 C70 138 90 152 130 146 S190 140 212 148', { 'stroke-width': 1.6 }), path(TAPE, { fill: 'paper' })),
    pencil(path(TAPE, { fill: P.ochre })),
    pen(path(TAPE), path(ticks.trim(), { 'stroke-width': 1.6 }), path('M18 102 V140 H26', { 'stroke-width': 4 }), path(CASE, { fill: 'paper' })),
    pencil(path(CASE, { fill: P.ochre })),
    pen(path(CASE), circle(172, 96, 15, { fill: 'paper' }), circle(172, 96, 4), path(r.sleeve, { fill: 'paper' }), r.mask),
    pencil(path(r.sleeve, { fill: P.camel }), r.fill),
    pen(path(r.sleeve), r.ink),
  ));
}

{
  // Hanging up the washing: someone pegs a shirt onto the line, the basket at their feet.
  const who = { skin: P.skin3, hair: 'bun' as const, hairPencil: P.brown, top: P.sky, trousers: P.brown };
  const f = figure({
    head: [58, 70], neck: [57, 86], hip: [54, 124],
    farArm: [[60, 90], [86, 82], [110, 58]], nearArm: [[55, 92], [76, 106], [108, 82]],
    farLeg: [[54, 124], [62, 147], [66, 169]], nearLeg: [[54, 124], [46, 147], [42, 169]], tilt: -12,
  }, who);
  const SHIRT = 'M118 48 H184 L206 74 L190 86 L180 74 L182 128 C164 134 138 134 120 128 L122 74 L112 86 L96 74 Z';
  const BASKET = 'M116 150 H168 L162 176 H122 Z';
  const CLOTH = 'M120 150 C122 138 136 140 140 146 C146 136 164 140 164 150 Z';
  draw('aufhängen', picture(
    pen(path('M14 34 C70 50 162 52 226 34', { 'stroke-width': 2.2 }), path('M226 26 V176', { 'stroke-width': 3 }), path(SHIRT, { fill: 'paper' })),
    pencil(path(SHIRT, { fill: P.sky })),
    pen(path(SHIRT), path('M138 48 C142 58 160 58 164 48', { 'stroke-width': 1.8 }), rect(118, 39, 7, 18, { fill: 'paper', 'stroke-width': 2 }), rect(174, 39, 7, 18, { fill: 'paper', 'stroke-width': 2 })),
    ...layers3(f),
    pen(path(CLOTH, { fill: 'paper' }), path(BASKET, { fill: 'paper' }), path('M114 150 H170 M132 154 L134 172 M152 154 L150 172 M119 162 H165', { 'stroke-width': 1.8 }), ground(18, 214)),
  ));
}

// ====================================================================================
// Who does it.

{
  // A tradesman come to do the job: cap, bib overall, a ladder over his shoulder and his
  // toolbox in the other hand.
  const who = { skin: P.skin2, hair: 'short' as const, hairPencil: P.brown, top: P.ochre, trousers: P.brown };
  const f = person(104, who, { left: [[78, 86], [86, 66]], right: [[128, 92], [142, 112]], hands: { left: true, right: true } });
  const rail = (y: number) => d`M24 ${y + 18} L212 ${y - 26}`;
  let rungs = '';
  for (let x = 38; x < 205; x += 21) rungs += d`M${x} ${64 + 18 - ((x - 24) * 44) / 188} L${x} ${82 + 18 - ((x - 24) * 44) / 188} `;
  const BOX = 'M126 122 H176 V150 H126 Z';
  draw('der Handwerker', picture(
    pen(path(rail(64) + ' ' + rail(82), { 'stroke-width': 3 }), path(rungs.trim())),
    ...layers3(f),
    pen(path('M95 80 V100 H113 V80 M95 80 L93 66 M113 80 L115 66', { 'stroke-width': 1.8 }), path('M90 36 C90 20 118 20 118 36 Z', { fill: 'paper' }), path('M90 36 H128', { 'stroke-width': 3 }),
      path(BOX, { fill: 'paper' }), path('M139 122 C139 112 147 111 151 111 C158 111 163 114 163 122', { 'stroke-width': 3 })),
    pencil(path(BOX, { fill: P.ochre })),
    pen(path(BOX), path('M126 131 H176', { 'stroke-width': 1.8 }), rect(147, 128, 8, 7, { fill: 'paper', 'stroke-width': 1.8 }), circle(142, 112, 4.5, { fill: 'paper', 'stroke-width': 2.2 }), ground(60, 190)),
  ));
}

{
  // The car mechanic himself, standing to face us, cut off below the knee: cap, blue
  // dungarees over a white shirt, a big spanner held up, a rag in the pocket, a hand
  // resting on a wheel, the open bonnet of a car behind him.
  const x = 110; const K = 1.45;
  const big = ([px, py]: Pt): Pt => [x + (px - x) * K, 22 + (py - 29) * K];
  const up = (m: string) => warp(m, big, () => K);
  const who = { skin: P.skin4, hair: 'short' as const, hairPencil: P.brown };
  const fp = person(x, who, {
    left: [[x - 31, 86], [x - 35, 64]], right: [[x + 32, 82], [x + 50, 103]],
    leftLeg: [[x - 8, 124], [x - 8, 134]], rightLeg: [[x + 8, 124], [x + 8, 134]], hands: { left: true, right: true },
  });
  const noShoes = (m: string) => m.replace(/<path [^>]*fill="paper" stroke-width="2.2"\/>/g, '').replace(/<path [^>]*stroke-width="5.5"\/>/g, '');
  const dung = mapPath('M97 85 H123 V101 H124 L127 111 L128 139 H113 L110 119 L107 139 H92 L93 111 L96 101 H97 Z', big);
  const STRAPS = mapPath('M99 85 L98 64 M121 85 L122 64', big);
  const CAP = mapPath('M96 40 C94 24 126 24 124 40 Z', big);
  const PEAK = mapPath('M95 40 C104 37 118 37 127 40', big);
  const [hx, hy] = big([x - 35, 64]);
  const SPAN = mapPath('M-6 -28 C-20 -32 -22 -52 -8 -60 L-8 -44 L0 -38 L8 -44 L8 -60 C22 -52 20 -32 6 -28 L6 22 C16 26 16 44 0 44 C-16 44 -16 26 -6 22 Z', ([a, b]) => [hx + a, hy + b]);
  const EYE = circlePath(hx, hy + 33, 4.5, true);
  const RAG = mapPath('M113 112 H124 C126 120 130 124 127 132 L122 128 L119 135 L115 126 C112 122 114 116 113 112 Z', big);
  const TYRE = circlePath(188, 157, 27);
  draw('der Mechaniker', picture(
    pen(path('M34 134 L12 74 L22 70 L50 134 Z'), path('M10 184 V146 C10 136 18 134 26 134 H84 V184'), ellipse(24, 152, 6, 8), path('M40 168 H70', { 'stroke-width': 1.8 })),
    pen(up(noShoes(fp.back))),
    pencil(up(fp.fill)),
    pen(up(fp.front), path(dung, { fill: 'paper' }), path(STRAPS, { 'stroke-width': 4 })),
    pencil(path(dung, { fill: P.sky }), path(STRAPS, { fill: 'none', stroke: P.sky, 'stroke-width': 8 }), path(CAP, { fill: P.sky }), path(RAG, { fill: P.brown }), path(TYRE, { fill: P.brown })),
    pen(path(dung), path(mapPath('M101 92 H119 V99 H101 Z', big), { 'stroke-width': 1.8 }), path(RAG), path(CAP), path(PEAK, { 'stroke-width': 4 }),
      path(TYRE), circle(188, 157, 16, { fill: 'paper' }), circle(188, 157, 5)),
    pen(path(SPAN + ' ' + EYE, { fill: 'paper' }), circle(hx, hy, 6.5, { fill: 'paper', 'stroke-width': 2.2 })),
    pen(circle(big([x + 50, 103])[0], big([x + 50, 103])[1], 6.5, { fill: 'paper', 'stroke-width': 2.2 })),
  ));
}

{
  // The electrician at the open fuse box, a screwdriver to a switch, a coil of cable over
  // her arm.
  const who = { skin: P.skin1, hair: 'long' as const, hairPencil: P.brown, top: P.coral, trousers: P.brown };
  const f = person(76, who, { left: [[50, 92], [46, 112]], right: [[108, 90], [124, 72]], hands: { left: true, right: true } });
  const BOX = 'M140 36 H214 V140 H140 Z';
  const DOOR = 'M214 36 L232 46 V130 L214 140 Z';
  let sw = '';
  for (const y of [52, 88]) for (const x of [150, 166, 182, 198]) sw += rect(x, y, 10, 22, { fill: 'paper', 'stroke-width': 2 }) + path(d`M${x + 3} ${y + 8} H${x + 7}`, { 'stroke-width': 3 });
  draw('der Elektriker', picture(
    pen(path(BOX), path(DOOR)),
    pencil(path(BOX, { fill: P.coral }), path(DOOR, { fill: P.coral })),
    pen(sw, path('M178 116 L170 128 H176 L172 138 L186 123 H179 L183 116 Z', { fill: 'paper', 'stroke-width': 1.8 })),
    ...layers3(f),
    pen(path('M125 70 L138 66 M138 66 L151 63', { 'stroke-width': 3 }), path('M118 74 L132 68', { 'stroke-width': 5 }), circle(124, 72, 4.5, { fill: 'paper', 'stroke-width': 2.2 }),
      ellipse(44, 128, 13, 18), ellipse(45, 129, 8, 13), path('M38 144 C34 152 34 154 34 158', { 'stroke-width': 2.6 }), rect(29, 158, 10, 11, { fill: 'paper', 'stroke-width': 2.2 }), path('M32 169 V174 M36 169 V174', { 'stroke-width': 2.2 }), ground(34, 130)),
  ));
}

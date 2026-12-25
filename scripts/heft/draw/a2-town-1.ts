// A2 town 1: buildings, streets and what moves in them. Buildings carry no lettering, so
// each has its own silhouette and one feature drawn large: the Dom its twin spires and
// rose window, the town hall its stepped gable and clock, the palace its towers and
// gate. Where A1 drew the near neighbour (Haus, Kirche, Schule, Straße, Autobahn,
// Platz, Schaukel), the picture here is built to differ from it.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, roundRect,
  figure, layers3, mapPath, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A box as a path. */
const box = (x: number, y: number, w: number, h: number) => d`M${x} ${y} H${x + w} V${y + h} H${x} Z`;
/** Boxes at every crossing of xs and ys. */
const grid = (xs: number[], ys: number[], w: number, h: number) =>
  ys.flatMap((y) => xs.map((x) => box(x, y, w, h))).join(' ');
/** A window or door with a round head: x, its top, width, height. */
const arch = (x: number, y: number, w: number, h: number) => {
  const r = w / 2; const k = r * 0.55;
  return d`M${x} ${y + h} V${y + r} C${x} ${y + r - k} ${x + r - k} ${y} ${x + r} ${y} C${x + r + k} ${y} ${x + w} ${y + r - k} ${x + w} ${y + r} V${y + h} Z`;
};
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const mask = (dd: string) => path(dd, { fill: 'paper' });
const fill = (dd: string, col: string) => path(dd, { fill: col });

// ====================================================================================
// Buildings.

{
  // An old town-house block (Altbau): a broad front of three storeys, tall windows with
  // their hoods, the cornices, a flat hipped roof and a big arched double door.
  const WALL = box(44, 52, 152, 124);
  const ROOF = 'M38 52 L54 30 H186 L202 52 Z';
  const XS = [58, 108, 158];
  const WIN = grid(XS, [64, 100], 24, 26);
  const LOW = grid([58, 158], [138], 24, 24);
  const DOOR = arch(104, 134, 32, 42);
  const HOODS = XS.map((x) => d`M${x - 4} ${62} L${x + 12} ${56} L${x + 28} ${62}`).join(' ');
  draw('das Gebäude', picture(
    pencil(fill(WALL, P.ochre), fill(ROOF, P.brown)),
    pen(path(WALL), path(ROOF), mask(WIN + ' ' + LOW + ' ' + DOOR)),
    pencil(fill(WIN + ' ' + LOW, P.sky), fill(DOOR, P.brown)),
    pen(path(WIN + ' ' + LOW), thin(XS.map((x) => d`M${x + 12} 64 V90 M${x + 12} 100 V126`).join(' ') + ' M70 138 V162 M170 138 V162'),
      path(DOOR), thin('M120 134 V176 M104 150 H136'), path(HOODS),
      path('M44 95 H196 M44 132 H196', { 'stroke-width': 2.2 }), ground(22, 218)),
  ));
}

{
  // A high-rise: one slim tower of many floors, far above the little gabled houses at
  // its feet, a cloud drifting past its upper floors.
  const TOWER = box(92, 18, 56, 158);
  const WIN = grid([100, 124], [28, 46, 64, 82, 100, 118, 136], 16, 10);
  const CLOUD = 'M150 58 C146 48 158 42 166 48 C170 36 190 36 194 48 C206 44 216 56 208 64 H156 C150 64 148 62 150 58 Z';
  const L = 'M28 176 V144 L50 122 L72 144 V176 Z';
  const R = 'M168 176 V150 L190 128 L212 150 V176 Z';
  draw('das Hochhaus', picture(
    pencil(fill(TOWER, P.graphite)),
    pen(path(TOWER), rect(108, 10, 24, 8, { fill: 'paper' }), mask(WIN), mask(box(108, 156, 24, 20))),
    pencil(fill(WIN, P.sky), fill('M22 147 L50 119 L78 147 Z M162 153 L190 125 L218 153 Z', P.brick)),
    pen(thin(WIN), path(box(108, 156, 24, 20)), thin('M120 156 V176'), mask(L), mask(R),
      mask('M22 147 L50 119 L78 147 Z'), mask('M162 153 L190 125 L218 153 Z'), mask(CLOUD)),
    pencil(fill('M22 147 L50 119 L78 147 Z M162 153 L190 125 L218 153 Z', P.brick), fill(box(42, 154, 14, 12) + ' ' + box(183, 156, 14, 12), P.sky)),
    pen(path('M22 147 L50 119 L78 147 Z M162 153 L190 125 L218 153 Z'), thin(box(42, 154, 14, 12) + ' ' + box(183, 156, 14, 12)), ground(12, 230)),
  ));
}

{
  // Terraced houses: five narrow houses of one build wall to wall, each with its gable,
  // window and door. The middle one is painted: that one is yours.
  const X = [20, 60, 100, 140, 180];
  const house = (x: number) => d`M${x} 176 V92 L${x + 20} 62 L${x + 40} 92 V176`;
  const roof = (x: number) => d`M${x} 92 L${x + 20} 62 L${x + 40} 92 Z`;
  const WIN = X.map((x) => box(x + 10, 102, 20, 20)).join(' ');
  const DOOR = X.map((x) => box(x + 12, 142, 16, 34)).join(' ');
  draw('das Reihenhaus', picture(
    pencil(fill(box(100, 92, 40, 84), P.coral), fill(X.map(roof).join(' '), P.graphite)),
    pen(path(X.map(house).join(' ')), thin('M20 92 H220', 2.2), mask(WIN + ' ' + DOOR)),
    pencil(fill(WIN, P.sky), fill(box(112, 142, 16, 34), P.graphite)),
    pen(path(WIN), path(DOOR), thin(X.map((x) => d`M${x + 20} 102 V122`).join(' ')),
      thin(X.map((x) => d`M${x + 8} 136 H${x + 32}`).join(' '), 2.2),
      thin(X.map((x) => box(x + 26, 68, 6, 10)).join(' '), 1.8), ground(8, 232)),
  ));
}

{
  // A cathedral in the Cologne manner, told by its size: two stone spires to the very
  // top of the board, pinnacles, buttresses, rows of tall lancets, three portals and a
  // great rose window, with gabled houses and people tiny at its foot.
  const TOWERS = 'M50 184 V80 H94 V184 Z M146 184 V80 H190 V184 Z';
  const SPIRES = 'M52 80 L72 12 L92 80 Z M148 80 L168 12 L188 80 Z';
  const NAVE = 'M94 184 V92 L120 62 L146 92 V184 Z';
  const BUTT = 'M50 108 L40 126 V184 H50 Z M190 108 L200 126 V184 H190 Z';
  const PINS = [50, 94, 146, 190].map((x) => d`M${x - 4} 80 L${x} 54 L${x + 4} 80 Z`).join(' ');
  const pointed = (x: number, y: number, w: number, b: number) =>
    d`M${x} ${b} V${y + w * 0.8} C${x} ${y + w * 0.35} ${x + w * 0.25} ${y + w * 0.1} ${x + w / 2} ${y} C${x + w * 0.75} ${y + w * 0.1} ${x + w} ${y + w * 0.35} ${x + w} ${y + w * 0.8} V${b} Z`;
  const LANCETS = [58, 76, 154, 172].map((x) => pointed(x, 88, 10, 120) + ' ' + pointed(x, 126, 10, 150)).join(' ')
    + ' ' + [101, 114, 127].map((x) => pointed(x, 136, 8, 150)).join(' ');
  const DOORS = pointed(103, 156, 34, 184) + ' ' + pointed(60, 160, 24, 184) + ' ' + pointed(156, 160, 24, 184);
  const HX = [7, 24, 200, 217];
  const WALLS = HX.map((x) => box(x, 170, 15, 14)).join(' ');
  const ROOFS = HX.map((x) => d`M${x - 1} 170 L${x + 7.5} 158 L${x + 16} 170 Z`).join(' ');
  const FOLK = [94, 114, 128, 146];
  const bodies = FOLK.map((x) => d`M${x - 4} 187 C${x - 4} 176 ${x + 4} 176 ${x + 4} 187 Z`).join(' ');
  draw('der Dom', picture(
    pencil(fill(TOWERS + ' ' + NAVE + ' ' + BUTT, P.graphite), fill(SPIRES, P.graphite)),
    pen(path(BUTT), path(TOWERS), path(NAVE), path(SPIRES), thin(PINS, 2),
      thin('M62 80 L72 34 L82 80 M158 80 L168 34 L178 80 M50 123 H94 M146 123 H190 M94 154 H146', 1.8),
      mask(LANCETS + ' ' + DOORS), circle(120, 110, 20, { fill: 'paper' })),
    pencil(circle(120, 110, 20, { fill: P.coral }), fill(ROOFS, P.brick)),
    pen(thin(LANCETS, 1.8), path(DOORS), thin('M120 158 V184 M72 162 V184 M168 162 V184'), circle(120, 110, 20), circle(120, 110, 6, { 'stroke-width': 1.8 }),
      thin('M120 90 V104 M120 116 V130 M100 110 H114 M126 110 H140 M106 96 L116 106 M124 114 L134 124 M134 96 L124 106 M116 114 L106 124'),
      thin('M72 12 V6 M168 12 V6 M68 8 H76 M164 8 H172', 2), mask(WALLS), mask(ROOFS), thin(HX.map((x) => box(x + 5, 175, 5, 9)).join(' '), 1.4),
      mask(bodies), FOLK.map((x) => circle(x, 174, 3, { fill: 'paper', 'stroke-width': 1.8 })).join(''), ground(4, 236, 186)),
  ));
}

{
  // A single round tower of stone, taller than anything: its battlements, two narrow
  // windows, the door at the foot, swifts round its head.
  const SHAFT = 'M96 176 L100 58 H140 L144 176 Z';
  const TOP = 'M86 60 V26 H98 V38 H112 V26 H128 V38 H142 V26 H154 V60 Z';
  const DOOR = arch(108, 146, 24, 30);
  const WIN = arch(113, 74, 14, 24) + ' ' + arch(113, 112, 14, 22);
  draw('der Turm', picture(
    pencil(fill(SHAFT, P.graphite), fill(TOP, P.graphite), fill('M52 176 C68 160 90 156 120 156 C150 156 172 160 188 176 Z', P.leaf)),
    pen(thin('M52 176 C68 160 88 156 98 156 M142 156 C154 156 174 162 188 176', 2), path(SHAFT), mask(TOP), mask(DOOR + ' ' + WIN)),
    pencil(fill(TOP, P.graphite), fill(DOOR, P.brown)),
    pen(path(DOOR), path(WIN), thin('M86 48 H154', 2),
      thin('M102 68 H112 M128 96 H139 M100 106 H110 M130 140 H142 M99 138 H106 M126 66 H136 M108 50 H120 M134 54 H146 M92 54 H100'),
      thin('M50 46 C54 42 58 42 62 48 C66 42 70 42 74 46 M174 70 C177 67 181 67 184 72 C187 67 191 67 194 70 M172 28 C175 25 179 25 182 30 C185 25 189 25 192 28', 2),
      ground(30, 210)),
  ));
}

{
  // The old town: two crooked half-timbered houses leaning over a little square, the
  // round fountain in front of them, the spire behind, cobbles underfoot.
  const LW = 'M16 150 L20 86 H84 L88 150 Z';
  const LR = 'M10 88 L52 34 L94 88 Z';
  const RW = 'M150 150 L154 76 H220 L224 150 Z';
  const RR = 'M146 78 L188 28 L228 78 Z';
  const beams = 'M20 116 H86 M40 86 V150 M66 86 V150 M20 86 L40 116 M84 86 L66 116 M18 150 L40 116 M86 150 L66 116 M154 112 H222 M174 76 V150 M200 76 V150 M154 112 L174 76 M220 112 L200 76 M152 150 L174 112 M222 150 L200 112';
  const BASIN = 'M86 154 H154 C152 170 142 178 120 178 C98 178 88 170 86 154 Z';
  draw('die Altstadt', picture(
    pencil(fill(LW, P.ochre), fill(RW, P.coral), fill(LR, P.brick), fill(RR, P.brick)),
    pen(path(LW), path(RW), mask(LR), mask(RR), path(beams, { 'stroke-width': 2.2 }),
      mask(box(45, 92, 16, 18) + ' ' + box(179, 86, 16, 18) + ' ' + box(179, 122, 16, 18) + ' ' + box(45, 124, 16, 26)),
      path('M108 150 V72 L120 40 L132 72 V150 M108 72 H132 M120 40 V30', { 'stroke-width': 2.2 }), circle(120, 86, 5, { 'stroke-width': 1.8 })),
    pencil(fill(LR, P.brick), fill(RR, P.brick), fill(BASIN, P.ochre)),
    pen(path(LR), path(RR), thin(box(45, 92, 16, 18) + ' ' + box(179, 86, 16, 18) + ' ' + box(179, 122, 16, 18) + ' ' + box(45, 124, 16, 26)),
      mask(BASIN), ellipse(120, 154, 34, 6, { fill: 'paper' }), path('M116 154 V126 H124 V154', { fill: 'paper' }), circle(120, 120, 6, { fill: 'paper' }),
      thin('M116 130 C106 126 100 136 100 150 M124 130 C134 126 140 136 140 150', 2),
      thin('M24 164 C28 160 34 160 38 164 M50 172 C54 168 60 168 64 172 M180 172 C184 168 190 168 194 172 M204 162 C208 158 214 158 218 162 M66 160 C69 157 74 157 77 160 M164 160 C167 157 172 157 175 160')),
  ));
}

{
  // A palace with towers: a long crenellated wall with a great arched gate, a round
  // tower at each end and a taller one in the middle, all with pointed roofs.
  const SIDE = 'M28 176 V76 H62 V176 Z M178 176 V76 H212 V176 Z';
  const MID = 'M62 176 V104 H74 V94 H86 V104 H98 V60 H142 V104 H154 V94 H166 V104 H178 V176 Z';
  const ROOFS = 'M22 78 L45 36 L68 78 Z M172 78 L195 36 L218 78 Z M92 62 L120 14 L148 62 Z';
  const GATE = arch(98, 128, 44, 48);
  const WIN = arch(38, 90, 14, 24) + ' ' + arch(38, 134, 14, 22) + ' ' + arch(188, 90, 14, 24) + ' ' + arch(188, 134, 14, 22) + ' ' + arch(113, 76, 14, 26);
  draw('das Schloss (Gebäude)', picture(
    pencil(fill(SIDE + ' ' + MID, P.camel), fill(ROOFS, P.sky)),
    pen(path(SIDE), path(MID), path(ROOFS), mask(GATE + ' ' + WIN)),
    pencil(fill(GATE, P.brown), fill(WIN, P.sky)),
    pen(path(GATE), path(WIN), thin('M120 128 V176 M108 132 V176 M132 132 V176 M98 154 H142'),
      thin('M45 36 V24 L56 28 L45 32 M195 36 V24 L206 28 L195 32 M120 14 V7 L130 10 L120 13', 2), ground(14, 226)),
  ));
}

{
  // The town hall: a tall stepped gable with its clock, the flags either side, an
  // outside stair up to the double door.
  const GABLE = 'M52 176 V84 H66 V66 H80 V50 H94 V34 H106 V20 H134 V34 H146 V50 H160 V66 H174 V84 H188 V176 Z';
  const WIN = arch(62, 98, 22, 28) + ' ' + arch(92, 98, 22, 28) + ' ' + arch(126, 98, 22, 28) + ' ' + arch(156, 98, 22, 28);
  const DOOR = arch(104, 134, 32, 30);
  const STAIR = 'M76 176 V172 H88 V168 H100 V164 H140 V168 H152 V172 H164 V176 Z';
  const FLAGS = 'M22 44 H44 V62 H22 Z M196 44 H218 V62 H196 Z';
  draw('das Rathaus', picture(
    pencil(fill(GABLE, P.brick), fill(FLAGS, P.ochre)),
    pen(path(GABLE), path(FLAGS), thin('M22 176 V40 M196 176 V40', 2.6), mask(WIN + ' ' + DOOR), circle(120, 62, 21, { fill: 'paper' })),
    pencil(fill(WIN, P.sky), fill(DOOR, P.ochre)),
    pen(path(WIN), path(DOOR), thin('M120 134 V164 M73 98 V126 M103 98 V126 M137 98 V126 M167 98 V126'),
      circle(120, 62, 21), path('M120 62 V47 M120 62 L131 68'), thin('M120 43 V47 M120 77 V81 M101 62 H105 M135 62 H139', 2),
      mask(STAIR), thin('M88 172 H152 M100 168 H140', 1.6), ground(10, 232)),
  ));
}

{
  // A monument: a stone obelisk on its stepped plinth, a wreath laid against it, a low
  // chain between two posts in front.
  const SHAFT = 'M104 122 L110 34 L120 18 L130 34 L136 122 Z';
  const PLINTH = 'M90 122 H150 V132 H144 V158 H96 V132 H90 Z';
  const STEPS = 'M76 158 H164 V167 H178 V176 H62 V167 H76 Z';
  const ring = (k: number) => (k * Math.PI) / 8;
  const LEAVES = Array.from({ length: 14 }, (_, i) => {
    const k = i < 7 ? 5 + i : -3 + (i - 7); // two branches, open at the foot
    const a = ring(k);
    const at = (da: number, rr: number) => d`${120 + rr * Math.cos(a + da)} ${141 + rr * Math.sin(a + da)}`;
    const dir = i < 7 ? 1 : -1;
    return `M${at(-0.24 * dir, 17)} Q${at(-0.02 * dir, 27)} ${at(0.26 * dir, 19)} Q${at(0.02 * dir, 10)} ${at(-0.24 * dir, 17)} Z`;
  }).join(' ');
  draw('das Denkmal', picture(
    pencil(fill(SHAFT, P.graphite), fill(PLINTH, P.graphite), fill(STEPS, P.graphite)),
    pen(path(SHAFT), path(PLINTH), path(STEPS), thin('M110 34 H130 M76 167 H164 M90 132 H150')),
    pen(mask(LEAVES)),
    pencil(fill(LEAVES, P.leaf), fill('M116 158 L108 176 L116 173 L120 162 L124 173 L132 176 L124 158 Z', P.coral)),
    pen(thin(LEAVES, 1.8), circle(120, 159, 4, { fill: 'paper' }),
      mask('M116 162 L108 176 L116 173 L120 164 L124 173 L132 176 L124 162 Z'),
      thin('M36 176 V150 M204 176 V150 M36 154 C44 168 54 168 62 160 M204 154 C196 168 186 168 178 160', 2.6),
      circle(36, 148, 4), circle(204, 148, 4), ground(20, 220)),
  ));
}

{
  // A narrow lane: two tall house walls crowding in, only a strip of sky between them,
  // washing strung across, a lantern, the cobbles running through to a little house.
  const L = 'M24 10 L96 46 V136 L24 190 Z';
  const R = 'M216 10 L144 46 V136 L216 190 Z';
  const FLOOR = 'M24 190 L96 136 H144 L216 190 Z';
  const END = 'M96 136 V88 L120 66 L144 88 V136 Z';
  const winL = 'M38 46 L58 56 V88 L38 82 Z M72 63 L86 70 V94 L72 90 Z M38 106 L58 108 V140 L38 148 Z';

  const DOOR = 'M164 153 V112 L188 108 V171 Z';
  const winR2 = mapPath('M38 46 L58 56 V88 L38 82 Z M72 63 L86 70 V94 L72 90 Z', ([x, y]) => [240 - x, y]);
  const SHIRT = 'M106 50 H122 L129 58 L123 63 L120 60 V74 H108 V60 L105 63 L99 58 Z';
  const WASH = 'M76 50 H94 L92 72 H78 Z M134 50 H154 V68 H134 Z';
  draw('die Gasse', picture(
    pencil(fill(L, P.coral), fill(R, P.ochre), fill(FLOOR, P.graphite)),
    pen(path(L), path(R), path(FLOOR), path(END), mask(winL + ' ' + winR2 + ' ' + DOOR)),
    pencil(fill(winL + ' ' + winR2, P.graphite), fill(DOOR, P.graphite)),
    pen(path(winL), path(winR2), path(DOOR), thin(box(112, 108, 16, 28) + ' ' + box(112, 86, 16, 12)),
      thin('M112 148 C116 145 122 145 126 148 M94 160 C99 156 107 156 112 160 M128 162 C133 158 141 158 146 162 M72 176 C78 171 88 171 94 176 M112 178 C118 173 128 173 134 178 M152 178 C158 173 168 173 174 178 M108 140 C111 138 115 138 118 140')),
    pen(thin('M64 50 H176', 2), mask(WASH + ' ' + SHIRT)),
    pencil(fill(SHIRT, P.coral), fill('M76 50 H94 L92 72 H78 Z', P.ochre)),
    pen(path(WASH + ' ' + SHIRT), thin('M82 46 V54 M148 46 V54', 2.2)),
  ));
}

{
  // A courtyard: the house walls closing it in on three sides, paving, a tree in the
  // middle, the dustbins and a bicycle against the walls.
  const BACK = box(58, 30, 124, 100);
  const LW = 'M10 10 L58 30 V130 L10 190 Z';
  const RW = 'M230 10 L182 30 V130 L230 190 Z';
  const FLOOR = 'M10 190 L58 130 H182 L230 190 Z';
  const WIN = grid([70, 108, 150], [40, 68], 20, 18) + ' M22 38 L44 46 V68 L22 64 Z M22 90 L44 92 V114 L22 120 Z M218 38 L196 46 V68 L218 64 Z M218 90 L196 92 V114 L218 120 Z';
  const GATE = arch(68, 96, 28, 34);
  const TRUNK = 'M134 160 V122 H142 V160 Z';
  const CROWN = 'M118 126 C104 124 102 106 114 102 C112 88 130 80 140 88 C152 80 170 90 164 104 C176 110 170 128 156 124 C150 134 126 134 118 126 Z';
  const BIN = (x: number) => d`M${x} 150 H${x + 20} L${x + 18} 176 H${x + 2} Z`;
  draw('der Hof', picture(
    pencil(fill(BACK + ' ' + LW + ' ' + RW, P.camel), fill(FLOOR, P.graphite)),
    pen(path(BACK), path(LW), path(RW), path(FLOOR), mask(WIN + ' ' + GATE)),
    pencil(fill(GATE, P.graphite), fill(CROWN, P.leaf), fill(BIN(38) + ' ' + BIN(62), P.leaf)),
    pen(path(WIN, { 'stroke-width': 1.8 }), path(GATE), thin('M82 96 V130'), mask(TRUNK), mask(CROWN),
      mask(BIN(38) + ' ' + BIN(62)), thin('M36 148 H60 M60 148 H84', 3.5), thin('M45 156 V170 M51 156 V170 M69 156 V170 M75 156 V170')),
    pencil(fill(CROWN, P.leaf), fill(BIN(38) + ' ' + BIN(62), P.leaf)),
    pen(path(CROWN), path(BIN(38) + ' ' + BIN(62)),
      circle(164, 164, 12), circle(204, 164, 12), thin('M164 164 L174 146 H196 L184 164 H164 M174 146 L184 164 M204 164 L194 138 M188 138 H198 M174 146 L172 140 M167 140 H177', 2.4)),
  ));
}

// ====================================================================================
// The street.

{
  // A traffic light on its post: three round lamps under their hoods, red, amber and
  // green from the top.
  const BODY = roundRect(88, 16, 64, 128, 16);
  const lamp = (y: number) => circle(120, y, 16, { fill: 'paper' });
  draw('die Ampel', picture(
    pen(path(box(113, 144, 14, 32)), mask(BODY), lamp(42), lamp(80), lamp(118)),
    pencil(circle(120, 42, 16, { fill: P.coral }), circle(120, 80, 16, { fill: P.ochre }), circle(120, 118, 16, { fill: P.leaf })),
    pen(path(BODY), circle(120, 42, 16), circle(120, 80, 16), circle(120, 118, 16),
      thin('M80 42 L64 38 M80 52 L68 56 M160 42 L176 38 M160 52 L172 56', 2.2), ground(80, 160)),
  ));
}

/** A car seen from behind, its wheels' foot at (x, y), k times 64 wide. */
const rear = (x: number, y: number, k: number) => {
  const q = (dx: number, dy: number): string => d`${x + dx * k} ${y + dy * k}`;
  const roof = `M${q(-24, -28)} L${q(-18, -46)} C${q(-16, -50)} ${q(-14, -50)} ${q(-10, -50)} L${q(10, -50)} C${q(14, -50)} ${q(16, -50)} ${q(18, -46)} L${q(24, -28)} Z`;
  const body = `M${q(-32, -8)} V${d`${y - 22 * k}`} C${q(-32, -28)} ${q(-28, -30)} ${q(-24, -30)} L${q(24, -30)} C${q(28, -30)} ${q(32, -28)} ${q(32, -22)} L${q(32, -8)} Z`;
  const wheels = `M${q(-28, -8)} H${d`${x - 16 * k}`} V${d`${y}`} H${d`${x - 28 * k}`} Z M${q(16, -8)} H${d`${x + 28 * k}`} V${d`${y}`} H${d`${x + 16 * k}`} Z`;
  const glass = `M${q(-18, -31)} L${q(-13, -43)} H${d`${x + 13 * k}`} L${q(18, -31)} Z`;
  const lights = `M${q(-29, -24)} H${d`${x - 15 * k}`} V${d`${y - 14 * k}`} H${d`${x - 29 * k}`} Z M${q(15, -24)} H${d`${x + 29 * k}`} V${d`${y - 14 * k}`} H${d`${x + 15 * k}`} Z`;
  const plate = `M${q(-9, -18)} H${d`${x + 9 * k}`} V${d`${y - 12 * k}`} H${d`${x - 9 * k}`} Z`;
  return { roof, body, wheels, glass, lights, plate };
};

{
  // A traffic jam: three lanes of cars seen from behind, side by side and nose to tail
  // up to the horizon, brake lights on, the near one's exhaust puffing. Each row is
  // painted over the wheels of the row beyond it, so no tarmac is left between.
  const rows = [62, 80, 105, 139, 186].map((y) => {
    const k = (1.1 * (y - 12)) / 174;
    return [-1, 0, 1].map((lane) => rear(Math.round(120 + (lane * 76 * k) / 1.1), y, k));
  });
  const all = rows.flat();
  const near = rows.slice(2).flat();
  const whole = (dd: string) => dd.replace(/-?\d+\.\d/g, (v) => String(Math.round(Number(v))));
  const PUFF = 'M46 180 C40 176 32 178 32 183 C24 182 22 192 31 192 C34 196 44 195 45 190 C52 190 53 180 46 180 Z';
  draw('der Stau', picture(
    pencil(fill('M4 188 V170 L94 24 H146 L232 170 V188 Z', P.graphite)),
    pen(...rows.map((cars, i) => mask(whole(cars.map((r) => r.wheels).join(' ')))
      + mask(whole(cars.map((r) => r.roof + ' ' + r.body).join(' ')))
      + (i < 2 ? '' : thin(whole(cars.map((r) => r.glass).join(' ')), i < 4 ? 1.6 : 2)))),
    pencil(fill(whole(all.map((r) => r.glass).join(' ')), P.sky), fill(whole(all.map((r) => r.lights).join(' ')), P.brick)),
    pen(thin(whole(near.map((r) => r.lights).join(' ')), 1.6), thin(whole(rows[4].map((r) => r.plate).join(' '))), mask(PUFF), thin('M46 182 L56 178', 3.5)),
  ));
}

{
  // Traffic: a bus and a car going one way, a car and a cyclist the other, all on the
  // move along a two-lane street.
  const BUS = 'M22 88 V40 C22 35 25 32 30 32 H122 C128 32 130 35 130 40 V88 Z';
  const BWIN = grid([30, 54, 78], [42], 18, 20) + ' ' + box(104, 42, 18, 36);
  const car = (x: number, y: number, f: 1 | -1) => mapPath('M0 0 V-16 C0 -19 3 -21 7 -22 L20 -36 C22 -38 24 -38 26 -38 H52 C55 -38 57 -37 59 -35 L68 -23 C76 -22 82 -19 82 -12 V0 Z', ([px, py]) => [x + px * f, y + py]);
  const win = (x: number, y: number, f: 1 | -1) => mapPath('M15 -22 L25 -33 H37 V-22 Z M42 -33 H53 L61 -22 H42 Z', ([px, py]) => [x + px * f, y + py]);
  const C1 = car(142, 84, 1);
  const C2 = car(100, 166, -1);
  const C3 = car(208, 166, -1);
  const wheels: Pt[] = [[42, 90], [108, 90], [158, 86], [208, 86], [36, 168], [84, 168], [144, 168], [192, 168]];
  draw('der Verkehr', picture(
    pencil(fill(BUS, P.ochre), fill(C1, P.coral), fill(C2, P.sky), fill(C3, P.coral)),
    pen(path(BUS), path(C1), path(C2), path(C3), mask(BWIN), mask(win(142, 84, 1) + ' ' + win(100, 166, -1) + ' ' + win(208, 166, -1))),
    pencil(fill(BWIN, P.sky), fill(C2, P.sky)),
    pen(thin(BWIN, 1.8), thin(win(142, 84, 1) + ' ' + win(100, 166, -1) + ' ' + win(208, 166, -1), 1.8),
      wheels.map(([x, y]) => circle(x, y, 9, { fill: 'paper' }) + circle(x, y, 2.5, { 'stroke-width': 1.6 })).join('')),
    pen(thin('M8 108 H232', 2.2), thin('M14 122 H34 M54 122 H74 M94 122 H114 M134 122 H154 M174 122 H194 M214 122 H228', 2), thin('M10 182 H230', 2.2),
      thin('M6 46 H16 M4 60 H16 M6 74 H16 M128 62 H138 M132 74 H139 M106 142 H118 M106 156 H120 M214 142 H230 M218 156 H234', 2)),
  ));
}

{
  // A construction site: the yellow tower crane lifting a load, a half-built brick
  // wall, the striped barrier with its lamp and a cone.
  const MAST = box(38, 30, 16, 146);
  const JIB = box(14, 18, 190, 12);
  const WALL = 'M62 176 V110 H86 V122 H106 V134 H126 V176 Z';
  const BAR = box(170, 138, 62, 18);
  const STRIPES = 'M178 138 H192 L182 156 H170 V152 Z M204 138 H218 L208 156 H194 Z';
  const CONE = 'M134 174 L146 134 H152 L164 174 Z';
  const LOAD = box(150, 70, 44, 18);
  draw('die Baustelle', picture(
    pencil(fill(MAST + ' ' + JIB, P.ochre), fill(WALL, P.brick)),
    pen(path(JIB), mask(MAST), thin('M38 46 L54 62 L38 78 L54 94 L38 110 L54 126 L38 142 L54 158 M14 30 L26 18 L38 30 M54 30 L66 18 L78 30 L90 18 L102 30 L114 18 L126 30 L138 18 L150 30 L162 18 L174 30 L186 18 L198 30', 1.8),
      path(WALL), thin('M62 122 H86 M62 134 H106 M62 148 H126 M62 162 H126 M74 110 V122 M86 122 V134 M74 134 V148 M106 134 V148 M86 148 V162 M114 148 V162 M74 162 V176 M106 162 V176')),
    pen(thin('M172 30 V52 M172 52 L152 70 M172 52 L192 70', 2), mask(LOAD), path(LOAD), rect(14, 30, 20, 18, { fill: 'paper' })),
    pen(mask(BAR), mask(CONE), thin('M178 156 V176 M224 156 V176', 3.5), circle(218, 130, 7, { fill: 'paper' })),
    pencil(fill(STRIPES, P.coral), fill(CONE, P.coral), circle(218, 130, 7, { fill: P.ochre }), fill(LOAD, P.brick)),
    pen(path(BAR), thin(STRIPES), path(CONE), thin('M142 148 H156 M138 160 H160', 2), path(box(130, 172, 38, 4)), circle(218, 130, 7),
      thin('M218 118 V113 M228 122 L232 118 M208 122 L204 118', 2), ground(10, 232)),
  ));
}

/** A small car side-on, facing right, its wheels on y; 48 wide. */
const mini = (x: number, y: number) => {
  const body = d`M${x} ${y - 5} V${y - 12} C${x} ${y - 14} ${x + 2} ${y - 15} ${x + 5} ${y - 15} L${x + 13} ${y - 24} H${x + 32} L${x + 40} ${y - 15} C${x + 45} ${y - 14} ${x + 48} ${y - 12} ${x + 48} ${y - 9} V${y - 5} Z`;
  return { body, wheels: circle(x + 11, y - 5, 5, { fill: 'paper' }) + circle(x + 37, y - 5, 5, { fill: 'paper' }) };
};

{
  // A multi-storey car park: open concrete decks one over the other, cars standing on
  // every one, the striped barrier at the way in.
  const SLABS = [56, 96, 136].map((y) => box(24, y, 192, 12)).join(' ');
  const COLS = 'M28 30 V176 M212 30 V176 M120 30 V176';
  const cars = [mini(44, 56), mini(150, 56), mini(62, 96), mini(134, 96), mini(44, 136), mini(150, 136)];
  const BARRIER = box(122, 154, 70, 8);
  draw('das Parkhaus', picture(
    pencil(fill(SLABS + ' ' + box(24, 30, 192, 8), P.graphite)),
    pen(thin(COLS, 3.5), mask(SLABS), mask(box(24, 30, 192, 8)), cars.map((m) => mask(m.body)).join('')),
    pencil(fill([0, 3, 4].map((i) => cars[i].body).join(' '), P.coral), fill([1, 2, 5].map((i) => cars[i].body).join(' '), P.sky)),
    pen(path(SLABS), path(box(24, 30, 192, 8)), cars.map((m) => path(m.body, { 'stroke-width': 2.2 }) + m.wheels).join('')),
    pen(mask(box(192, 150, 10, 26)), mask(BARRIER), thin('M134 154 L128 162 M152 154 L146 162 M170 154 L164 162 M188 154 L182 162', 2.6), circle(197, 154, 3), ground(8, 232)),
  ));
}

{
  // Parking, from above: one car backing into the gap between two others at the kerb,
  // an arrow showing its swing.
  const top = (cx: number, cy: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    const f = ([x, y]: Pt): Pt => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
    return {
      body: mapPath(roundRect(-34, -19, 68, 38, 11), f),
      glass: mapPath('M6 -14 L17 -15 C20 -5 20 5 17 15 L6 14 Z M-22 -14 L-14 -13 V13 L-22 14 C-24 5 -24 -5 -22 -14 Z', f),
      roof: mapPath('M6 -14 H-14 M6 14 H-14', f),
      extra: mapPath('M10 -19 L8 -25 L14 -24 L15 -19 M10 19 L8 25 L14 24 L15 19', f),
    };
  };
  const a = top(44, 152, 0); const b = top(196, 152, 0); const m = top(126, 108, -30);
  draw('parken', picture(
    pencil(fill(a.body + ' ' + b.body, P.graphite), fill(m.body, P.coral), fill(box(6, 180, 228, 10), P.ochre)),
    pen(path(a.body), path(b.body), path(m.body)),
    pencil(fill(a.glass + ' ' + b.glass + ' ' + m.glass, P.graphite)),
    pen(thin(a.glass + ' ' + b.glass + ' ' + m.glass, 2), thin(a.roof + ' ' + b.roof + ' ' + m.roof), thin(m.extra, 2),
      path('M6 180 H234', { 'stroke-width': 3 }), thin('M82 130 V178 M158 130 V178 M14 46 H38 M58 46 H82 M102 46 H126 M146 46 H170 M190 46 H214', 2)),
    pen(path('M192 74 C192 108 176 128 148 146', { 'stroke-width': 3.5 }), path('M150 134 L146 148 L161 147', { 'stroke-width': 3.5 })),
  ));
}

{
  // Crossing: a woman striding over the zebra crossing from one pavement to the other,
  // an arrow ahead of her.
  const STRIPES = 'M34 138 H62 L44 190 H10 Z M82 138 H110 L98 190 H64 Z M130 138 H158 L152 190 H118 Z M178 138 H206 L206 190 H172 Z';
  const f = figure({
    head: [106, 52], neck: [103, 68], hip: [100, 114],
    farArm: [[103, 74], [88, 90], [76, 104]], nearArm: [[104, 74], [118, 92], [132, 102]],
    farLeg: [[99, 114], [88, 140], [66, 164]], nearLeg: [[101, 114], [120, 138], [126, 168]],
  }, { skin: P.skin2, hair: 'bun', hairPencil: P.brown, top: P.brown, trousers: undefined });
  draw('überqueren', picture(
    pencil(fill('M6 134 H234 V194 H6 Z', P.graphite)),
    pen(mask(STRIPES), path(STRIPES), thin('M6 134 H234', 2.6)),
    ...layers3(f),
    pen(path('M148 80 H206', { 'stroke-width': 4.5 }), path('M194 68 L210 80 L194 92', { 'stroke-width': 4.5 })),
  ));
}

// ====================================================================================
// Works, floors, the rest.

{
  // A factory: the saw-tooth roof, two tall chimneys smoking, wide windows and a
  // loading door.
  const HALL = 'M24 176 V94 L62 66 V94 L100 66 V94 L138 66 V176 Z';
  const BLOCK = box(138, 108, 80, 68);
  const CHIM = 'M152 108 L155 40 H171 L174 108 Z M188 108 L191 58 H205 L208 108 Z';
  const SMOKE = 'M162 34 C150 32 152 18 164 20 C166 8 186 8 188 18 C200 14 208 30 196 34 C190 40 170 40 162 34 Z';
  const PUFF = 'M196 46 C186 44 188 32 198 34 C200 24 218 24 218 36 C230 36 228 52 216 50 C210 54 200 52 196 46 Z';
  const WIN = grid([36, 68, 100], [112], 22, 22) + ' ' + grid([150, 182], [122], 24, 18);
  const DOOR = box(98, 146, 30, 30);
  draw('die Fabrik', picture(
    pencil(fill(HALL + ' ' + BLOCK, P.brick), fill(CHIM, P.brick), fill(SMOKE + ' ' + PUFF, P.graphite)),
    pen(path(HALL), path(BLOCK), path(CHIM), path(SMOKE), thin('M157 52 H170 M192 68 H206'), mask(WIN + ' ' + DOOR)),
    pencil(fill(WIN, P.sky), fill(DOOR, P.graphite)),
    pen(path(WIN), thin('M47 112 V134 M79 112 V134 M111 112 V134 M162 122 V140 M194 122 V140'), path(DOOR), thin('M98 154 H128 M98 162 H128 M98 170 H128'),
      path(PUFF), ground(10, 232)),
  ));
}

/** A house cut open: a roof and three floors, each furnished; `hi` is painted and
 *  pointed at. 0 is the ground floor. */
const section = (hi: number, col: string) => {
  const tops = [134, 90, 46];
  const SHELL = box(62, 46, 132, 130);
  const ROOF = 'M50 48 L128 10 L206 48 Z';
  const y = tops[hi];
  return picture(
    pencil(fill(box(62, y, 132, 42), col), fill(ROOF, P.graphite)),
    pen(path(SHELL), path(ROOF), path('M62 90 H194 M62 134 H194', { 'stroke-width': 4 })),
    // top: a bed under a lamp; middle: a table and chair; ground: the front door and stairs
    pen(mask('M76 90 V66 H82 V76 H122 V90 M82 76 C84 70 94 70 96 76'), mask('M150 76 L156 62 H170 L176 76 Z'), thin('M163 76 V90 M154 90 H172', 2.6),
      mask(box(84, 112, 56, 6)), thin('M90 118 V134 M134 118 V134 M172 100 V134 M172 118 H152 V134', 3),
      mask(box(104, 102, 12, 10)), thin('M116 104 C122 104 122 110 116 110', 2)),
    pen(mask(box(76, 144, 24, 32)), circle(94, 161, 2, { 'stroke-width': 1.6 }), thin('M126 176 H140 V166 H154 V156 H168 V146 H182 V134', 2.6)),
    pen(path(d`M14 ${y + 21} H46`, { 'stroke-width': 5 }), path(d`M36 ${y + 10} L52 ${y + 21} L36 ${y + 32}`, { 'stroke-width': 5 }), ground(8, 232)),
  );
};

draw('die Etage', section(1, P.coral));
draw('das Erdgeschoss', section(0, P.ochre));

{
  // A hut in the hills: walls of round logs, a low wide roof with stones on it, a
  // smoking pipe, firs beside it.
  const WALL = box(62, 98, 116, 78);
  const ROOF = 'M38 104 L120 48 L202 104 L190 112 L120 66 L50 112 Z';
  const GABLE = 'M62 104 L120 66 L178 104 Z';
  const ENDS = [106, 119, 132, 145, 158, 171].map((y) => circle(62, y, 6.5, { fill: 'paper' }) + circle(178, y, 6.5, { fill: 'paper' })).join('');
  const FIRS = 'M28 76 L44 112 H36 L50 146 H6 L20 112 H12 Z M214 92 L228 122 H221 L234 152 H194 L207 122 H200 Z';
  draw('die Hütte', picture(
    pencil(fill(FIRS, P.leaf), fill(WALL + ' ' + GABLE, P.camel)),
    pen(path(FIRS), thin('M28 146 V176 M214 152 V176', 3.5), mask(WALL), mask(GABLE)),
    pencil(fill(WALL + ' ' + GABLE, P.camel)),
    pen(thin('M62 112 H178 M62 125 H178 M62 138 H178 M62 151 H178 M62 164 H178', 2), ENDS, mask(box(150, 48, 12, 30)), mask(ROOF),
      mask(box(102, 130, 30, 46)), mask(box(140, 126, 26, 22))),
    pencil(fill(ROOF, P.brown), fill(box(102, 130, 30, 46), P.brown)),
    pen(path(ROOF), path(box(102, 130, 30, 46)), thin('M112 130 V176 M122 130 V176'), path(box(140, 126, 26, 22)), thin('M153 126 V148 M140 137 H166'),
      thin('M156 40 C148 34 162 28 156 22 C150 16 162 12 160 8', 2), ground(4, 236)),
  ));
}

{
  // A playground: the slide with its ladder, a sandpit with bucket and spade, a
  // rocking horse on a spring.
  const SLIDE = 'M54 80 H68 C78 90 84 120 100 142 C108 152 118 156 132 156 V166 C112 168 100 160 90 146 C76 124 68 100 54 94 Z';
  const SAND = 'M92 190 C94 178 112 174 134 174 C158 174 176 178 178 190 Z';
  const BUCKET = 'M140 164 H160 L157 184 H143 Z';
  draw('der Spielplatz', picture(
    pencil(fill(SAND, P.ochre), fill(SLIDE, P.coral)),
    pen(thin('M20 176 L44 76 M42 176 L60 82 M40 94 H57 M36 110 H53 M32 126 H50 M28 142 H47 M24 158 H45', 3), path('M44 76 V58 C44 52 60 52 62 58 V80', { 'stroke-width': 3 }),
      mask(SLIDE)),
    pencil(fill(SLIDE, P.coral), fill(box(177, 140, 34, 8), P.sky)),
    pen(path(SLIDE), thin('M96 138 V176', 3.5),
      thin('M146 176 L160 60 L174 176 M214 176 L220 60 L232 176 M160 60 H220', 3.5), thin('M180 62 V140 M208 62 V140', 2), path(box(177, 140, 34, 8)),
      ground(8, 236)),
    pen(mask(SAND)),
    pencil(fill(SAND, P.ochre), fill(BUCKET, P.sky)),
    pen(path(SAND), thin('M140 164 C140 150 160 150 160 164', 2), mask(BUCKET), path(BUCKET), thin('M104 182 H122 M104 178 V186', 3), path('M122 177 H132 C137 179 137 185 132 187 H122 Z', { fill: 'paper' })),
  ));
}

{
  // A flag flying from its pole: one plain cloth, no nation's.
  const CLOTH = 'M68 30 C94 16 116 20 138 32 C160 44 182 44 206 32 V112 C182 124 160 124 138 112 C116 100 94 96 68 110 Z';
  draw('die Flagge', picture(
    pencil(fill(CLOTH, P.coral)),
    pen(path(CLOTH), thin('M108 26 C104 44 112 70 106 98 M166 42 C172 66 160 90 168 118'), mask(box(60, 24, 8, 152)), circle(64, 18, 7, { fill: 'paper' }),
      thin('M50 176 C52 166 76 166 78 176', 2.6), ground(30, 130)),
  ));
}

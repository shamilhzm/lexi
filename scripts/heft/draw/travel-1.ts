// Travel 01: the vehicles and the roads they use. Each vehicle stands side-on on its
// ground line, with wheels in graphite. Its kind shows in what sets it apart: the train
// on its sleepers, the tram in the street under its wire, the underground in its tunnel
// below a street, and the taxi in the sign on its roof. The roads are seen from above
// when the picture is about where they meet, and in perspective when it is about the
// road itself.
import {
  P, d, n, path as inkPath, circle, ellipse, rect, pen, pencil, picture, ground, figure, layers3, mapPath, turn,
  circlePath, roundRect, speed,
} from '../kit.ts';
import type { Pt } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** The stored format takes absolute commands only: runs of windows and dashes are
 *  written here with relative h and v, and turned absolute. */
function absolute(dd: string): string {
  if (!/[hv]/.test(dd)) return dd;
  let x = 0; let y = 0; let sx = 0; let sy = 0; const out: string[] = [];
  for (const m of dd.matchAll(/([MLHVCZhv])([^MLHVCZhv]*)/g)) {
    const c = m[1]; const v = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (c === 'h') { for (const k of v) x += k; out.push(`H${n(x)}`); continue; }
    if (c === 'v') { for (const k of v) y += k; out.push(`V${n(y)}`); continue; }
    if (c === 'H') x = v[v.length - 1]; else if (c === 'V') y = v[v.length - 1];
    else if (c === 'Z') { x = sx; y = sy; } else { x = v[v.length - 2]; y = v[v.length - 1]; if (c === 'M') { sx = x; sy = y; } }
    out.push(c + m[2].trim());
  }
  return out.join(' ');
}
const path = (dd: string, a: Parameters<typeof inkPath>[1] = {}) => inkPath(absolute(dd), a);

/** Rectangles as one path, for a pencil fill and an ink outline. */
const rects = (xs: number[], ys: number[], w: number, h: number) =>
  ys.flatMap((y) => xs.map((x) => d`M${x} ${y} h${w} v${h} h${-w} Z`)).join(' ');
/** A wheel: its tyre in graphite, the hub on paper. */
const tyres = (r: number, ...cs: Pt[]) => ({
  fill: cs.map(([x, y]) => circle(x, y, r, { fill: P.graphite })).join(''),
  ink: cs.map(([x, y]) => circle(x, y, r) + circle(x, y, r * 0.42, { fill: 'paper', 'stroke-width': 1.8 })).join(''),
});
/** Scale about the origin, then move: the car again, smaller. */
const scaled = (ox: number, oy: number, k: number) => (p: Pt): Pt => [ox + p[0] * k, oy + p[1] * k];

// ====================================================================================
// The car, drawn once: a small hatchback side-on, its nose to the right.

const CAR = 'M24 148 V126 C24 122 26 119 30 117 L58 95 C61 93 63 92 67 92 H146 C150 92 153 93 156 96 L180 119 C196 121 210 123 216 127 C220 130 222 136 222 144 V150 C222 154 220 156 216 156 H199 C199 146 191 138 181 138 C171 138 163 146 163 156 H79 C79 146 71 138 61 138 C51 138 43 146 43 156 H30 C26 156 24 153 24 148 Z';
const CAR_WIN = 'M64 98 C65 97 66 97 68 97 H104 V117 H44 Z M110 97 H146 C148 97 150 98 151 99 L171 117 H110 Z';
const CAR_LINES = 'M107 96 V152 M168 119 V148 M114 126 H124 M24 122 H30 V132 H24 M212 127 C216 128 219 130 220 134 H212 Z';
const CAR_WHEELS: Pt[] = [[61, 159], [181, 159]];

{
  // The car: a small hatchback, doors and windows, the lights at each end.
  const t = tyres(16, ...CAR_WHEELS);
  draw('das Auto', picture(
    pencil(path(CAR, { fill: P.coral }), path(CAR_WIN, { fill: P.sky }), t.fill),
    pen(path(CAR), path(CAR_WIN, { 'stroke-width': 2 }), path(CAR_LINES, { 'stroke-width': 1.8 }),
      path('M168 112 L174 106 H180 L178 114 Z', { fill: 'paper', 'stroke-width': 1.8 }), t.ink, ground(8, 232)),
  ));
}

{
  // The taxi: the same car, light as a German taxi, the lit sign on its roof.
  const t = tyres(16, ...CAR_WHEELS);
  const SIGN = 'M90 92 V84 C90 81 92 79 95 79 H125 C128 79 130 81 130 84 V92 Z';
  draw('das Taxi', picture(
    pencil(path(SIGN, { fill: P.ochre }), path(CAR_WIN, { fill: P.sky }), t.fill),
    pen(path(CAR), path(SIGN), path('M97 83 H123 V89 H97 Z', { 'stroke-width': 1.3 }), path(CAR_WIN, { 'stroke-width': 2 }),
      path(CAR_LINES, { 'stroke-width': 1.8 }), path('M168 112 L174 106 H180 L178 114 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M110 72 L106 66 M120 70 V63 M130 72 L134 66', { 'stroke-width': 1.6 }), t.ink, ground(8, 232)),
  ));
}

{
  // Driving: someone at the wheel of an open car, both hands on it, the road's lines
  // streaming away behind. Under a roof the driver was lost behind the door.
  const BODY = 'M30 150 V114 C30 108 34 106 40 106 H160 L172 102 C196 104 214 110 222 120 C226 126 228 132 228 140 V150 C228 154 226 156 222 156 H208 C208 146 200 138 190 138 C180 138 172 146 172 156 H88 C88 146 80 138 70 138 C60 138 52 146 52 156 H36 C32 156 30 153 30 150 Z';
  const SEAT = 'M76 120 C74 98 76 80 82 70 C85 64 94 64 94 72 C92 90 94 104 98 118 Z';
  const c: Pt = [150, 88];
  const squash = (p: Pt): Pt => {
    const a = (28 * Math.PI) / 180; const dx = (p[0] - c[0]) * 0.28; const dy = p[1] - c[1];
    return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
  };
  const f = figure({
    head: [112, 50], neck: [109, 64], hip: [100, 118],
    farArm: [[108, 70], [126, 94], [144, 86]], nearArm: [[110, 70], [130, 98], [148, 91]],
    farLeg: [[98, 118], [136, 120], [142, 146]], nearLeg: [[102, 118], [140, 122], [146, 148]],
  }, { skin: P.skin4, hair: 'long', top: P.ochre });
  draw('fahren', picture(
    ...layers3(f, { back: path(SEAT, { fill: 'paper' }) + path(mapPath(circlePath(150, 88, 15), squash), { 'stroke-width': 3 }) + path('M151 89 L170 104', { 'stroke-width': 3 }) }),
    pen(path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.coral })),
    pen(path(BODY), path('M174 103 L164 72 H170 L181 102', { fill: 'paper', 'stroke-width': 2.2 }), path('M104 108 V150 M110 118 H120', { 'stroke-width': 1.8 }),
      path('M30 118 H36 V128 H30 M220 118 C224 120 226 124 226 128 H220 Z', { 'stroke-width': 1.8 }),
      circle(70, 159, 16, { fill: 'paper' }), circle(70, 159, 6.5, { 'stroke-width': 1.8 }),
      circle(190, 159, 16, { fill: 'paper' }), circle(190, 159, 6.5, { 'stroke-width': 1.8 }),
      speed(28, 104, [20, 14, 16]), ground(6, 234)),
  ));
}

// ====================================================================================
// What carries many: the bus, the lorry, the trains, the ship, the plane.

{
  // The bus: a city bus side-on, its doors and long windows, the cooling box on the roof.
  const BODY = 'M16 74 C16 68 20 64 26 64 H212 C220 64 224 68 225 76 L227 148 C227 153 224 156 220 156 H182 C182 146 172 138 160 138 C148 138 138 146 138 156 H92 C92 146 82 138 70 138 C58 138 48 146 48 156 H22 C18 156 16 153 16 150 Z';
  const GLASS = 'M24 76 H54 V116 H24 Z M58 76 H94 V116 H58 Z M132 76 H178 V116 H132 Z M103 80 H110 V148 H103 Z M116 80 H123 V148 H116 Z M187 80 H194 V148 H187 Z M200 80 H207 V148 H200 Z M213 72 H223 V128 H213 Z';
  const t = tyres(16, [70, 160], [160, 160]);
  draw('der Bus', picture(
    pencil(path(BODY, { fill: P.ochre }), path(GLASS, { fill: P.sky }), t.fill),
    pen(path('M64 64 V57 C64 55 66 53 68 53 H124 C126 53 128 55 128 57 V64', { fill: 'paper' }), path(BODY), path(GLASS, { 'stroke-width': 1.8 }),
      path('M100 74 H126 V156 H100 Z M113 74 V156 M184 74 H210 V156 H184 Z M197 74 V156', { 'stroke-width': 2 }),
      path('M16 136 H48 M92 136 H100 M126 136 H138 M182 136 H184 M210 136 H227', { 'stroke-width': 1.6 }),
      path('M226 80 C231 80 233 82 233 86 V98', { 'stroke-width': 2 }), path('M218 140 H225 V146 H218 Z', { 'stroke-width': 1.6 }),
      t.ink, ground(8, 232)),
  ));
}

{
  // The lorry: a box body, the cab in front with its tall exhaust, three axles.
  const BOX = 'M10 60 H156 V146 H10 Z';
  const CAB = 'M162 88 H196 C204 88 210 92 214 100 L226 118 C228 121 228 124 228 128 V150 C228 153 226 154 224 154 H162 Z';
  const t = tyres(13, [44, 163], [74, 163], [198, 163]);
  draw('der LKW', picture(
    pencil(path(BOX, { fill: P.camel }), path(CAB, { fill: P.brick }), t.fill),
    pen(path(BOX), path('M34 60 V146 M58 60 V146 M82 60 V146 M106 60 V146 M130 60 V146', { 'stroke-width': 1.3 }), path(CAB),
      path('M184 96 H197 C201 96 205 99 207 103 L215 118 H184 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M180 96 V150 M188 126 H198', { 'stroke-width': 1.8 }), path('M159 88 V52 C159 48 162 46 166 46', { 'stroke-width': 3.2 }),
      path('M8 146 H162 V152 H8 Z', { fill: 'paper', 'stroke-width': 2 }), path('M220 132 H226 V140 H220 Z M222 144 H228', { 'stroke-width': 1.6 }),
      t.ink, ground(6, 234)),
  ));
}

{
  // The train: a regional railcar standing on its track, its doors and windows, the nose
  // sloping down to the front, the sleepers under the rail.
  const BODY = 'M12 82 H164 C186 82 204 90 216 106 L226 126 C228 132 228 140 226 146 L224 150 H12 Z';
  const GLASS = 'M22 94 H50 V116 H22 Z M58 94 H86 V116 H58 Z M128 94 H156 V116 H128 Z M100 98 H105 V122 H100 Z M109 98 H114 V122 H109 Z M168 90 C184 91 198 97 207 108 L213 120 H170 Z';
  const t = tyres(9, [36, 162], [62, 162], [164, 162], [190, 162]);
  draw('der Zug', picture(
    pencil(path(BODY, { fill: P.brick }), path(GLASS, { fill: P.sky }), path('M24 150 H74 V157 H24 Z M152 150 H202 V157 H152 Z', { fill: P.graphite }), t.fill),
    pen(path(BODY), path(GLASS, { 'stroke-width': 1.8 }), path('M96 92 H118 V150 H96 Z M107 92 V150', { 'stroke-width': 2 }),
      path('M12 128 H224 M12 136 H226', { 'stroke-width': 1.6 }), path('M40 82 V76 H90 V82', { 'stroke-width': 2 }),
      path('M6 90 H12 V146 H6 Z', { fill: 'paper', 'stroke-width': 1.8 }), circle(218, 140, 3, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M24 150 H74 V157 H24 Z M152 150 H202 V157 H152 Z', { 'stroke-width': 1.8 }), t.ink,
      path('M6 171 H234', { 'stroke-width': 2.6 }), path('M12 176 h12 M36 176 h12 M60 176 h12 M84 176 h12 M108 176 h12 M132 176 h12 M156 176 h12 M180 176 h12 M204 176 h12', { 'stroke-width': 3.2 })),
  ));
}

{
  // The tram: two cars joined by a bellows, rounded at both ends, running in the street
  // on its cobbles, the pantograph up to the wire.
  const BODY = 'M14 160 L12 100 C12 84 22 72 40 72 H116 V160 Z M124 72 H200 C218 72 228 84 228 100 L226 160 H124 Z';
  const BAND = 'M13 142 H116 V160 H14 Z M124 142 H227 L226 160 H124 Z';
  const GLASS = 'M17 100 C17 90 24 84 32 84 H38 V124 H17 Z M44 84 H70 V124 H44 Z M102 84 H112 V124 H102 Z M128 84 H150 V124 H128 Z M184 84 H206 V124 H184 Z M212 84 H214 C219 86 223 92 223 100 V124 H212 Z M80 88 H86 V136 H80 Z M90 88 H96 V136 H90 Z M160 88 H166 V136 H160 Z M170 88 H176 V136 H170 Z';
  draw('die Straßenbahn', picture(
    pencil(path(BODY, { fill: P.camel }), path(BAND, { fill: P.brick }), path(GLASS, { fill: P.sky })),
    pen(path('M6 38 H234', { 'stroke-width': 1.6 }), path('M6 26 C60 33 120 33 170 26 C192 23 214 23 234 26 M40 30 V38 M80 32 V38 M120 32 V38 M160 28 V38 M200 25 V38', { 'stroke-width': 1.3 }),
      path('M150 70 L168 55 L152 39 M142 39 H162', { 'stroke-width': 2.2 }), path('M144 72 V67 H172 V72', { 'stroke-width': 2 }),
      path(BODY), path(BAND, { 'stroke-width': 1.6 }), path(GLASS, { 'stroke-width': 1.8 }),
      path('M76 84 H100 V160 H76 Z M88 84 V160 M156 84 H180 V160 H156 Z M168 84 V160', { 'stroke-width': 2 }),
      path('M116 78 H124 V156 H116 Z M118.5 78 V156 M121.5 78 V156', { 'stroke-width': 1.3 }),
      circle(18, 150, 3, { fill: 'paper', 'stroke-width': 1.6 }), circle(222, 150, 3, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M6 164 H234', { 'stroke-width': 2.6 }),
      path(rects([10, 26, 42, 58, 74, 90, 106, 122, 138, 154, 170, 186, 202, 218], [168], 12, 6) + rects([18, 34, 50, 66, 82, 98, 114, 130, 146, 162, 178, 194, 210], [176], 12, 6), { 'stroke-width': 1.3 })),
  ));
}

{
  // The underground: a train in its tunnel, cut away below a street with a house and a
  // tree on it, the earth all round.
  const EARTH = 'M6 50 H234 V178 H6 Z M186 178 V118 C186 84 156 62 120 62 C84 62 54 84 54 118 V178 Z';
  const TRAIN = 'M80 172 V104 C80 92 88 86 100 86 H140 C152 86 160 92 160 104 V172 Z';
  const SCREEN = 'M88 99 C88 96 90 95 93 95 H147 C150 95 152 96 152 99 V126 H88 Z';
  const ring = Array.from({ length: 11 }, (_, k) => {
    const a = Math.PI + (k * Math.PI) / 10; const r0 = 58; const r1 = 66;
    return d`M${120 + r0 * Math.cos(a)} ${118 + r0 * Math.sin(a)} L${120 + r1 * Math.cos(a)} ${118 + r1 * Math.sin(a)}`;
  }).join(' ');
  draw('die U-Bahn', picture(
    pencil(path(EARTH, { fill: P.brown }), path(TRAIN, { fill: P.ochre }), path(SCREEN, { fill: P.sky })),
    pen(path('M6 50 H234', { 'stroke-width': 2.6 }), path('M54 178 V118 C54 84 84 62 120 62 C156 62 186 84 186 118 V178'),
      path('M62 178 V118 C62 90 88 70 120 70 C152 70 178 90 178 118 V178', { 'stroke-width': 1.6 }), path(ring, { 'stroke-width': 1.3 }),
      path('M20 50 V30 L34 18 L48 30 V50 M30 50 V40 H38 V50', { fill: 'paper' }), path('M206 50 V36', { 'stroke-width': 2.6 }), circle(206, 26, 11, { fill: 'paper' }),
      path('M150 50 V26 C150 22 154 20 160 21', { 'stroke-width': 2 }),
      path(TRAIN), path(SCREEN, { 'stroke-width': 2 }), path('M120 95 V126', { 'stroke-width': 2 }),
      circle(93, 146, 5, { fill: 'paper' }), circle(147, 146, 5, { fill: 'paper' }), path('M80 158 H160', { 'stroke-width': 1.8 }),
      path('M112 164 H128 V172 H112 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M98 172 L90 190 M142 172 L150 190', { 'stroke-width': 2.2 }), path('M93 180 H147 M90 188 H150', { 'stroke-width': 1.6 })),
  ));
}

{
  // The ship: a passenger ship at sea, its decks of windows and portholes, smoke from the
  // funnel, the bow wave.
  const HULL = 'M12 112 L226 104 C222 120 216 134 208 144 H34 C24 136 16 124 12 112 Z';
  const SEA = 'M6 140 C20 135 34 145 48 140 C62 135 76 145 90 140 C104 135 118 145 132 140 C146 135 160 145 174 140 C188 135 202 145 216 140 C222 138 228 138 234 140 V172 H6 Z';
  draw('das Schiff', picture(
    pencil(path(HULL, { fill: P.graphite }), path('M101 40 H123 L122 50 H102 Z', { fill: P.brick }), path(SEA, { fill: P.sky })),
    pen(path('M52 110 V90 H184 V106 Z M72 90 V72 H168 V90 Z M138 72 V58 H172 V72 Z', { fill: 'paper' }),
      path(rects([60, 74, 88, 102, 116, 130, 144, 158, 172], [95], 7, 8) + rects([80, 94, 108, 122, 136, 150], [77], 7, 7) + rects([143, 152, 161], [61], 6, 6), { 'stroke-width': 1.3 }),
      path('M96 72 L100 40 H124 L126 72 Z', { fill: 'paper' }), path('M101 50 H123', { 'stroke-width': 1.8 }),
      path('M108 34 C104 26 112 22 108 14 M118 32 C116 26 122 22 120 16', { 'stroke-width': 1.8 }), path('M200 104 V74 M192 82 H208', { 'stroke-width': 2 }),
      path(HULL), ...[40, 56, 72, 88, 104, 120, 136, 152, 168, 184].map((x) => circle(x, 122, 2.6, { fill: 'paper', 'stroke-width': 1.6 })),
      path(SEA.replace(/ V172 H6 Z$/, ''), { 'stroke-width': 1.8 }), path('M200 144 C210 138 220 140 228 132', { 'stroke-width': 1.8 }),
      path('M18 156 C28 151 38 161 48 156 M74 164 C84 159 94 169 104 164 M140 156 C150 151 160 161 170 156 M188 166 C198 161 208 171 218 166', { 'stroke-width': 1.6 })),
  ));
}

// The aeroplane, drawn once: side-on, nose to the right, the near wing swept back
// towards us, an engine under it.
const PLANE = {
  body: 'M20 92 C30 88 40 87 52 87 H184 C202 87 216 93 226 102 C216 111 202 116 184 116 H58 C44 116 32 108 20 92 Z',
  fin: 'M26 90 L16 50 H30 L64 87 Z',
  tail: 'M34 100 L18 112 H30 L56 102 Z',
  farWing: 'M120 87 L100 66 H110 L148 87 Z',
  wing: 'M112 108 L78 150 H94 L156 110 Z',
  engine: 'M104 126 H130 C136 126 140 129 140 133 C140 137 136 140 130 140 H104 C100 140 98 137 98 133 C98 129 100 126 104 126 Z',
  stripe: 'M56 103 H214 L218 108 H58 Z',
  intake: 'M136 127 C140 129 140 137 136 139',
  lines: 'M200 95 L212 95 L217 100 H202 Z M184 91 H192 V110 H184 Z',
  windows: Array.from({ length: 15 }, (_, k) => [62 + 8 * k, 97] as Pt).filter(([x]) => x < 180),
};
function plane(f: (p: Pt) => Pt, extraInk = '') {
  const m = (s: string) => mapPath(s, f);
  return [
    pencil(path(m(PLANE.fin), { fill: P.coral })),
    pen(path(m(PLANE.farWing), { fill: 'paper' }), path(m(PLANE.fin)), path(m(PLANE.body), { fill: 'paper' }), path(m(PLANE.tail), { fill: 'paper' })),
    pencil(path(m(PLANE.stripe), { fill: P.sky }), path(m(PLANE.tail), { fill: P.coral })),
    pen(path(m(PLANE.stripe), { 'stroke-width': 1.3 }), path(m(PLANE.tail)), ...PLANE.windows.map((p) => circle(...f(p), 1.8, { 'stroke-width': 1.3 })),
      path(m(PLANE.lines), { 'stroke-width': 1.6 }), path(m(PLANE.wing), { fill: 'paper' }), path(m(PLANE.engine), { fill: 'paper' })),
    pencil(path(m(PLANE.engine), { fill: P.graphite })),
    pen(path(m(PLANE.engine)), path(m(PLANE.intake), { 'stroke-width': 1.6 }), extraInk),
  ];
}

{
  // The aeroplane: an airliner in the sky among clouds.
  const id = (p: Pt): Pt => p;
  const cloud = 'M150 170 C146 160 156 152 166 156 C170 146 186 144 192 154 C200 150 212 156 210 166 C210 170 206 172 200 172 H156 C152 172 150 172 150 170 Z M22 168 C18 160 26 154 34 157 C38 150 50 150 54 157 C60 155 66 160 64 168 Z M134 46 C132 38 140 33 148 36 C152 28 166 28 170 36 C178 34 184 40 182 46 Z';
  draw('das Flugzeug', picture(
    pen(path(cloud, { fill: 'paper', 'stroke-width': 1.8 })),
    ...plane(id),
  ));
}


{
  // The dining car: a table laid for two by the window, a hot meal on each plate, the
  // little lamp and a flower, a seat to either side, the country streaming past. With
  // only a cup and an empty plate it was named a train compartment.
  const WIN = roundRect(50, 30, 140, 66, 14);
  const BACKS = 'M14 134 V74 C14 66 18 62 26 62 H30 C36 62 40 66 40 74 V134 Z M226 134 V74 C226 66 222 62 214 62 H210 C204 62 200 66 200 74 V134 Z';
  const CUSHIONS = `${roundRect(14, 132, 50, 12, 4)} ${roundRect(176, 132, 50, 12, 4)}`;
  const plate = (x: number) => ellipse(x, 114, 15, 3.6, { fill: 'paper', 'stroke-width': 2 })
    + path(d`M${x - 8} ${113} C${x - 8} ${106} ${x + 8} ${106} ${x + 8} ${113} Z`, { fill: 'paper', 'stroke-width': 1.8 })
    + path(d`M${x - 3} 103 C${x - 6} 99 ${x} 96 ${x - 3} 92 M${x + 3} 103 C${x} 99 ${x + 6} 96 ${x + 3} 92`, { 'stroke-width': 1.3 });
  const cutlery = (x: number) => path(d`M${x} 108 V118 M${x - 1.5} 108 V111 M${x + 1.5} 108 V111 M${x + 5} 107 V118`, { 'stroke-width': 1.3 });
  draw('das Zugrestaurant', picture(
    pencil(path(WIN, { fill: P.sky }), path(BACKS, { fill: P.brick }), path('M110 82 H130 L135 94 H105 Z', { fill: P.ochre })),
    pen(path('M22 18 H218 M22 24 H218', { 'stroke-width': 1.6 }), path('M32 18 V28 M120 18 V28 M208 18 V28', { 'stroke-width': 1.3 }),
      path(WIN), path('M50 80 C76 66 100 70 120 78 C142 86 168 70 190 76', { 'stroke-width': 1.6 }), path('M64 44 H88 M100 52 H132 M146 42 H170', { 'stroke-width': 1.3 }),
      path('M172 72 V62', { 'stroke-width': 1.6 }), circle(172, 56, 6, { 'stroke-width': 1.6 }),
      path(BACKS), path(CUSHIONS, { fill: 'paper' }), path('M18 76 H36 M204 76 H222', { 'stroke-width': 1.3 }),
      path('M24 144 V176 M54 144 V176 M216 144 V176 M186 144 V176', { 'stroke-width': 2.6 })),
    pencil(path(CUSHIONS, { fill: P.brick })),
    pen(path(CUSHIONS), path('M120 134 V170', { 'stroke-width': 3.2 }), path('M104 173 C110 169 130 169 136 173', { 'stroke-width': 2.6 }),
      path('M62 116 H178 L184 124 H56 Z', { fill: 'paper' }), path('M56 124 V134 H184 V124 M90 124 V134 M150 124 V134', { 'stroke-width': 1.6 }),
      path('M110 82 H130 L135 94 H105 Z'), path('M120 94 V112', { 'stroke-width': 2 }), ellipse(120, 114, 7, 2.5, { fill: 'paper', 'stroke-width': 1.8 }),
      plate(84), plate(156), cutlery(66), cutlery(170),
      path('M134 104 C134 110 138 114 136 114 H132 C130 114 134 110 134 104 Z', { 'stroke-width': 1.6 }), path('M134 104 V96', { 'stroke-width': 1.3 }), circle(134, 93, 3, { 'stroke-width': 1.6 }),
      path('M6 176 H234', { 'stroke-width': 1.6 })),
  ));
}

{
  // The car dealer's: a showroom behind a glass front, two cars on display, bunting
  // strung across the roof.
  const m = scaled(43.7, 55.5, 0.62);
  const body = mapPath(CAR, m); const win = mapPath(CAR_WIN, m);
  const flags = Array.from({ length: 10 }, (_, k) => {
    const x = 22 + k * 21; const y = 44 + 7 * Math.sin((Math.PI * (x - 14)) / 106) ** 2;
    return d`M${x - 5} ${y} L${x + 5} ${y + 1} L${x} ${y + 11} Z`;
  }).join(' ');
  draw('das Autohaus', picture(
    pencil(path('M24 74 H216 V164 H24 Z', { fill: P.sky }), path(flags, { fill: P.ochre })),
    pen(path('M14 36 V54 M226 36 V54', { 'stroke-width': 2.2 }), path('M14 40 C50 52 86 52 120 40 C154 52 190 52 226 40', { 'stroke-width': 1.3 }), path(flags, { 'stroke-width': 1.3 }),
      path('M10 54 H230 V70 H10 Z', { fill: 'paper' }), path('M18 70 V172 H222 V70'), path('M24 74 H216 V164 H24 Z', { 'stroke-width': 2 }),
      path('M72 74 V164 M120 74 V164 M168 74 V164', { 'stroke-width': 1.6 }), path(body, { fill: 'paper' })),
    pencil(path(body, { fill: P.coral })),
    pen(path(body), path(win, { fill: 'paper', 'stroke-width': 1.6 }), ...CAR_WHEELS.map(m).map(([x, y]) => circle(x, y, 10, { fill: 'paper', 'stroke-width': 2.2 })),
      ...CAR_WHEELS.map(m).map(([x, y]) => circle(x, y, 4, { 'stroke-width': 1.6 })), ground(6, 234)),
  ));
}

// ====================================================================================
// The roads.

{
  // The motorway: two carriageways running to the horizon either side of a green strip
  // and its barrier, the blue motorway sign at the side, traffic both ways.
  const L = 'M8 184 L112 66 H119 L106 184 Z'; const R = 'M134 184 L121 66 H128 L232 184 Z';
  const dashes = (x0: number, x1: number) => Array.from({ length: 6 }, (_, k) => {
    const t0 = 1 - (k / 6) ** 0.8; const t1 = t0 - 0.06 * (1 - k / 7);
    const p = (t: number) => [x1 + (x0 - x1) * t, 66 + 118 * t];
    const [ax, ay] = p(t0); const [bx, by] = p(Math.max(t1, 0.02));
    return d`M${ax} ${ay} L${bx} ${by}`;
  }).join(' ');
  draw('die Autobahn', picture(
    pencil(path(`${L} ${R}`, { fill: P.graphite }), path('M106 184 L119 66 H121 L134 184 Z', { fill: P.leaf }), rect(196, 82, 34, 28, { fill: P.sky })),
    pen(path(`${L} ${R}`), path(`${dashes(57, 115.5)} ${dashes(183, 124.5)}`, { 'stroke-width': 2.2 }), path('M120 184 V66', { 'stroke-width': 1.6 }),
      path('M6 66 C30 56 60 54 90 62 C100 64 108 66 112 66 M128 66 C150 60 180 50 210 56 C222 58 230 62 234 64', { 'stroke-width': 1.8 }),
      path('M212 176 V110', { 'stroke-width': 2.6 }), rect(196, 82, 34, 28, { 'stroke-width': 2.2 }),
      path('M205 106 L211 94 M221 106 L215 94 M203 93 C207 87 219 87 223 93', { 'stroke-width': 1.6 }),
      path(roundRect(158, 136, 36, 22, 5), { fill: 'paper' }), path(roundRect(164, 140, 24, 8, 2), { 'stroke-width': 1.6 }),
      path('M160 150 H168 M184 150 H192 M162 158 V162 M190 158 V162', { 'stroke-width': 2.2 }),
      path(roundRect(130, 92, 13, 9, 2), { fill: 'paper', 'stroke-width': 1.6 }),
      path(roundRect(54, 118, 26, 17, 4), { fill: 'paper' }), path(roundRect(58, 121, 18, 6, 2), { 'stroke-width': 1.3 }),
      circle(59, 131, 2, { 'stroke-width': 1.3 }), circle(75, 131, 2, { 'stroke-width': 1.3 }),
      path('M24 160 L28 154 M200 164 L204 158 M14 120 L18 116 M226 120 L230 116', { 'stroke-width': 1.3 })),
  ));
}

{
  // The crossroads, from above: two roads crossing, a zebra crossing on each arm, grass
  // and trees on the four corners, a car coming up to it.
  const ROADS = 'M98 8 H142 V66 C142 73 147 78 154 78 H234 V122 H154 C147 122 142 127 142 134 V192 H98 V134 C98 127 93 122 86 122 H6 V78 H86 C93 78 98 73 98 66 Z';
  const LAWNS = 'M6 8 H90 V60 C90 67 86 70 80 70 H6 Z M150 8 H234 V70 H160 C154 70 150 67 150 60 Z M6 130 H80 C86 130 90 134 90 140 V192 H6 Z M160 130 H234 V192 H150 V140 C150 134 154 130 160 130 Z';
  const zebra = rects([76], [82, 89, 96, 103, 110, 117], 16, 4) + rects([148], [82, 89, 96, 103, 110, 117], 16, 4)
    + rects([101, 108, 115, 122, 129, 136], [54], 4, 16) + rects([101, 108, 115, 122, 129, 136], [130], 4, 16);
  const tree = (x: number, y: number) => {
    const p = (k: number, r: number): [number, number] => [x + r * Math.cos((k * Math.PI) / 4), y + r * Math.sin((k * Math.PI) / 4)];
    let s = d`M${p(0, 11)[0]} ${p(0, 11)[1]}`;
    for (let k = 0; k < 8; k++) s += d` Q${p(k + 0.5, 17)[0]} ${p(k + 0.5, 17)[1]} ${p(k + 1, 11)[0]} ${p(k + 1, 11)[1]}`;
    return path(`${s} Z`, { fill: 'paper', 'stroke-width': 1.8 });
  };
  draw('die Kreuzung', picture(
    pencil(path(ROADS, { fill: P.graphite }), path(LAWNS, { fill: P.leaf }), path(roundRect(178, 82, 36, 15, 5), { fill: P.coral })),
    pen(path(ROADS), path(LAWNS, { 'stroke-width': 1.6 }), path(zebra, { fill: 'paper', 'stroke-width': 1.3 }),
      path('M10 100 h12 M30 100 h12 M50 100 h12 M178 100 h12 M198 100 h12 M218 100 h12 M120 10 v12 M120 30 v12 M120 158 v12 M120 178 v12', { 'stroke-width': 2.2 }),
      tree(40, 34), tree(200, 36), tree(42, 164), tree(200, 162),
      path(roundRect(178, 82, 36, 15, 5)), path('M188 84 C186 87 186 92 188 95 M196 85 H206 V94 H196 Z', { 'stroke-width': 1.6 })),
  ));
}

{
  // Turning off: a car on the main road, its indicator flashing, the arrow of its path
  // bending into the side street.
  const ROADS = 'M50 8 H102 V50 C102 57 107 62 114 62 H234 V110 H114 C107 110 102 115 102 122 V192 H50 Z';
  const LAWNS = 'M6 8 H42 V192 H6 Z M110 8 H234 V54 H122 C115 54 110 49 110 42 Z M122 118 H234 V192 H110 V130 C110 123 115 118 122 118 Z';
  const CAR_TOP = roundRect(80, 136, 16, 32, 5);
  draw('abbiegen', picture(
    pencil(path(ROADS, { fill: P.graphite }), path(LAWNS, { fill: P.leaf }), path(CAR_TOP, { fill: P.ochre })),
    pen(path(ROADS), path(LAWNS, { 'stroke-width': 1.6 }),
      path('M76 12 v14 M76 36 v14 M76 128 v14 M76 152 v14 M76 176 v14 M150 86 h14 M176 86 h14 M202 86 h14', { 'stroke-width': 2.2 }),
      path(CAR_TOP), path('M82 144 C85 141 91 141 94 144 M83 160 H93', { 'stroke-width': 1.6 }),
      path('M88 128 C88 106 98 98 122 98 H150', { 'stroke-width': 3.6 }), path('M142 89 L153 98 L142 107', { 'stroke-width': 3.6 }),
      path('M99 133 L105 128 M100 137 H107 M99 141 L105 146', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A driver is drawn at the wheel, driving, which is fahren.', 'der Fahrer');
skip('DOUBT', 'Driving away is fahren seen from behind.', 'wegfahren');
skip('DOUBT', 'A test drive is driving, with nothing in the picture to say it is a test.', 'die Probefahrt');
skip('DOUBT', 'Flying is drawn as whatever flies: a bird, or a plane, which is das Flugzeug.', 'fliegen');
skip('TEXT', 'Told from any other train only by its letter, S.', 'die S-Bahn');
skip('TEXT', 'A departure is read off the board, by its words and times.', 'die Abfahrt');
skip('ABSTRACT', 'Not a thing to draw.', 'der Anschluss');
skip('DOUBT', 'The train of der Zug, or the railway itself: one picture would teach only one of them.', 'die Bahn');
skip('BLIND', 'Drawn as the airliner nose up off the runway, wheels still down; the single tester named an aeroplane, which is das Flugzeug, and gave take-off only as an alternative: the verb is seen as the thing that does it.', 'abfliegen');

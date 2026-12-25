// A2 media 1: the screen and what happens on it, and the paper that goes with a day:
// books, pens, slips, envelopes and parcels. Screens all look alike, so what is on one is
// drawn big enough to be the picture and the device is only its frame. No words anywhere:
// writing is a wave.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, roundRect, mapPath, turn,
  hand, scaled, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A line of writing: a wave from x0 to x1 at y. */
const scribble = (x0: number, x1: number, y: number, a = 2.4) => {
  const k = Math.max(1, Math.round((x1 - x0) / 14)); const w = (x1 - x0) / k;
  let s = d`M${x0} ${y}`;
  for (let i = 0; i < k; i++) s += d` C${x0 + i * w + w * 0.3} ${y - a * 1.6} ${x0 + i * w + w * 0.7} ${y + a * 1.6} ${x0 + (i + 1) * w} ${y}`;
  return s;
};
const thin = (dd: string, w = 1.6) => path(dd, { 'stroke-width': w });
const rot = (o: Pt, deg: number) => (s: string) => mapPath(s, turn(o, deg));

// ====================================================================================
// Screens.

{
  // The screen: one big monitor and nothing else, dark glass with a long shine and the
  // pointer on it, on a neck and a round foot.
  const BODY = roundRect(24, 24, 192, 122, 10);
  const GLASS = roundRect(34, 34, 172, 100, 3);
  const NECK = 'M110 146 L106 168 H134 L130 146 Z';
  const FOOT = 'M80 174 C80 164 160 164 160 174 C160 180 80 180 80 174 Z';
  draw('der Bildschirm', picture(
    pencil(path(BODY, { fill: P.graphite }), path(GLASS, { fill: P.sky }), path(NECK, { fill: P.graphite }), path(FOOT, { fill: P.graphite })),
    pen(path(BODY), path(GLASS, { 'stroke-width': 2 }), path(NECK), path(FOOT),
      path('M50 88 L84 46 H104 L62 98 Z M78 100 L114 56 H122 L86 100 Z', { fill: 'paper', stroke: 'none' }),
      path('M140 70 V112 L151 102 L159 119 L169 114 L161 98 H175 Z', { fill: 'paper', 'stroke-width': 2.4 }),
      circle(196, 140, 2.2, { 'stroke-width': 1.6 })),
  ));
}

{
  // Downloading: out of the cloud a fat arrow comes down into the tray.
  const CLOUD = 'M70 76 C46 76 42 46 64 42 C62 22 92 10 108 24 C122 6 160 10 164 34 C190 30 204 52 192 66 C188 74 180 76 170 76 Z';
  const ARROW = 'M102 62 H138 V108 H164 L120 152 L76 108 H102 Z';
  const TRAY = 'M36 132 H56 V158 H184 V132 H204 V170 C204 175 201 178 196 178 H44 C39 178 36 175 36 170 Z';
  draw('herunterladen', picture(
    pencil(path(CLOUD, { fill: P.sky })),
    pen(path(CLOUD), path(ARROW, { fill: 'paper' })),
    pencil(path(ARROW, { fill: P.coral }), path(TRAY, { fill: P.graphite })),
    pen(path(ARROW), path(TRAY)),
  ));
}

{
  // The chat: a phone held upright, and on it bubbles going back and forth, each with its
  // tail on its writer's side.
  const PHONE = roundRect(56, 12, 128, 172, 18);
  const SCREEN = roundRect(64, 28, 112, 140, 6);
  const A = 'M78 38 H136 C142 38 146 42 146 48 V60 C146 66 142 70 136 70 H86 L70 78 L74 62 C72 56 72 50 72 46 C72 42 74 38 78 38 Z';
  const B = 'M104 82 H162 C166 82 168 86 168 90 C168 94 168 100 166 106 L170 122 L154 114 H104 C98 114 94 110 94 104 V92 C94 86 98 82 104 82 Z';
  const C = 'M80 126 H122 C128 126 132 130 132 136 V146 C132 152 128 156 122 156 H88 L72 164 L76 150 C74 146 74 140 74 136 C74 130 76 126 80 126 Z';
  draw('der Chat', picture(
    pencil(path(PHONE, { fill: P.graphite })),
    pen(path(PHONE), path(SCREEN, { fill: 'paper', 'stroke-width': 1.8 }), thin('M106 20 H134', 2.4), thin('M104 176 H136', 2.4)),
    pencil(path(A, { fill: P.sky }), path(B, { fill: P.leaf }), path(C, { fill: P.sky })),
    pen(path(A), path(B), path(C), thin(`${scribble(84, 134, 50)} ${scribble(84, 118, 60)} ${scribble(106, 156, 94)} ${scribble(106, 140, 104)}`),
      ...[90, 103, 116].map((x) => circle(x, 141, 2, { 'stroke-width': 3 }))),
  ));
}

{
  // The voice message: one big bubble holding a play button and the wave of a voice, and
  // the microphone it was spoken into.
  const BUBBLE = 'M34 18 H206 C216 18 222 24 222 34 V84 C222 94 216 100 206 100 H82 L42 128 L52 100 H34 C24 100 18 94 18 84 V34 C18 24 24 18 34 18 Z';
  const bars = [8, 18, 30, 14, 40, 52, 26, 36, 16, 24, 10];
  const wave = bars.map((h, i) => d`M${90 + i * 11.5} ${59 - h / 2} V${59 + h / 2}`).join(' ');
  const HEAD = roundRect(143, 108, 36, 50, 18);
  draw('die Sprachnachricht', picture(
    pencil(path(BUBBLE, { fill: P.leaf })),
    pen(path(BUBBLE), circle(52, 59, 21, { fill: 'paper' }), path('M45 48 L64 59 L45 70 Z', { 'stroke-width': 3 }), path(wave, { 'stroke-width': 4 }),
      path(HEAD, { fill: 'paper' }), path('M132 136 C132 178 190 178 190 136 M161 168 V182 M142 182 H180', { 'stroke-width': 3.4 })),
    pencil(path(HEAD, { fill: P.graphite })),
    pen(path(HEAD), thin('M145 124 H177 M145 134 H177 M145 144 H177')),
  ));
}

{
  // The password: a shut padlock over the field where the secret is typed, dots for
  // letters and the caret after the last.
  const SHACKLE = 'M92 74 V52 C92 14 148 14 148 52 V74 H134 V52 C134 32 106 32 106 52 V74 Z';
  const BODY = roundRect(76, 68, 88, 64, 10);
  const FIELD = roundRect(26, 144, 188, 34, 10);
  draw('das Passwort', picture(
    pencil(path(SHACKLE, { fill: P.graphite }), path(BODY, { fill: P.ochre })),
    pen(path(SHACKLE), path(BODY), path('M120 88 C112 88 110 100 116 103 L113 116 H127 L124 103 C130 100 128 88 120 88 Z', { fill: 'paper' }),
      path(FIELD, { fill: 'paper' }), ...[48, 72, 96, 120, 144, 168].map((x) => circle(x, 161, 3.4, { 'stroke-width': 5.5 })), path('M188 152 V170')),
  ));
}

{
  // Wi-Fi: the three bands of the signal, big, rising out of a router with its two
  // antennas.
  const band = (r0: number, r1: number) => {
    const at = (r: number, a: number) => turn([120, 132], a)([120, 132 - r]);
    const [x0, y0] = at(r1, -48); const [x1, y1] = at(r1, 48); const [x2, y2] = at(r0, 48); const [x3, y3] = at(r0, -48);
    const k = (r: number) => r * 0.6;
    const t = (a: number): Pt => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    const [c1, s1] = t(48);
    return d`M${x0} ${y0} C${x0 + k(r1) * c1} ${y0 - k(r1) * s1} ${x1 - k(r1) * c1} ${y1 - k(r1) * s1} ${x1} ${y1} L${x2} ${y2} C${x2 - k(r0) * c1} ${y2 - k(r0) * s1} ${x3 + k(r0) * c1} ${y3 - k(r0) * s1} ${x3} ${y3} Z`;
  };
  const bands = [band(32, 50), band(64, 82), band(96, 114)].join(' ');
  const BOX = roundRect(66, 146, 108, 28, 9);
  draw('das WLAN', picture(
    pencil(path(bands, { fill: P.sky }), path(BOX, { fill: P.graphite })),
    pen(path(bands), thin('M76 146 L60 100 M164 146 L180 100', 4), path(BOX), ...[92, 106, 120].map((x) => circle(x, 160, 2.4, { 'stroke-width': 2.2 })),
      circle(120, 126, 4, { 'stroke-width': 5.5 }), thin('M136 160 H158', 2.2), thin('M84 174 V178 M156 174 V178', 4)),
  ));
}

{
  // The app: four big icons as they sit on a screen (a camera, a note, a sun behind a
  // cloud, a letter), one of them just tapped.
  const T = (x: number, y: number) => roundRect(x, y, 66, 66, 18);
  const NOTE = 'M160 70 V40 L186 34 V64';
  draw('die App', picture(
    pencil(path(T(46, 24), { fill: P.coral }), path(T(128, 24), { fill: P.leaf }), path(T(46, 108), { fill: P.sky }), path(T(128, 108), { fill: P.coral })),
    pen(path(T(46, 24)), path(T(128, 24)), path(T(46, 108)), path(T(128, 108)),
      path('M58 46 H68 L72 38 H86 L90 46 H100 V76 H58 Z', { fill: 'paper' }), circle(79, 60, 10, { fill: 'paper' }),
      path(NOTE, { 'stroke-width': 3.4 }), ellipse(153, 71, 7, 5.5, { fill: 'paper', 'stroke-width': 3 }), ellipse(179, 65, 7, 5.5, { fill: 'paper', 'stroke-width': 3 }),
      circle(68, 132, 11, { fill: 'paper', 'stroke-width': 2.2 }), thin('M68 116 V113 M54 120 L51 117 M52 133 H49 M82 120 L85 117', 2.2),
      path('M70 160 C58 160 58 144 71 144 C73 132 93 131 95 144 C108 142 108 160 96 160 Z', { fill: 'paper', 'stroke-width': 2.2 }),
      path('M140 124 H182 V156 H140 Z', { fill: 'paper' }), path('M140 124 L161 142 L182 124', { 'stroke-width': 2.2 }),
      path('M200 108 L209 101 M202 122 L214 121 M190 100 L193 90', { 'stroke-width': 2.6 })),
  ));
}

{
  // The website: a browser window with its tab, a globe in the address field, and the
  // page: a wide picture, then three columns of text.
  const WIN = roundRect(16, 22, 208, 156, 10);
  const BAR = 'M16 60 V32 C16 26 20 22 26 22 H214 C220 22 224 26 224 32 V60 Z';
  const TAB = 'M26 40 V34 C26 31 29 28 32 28 H82 C85 28 88 31 88 34 V40 Z';
  const HERO = 'M30 70 H210 V118 H30 Z';
  draw('die Webseite', picture(
    pen(path(WIN, { fill: 'paper' })),
    pencil(path(BAR, { fill: P.sky }), path(HERO, { fill: P.sky }), path('M30 118 V108 C60 84 82 92 108 110 C130 90 156 88 178 108 C190 100 200 100 210 104 V118 Z', { fill: P.leaf }),
      circle(186, 84, 8, { fill: P.ochre })),
    pen(path(WIN), thin('M16 60 H224', 2.2), path(TAB, { fill: 'paper', 'stroke-width': 2 }), path(roundRect(26, 40, 188, 15, 7), { fill: 'paper', 'stroke-width': 2 }),
      circle(37, 47.5, 4.5, { 'stroke-width': 1.3 }), ellipse(37, 47.5, 2, 4.5, { 'stroke-width': 1.3 }), thin('M32.5 47.5 H41.5', 1.3), thin(scribble(50, 120, 47.5, 1.4), 1.3),
      path(HERO, { 'stroke-width': 2 }), thin('M30 108 C60 84 82 92 108 110 C130 90 156 88 178 108 C190 100 200 100 210 104'), circle(186, 84, 8, { 'stroke-width': 1.6 }),
      thin([30, 94, 158].map((x) => [132, 143, 154, 165].map((y) => scribble(x, x + (y === 165 ? 34 : 52), y, 1.6)).join(' ')).join(' '))),
  ));
}

{
  // The e-book: a thin reader held in the hand, and on its screen an open book.
  const BODY = roundRect(52, 14, 136, 166, 14);
  const SCREEN = 'M62 24 H178 V154 H62 Z';
  const BOOK = 'M70 60 C86 52 106 52 120 62 C134 52 154 52 170 60 V126 C154 118 134 118 120 128 C106 118 86 118 70 126 Z';
  const THUMB = 'M24 192 C24 168 34 152 50 142 C60 134 72 122 82 122 C92 122 94 132 87 141 C78 152 70 156 68 168 C66 178 66 186 66 192 Z';
  const TIPS = 'M188 108 C200 106 204 112 204 117 C204 123 198 126 188 126 Z M188 128 C202 126 206 132 206 137 C206 143 200 146 188 146 Z M188 148 C200 146 203 151 203 156 C203 162 197 165 188 165 Z';
  const lines = [74, 86, 98, 110].map((y) => `${scribble(79, 110, y, 1.6)} ${scribble(130, 161, y, 1.6)}`).join(' ');
  draw('das E-Book', picture(
    pencil(path(BODY, { fill: P.graphite }), path(TIPS, { fill: P.skin3 })),
    pen(path(TIPS), path(BODY), path(SCREEN, { fill: 'paper', 'stroke-width': 1.8 }), path(BOOK, { fill: 'paper' }), path('M120 62 V128', { 'stroke-width': 2.2 }), thin(lines, 1.4),
      path('M70 126 V132 C86 124 106 124 120 134 C134 124 154 124 170 132 V126', { 'stroke-width': 2.2 }), thin('M106 167 H134', 3)),
    pencil(path('M130 128 V146 L135 141 L140 146 V124 Z', { fill: P.coral })),
    pen(path('M130 128 V146 L135 141 L140 146 V124', { 'stroke-width': 2 }), path(THUMB, { fill: 'paper' })),
    pencil(path(THUMB, { fill: P.skin3 })),
    pen(path(THUMB), thin('M78 126 C73 130 72 136 76 139 C81 138 87 132 87 128')),
  ));
}

{
  // The video: a player, a big play button over the film, and under it the bar with how
  // far it has run.
  const FRAME = roundRect(18, 30, 204, 144, 12);
  const SCREEN = 'M28 40 H212 V142 H28 Z';
  draw('das Video', picture(
    pencil(path(SCREEN, { fill: P.sky }), path('M28 142 V118 C60 100 96 110 124 128 C150 108 186 108 212 122 V142 Z', { fill: P.leaf })),
    pen(path(FRAME), path(SCREEN, { 'stroke-width': 2 }), thin('M28 118 C60 100 96 110 124 128 C150 108 186 108 212 122'),
      circle(120, 90, 34, { fill: 'paper' })),
    pencil(path('M108 70 L144 90 L108 110 Z', { fill: P.coral })),
    pen(path('M108 70 L144 90 L108 110 Z', { 'stroke-width': 3 }), thin('M32 158 H190', 2.6), path('M32 158 H104', { 'stroke-width': 5.5 }),
      circle(106, 158, 6, { fill: 'paper' }), thin('M200 153 V163 M208 153 V163', 3)),
  ));
}

{
  // The graph: axes with their arrows, bars growing, and the line that joins their tops.
  const bar = (x: number, y: number) => d`M${x} 170 V${y} H${x + 28} V170 Z`;
  const pts: Pt[] = [[68, 114], [108, 88], [148, 100], [188, 42]];
  draw('die Grafik', picture(
    pencil(path(`${bar(54, 134)} ${bar(134, 122)}`, { fill: P.sky }), path(`${bar(94, 108)} ${bar(174, 68)}`, { fill: P.leaf })),
    pen(path(`${bar(54, 134)} ${bar(94, 108)} ${bar(134, 122)} ${bar(174, 68)}`), path('M36 24 V170 H220 M29 34 L36 22 L43 34 M210 163 L222 170 L210 177', { 'stroke-width': 3 }),
      thin('M30 130 H36 M30 92 H36 M30 54 H36', 2.2), path(`M${pts.map((p) => p.join(' ')).join(' L')}`, { 'stroke-width': 3.4 }),
      ...pts.map(([x, y]) => circle(x, y, 6, { fill: 'paper' }))),
  ));
}

{
  // The table: a sheet ruled into rows and columns, the heads of both shaded, words down
  // the side, ticks and strokes in the cells.
  const OUT = 'M22 36 H218 V172 H22 Z';
  const rows = [70, 104, 138].map((y) => `M22 ${y} H218`).join(' ');
  const cols = [86, 130, 174].map((x) => d`M${x} 36 V172`).join(' ');
  const tick = (x: number, y: number) => d`M${x - 8} ${y} L${x - 2} ${y + 6} L${x + 9} ${y - 7}`;
  const dash = (x: number, y: number) => d`M${x - 8} ${y} H${x + 8}`;
  draw('die Tabelle', picture(
    pen(path(OUT, { fill: 'paper' })),
    pencil(path('M22 36 H218 V70 H22 Z', { fill: P.ochre }), path('M22 70 H86 V172 H22 Z', { fill: P.sky })),
    pen(path(OUT), thin(`${rows} ${cols}`, 2.2), thin([87, 121, 155].map((y) => scribble(32, 74, y)).join(' ') + ' ' + [97, 141, 185].map((x) => scribble(x, x + 22, 53)).join(' '), 2.2),
      path([tick(108, 87), dash(152, 87), tick(196, 87), dash(108, 121), tick(152, 121), tick(196, 121), tick(108, 155), tick(152, 155), dash(196, 155)].join(' '), { 'stroke-width': 3 })),
  ));
}

// ====================================================================================
// To read and to write in.

{
  // The comic: a page of panels, a caped hero flying, a speech balloon, a bang.
  const PAGE = 'M30 16 H210 V184 H30 Z';
  const P1 = 'M40 26 H200 V96 H40 Z'; const P2 = 'M40 104 H112 V174 H40 Z'; const P3 = 'M120 104 H200 V174 H120 Z';
  const CAPE = 'M138 48 C116 36 92 46 72 36 C60 32 52 34 46 38 C52 48 52 56 46 66 C66 58 90 70 134 60 Z';
  const BODY = 'M100 62 C112 50 130 46 146 48 L154 62 C138 72 120 74 104 74 Z';
  const BURST = 'M160 108 L167 124 L184 112 L181 131 L198 138 L181 146 L188 166 L168 156 L160 171 L152 155 L132 165 L140 147 L122 138 L141 131 L136 112 L153 124 Z';
  const BALLOON = 'M54 114 C66 108 96 108 102 120 C108 132 96 142 82 142 L70 162 L72 141 C56 142 46 134 46 126 C46 120 49 116 54 114 Z';
  draw('der Comic', picture(
    pen(path(PAGE, { fill: 'paper' })),
    pencil(path(P1, { fill: P.sky }), path(P2, { fill: P.sky })),
    pen(path(PAGE), path(`${P1} ${P2} ${P3}`, { 'stroke-width': 2.4 }), path(CAPE, { fill: 'paper' }),
      path('M108 66 L78 76 L58 74 M110 72 L86 86 L66 88', { 'stroke-width': 5.5 }),
      path(BODY, { fill: 'paper' }), circle(160, 46, 12, { fill: 'paper' }), path('M148 62 L170 66 L186 60', { 'stroke-width': 5 }),
      circle(189, 59, 4, { fill: 'paper', 'stroke-width': 2.2 }), thin('M176 76 H192 M166 85 H188 M52 82 H62', 2),
      path(BALLOON, { fill: 'paper' }), thin(`${scribble(56, 94, 120)} ${scribble(58, 90, 130)}`), path(BURST, { fill: 'paper' })),
    pencil(path(BURST, { fill: P.brick })),
    pen(path(BURST), path('M160 128 V142 M160 149 V150', { 'stroke-width': 5 })),
    pencil(path(CAPE, { fill: P.brick }), circle(160, 46, 12, { fill: P.skin2 })),
    pen(path(CAPE), circle(160, 46, 12), path('M149 43 C150 32 170 30 172 42 C166 40 158 39 149 43 Z', { fill: 'paper' })),
  ));
}

{
  // The magazine: a glossy one, its cover all picture (a woman with her hair up, in a
  // bright top), a broad masthead, teasers down the side, a barcode in the corner; a
  // second one under it.
  const t = rot([120, 100], -5);
  const UNDER = rot([124, 100], 7)('M62 20 H184 V180 H62 Z');
  const COVER = t('M56 18 H180 V182 H56 Z');
  const HEAD = t('M118 62 C132 62 142 74 142 90 C142 106 132 118 118 118 C104 118 94 106 94 90 C94 74 104 62 118 62 Z');
  const HAIR = t('M94 96 C84 76 92 54 118 52 C144 54 152 76 142 96 C142 82 134 72 126 70 C118 80 104 84 95 82 Z');
  const BUN = t('M106 56 C100 40 136 40 130 56 Z');
  const TOP = t('M70 182 C72 140 90 128 108 126 C112 132 124 132 128 126 C146 128 164 140 166 182 Z');
  const NECK = t('M108 114 H128 V127 C124 132 112 132 108 127 Z');
  draw('die Zeitschrift', picture(
    pen(path(UNDER, { fill: 'paper' })),
    pen(path(COVER, { fill: 'paper' })),
    pencil(path(t('M56 18 H180 V46 H56 Z'), { fill: P.coral }), path(TOP, { fill: P.coral }), path(NECK, { fill: P.skin2 }), path(HEAD, { fill: P.skin2 })),
    pen(path(COVER), thin(t('M56 46 H180'), 2), path(t('M68 26 H168 V38 H68 Z'), { fill: 'paper', 'stroke-width': 2 }), path(TOP), path(NECK, { 'stroke-width': 2 }),
      path(HEAD), path(BUN, { fill: 'paper' }), path(HAIR, { fill: 'paper' }), path(t('M64 62 H86 M64 74 H80 M64 86 H84'), { 'stroke-width': 5 }),
      path(t('M146 148 H172 V172 H146 Z'), { fill: 'paper', 'stroke-width': 1.8 }), thin(t('M150 153 V167 M154 153 V167 M156.5 153 V167 M161 153 V167 M165 153 V167 M168 153 V167'), 1.4)),
    pencil(path(`${BUN} ${HAIR}`, { fill: P.brown })),
    pen(path(BUN), path(HAIR)),
  ));
}

{
  // The notebook: spiral-bound, shut with its elastic, a blank label on the cover, the
  // pencil lying beside it.
  const COVER = roundRect(54, 24, 116, 152, 8);
  const BAND = 'M140 24 H152 V176 H140 Z';
  const rings = Array.from({ length: 10 }, (_, i) => 36 + i * 14.2)
    .map((y) => d`M66 ${y} C60 ${y - 8} 42 ${y - 6} 42 ${y} C42 ${y + 5} 50 ${y + 5} 54 ${y + 3}`).join(' ');
  const PENCIL = 'M190 44 H204 V150 L197 172 L190 150 Z';
  draw('das Notizbuch', picture(
    pencil(path(COVER, { fill: P.leaf }), path(BAND, { fill: P.brown })),
    pen(path(COVER), ...Array.from({ length: 10 }, (_, i) => circle(66, 36 + i * 14.2, 2.6, { fill: 'paper', 'stroke-width': 1.8 })), path(rings, { 'stroke-width': 3 }),
      path(BAND, { 'stroke-width': 2.2 }), path(roundRect(80, 52, 50, 30, 4), { fill: 'paper' }), thin(`${scribble(87, 123, 63)} ${scribble(87, 112, 73)}`)),
    pencil(path(PENCIL, { fill: P.ochre }), path('M190 44 V34 C190 28 204 28 204 34 V44 Z', { fill: P.brown })),
    pen(path(PENCIL), path('M190 44 V34 C190 28 204 28 204 34 V44'), thin('M190 50 H204 M190 150 H204 M197 56 V144'), path('M195 166 L197 172 L199 166', { 'stroke-width': 2.6 })),
  ));
}

{
  // The diary: a thick book, its strap fastened with a little lock, a heart on the cover,
  // the ribbon out of the pages, the key on its string.
  const COVER = 'M48 34 C48 28 52 24 58 24 H164 C170 24 172 28 172 34 V152 C172 158 170 162 164 162 H58 C52 162 48 158 48 152 Z';
  const PAGES = 'M58 162 H172 L178 158 V172 C178 175 176 176 172 176 H58 C50 176 48 170 48 152 C48 158 52 162 58 162 Z';
  const STRAP = 'M150 82 H182 C186 82 188 84 188 88 V108 C188 112 186 114 182 114 H150 C144 114 144 82 150 82 Z';
  const HEART = 'M98 78 C92 64 70 66 72 84 C73 98 90 108 98 116 C106 108 123 98 124 84 C126 66 104 64 98 78 Z';
  const RIB = 'M128 176 V192 L134 186 L140 192 V176 Z';
  draw('das Tagebuch', picture(
    pencil(path(COVER, { fill: P.brick }), path(RIB, { fill: P.ochre })),
    pen(path(PAGES, { fill: 'paper' }), thin('M62 167 H174 M62 171.5 H174', 1.3), path(COVER), thin('M62 24 V162', 2.2), path(HEART, { fill: 'paper' }), path(RIB)),
    pencil(path(STRAP, { fill: P.brown }), path(HEART, { fill: P.ochre })),
    pen(path(HEART), path(STRAP), path('M165 92 C165 84 179 84 179 92', { 'stroke-width': 2.6 }), path(roundRect(160, 92, 24, 20, 4), { fill: 'paper' })),
    pencil(path(roundRect(160, 92, 24, 20, 4), { fill: P.ochre }), circle(208, 148, 11, { fill: P.ochre })),
    pen(path(roundRect(160, 92, 24, 20, 4)), path('M172 99 V106', { 'stroke-width': 3.4 }), circle(208, 148, 11), circle(208, 148, 4),
      path('M208 159 V180 H217 M208 172 H215', { 'stroke-width': 3.4 }), thin('M208 137 C208 124 196 120 188 114', 1.6)),
  ));
}

{
  // The fountain pen: uncapped, its broad steel nib with slit and breather hole on the
  // paper, the line of ink it has written, the cap lying by.
  const t = rot([122, 90], -38);
  const BARREL = t('M104 74 H196 C208 74 214 82 214 90 C214 98 208 106 196 106 H104 Z');
  const GRIP = t('M76 78 H104 V102 H76 C82 94 82 86 76 78 Z');
  const NIB = t('M76 76 C62 74 46 82 26 90 C46 98 62 106 76 104 Z');
  const RING = t('M104 74 H112 V106 H104 Z');
  const CAP = rot([172, 150], -8)('M128 138 H206 C214 138 218 144 218 150 C218 156 214 162 206 162 H128 Z');
  const CLIP = rot([172, 150], -8)('M208 134 H158 C152 134 152 142 158 142 H208 Z');
  const tip = turn([122, 90], -38)([26, 90]);
  draw('der Füller', picture(
    pencil(path(BARREL, { fill: P.coral }), path(GRIP, { fill: P.graphite }), path(NIB, { fill: P.ochre }), path(CAP, { fill: P.coral })),
    pen(path(BARREL), path(GRIP), path(NIB), path(RING, { fill: 'paper', 'stroke-width': 2 }), thin(t('M26 90 H56'), 2.2), circle(...turn([122, 90], -38)([61, 90]), 4, { fill: 'paper', 'stroke-width': 2.2 }),
      path(CAP), thin(rot([172, 150], -8)('M140 138 V162'), 2.2), path(CLIP, { fill: 'paper', 'stroke-width': 2.2 }),
      path(d`M${tip[0]} ${tip[1]} C${tip[0] - 4} ${tip[1] + 16} ${tip[0] + 14} ${tip[1] + 22} ${tip[0] + 22} ${tip[1] + 12} C${tip[0] + 30} ${tip[1] + 2} ${tip[0] + 12} ${tip[1]} ${tip[0] + 18} ${tip[1] + 16} C${tip[0] + 24} ${tip[1] + 30} ${tip[0] + 40} ${tip[1] + 14} ${tip[0] + 58} ${tip[1] + 20}`, { 'stroke-width': 2.2 })),
  ));
}

{
  // The leaf: one broad leaf with its stalk, the midrib and the veins running to the edge.
  const LEAF = 'M58 154 C30 112 44 62 88 46 C128 32 172 40 208 18 C212 62 202 116 168 144 C136 170 90 170 58 154 Z';
  const veins = 'M58 154 C100 118 140 80 196 32 M84 132 C78 108 74 90 76 70 M112 108 C108 84 108 68 114 50 M142 83 C142 68 146 56 154 46 M94 123 C118 128 144 130 170 124 M122 99 C146 102 168 98 188 86 M152 74 C168 74 182 68 194 58';
  draw('das Blatt', picture(
    pencil(path(LEAF, { fill: P.leaf })),
    pen(path(LEAF), thin(veins, 2), path('M58 154 C48 162 40 172 36 184', { 'stroke-width': 5 })),
  ));
}

{
  // The slip: a small piece torn off a pad, ragged along the top, held on with a strip of
  // tape, a few hasty lines, its corner curling.
  const t = rot([120, 100], -6);
  const SLIP = t('M54 52 L66 44 L76 54 L90 42 L102 52 L116 46 L126 56 L142 44 L154 53 L166 42 L176 50 L188 46 V134 L162 160 H54 Z');
  const CURL = t('M188 134 C176 134 166 134 160 132 C164 142 166 152 162 160 Z');
  const TAPE = rot([118, 46], 4)('M90 28 L146 30 L143 38 L148 46 L144 62 L92 60 L94 52 L88 44 Z');
  draw('der Zettel', picture(
    pencil(shadow(122, 62, 176)),
    pen(path(SLIP, { fill: 'paper' })),
    pen(path(TAPE, { fill: 'paper', stroke: 'none' })),
    pencil(path(CURL, { fill: P.ochre }), path(TAPE, { fill: P.graphite })),
    pen(path(t('M54 52 L66 44 L76 54 L90 42 M149 49 L154 53 L166 42 L176 50 L188 46 V134 L162 160 H54 V52')), path(CURL, { 'stroke-width': 2.2 }), path(TAPE, { 'stroke-width': 1.8 }),
      path(t(`${scribble(72, 168, 82, 3)} ${scribble(72, 148, 104, 3)} ${scribble(72, 132, 126, 3)}`), { 'stroke-width': 2.6 })),
  ));
}

{
  // The envelope: empty, its flap standing open, so there is nothing to see but the
  // envelope itself.
  const FLAP = 'M32 92 L112 24 C117 20 123 20 128 24 L208 92 Z';
  const BODY = 'M32 92 H208 V172 C208 175 205 176 202 176 H38 C35 176 32 175 32 172 Z';
  const LINING = 'M52 90 L120 36 L188 90 Z';
  const FRONT = 'M32 92 L120 146 L208 92 V176 H32 Z';
  draw('der Umschlag', picture(
    pencil(path(FLAP, { fill: P.camel })),
    pen(path(FLAP), path(LINING, { fill: 'paper', 'stroke-width': 1.8 })),
    pencil(path(LINING, { fill: P.sky })),
    pen(path(BODY), path(FRONT, { fill: 'paper', stroke: 'none' })),
    pencil(path(FRONT, { fill: P.camel })),
    pen(path(FRONT), thin('M32 175 L102 135 M208 175 L138 135', 2.2)),
  ));
}

// ====================================================================================
// Sent and stuck on.

{
  // The parcel: a box in brown paper, tied with string both ways and knotted, the address
  // label and a stamp on it.
  const FRONT = 'M28 78 H164 V174 H28 Z';
  const TOP = 'M28 78 L66 44 H206 L164 78 Z';
  const SIDE = 'M164 78 L206 44 V136 L164 174 Z';
  draw('das Paket', picture(
    pencil(path(FRONT, { fill: P.camel }), path(TOP, { fill: P.camel }), path(SIDE, { fill: P.brown })),
    pen(path(FRONT), path(TOP), path(SIDE), path('M62 78 V174 M62 78 L100 44 M164 126 H28 M164 126 L206 90 M47 61 H185', { 'stroke-width': 2.2 }),
      path('M62 61 C46 44 34 56 46 62 C52 64 58 62 62 61 C68 44 88 44 82 56 C78 62 68 62 62 61 M62 61 L52 72 M62 61 L76 72', { 'stroke-width': 2.2 }),
      path('M80 90 H154 V150 H80 Z', { fill: 'paper' }), path('M128 96 H147 V114 H128 Z', { 'stroke-width': 1.8 }),
      thin(`${scribble(88, 122, 122)} ${scribble(88, 144, 132)} ${scribble(88, 132, 142)} ${scribble(88, 112, 100)}`)),
  ));
}

{
  // The parcel locker: a roofed wall of doors in several sizes, its screen in the middle,
  // one door swung open on the parcel inside.
  const ROOF = 'M14 40 L22 24 H218 L226 40 Z';
  const WALL = 'M22 40 H218 V176 H22 Z';
  const doors = 'M22 74 H218 M22 108 H94 M146 108 H218 M22 142 H218 M58 40 V176 M94 40 V176 M146 40 V176 M182 40 V74 M182 142 V176';
  const HOLE = 'M146 74 H194 V142 H146 Z';
  const DOOR = 'M194 74 L226 66 V152 L194 142 Z';
  const BOX = 'M150 112 H190 V140 H150 Z';
  const LID = 'M150 112 L158 102 H184 L190 112';
  draw('die Paketstation', picture(
    pencil(path(ROOF, { fill: P.brick }), path(WALL, { fill: P.graphite })),
    pen(path(ROOF), path(WALL), path(doors, { 'stroke-width': 2.2 }),
      thin([[50, 57], [86, 57], [174, 57], [210, 57], [50, 91], [86, 91], [50, 125], [86, 125], [50, 159], [86, 159], [174, 159], [210, 159]].map(([x, y]) => d`M${x} ${y - 5} V${y + 5}`).join(' '), 3),
      path('M104 80 H136 V106 H104 Z', { fill: 'paper', 'stroke-width': 2.2 }), thin('M106 120 H134 M110 128 H130', 3), path(HOLE, { fill: 'paper' })),
    pencil(path(BOX, { fill: P.camel })),
    pen(path(BOX), path(LID, { 'stroke-width': 2.2 }), thin('M170 102 V112', 3), path('M156 120 H174 V132 H156 Z', { fill: 'paper', 'stroke-width': 1.8 }), path(DOOR, { fill: 'paper' })),
    pencil(path(DOOR, { fill: P.graphite })),
    pen(path(DOOR), thin('M218 104 V116', 3), thin('M10 176 H232', 1.6)),
  ));
}

{
  // The sticker: a sheet of them, stars and hearts on their backing, and the big one half
  // peeled off, its corner rolled back.
  const SHEET = 'M26 22 H170 V178 H26 Z';
  const star = (cx: number, cy: number, r: number) => `M${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => turn([cx, cy], i * 36)([cx, cy - (i % 2 ? r * 0.48 : r)])).map(([x, y]) => d`${x} ${y}`).join(' L')} Z`;
  const heart = (x: number, y: number) => d`M${x} ${y - 8} C${x - 4} ${y - 19} ${x - 22} ${y - 16} ${x - 19} ${y - 2} C${x - 17} ${y + 8} ${x - 6} ${y + 14} ${x} ${y + 20} C${x + 6} ${y + 14} ${x + 17} ${y + 8} ${x + 19} ${y - 2} C${x + 22} ${y - 16} ${x + 4} ${y - 19} ${x} ${y - 8} Z`;
  // The big round sticker, its lower right rolled back along a chord.
  const BIG = 'M188 124 C196 112 196 86 186 74 C172 54 138 54 122 70 C104 88 104 122 122 140 C132 150 146 154 158 152 Z';
  const FLAP = 'M188 124 C170 114 150 118 148 130 C146 142 150 150 158 152 Z';
  draw('der Aufkleber', picture(
    pen(path(SHEET, { fill: 'paper' })),
    pencil(path(star(66, 60, 24), { fill: P.ochre }), path(heart(64, 118), { fill: P.coral }), circle(120, 46, 15, { fill: P.sky })),
    pen(path(SHEET), path(star(66, 60, 24)), path(heart(64, 118)), circle(120, 46, 15), circle(68, 158, 12, { 'stroke-width': 1.3 }), circle(112, 160, 10, { 'stroke-width': 1.3 }), path(BIG, { fill: 'paper' })),
    pencil(path('M183 122 C190 108 190 90 182 79 C170 62 140 62 127 75 C111 91 111 119 127 135 C134 142 142 146 150 147 Z', { fill: P.sky })),
    pen(path(BIG), path(star(150, 100, 25), { fill: 'paper' }), path(FLAP, { fill: 'paper' }), thin('M158 146 C158 136 166 126 180 123', 1.4)),
    pencil(path(star(150, 100, 25), { fill: P.ochre })),
    pen(path(star(150, 100, 25)), path(FLAP, { fill: 'paper' }), thin('M156 143 C156 132 166 124 180 123', 1.4)),
  ));
}

{
  // The signature: the foot of a letter, a bold looping name on the line, the pen just
  // lifted from the end of its flourish.
  const SHEET = 'M16 22 H224 V178 H16 Z';
  const SIG = 'M44 134 C52 100 70 72 80 78 C92 86 68 132 58 140 C52 146 66 112 82 112 C94 112 80 134 90 134 C98 134 102 112 112 112 C118 112 108 134 116 134 C124 134 136 82 146 84 C156 88 130 134 138 136 C146 138 150 116 158 116 C166 118 158 136 168 134 C176 132 182 124 188 120';
  const PEN = 'M190 118 L194 107 L214 62 C217 55 230 61 227 68 L207 113 L198 120 Z';
  draw('die Unterschrift', picture(
    pen(path(SHEET, { fill: 'paper' }), thin(`${scribble(34, 204, 40, 1.6)} ${scribble(34, 204, 52, 1.6)} ${scribble(34, 132, 64, 1.6)}`, 1.3), thin('M34 150 H206', 2.2),
      thin(scribble(34, 96, 164, 1.4), 1.3), path(SIG, { 'stroke-width': 3.4 }), thin('M52 144 C90 134 150 148 184 136', 2.2)),
    pencil(path(PEN, { fill: P.sky })),
    pen(path(PEN), thin('M194 107 L207 113 M212 68 L224 73', 2), thin('M190 118 L194 116', 2.4)),
  ));
}

{
  // Marking: the hand draws a fat highlighter along one line of the text, and the colour
  // stays behind it.
  const SHEET = 'M10 22 H204 V178 H10 Z';
  const BAND = 'M24 92 H116 V118 H24 Z';
  const t = rot([116, 106], -38);
  const BODY = t('M136 92 H206 C210 92 212 96 212 100 V112 C212 116 210 120 206 120 H136 Z');
  const NECK = t('M128 96 H136 V116 H128 Z');
  const TIP = t('M116 103 L128 98 V114 L116 112 Z');
  const [hx, hy] = turn([116, 106], -38)([170, 106]);
  const h = hand(hx, hy + 3, P.skin2, -1);
  const big = (m: string) => scaled(1.4, [hx, hy + 3], m);
  const SLEEVE = d`M${hx + 37} ${hy - 4} C${hx + 62} ${hy + 4} 230 ${hy + 50} 233 ${hy + 100} C232 ${hy + 114} 204 ${hy + 116} 200 ${hy + 104} C200 ${hy + 62} ${hx + 52} ${hy + 30} ${hx + 37} ${hy + 15} Z`;
  draw('markieren', picture(
    pen(path(SHEET, { fill: 'paper' })),
    pencil(path(BAND, { fill: P.coral })),
    pen(path(SHEET), path([40, 56, 72].map((y) => scribble(26, y === 72 ? 118 : 146, y)).join(' ') + ' ' + scribble(26, 112, 105) + ' ' + [138, 156].map((y) => scribble(26, y === 156 ? 102 : 162, y)).join(' '), { 'stroke-width': 2.6 }),
      path(`${BODY} ${NECK} ${TIP}`, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.leaf }), path(TIP, { fill: P.coral })),
    pen(path(BODY), path(NECK), path(TIP), big(h.mask), path(SLEEVE, { fill: 'paper', stroke: 'none' })),
    pencil(big(h.fill), path(SLEEVE, { fill: P.coral })),
    pen(big(h.ink), path(SLEEVE), thin(d`M${hx + 45} ${hy - 1} C${hx + 43} ${hy + 6} ${hx + 43} ${hy + 12} ${hx + 46} ${hy + 20}`)),
  ));
}

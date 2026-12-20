// Devices 01: the telephone and the machines of a desk, and the two things people do
// with them that a picture can hold. Screens carry no words: a screen shows its apps as
// blank tiles, a window as its bar and its button, a printout as its picture.
import {
  P, d, n, path as inkPath, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, figure, layers3, mapPath, turn,
  roundRect, circlePath,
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

/** The stored format takes absolute commands only: runs of lines are written here with
 *  relative h and v, and turned absolute. */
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
/** Rounded tiles on a grid: keys, apps. */
const tiles = (xs: number[], ys: number[], w: number, h: number, r: number) => ys.flatMap((y) => xs.map((x) => roundRect(x, y, w, h, r))).join(' ');

// ====================================================================================
// Telephones.

{
  // The telephone: a desk phone, the receiver on its cradle, the keypad, the curly cord.
  const BASE = 'M48 166 L60 112 C62 104 68 100 76 100 H164 C172 100 178 104 180 112 L192 166 C193 171 190 174 185 174 H55 C50 174 47 171 48 166 Z';
  const RECV = 'M40 94 C36 82 42 72 54 72 H70 C76 72 79 77 84 80 H156 C161 77 164 72 170 72 H186 C198 72 204 82 200 94 C198 101 190 104 184 100 L172 91 H68 L56 100 C50 104 42 101 40 94 Z';
  const CORD = 'M46 102 C34 106 44 112 36 117 C28 122 40 127 32 132 C24 137 36 142 29 147 C23 152 32 158 26 162 C22 166 26 172 36 172';
  draw('das Telefon', picture(
    pencil(shadow(120, 80), path(BASE, { fill: P.brick })),
    pen(path(BASE), path(tiles([96, 114, 132], [114, 128, 142, 156], 12, 9, 3), { fill: 'paper', 'stroke-width': 1.6 }),
      path('M70 108 H170', { 'stroke-width': 1.6 }), path(RECV, { fill: 'paper' })),
    pencil(path(RECV, { fill: P.brick })),
    pen(path(RECV), path(CORD, { 'stroke-width': 2 })),
  ));
}

{
  // The mobile phone: a smartphone, a little tilted, its screen of apps.
  const T = turn([120, 96], 8); const m = (s: string) => mapPath(s, T);
  const BODY = roundRect(88, 22, 64, 140, 14);
  const SCREEN = roundRect(95, 34, 50, 114, 7);
  const APPS = tiles([101, 115, 129], [44, 60, 76, 92], 10, 10, 3);
  const DOCK = tiles([101, 115, 129], [128], 10, 10, 3);
  draw('das Handy', picture(
    pencil(path(m(BODY), { fill: P.graphite }), path(m(SCREEN), { fill: P.sky })),
    pen(path(m(BODY)), path(m(SCREEN), { fill: 'none', 'stroke-width': 1.8 }), path(m(`${APPS} ${DOCK}`), { fill: 'paper', 'stroke-width': 1.6 }),
      path(m('M97 122 H143'), { 'stroke-width': 1.3 }), circle(...T([120, 28]), 2, { fill: 'paper', 'stroke-width': 1.3 }),
      path(m('M112 155 H128'), { 'stroke-width': 2.4 }), path(m('M152 52 V70'), { 'stroke-width': 3.2 })),
  ));
}

{
  // The tablet: lying landscape, a wider screen of apps, the camera in its bezel.
  const BODY = roundRect(24, 40, 192, 128, 14);
  const SCREEN = roundRect(38, 52, 164, 104, 5);
  const APPS = tiles([52, 82, 112, 142, 172], [64, 92], 16, 16, 4);
  const DOCK = tiles([82, 112, 142], [130], 16, 16, 4);
  draw('das Tablet', picture(
    pencil(path(BODY, { fill: P.graphite }), path(SCREEN, { fill: P.sky })),
    pen(path(BODY), path(SCREEN, { fill: 'none', 'stroke-width': 1.8 }), path(`${APPS} ${DOCK}`, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M44 122 H196', { 'stroke-width': 1.3 }), circle(31, 104, 2, { fill: 'paper', 'stroke-width': 1.3 }), path('M60 40 V36 H84 V40', { 'stroke-width': 2.4 })),
  ));
}

// ====================================================================================
// Computers.

/** A window on a screen: its bar with three dots, lines of content, a picture. */
const windowOn = (x: number, y: number, w: number, h: number) => [
  path(roundRect(x, y, w, h, 3), { fill: 'paper', 'stroke-width': 1.8 }), path(d`M${x} ${y + 10} H${x + w}`, { 'stroke-width': 1.6 }),
  ...[0, 1, 2].map((k) => circle(x + 7 + k * 7, y + 5, 1.8, { 'stroke-width': 1.3 })),
].join('');

{
  // The computer: the monitor on its stand, a window open on the screen, the keyboard in
  // front, the mouse beside it.
  const KEYS = 'M66 158 H162 M60 164 H168 M54 170 H174 M98 176 H130';
  draw('der Computer', picture(
    pencil(path(roundRect(44, 22, 152, 102, 8), { fill: P.graphite }), path('M52 30 H188 V114 H52 Z', { fill: P.sky }),
      path('M40 180 L54 152 H174 L188 180 Z', { fill: P.graphite })),
    pen(path(roundRect(44, 22, 152, 102, 8)), path('M52 30 H188 V114 H52 Z', { 'stroke-width': 1.8 }), windowOn(64, 42, 76, 56),
      path('M72 64 H104 M72 72 H118 M72 80 H96', { 'stroke-width': 1.3 }), windowOn(118, 60, 58, 44), path('M126 80 L138 92 L146 84 L158 96', { 'stroke-width': 1.6 }),
      path('M108 124 L104 140 H136 L132 124', { fill: 'paper' }), path('M90 140 H150 C154 140 156 142 156 146 H84 C84 142 86 140 90 140 Z', { fill: 'paper' }),
      path('M40 180 L54 152 H174 L188 180 Z'), path(KEYS, { 'stroke-width': 1.6 }),
      path('M206 150 C214 150 218 158 218 168 C218 176 214 180 208 180 C202 180 198 176 198 168 C198 158 200 150 206 150 Z', { fill: 'paper' }),
      path('M208 150 V162 M198 162 H218', { 'stroke-width': 1.6 }), path('M206 150 C206 140 196 136 188 140', { 'stroke-width': 1.6 })),
  ));
}

{
  // The laptop: open, the screen on its hinge above the keyboard and the trackpad.
  const SCREEN = roundRect(54, 28, 132, 96, 8);
  const BASE = 'M28 150 L54 124 H186 L212 150 C212 155 209 158 204 158 H36 C31 158 28 155 28 150 Z';
  draw('der Laptop', picture(
    pencil(shadow(120, 96, 166), path(SCREEN, { fill: P.graphite }), path('M62 36 H178 V116 H62 Z', { fill: P.sky }), path(BASE, { fill: P.graphite })),
    pen(path(SCREEN), path('M62 36 H178 V116 H62 Z', { 'stroke-width': 1.8 }), windowOn(76, 48, 88, 56),
      path('M84 70 H120 M84 78 H136 M84 86 H112', { 'stroke-width': 1.3 }),
      path(BASE), path('M58 130 H182 M52 136 H188 M46 142 H194', { 'stroke-width': 1.6 }), path('M100 146 H140 L142 154 H98 Z', { fill: 'paper', 'stroke-width': 1.6 }),
      path('M28 150 H212', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Pictures.

{
  // The camera: the body with its leather band, the lens, the viewfinder on top, the
  // shutter button and the flash.
  const BODY = roundRect(32, 70, 176, 94, 14);
  draw('die Kamera', picture(
    pencil(path('M32 96 H208 V146 H32 Z', { fill: P.brown })),
    pen(path(BODY), path('M80 70 L90 50 H142 L152 70', { fill: 'paper' }), path('M32 96 H208 M32 146 H208', { 'stroke-width': 1.8 }),
      path(roundRect(158, 58, 26, 12, 3), { fill: 'paper', 'stroke-width': 2 }), path(roundRect(42, 78, 28, 12, 2), { fill: 'paper', 'stroke-width': 1.8 }),
      path('M30 88 H22 M210 88 H218', { 'stroke-width': 3 }), circle(116, 118, 40, { fill: 'paper' })),
    pencil(circle(116, 118, 40, { fill: P.graphite }), circle(116, 118, 26, { fill: P.sky })),
    pen(circle(116, 118, 40), circle(116, 118, 32, { 'stroke-width': 1.6 }), circle(116, 118, 26, { 'stroke-width': 2 }), circle(116, 118, 12, { 'stroke-width': 1.6 }),
      path('M102 106 C106 100 112 98 118 98', { 'stroke-width': 2.4 }), circle(190, 82, 3.5, { fill: 'paper', 'stroke-width': 1.6 })),
  ));
}

{
  // The photos: three prints fanned on the table, a mountain, a face-less portrait and a
  // tree, each in its white border.
  const A = turn([86, 98], -12); const B = turn([126, 96], 3); const C = turn([166, 108], 14);
  const frame = (t: (p: Pt) => Pt, x: number, y: number) => mapPath(roundRect(x, y, 78, 92, 3), t);
  const pic = (t: (p: Pt) => Pt, x: number, y: number) => mapPath(d`M${x + 7} ${y + 7} H${x + 71} V${y + 69} H${x + 7} Z`, t);
  const HILL = (t: (p: Pt) => Pt, x: number, y: number) => mapPath(d`M${x + 7} ${y + 69} V${y + 54} L${x + 28} ${y + 30} L${x + 42} ${y + 46} L${x + 52} ${y + 38} L${x + 71} ${y + 58} V${y + 69} Z`, t);
  const TREE = (t: (p: Pt) => Pt, x: number, y: number) => mapPath(d`M${x + 39} ${y + 22} C${x + 54} ${y + 22} ${x + 58} ${y + 36} ${x + 54} ${y + 44} C${x + 52} ${y + 50} ${x + 44} ${y + 52} ${x + 39} ${y + 50} C${x + 34} ${y + 52} ${x + 26} ${y + 50} ${x + 24} ${y + 44} C${x + 20} ${y + 36} ${x + 24} ${y + 22} ${x + 39} ${y + 22} Z`, t);
  const head: Pt = B([126, 76]);
  draw('das Foto', picture(
    pen(path(frame(A, 47, 52), { fill: 'paper' })),
    pencil(path(pic(A, 47, 52), { fill: P.sky }), path(HILL(A, 47, 52), { fill: P.leaf })),
    pen(path(pic(A, 47, 52), { 'stroke-width': 1.6 }), path(HILL(A, 47, 52), { 'stroke-width': 1.6 }), circle(...A([108, 72]), 6, { fill: 'paper', 'stroke-width': 1.6 }),
      path(frame(B, 87, 50), { fill: 'paper' })),
    pencil(path(pic(B, 87, 50), { fill: P.sky }), circle(head[0], head[1], 11, { fill: P.skin1 })),
    pen(path(pic(B, 87, 50), { 'stroke-width': 1.6 }), circle(head[0], head[1], 11, { 'stroke-width': 2 }),
      path(mapPath('M115 75 C115 62 137 62 137 75 C132 68 120 68 115 75 Z', B), { fill: 'paper', 'stroke-width': 1.6 }),
      path(mapPath('M104 119 C104 102 114 92 126 92 C138 92 148 102 148 119', B), { fill: 'paper', 'stroke-width': 2 }),
      path(frame(C, 127, 62), { fill: 'paper' })),
    pencil(path(pic(C, 127, 62), { fill: P.sky }), path(TREE(C, 127, 62), { fill: P.leaf })),
    pen(path(pic(C, 127, 62), { 'stroke-width': 1.6 }), path(TREE(C, 127, 62), { 'stroke-width': 1.6 }),
      path(mapPath('M166 112 V131 M159 131 H198 M134 131 H152', C), { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// Paper machines.

{
  // The printer: a page coming out of the front with its picture printed, the paper
  // standing in the tray behind, the buttons on top.
  const BODY = 'M28 114 C28 108 32 104 38 104 H202 C208 104 212 108 212 114 V158 C212 164 208 168 202 168 H38 C32 168 28 164 28 158 Z';
  const PAGE = 'M74 142 H166 L180 190 H60 Z';
  draw('der Drucker', picture(
    pen(path('M70 104 V50 H170 V104', { fill: 'paper' })),
    pencil(path(BODY, { fill: P.graphite })),
    pen(path(BODY), path('M28 126 H212', { 'stroke-width': 1.6 }), path('M64 140 H176', { 'stroke-width': 3.2 }),
      path(roundRect(160, 110, 26, 10, 2), { fill: 'paper', 'stroke-width': 1.6 }), circle(196, 115, 3, { fill: 'paper', 'stroke-width': 1.6 }),
      path(PAGE, { fill: 'paper' })),
    pencil(path('M82 150 H158 L164 172 H76 Z', { fill: P.sky }), circle(140, 158, 5, { fill: P.ochre })),
    pen(path('M82 150 H158 L164 172 H76 Z', { 'stroke-width': 1.6 }), path('M78 172 L100 156 L114 166 L126 158 L162 172', { 'stroke-width': 1.6 }),
      circle(140, 158, 5, { 'stroke-width': 1.6 }), path('M74 180 H168 M72 186 H140', { 'stroke-width': 1.3 })),
  ));
}

{
  // The fax: the machine with its receiver on the side and its keypad, a page coming in
  // at the back.
  const BODY = 'M22 112 C22 106 26 102 32 102 H208 C214 102 218 106 218 112 V162 C218 168 214 172 208 172 H32 C26 172 22 168 22 162 Z';
  const RECV = 'M28 96 C26 88 30 82 38 82 H46 C50 82 52 85 54 88 H90 C92 85 94 82 98 82 H106 C114 82 118 88 116 96 C115 101 109 104 105 100 L99 95 H45 L39 100 C35 104 29 101 28 96 Z';
  draw('das Fax', picture(
    pen(path('M136 102 V36 H200 V102', { fill: 'paper' }), path('M146 48 H190 M146 58 H184 M146 68 H190 M146 78 H176 M146 88 H186', { 'stroke-width': 1.3 })),
    pencil(path(BODY, { fill: P.camel })),
    pen(path(BODY), path('M22 140 H128', { 'stroke-width': 1.6 }), path('M130 102 H206', { 'stroke-width': 3.2 }),
      path(roundRect(146, 112, 52, 12, 2), { fill: 'paper', 'stroke-width': 1.6 }), path(tiles([148, 166, 184], [130, 142, 154], 12, 8, 2), { fill: 'paper', 'stroke-width': 1.6 }),
      path(RECV, { fill: 'paper' })),
    pencil(path(RECV, { fill: P.graphite })),
    pen(path(RECV), path('M30 100 C24 108 30 114 26 120 C22 126 28 132 34 134', { 'stroke-width': 2 }), path('M44 116 H112 M44 126 H96', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// What people do with them.

{
  // On the phone: the phone to the ear, the other hand talking, the sound of it.
  const f = person(112, { skin: P.skin3, hair: 'bun', top: P.ochre }, {
    right: [[136, 84], [128, 52]], left: [[88, 92], [80, 76]], hands: { right: true, left: true },
  });
  const PHONE = mapPath(roundRect(122, 30, 11, 26, 3), turn([127, 43], 12));
  draw('telefonieren', picture(
    ...layers3(f, { front: ground(70, 160) }),
    pen(path(PHONE, { fill: 'paper' })),
    pencil(path(PHONE, { fill: P.graphite })),
    pen(path(PHONE), path('M146 30 C152 34 152 44 146 48 M154 22 C164 30 164 48 154 56 M162 14 C176 26 176 52 162 64', { 'stroke-width': 2 })),
  ));
}

{
  // Clicking: the arrow of the mouse on a button in a window, the click in rays around
  // its tip.
  const ARROW = 'M126 96 V136 L135 127 L142 142 L149 139 L142 124 H155 Z';
  draw('klicken', picture(
    pencil(path(roundRect(26, 30, 188, 136, 10), { fill: P.sky }), path(roundRect(68, 82, 96, 34, 9), { fill: P.ochre })),
    pen(path(roundRect(26, 30, 188, 136, 10)), path('M26 48 H214', { 'stroke-width': 1.8 }), ...[0, 1, 2].map((k) => circle(40 + k * 11, 39, 3, { fill: 'paper', 'stroke-width': 1.6 })),
      path('M46 64 H118 M46 140 H150 M46 150 H110', { 'stroke-width': 1.6 }), path(roundRect(68, 82, 96, 34, 9)),
      path(ARROW, { fill: 'paper', 'stroke-width': 2.4 }), path('M118 88 L111 81 M126 86 V77 M134 88 L141 81 M116 96 H107', { 'stroke-width': 2.4 })),
  ));
}

{
  // Watching television: on the sofa, the remote pointed at the screen across the room.
  const f = figure({
    head: [70, 76], neck: [74, 90], hip: [82, 134],
    farArm: [[76, 96], [84, 118], [98, 126]], nearArm: [[78, 96], [92, 114], [110, 106]],
    farLeg: [[80, 134], [110, 138], [110, 170]], nearLeg: [[84, 134], [115, 136], [117, 170]],
  }, { skin: P.skin4, hair: 'short', top: P.coral });
  const SOFA = 'M24 98 C24 88 30 84 38 84 C46 84 52 88 52 98 V136 H130 C136 136 138 140 138 146 V158 H24 Z';
  const REMOTE = mapPath(roundRect(106, 101, 22, 8, 3), turn([110, 105], -12));
  draw('fernsehen', picture(
    pencil(path('M164 72 H226 V118 H164 Z', { fill: P.sky })),
    pen(path(roundRect(158, 66, 74, 58, 4)), path('M164 72 H226 V118 H164 Z', { 'stroke-width': 1.6 }), path('M170 112 L186 92 L196 104 L204 96 L220 112', { 'stroke-width': 1.6 }),
      circle(208, 84, 5, { fill: 'paper', 'stroke-width': 1.6 }), path('M190 124 V134 M200 124 V134', { 'stroke-width': 2.6 }),
      path('M154 134 H234 V176 H154 Z', { fill: 'paper' }), path('M194 134 V176', { 'stroke-width': 1.6 }),
      path(SOFA, { fill: 'paper' }), path('M52 136 H24', { 'stroke-width': 1.6 }), path('M30 158 V176 M132 158 V176', { 'stroke-width': 3 })),
    ...layers3(f, { front: ground(10, 236) }),
    pen(path(REMOTE, { fill: 'paper', 'stroke-width': 2 }), path('M134 96 L144 92 M134 102 H146 M134 108 L144 112', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'The phone of das Handy: one picture cannot tell them apart.', 'das Smartphone');
skip('DOUBT', 'Calling looks like telefonieren in one frame.', 'anrufen');
skip('DOUBT', 'A call is someone on the phone, which is telefonieren.', 'der Anruf');
skip('DOUBT', 'The click of klicken.', 'anklicken');
skip('DOUBT', 'Printing is der Drucker at work.', 'drucken');
skip('DOUBT', 'A rechargeable battery looks like any battery, which is die Batterie.', 'der Akku');
skip('DOUBT', 'A picture of a picture is whatever it shows: a painting (das Gemälde) or a photo (das Foto).', 'das Bild');
skip('DOUBT', 'Entering is typing, and typing at a keyboard is read as working at it or as the keyboard (die Tastatur).', 'eingeben');
skip('DOUBT', 'Sending is a message leaving, and a message is its words.', 'senden');
skip('TEXT', 'A message is its words.', 'die Nachricht', 'die Nachricht (SMS)', 'die E-Mail');
skip('TEXT', 'A website is its page of words.', 'die Website');
skip('TEXT', 'A number or an address is its writing.', 'die Telefonnummer', 'die Handynummer', 'die Vorwahl', 'die E-Mail-Adresse');
skip('ABSTRACT', 'Not a thing to draw.', 'das Internet', 'funktionieren');

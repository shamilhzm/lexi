// Clothing 01: what is worn, and what it is made of. Tops hang on the pilot's hanger at
// one width, so the shirt, the blouse, the T-shirt, the sweatshirt and the jumper are
// told apart by their own marks: a collar and buttons, a bow and puffed sleeves, a crew
// neck, ribbing and raglan seams, cables. Trousers and skirts hang from clips.
// Accessories stand on their shadow. No pencil follows an article: the blue shirt is
// das, the green blouse die.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, hanger, roundRect, mapPath,
} from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

const dots = (pts: [number, number][], r = 2.2) => pts.map(([x, y]) => circle(x, y, r, { fill: 'paper', 'stroke-width': 1.6 })).join('');
const ribs = (x0: number, x1: number, y0: number, y1: number, step = 5) => {
  let s = ''; for (let x = x0 + step; x < x1 - 1; x += step) s += d`M${x} ${y0} V${y1} `;
  return path(s.trim(), { 'stroke-width': 1.3 });
};
/** The clip hanger, for what hangs from its waistband: hook, bar, two clips. */
const clipHanger = (x0: number, x1: number, y: number) => [
  path(d`M120 ${y - 12} V${y - 18} C120 ${y - 26} 130 ${y - 26} 130 ${y - 20}`, { 'stroke-width': 2.6 }),
  path(d`M${x0 - 6} ${y - 10} H${x1 + 6}`, { 'stroke-width': 3 }), path(d`M120 ${y - 12} V${y - 10}`),
  rect(x0 - 4, y - 10, 9, 13, { fill: 'paper', 'stroke-width': 2.2 }), rect(x1 - 5, y - 10, 9, 13, { fill: 'paper', 'stroke-width': 2.2 }),
].join('');

// ====================================================================================
// Tops, on the hanger.

{
  const HEMD = 'M80 62 C75 88 72 116 71 146 L85 148 C86 124 87 104 89 90 C89 110 89 130 90 152 C100 158 110 160 120 156 C130 160 140 158 150 152 C151 130 151 110 151 90 C153 104 154 124 155 148 L169 146 C168 116 165 88 160 62 C148 57 138 55 132 54 C126 50 114 50 108 54 C102 55 92 57 80 62 Z';
  draw('das Hemd', picture(
    pencil(path(HEMD, { fill: P.sky })),
    pen(hanger(120, 38), path(HEMD), path('M108 54 L103 67 L117 71 L120 60 M132 54 L137 67 L123 71 L120 60', { fill: 'paper' }),
      path('M120 71 V156', { 'stroke-width': 1.8 }), ...[82, 98, 114, 130, 144].map((y) => circle(124, y, 1.8, { 'stroke-width': 1.6 })),
      path('M96 84 H110 V98 C110 101 107 102 103 102 C99 102 96 101 96 98 Z', { 'stroke-width': 1.6 }),
      path('M71 138 L85 140 M169 138 L155 140', { 'stroke-width': 1.8 })),
  ));
}

{
  const BLUSE = 'M84 64 C72 66 66 76 68 90 C70 96 78 98 86 96 L88 92 L90 140 C104 146 136 146 150 140 L152 92 L154 96 C162 98 170 96 172 90 C174 76 168 66 156 64 C146 58 136 55 132 54 C126 51 114 51 108 54 C104 55 94 58 84 64 Z';
  const BOW = 'M120 62 C112 55 103 57 105 64 C107 70 115 68 120 64 C125 68 133 70 135 64 C137 57 128 55 120 62 Z';
  draw('die Bluse', picture(
    pencil(path(BLUSE, { fill: P.leaf })),
    pen(hanger(120, 38), path(BLUSE), path('M74 72 C76 80 80 88 86 94 M166 72 C164 80 160 88 154 94 M100 64 V72 M106 62 V70 M134 62 V70 M140 64 V72', { 'stroke-width': 1.3 }),
      path('M117 65 L110 86 L116 84 M123 65 L130 86 L124 84', { fill: 'paper', 'stroke-width': 2 }), path(BOW, { fill: 'paper' }), circle(120, 63, 3, { fill: 'paper', 'stroke-width': 2 }),
      ...[100, 114, 128].map((y) => circle(120, y, 1.6, { 'stroke-width': 1.6 }))),
  ));
}

{
  const TSHIRT = 'M82 62 L66 86 L80 98 L88 88 V150 C100 153 140 153 152 150 V88 L160 98 L174 86 L158 62 C148 57 138 55 132 54 C128 60 112 60 108 54 C102 55 92 57 82 62 Z';
  draw('das T-Shirt', picture(
    pencil(path(TSHIRT, { fill: P.ochre })),
    pen(hanger(120, 38), path(TSHIRT), path('M106 54 C108 66 132 66 134 54', { 'stroke-width': 1.6 }),
      path('M71 84 L84 95 M169 84 L156 95 M89 144 C100 147 140 147 151 144', { 'stroke-width': 1.3 })),
  ));
}

{
  // The sweatshirt: soft fleece that gathers above its ribbed cuffs and waistband, raglan
  // seams, the little V under a ribbed crew neck, a star printed on the chest. Plain, and
  // then with a pouch pocket, it was named a sweater, which is der Pullover.
  const SWEAT = 'M80 62 C70 84 64 112 64 136 C64 142 70 146 76 144 L86 140 C90 120 90 104 91 92 C90 108 86 124 90 134 C96 140 108 142 120 142 C132 142 144 140 150 134 C154 124 150 108 149 92 C150 104 150 120 154 140 L164 144 C170 146 176 142 176 136 C176 112 170 84 160 62 C148 57 138 55 132 54 C128 58 112 58 108 54 C102 55 92 57 80 62 Z';
  const CUFFS = 'M68 142 L84 140 L86 152 L70 154 Z M156 140 L172 142 L170 154 L154 152 Z';
  const BAND = 'M92 136 C104 142 136 142 148 136 L148 152 C136 157 104 157 92 152 Z';
  const STAR = 'M120 78 L124.1 87.6 L134.3 88.4 L126.6 95.1 L128.8 105.2 L120 99.8 L111.2 105.2 L113.4 95.1 L105.7 88.4 L115.9 87.6 Z';
  draw('das Sweatshirt', picture(
    pencil(path(SWEAT, { fill: P.graphite }), path(CUFFS, { fill: P.graphite }), path(BAND, { fill: P.graphite }), path(STAR, { fill: P.sky })),
    pen(hanger(120, 38), path(SWEAT), path(CUFFS), path(BAND), path(STAR, { 'stroke-width': 1.6 }), path('M110 56 L90 92 M130 56 L150 92', { 'stroke-width': 1.6 }),
      path('M104 54 C106 68 134 68 136 54', { 'stroke-width': 1.8 }), path('M108 56 C110 64 130 64 132 56', { 'stroke-width': 1.3 }), path('M116 61 L120 68 L124 61', { 'stroke-width': 1.6 }),
      path('M72 142 L74 153 M76 141 L78 153 M80 141 L82 152 M160 141 L158 152 M164 141 L162 153 M168 142 L166 153', { 'stroke-width': 1.3 }),
      path('M98 140 V153 M104 141 V155 M110 142 V155 M116 142 V156 M122 142 V156 M128 142 V155 M134 141 V155 M140 140 V154', { 'stroke-width': 1.3 }),
      path('M74 128 C78 132 80 136 80 140 M166 128 C162 132 160 136 160 140 M96 124 C100 130 104 134 108 140 M144 124 C140 130 136 134 132 140', { 'stroke-width': 1.3 })),
  ));
}

{
  // The jumper: knitted, three cables down the front, a rolled collar.
  const PULLI = 'M78 62 C72 88 68 114 68 142 L88 144 C88 122 89 104 91 90 C91 108 91 126 92 140 C104 145 136 145 148 140 C149 126 149 108 149 90 C151 104 152 122 152 144 L172 142 C172 114 168 88 162 62 C150 57 140 55 134 52 C128 54 112 54 106 52 C100 55 90 57 78 62 Z';
  const COLLAR = 'M104 52 C104 42 136 42 136 52 C136 60 104 60 104 52 Z';
  const cable = (x: number) => d`M${x} 66 C${x - 5} 72 ${x + 5} 78 ${x} 84 C${x - 5} 90 ${x + 5} 96 ${x} 102 C${x - 5} 108 ${x + 5} 114 ${x} 120 C${x - 5} 126 ${x + 5} 132 ${x} 138`;
  draw('der Pullover', picture(
    pencil(path(PULLI, { fill: P.brick }), path(COLLAR, { fill: P.brick })),
    pen(hanger(120, 38), path(PULLI), path(COLLAR), path('M106 50 C110 54 130 54 134 50', { 'stroke-width': 1.4 }),
      path([104, 120, 136].map(cable).join(' '), { 'stroke-width': 1.8 }), path('M97 64 V138 M111 62 V140 M129 62 V140 M143 64 V138', { 'stroke-width': 1.3 }),
      path('M68 134 L88 136 M152 136 L172 134 M92 132 C104 137 136 137 148 132', { 'stroke-width': 1.8 })),
  ));
}

{
  // The summer dress: fitted, belted at the waist, flared to the knee, spotted.
  const KLEID = 'M100 54 C100 66 98 78 96 90 C96 100 98 106 102 110 L72 176 C100 182 140 182 168 176 L138 110 C142 106 144 100 144 90 C142 78 140 66 140 54 C134 62 106 62 100 54 Z';
  draw('das Kleid', picture(
    pencil(path(KLEID, { fill: P.coral })),
    pen(hanger(120, 38), path(KLEID), path('M102 110 C112 113 128 113 138 110', { 'stroke-width': 1.8 }),
      path('M110 122 L98 172 M130 122 L142 172 M120 124 V176', { 'stroke-width': 1.3 }),
      dots([[108, 76], [130, 84], [116, 96], [92, 150], [108, 136], [124, 156], [140, 138], [152, 160], [86, 168], [132, 116]])),
  ));
}

{
  // The suit: the jacket with its lapels over a white shirt, the trousers below.
  const JACKET = 'M80 62 C75 90 72 118 71 146 L85 148 C86 126 87 106 89 92 C89 112 89 132 90 152 C104 156 136 156 150 152 C151 132 151 112 151 92 C153 106 154 126 155 148 L169 146 C168 118 165 90 160 62 C148 57 138 55 132 54 C126 50 114 50 108 54 C102 55 92 57 80 62 Z';
  const TROUSERS = 'M98 152 H142 L141 192 H125 L120 162 L115 192 H99 Z';
  const SHIRT = 'M108 54 L120 96 L132 54 C126 51 114 51 108 54 Z';
  draw('der Anzug', picture(
    pencil(path(TROUSERS, { fill: P.graphite })),
    pen(path(TROUSERS), path('M120 152 V162', { 'stroke-width': 1.4 }), path(JACKET, { fill: 'paper' })),
    pencil(path(JACKET, { fill: P.graphite })),
    pen(hanger(120, 38), path(JACKET), path(SHIRT, { fill: 'paper' }),
      path('M108 54 L104 64 L110 68 L114 82 L120 96 M132 54 L136 64 L130 68 L126 82 L120 96', { 'stroke-width': 1.8 }),
      circle(120, 110, 2.4, { 'stroke-width': 1.8 }), circle(120, 126, 2.4, { 'stroke-width': 1.8 }),
      path('M94 128 H110 M130 128 H146', { 'stroke-width': 2.2 }), path('M132 86 H144', { 'stroke-width': 1.8 }),
      path('M71 138 L85 140 M169 138 L155 140', { 'stroke-width': 1.6 })),
  ));
}

{
  // The waistcoat: tweed, five buttons, welt pockets, the points at the hem.
  const WESTE = 'M98 54 C92 60 86 66 84 74 C86 90 86 104 84 118 L86 150 L112 158 L120 150 L128 158 L154 150 L156 118 C154 104 154 90 156 74 C154 66 148 60 142 54 L132 58 L120 104 L108 58 Z';
  draw('die Weste', picture(
    pencil(path(WESTE, { fill: P.brown })),
    pen(hanger(120, 38), path('M108 58 L120 104 L132 58 C126 55 114 55 108 58 Z', { fill: 'paper' }), path(WESTE),
      path('M110 60 L116 66 M130 60 L124 66', { 'stroke-width': 1.4 }), path('M120 104 V150', { 'stroke-width': 1.6 }),
      ...[112, 122, 132, 142].map((y) => circle(124, y, 2, { fill: 'paper', 'stroke-width': 1.6 })),
      path('M94 122 L106 120 M134 120 L146 122', { 'stroke-width': 2.2 }),
      path('M96 80 L98 84 M140 90 L142 94 M100 136 L102 140 M146 136 L148 140 M92 100 L94 104 M138 74 L140 78', { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// From the waist, on the clip hanger.

{
  const HOSE = 'M88 52 H152 L156 186 H128 L120 84 L112 186 H84 Z';
  draw('die Hose', picture(
    pencil(path(HOSE, { fill: P.camel })),
    pen(path(HOSE), path('M88 62 H152', { 'stroke-width': 1.8 }), path('M98 52 V62 M120 52 V62 M142 52 V62', { 'stroke-width': 1.6 }),
      path('M120 62 V80 M92 62 C96 72 98 76 102 78 M148 62 C144 72 142 76 138 78', { 'stroke-width': 1.4 }),
      path('M100 80 L98 186 M140 80 L142 186', { 'stroke-width': 1.3 }), clipHanger(88, 152, 52)),
  ));
}

{
  // Jeans: denim with its orange-brown stitching, five pockets, a button, rolled hems.
  const JEANS = 'M86 50 H154 L160 172 H130 L120 84 L110 172 H80 Z';
  const CUFFS = 'M80 172 H110 L110.4 182 H79.6 Z M130 172 H160 L160.4 182 H129.6 Z';
  draw('die Jeans', picture(
    pencil(path(JEANS, { fill: P.sky }),
      path('M87 59 H153 M124 60 V78 C124 82 121 84 117 84 M92 60 C96 70 100 74 106 76 M148 60 C144 70 140 74 134 76 M136 60 V66 H146 M84 96 L81 168 M156 96 L159 168', { fill: 'none', stroke: P.ochre, 'stroke-width': 2 })),
    pen(path(JEANS), path('M86 58 H154', { 'stroke-width': 1.6 }), circle(120, 54, 2.6, { fill: 'paper', 'stroke-width': 1.8 }),
      path('M96 50 V58 M144 50 V58', { 'stroke-width': 1.6 }), path(CUFFS, { fill: 'paper' }), clipHanger(86, 154, 50)),
  ));
}

{
  const ROCK = 'M90 52 H150 L176 160 C150 168 90 168 64 160 Z';
  draw('der Rock', picture(
    pencil(path(ROCK, { fill: P.ochre })),
    pen(path(ROCK), path('M90 62 H150', { 'stroke-width': 1.8 }), path('M100 62 L84 162 M110 62 L102 165 M120 62 V166 M130 62 L138 165 M140 62 L156 162', { 'stroke-width': 1.4 }),
      clipHanger(90, 150, 52)),
  ));
}

{
  // The swimsuit, laid flat: straps up, a band of waves across it.
  const SUIT = 'M100 34 H106 C106 48 112 58 120 58 C128 58 134 48 134 34 H140 C140 50 142 60 146 68 C152 80 152 92 148 104 C144 114 142 120 144 128 C138 140 132 148 128 152 H112 C108 148 102 140 96 128 C98 120 96 114 92 104 C88 92 88 80 94 68 C98 60 100 50 100 34 Z';
  const WAVE = 'M90 88 C102 82 114 94 126 88 C136 83 144 86 150 88 L150.4 98 C144 96 136 93 126 98 C114 104 102 92 90 98 Z';
  draw('der Badeanzug', picture(
    pencil(path(SUIT, { fill: P.coral })),
    pen(path(SUIT), path(WAVE, { fill: 'paper' }), path('M96 128 C104 132 112 140 114 150 M144 128 C136 132 128 140 126 150', { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// What goes on the feet, the hands, the head and round the neck.

{
  // A leather lace-up in profile: a low collar, a toe cap, the laces tied, a dark sole
  // and heel. A white sole read as a trainer.
  const SHOE = 'M54 162 C50 146 52 128 58 120 C66 115 78 117 90 122 L100 125 C122 128 146 134 166 141 C184 147 196 153 196 160 C196 162 194 163 190 163 H56 Z';
  const SOLE = 'M50 160 H190 C198 160 200 168 194 170 H82 V176 H54 C50 176 48 170 50 160 Z';
  const TONGUE = 'M96 125 C94 114 102 108 110 112 C114 114 116 120 114 128 Z';
  draw('der Schuh', picture(
    pencil(shadow(122, 80), path(SHOE, { fill: P.brown }), path(SOLE, { fill: P.graphite })),
    pen(path(TONGUE, { fill: 'paper' }), path(SHOE), path(SOLE), path('M58 154 C98 156 150 156 188 156', { 'stroke-width': 1.3 }),
      path('M160 139 C154 147 156 155 164 161', { 'stroke-width': 1.6 }), path('M62 124 C64 136 64 148 62 160', { 'stroke-width': 1.3 }),
      ...[[112, 129], [124, 131], [136, 134]].map(([x, y]) => circle(x, y, 1.8, { 'stroke-width': 1.4 })),
      path('M112 129 L126 126 M124 131 L138 128 M136 134 L146 131', { 'stroke-width': 1.8 }),
      path('M110 126 C100 114 94 124 106 126 M110 126 C120 114 126 124 114 126 M108 126 L102 138 M112 126 L118 138', { 'stroke-width': 1.8 })),
  ));
}

{
  // The sock: striped, the heel and toe knitted in another colour.
  const SOCK = 'M100 36 H140 V112 C140 128 150 138 168 144 C184 150 188 168 172 176 C160 182 130 176 110 162 C98 152 100 136 100 120 Z';
  const HEEL = 'M100 124 C100 146 108 158 122 166 C112 152 110 138 112 124 Z';
  const TOE = 'M168 144 C184 150 188 168 172 176 C166 168 162 156 168 144 Z';
  draw('die Socke', picture(
    pencil(path(SOCK, { fill: P.ochre }), path(HEEL, { fill: P.leaf }), path(TOE, { fill: P.leaf }),
      rect(100, 62, 40, 8, { fill: P.leaf }), rect(100, 82, 40, 8, { fill: P.leaf })),
    pen(path(SOCK), path('M100 50 H140', { 'stroke-width': 1.8 }), ribs(100, 140, 36, 50, 6),
      path('M100 62 H140 M100 70 H140 M100 82 H140 M100 90 H140', { 'stroke-width': 1.3 }), path(HEEL, { 'stroke-width': 1.6 }), path(TOE, { 'stroke-width': 1.6 })),
  ));
}

{
  // Stockings, a pair laid side by side: each shaped like the leg it is made for, lace at
  // the top, the seam down the back. One alone, as a tube and then shaped like a leg, was
  // named a sock both times.
  const ONE = 'M84 10 H140 C140 40 136 64 130 86 C127 104 126 124 125 144 C134 158 150 172 166 182 C172 186 170 192 164 191 C150 188 128 178 114 168 C106 162 104 154 108 146 C110 134 96 124 94 108 C93 98 98 92 100 84 C96 60 86 36 84 10 Z';
  const LACE1 = 'M84 10 H140 L139.6 28 C136 33 133 26 130 31 C127 36 124 28 121 33 C118 38 115 30 112 35 C109 40 106 32 103 37 C100 42 97 34 94 39 C91 42 88 36 86 37 Z';
  const SEAM = 'M89 40 C92 60 100 76 100 90 C96 110 100 134 108 150';
  const TIP = 'M110 150 C118 156 120 164 116 172 M156 176 C154 182 156 188 160 190';
  const at = (x0: number) => (p: [number, number]): [number, number] => [x0 + (p[0] - 84) * 0.72, p[1]];
  const L = at(26); const R = at(118);
  draw('der Strumpf', picture(
    pencil(path(mapPath(ONE, L), { fill: P.graphite }), path(mapPath(ONE, R), { fill: P.graphite })),
    pen(path(mapPath(ONE, L)), path(mapPath(ONE, R)), path(mapPath(LACE1, L) + ' ' + mapPath(LACE1, R), { fill: 'paper' }),
      path(mapPath(SEAM, L) + ' ' + mapPath(SEAM, R), { 'stroke-width': 1.3 }), path(mapPath(TIP, L) + ' ' + mapPath(TIP, R), { 'stroke-width': 1.6 }),
      dots([[33, 19], [42, 19], [51, 19], [60, 19], [125, 19], [134, 19], [143, 19], [152, 19]], 1.5)),
  ));
}

{
  // The belt, buckled shut on nothing, its holes along the strap.
  const STRAP = 'M26 96 C68 82 110 108 160 92 L162 112 C112 128 70 102 26 116 C18 112 18 100 26 96 Z';
  draw('der Gürtel', picture(
    pencil(ellipse(108, 136, 88, 4.5, { fill: P.graphite }), path(STRAP, { fill: P.brown })),
    pen(path(STRAP), path('M30 102 C70 90 110 114 158 99', { 'stroke-width': 1.3 }),
      ...[[46, 103], [58, 101], [70, 100]].map(([x, y]) => ellipse(x, y, 2.4, 1.8, { 'stroke-width': 1.6 })),
      path(roundRect(144, 88, 8, 28, 1.5), { fill: 'paper', 'stroke-width': 2 }),
      path(roundRect(158, 80, 30, 42, 6), { fill: 'paper' }), path(roundRect(165, 87, 16, 28, 3), { 'stroke-width': 2 }),
      path('M158 102 H182', { 'stroke-width': 2.6 })),
  ));
}

{
  // The tie: a knot and a blade, striped across.
  const KNOT = 'M108 30 H132 L128 50 H112 Z';
  const BLADE = 'M112 50 H128 L144 150 L120 176 L96 150 Z';
  draw('die Krawatte', picture(
    pencil(path(KNOT, { fill: P.brick }), path(BLADE, { fill: P.brick }),
      path('M109 88 L128 72 M104 118 L133 102 M99 148 L138 132', { fill: 'none', stroke: P.ochre, 'stroke-width': 6 })),
    pen(path(BLADE), path(KNOT, { fill: 'paper' }), path('M106 88 L131 70 M101 118 L136 100 M96 148 L141 130', { 'stroke-width': 1.3 }), path('M102 30 H138', { 'stroke-width': 1.6 })),
    pencil(path(KNOT, { fill: P.brick })),
    pen(path(KNOT), path('M114 34 L118 48 M126 34 L122 48', { 'stroke-width': 1.3 })),
  ));
}

{
  // A pair of knitted gloves, one over the other.
  const GLOVE = 'M70 172 V128 C62 122 52 112 50 102 C48 96 54 92 60 96 L72 108 V62 C72 56 80 56 80 62 V100 H82 V52 C82 46 90 46 90 52 V98 H92 V56 C92 50 100 50 100 56 V100 H102 V66 C102 60 110 60 110 66 V128 C110 140 108 150 108 172 Z';
  const second = (p: [number, number]): [number, number] => [240 - p[0] + 6, p[1] + 6];
  const G2 = mapPath(GLOVE, second);
  const cuff = (x0: number, y: number) => d`M${x0} ${y} H${x0 + 38} V${y + 18} H${x0} Z`;
  draw('der Handschuh', picture(
    pencil(path(GLOVE, { fill: P.leaf }), path(cuff(70, 154), { fill: P.ochre })),
    pen(path(GLOVE), path(cuff(70, 154)), ribs(70, 108, 154, 172, 6), path('M80 100 V110 M90 98 V110 M100 100 V110', { 'stroke-width': 1.3 }), path(G2, { fill: 'paper' })),
    pencil(path(G2, { fill: P.leaf }), path(mapPath(cuff(70, 154), second), { fill: P.ochre })),
    pen(path(G2), path(mapPath(cuff(70, 154), second)), path(mapPath('M76 154 V172 M82 154 V172 M88 154 V172 M94 154 V172 M100 154 V172 M106 154 V172', second), { 'stroke-width': 1.3 }),
      path(mapPath('M80 100 V110 M90 98 V110 M100 100 V110', second), { 'stroke-width': 1.3 })),
  ));
}

{
  // The hat: a felt crown pinched at the top, a band, a brim.
  const BRIM = 'M30 128 C30 114 70 112 120 112 C170 112 210 114 210 128 C210 142 170 148 120 148 C70 148 30 142 30 128 Z';
  const CROWN = 'M74 124 C72 98 78 68 92 60 C100 56 110 62 120 58 C130 62 140 56 148 60 C162 68 168 98 166 124 C140 130 100 130 74 124 Z';
  const BAND = 'M74 108 C100 114 140 114 166 108 L166 122 C140 128 100 128 74 122 Z';
  draw('der Hut', picture(
    pencil(shadow(120, 76, 162), path(BRIM, { fill: P.camel })),
    pen(path(BRIM), path(CROWN, { fill: 'paper' })),
    pencil(path(CROWN, { fill: P.camel }), path(BAND, { fill: P.brown })),
    pen(path(CROWN), path(BAND), path('M120 58 C118 66 118 72 120 78 M100 64 C98 80 98 94 100 104 M140 64 C142 80 142 94 140 104', { 'stroke-width': 1.4 })),
  ));
}

{
  // The bobble hat: knitted, the brim turned up, a white bobble on top.
  const CAP = 'M56 150 C54 104 82 72 120 72 C158 72 186 104 184 150 Z';
  const BRIM = 'M50 146 H190 V170 C190 174 186 176 182 176 H58 C54 176 50 174 50 170 Z';
  const BOBBLE = 'M120 34 C126 30 134 34 134 40 C140 42 142 50 138 54 C142 60 136 68 130 66 C128 72 118 74 114 68 C108 72 100 66 102 60 C96 56 98 46 104 46 C104 38 114 32 120 34 Z';
  draw('die Mütze', picture(
    pencil(shadow(120, 76), path(CAP, { fill: P.coral }), path(BRIM, { fill: P.coral })),
    pen(path(CAP), path(BRIM), ribs(50, 190, 146, 176, 8),
      path('M84 104 L88 110 L92 104 M104 98 L108 104 L112 98 M128 98 L132 104 L136 98 M148 104 L152 110 L156 104 M74 126 L78 132 L82 126 M96 122 L100 128 L104 122 M120 120 L124 126 L128 120 M142 122 L146 128 L150 122 M162 126 L166 132 L170 126', { 'stroke-width': 1.4 }),
      path(BOBBLE, { fill: 'paper' }), path('M112 46 L116 50 M126 44 L124 50 M118 58 L122 60', { 'stroke-width': 1.3 })),
  ));
}

{
  // The scarf over a hook: knitted in stripes, fringed at both ends.
  const LEFT = 'M86 50 C86 40 96 34 108 34 L118 36 L116 166 H84 Z';
  const RIGHT = 'M118 36 L134 34 C146 34 154 40 154 50 L158 180 H124 Z';
  const stripes = (x0: number, x1: number, ys: number[]) => ys.map((y) => rect(x0, y, x1 - x0, 7, { fill: P.ochre })).join('');
  draw('der Schal', picture(
    pen(path('M120 20 V30 C120 36 112 36 112 30', { 'stroke-width': 2.6 }), path(roundRect(112, 14, 16, 8, 2), { fill: 'paper' })),
    pencil(path(LEFT, { fill: P.brick }), stripes(86, 116, [70, 102, 134])),
    pen(path(LEFT), path('M85.6 70 H116 M85.5 77 H116 M85.3 102 H116 M85.2 109 H116 M85 134 H116 M84.9 141 H116', { 'stroke-width': 1.3 }),
      path('M87 166 V178 M93 166 V179 M99 166 V178 M105 166 V179 M111 166 V178', { 'stroke-width': 1.6 }), path(RIGHT, { fill: 'paper' })),
    pencil(path(RIGHT, { fill: P.brick }), stripes(122, 155, [82, 114, 146])),
    pen(path(RIGHT), path('M121.6 82 H155 M121.7 89 H155 M122.3 114 H156 M122.4 121 H156 M123 146 H157 M123.1 153 H157', { 'stroke-width': 1.3 }),
      path('M127 180 V192 M134 180 V193 M141 180 V192 M148 180 V193 M155 180 V192', { 'stroke-width': 1.6 })),
  ));
}

{
  // Glasses, open, seen from the front.
  const LENS = 'M42 98 C42 86 50 82 64 82 H94 C106 82 110 88 110 100 C110 116 102 124 88 124 H70 C54 124 42 114 42 98 Z';
  const R = mapPath(LENS, ([x, y]) => [240 - x, y]);
  draw('die Brille', picture(
    pencil(ellipse(120, 160, 70, 4.5, { fill: P.graphite }), path(`${LENS} ${R}`, { fill: 'none', stroke: P.graphite, 'stroke-width': 7 }),
      path('M110 92 C114 86 126 86 130 92', { fill: 'none', stroke: P.graphite, 'stroke-width': 6 })),
    pen(path(LENS), path(R), path('M110 92 C114 86 126 86 130 92', { 'stroke-width': 2.6 }),
      path('M42 92 L30 84 L22 100 M198 92 L210 84 L218 100', { 'stroke-width': 2.6 }),
      path('M58 94 L70 88 M62 104 L80 94 M150 94 L162 88 M154 104 L172 94', { 'stroke-width': 1.4 })),
  ));
}

{
  // The cloth bag back from the bakery: canvas, two long handles, a baguette standing
  // out of it. As a leather bag with a flap it was named a satchel (der Schulranzen),
  // then a handbag (die Handtasche).
  const BAG = 'M66 86 H174 L178 170 C178 174 175 176 171 176 H69 C65 176 62 174 62 170 Z';
  const BREAD = 'M128 92 L150 30 C152 24 160 24 162 28 C164 32 164 36 162 40 L146 92 Z';
  draw('die Tasche', picture(
    pencil(shadow(120, 70), path(BREAD, { fill: P.ochre })),
    pen(path(BREAD), path('M152 42 L158 38 M148 54 L154 50 M144 66 L150 62', { 'stroke-width': 1.6 }),
      path('M92 88 C90 48 104 30 122 30 C140 30 154 48 152 88', { 'stroke-width': 2.6 }), path(BAG, { fill: 'paper' })),
    pencil(path(BAG, { fill: P.coral })),
    pen(path(BAG), path('M65.5 96 H174.5', { 'stroke-width': 1.6 }),
      path('M80 98 C76 46 94 20 116 20 C138 20 156 46 152 98', { 'stroke-width': 3.2 }),
      path('M80 98 V106 M152 98 V106', { 'stroke-width': 2 }), path('M74 112 V168 M166 112 V168', { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// What clothes are made of.

{
  // A ball of wool, its loose end trailing.
  draw('die Wolle', picture(
    pencil(shadow(116, 54, 160), circle(110, 110, 46, { fill: P.coral })),
    pen(circle(110, 110, 46),
      path('M70 96 C88 78 124 72 148 84 M66 108 C88 88 128 82 153 96 M66 121 C90 100 132 94 156 110 M80 146 C100 130 132 128 152 138 M94 154 C112 140 136 138 148 146 M86 72 C74 92 74 118 84 140 M98 66 C86 88 86 120 98 146', { 'stroke-width': 1.6 }),
      path('M126 152 C136 172 160 160 176 168 C192 176 202 164 214 172', { 'stroke-width': 2 })),
  ));
}

{
  // Cotton: a stem with three open bolls, the fibre bursting from the brown husks.
  const boll = (x: number, y: number) => d`M${x - 16} ${y + 5} C${x - 26} ${y} ${x - 24} ${y - 16} ${x - 13} ${y - 16} C${x - 13} ${y - 29} ${x + 5} ${y - 31} ${x + 8} ${y - 18} C${x + 21} ${y - 21} ${x + 26} ${y - 5} ${x + 16} ${y + 3} C${x + 18} ${y + 13} ${x + 5} ${y + 18} ${x} ${y + 10} C${x - 5} ${y + 18} ${x - 18} ${y + 16} ${x - 16} ${y + 5} Z`;
  const husk = (x: number, y: number) => d`M${x - 18} ${y + 8} L${x - 8} ${y + 24} L${x} ${y + 14} L${x + 8} ${y + 24} L${x + 18} ${y + 8} C${x + 8} ${y + 15} ${x - 8} ${y + 15} ${x - 18} ${y + 8} Z`;
  const B: [number, number][] = [[76, 60], [150, 46], [168, 110]];
  const LEAF = 'M110 150 C96 138 78 140 70 150 C80 152 82 160 76 168 C90 166 100 160 110 150 Z';
  draw('die Baumwolle', picture(
    pencil(path('M118 188 C118 160 116 130 112 100 C108 92 96 86 80 82 M114 118 C124 98 138 76 148 68 M116 140 C132 138 150 134 166 132', { fill: 'none', stroke: P.brown, 'stroke-width': 4 }),
      ...B.map(([x, y]) => path(husk(x, y), { fill: P.brown })), path(LEAF, { fill: P.leaf })),
    pen(path('M116 188 C116 160 114 130 110 100 M121 188 C121 160 119 130 115 100', { 'stroke-width': 1.6 }), ...B.map(([x, y]) => path(husk(x, y))), path(LEAF),
      path('M110 150 C96 150 86 154 80 160', { 'stroke-width': 1.3 }), ...B.map(([x, y]) => path(boll(x, y), { fill: 'paper' })),
      path('M100 188 H140', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'A heap of clothes is named clothes, which is die Klamotte\'s word; clothing as such is every picture in this chunk.', 'die Kleidung', 'das Kleidungsstück');
skip('DOUBT', 'A material is drawn as a thing made of it, and the thing is named instead.', 'das Leder', 'der Polyester');
skip('DOUBT', 'Trying on is putting on (anziehen) in front of a mirror; the picture cannot show that the clothes are not yet bought.', 'anprobieren');
skip('ABSTRACT', 'Whether clothes fit is a judgement, not a thing.', 'passen');
skip('DOUBT', 'The trousers of die Hose; whose they are is not in the picture.', 'die Herrenhose');
skip('ABSTRACT', 'A season\'s fashion is not one thing to draw.', 'die Sommermode');

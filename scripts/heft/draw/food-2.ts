// Food 2: drinks, the table and breakfast (fields "Food & drink", "Food and beverages",
// "Restaurant & Dining"). A drink is drawn in the vessel it is served in, and the
// vessel alone (die Tasse, das Glas, in the pilot) stays empty, so the pairs can be told
// apart. Where a kind is its own card (Orangensaft, Rotwein, Kaffeetasse, Mineralwasser),
// the general word avoids looking like that kind.
import {
  P, d, path, circle, ellipse, rect, at, pen, pencil, picture, shadow, mapPath, place, steam, drop,
  gleam, bowl, plate, arc, onEllipse, tumbler, cup, shift, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A1');
export const { drawings, skips, notes } = c;
const { draw, skip } = c;

type Tick = [number, number, number, number];
const ticks = (pts: Tick[], w = 1.6) => path(pts.map(([x, y, dx, dy]) => d`M${x} ${y} L${x + dx} ${y + dy}`).join(' '), { 'stroke-width': w });
const lay = (dd: string, to: Pt, deg = 0) => mapPath(dd, place(to, deg));
const P2 = (p: Pt) => d`${p[0]} ${p[1]}`;

const APFEL = 'M120 64 C106 52 78 52 68 72 C56 94 62 124 78 144 C90 160 106 164 120 156 C134 164 150 160 162 144 C178 124 184 94 172 72 C162 52 134 52 120 64 Z';
const scale = (dd: string, c0: Pt, s: number, to: Pt) => mapPath(dd, ([x, y]) => [to[0] + (x - c0[0]) * s, to[1] + (y - c0[1]) * s]);

// ====================================================================================
// Drinks.

{
  // Still water, a drop falling into it. Bubbles would make it Mineralwasser.
  const t = tumbler(120, 62, 168, 36, 28);
  draw('das Wasser', picture(
    pencil(shadow(120, 40, 172), path(t.level(84), { fill: P.sky }), drop(120, 14, 1.7, { fill: P.sky })),
    pen(t.ink, t.surface(84), drop(120, 14, 1.7),
      ellipse(120, 85, 11, 2.6, { 'stroke-width': 1.6 }), path('M98 80 C99 76 101 74 104 73 M142 80 C141 76 139 74 136 73', { 'stroke-width': 1.6 }),
      gleam(t.xl(98) + 7, 98, t.xl(150) + 6, 150, 3)),
  ));
}

{
  // Black coffee steaming in a white cup. Beans would make it Kaffeebohne.
  const k = cup(118, 86, 40);
  draw('der Kaffee', picture(
    pencil(k.saucer(P.sky)),
    pen(path(k.body, { fill: 'paper' })),
    pencil(k.contents(P.brown)),
    pen(k.ink, k.contentsInk, gleam(98, 92, 112, 90, 1.4), steam(118, 70, 13)),
  ));
}

{
  // A teapot pouring nothing yet, and a cup of tea with the bag's tag over the rim.
  const POT = 'M44 126 C44 100 60 88 82 88 C104 88 120 100 120 126 C120 150 106 162 82 162 C58 162 44 150 44 126 Z';
  const LID = 'M62 90 C64 78 100 78 102 90 Z';
  const SPOUT = 'M114 112 C124 108 130 98 136 86 L146 88 C138 104 132 128 114 140 Z';
  const k = cup(182, 132, 24);
  draw('der Tee', picture(...shift(0, -6,
    pencil(shadow(84, 40, 166), path(POT, { fill: P.coral }), path(LID, { fill: P.coral }), path(SPOUT, { fill: P.coral })),
    pen(path(SPOUT), path(POT, { fill: 'paper' }), path(LID), circle(82, 76, 5, { fill: 'paper' }),
      path('M48 112 C28 108 26 148 50 146 M49 121 C38 121 38 138 50 138'), path('M58 100 C70 96 96 96 106 100', { 'stroke-width': 1.6 })),
    pencil(path(POT, { fill: P.coral })),
    pen(path(POT), path('M58 100 C70 96 96 96 106 100', { 'stroke-width': 1.6 }), path(k.body, { fill: 'paper' })),
    pencil(k.contents(P.ochre)),
    pen(k.ink, k.contentsInk, path('M188 134 C194 126 203 126 205 132 L209 146', { 'stroke-width': 1.3 }), rect(203, 146, 12, 15, { rx: 1.5, fill: 'paper' }),
      steam(176, 118, 9)),
  )));
}

{
  // A glass of apple juice, the apple beside it. Orange juice is its own card.
  const t = tumbler(102, 60, 170, 32, 25);
  const A = scale(APFEL, [120, 108], 0.42, [170, 150]);
  draw('der Saft', picture(
    pencil(shadow(132, 74, 174), path(t.level(82), { fill: P.ochre }), path(A, { fill: P.brick })),
    pen(t.ink, t.surface(82), path('M110 112 L130 34 L135 35.5 L116 113 Z', { fill: 'paper' }),
      gleam(t.xl(96) + 6, 96, t.xl(152) + 5, 152, 2.6), path(A, { fill: 'paper' })),
    pencil(path(A, { fill: P.brick })),
    pen(path(A), path('M170 129 C169 124 170 120 173 117', { 'stroke-width': 2.2 }), gleam(154, 138, 154, 154, 2)),
  ));
}

{
  // Orange juice: a tall glass of it and an orange cut in half.
  const t = tumbler(98, 50, 170, 30, 25);
  const seg = (a: number) => { const q = onEllipse(170, 136, 28, 9, a); return d`M170 136 L${q[0]} ${q[1]}`; };
  draw('der Orangensaft', picture(
    pencil(shadow(132, 78, 174), path(t.level(66), { fill: P.coral }),
      path('M134 136 C134 166 206 166 206 136 Z', { fill: P.coral }), ellipse(170, 136, 28, 9, { fill: P.coral })),
    pen(t.ink, t.surface(66), gleam(t.xl(84) + 6, 84, t.xl(152) + 5, 152, 2.6),
      path('M134 136 C134 166 206 166 206 136'), ellipse(170, 136, 36, 12), ellipse(170, 136, 28, 9),
      path([0, 45, 90, 135, 180, 225, 270, 315].map(seg).join(' '), { 'stroke-width': 1.3 })),
  ));
}

{
  // A milk bottle and a glass of milk. The milk is the paper; the empty glass above it
  // carries the tint, so the white reads as something poured.
  const NECK = 'M80 70 L80 52 L100 52 L100 70 C100 82 116 90 116 108 L116 166 C116 170 114 172 110 172 L70 172 C66 172 64 170 64 166 L64 108 C64 90 80 82 80 70 Z';
  const AIR = 'M80 52 L100 52 L100 64 L80 64 Z';
  const t = tumbler(160, 96, 170, 25, 20);
  draw('die Milch', picture(
    pencil(shadow(124, 84, 176), rect(77, 42, 26, 12, { rx: 2, fill: P.sky }), path(AIR, { fill: P.sky }),
      path(d`M${t.xl(96)} 96 L${t.xl(108)} 108 C${t.xl(108)} 114 ${t.xr(108)} 114 ${t.xr(108)} 108 L${t.xr(96)} 96 Z`, { fill: P.sky })),
    pen(path(NECK), rect(77, 42, 26, 12, { rx: 2 }), path('M80 64 C86 66 94 66 100 64', { 'stroke-width': 1.8 }),
      gleam(70, 110, 70, 160, 3), t.ink, t.surface(108),
      path('M136 98 C134 104 136 112 135 118 C135 123 131 123 131 118 C131 112 133 104 134 98 Z', { fill: 'paper' }),
      path('M176 116 L174 160', { 'stroke-width': 1.6 })),
  ));
}

{
  // Wine: the bottle with its capsule and a glass with some poured.
  const BOTTLE = 'M79 34 L93 34 L93 66 C93 76 108 80 108 96 L108 168 C108 171 106 172 104 172 L68 172 C66 172 64 171 64 168 L64 96 C64 80 79 76 79 66 Z';
  const BOWL = 'M136 68 C134 96 144 116 160 118 C176 116 186 96 184 68';
  const WINE = 'M137 92 C140 108 148 117 160 118 C172 117 180 108 183 92 C176 95 144 95 137 92 Z';
  draw('der Wein', picture(
    pencil(shadow(124, 76, 174), path(BOTTLE, { fill: P.leaf }), rect(78, 30, 16, 20, { fill: P.brick }), path(WINE, { fill: P.brick })),
    pen(path(BOTTLE), rect(78, 30, 16, 20, { rx: 1.5 }), rect(69, 110, 34, 38, { rx: 2, fill: 'paper' }), gleam(70, 98, 70, 150, 3),
      path(BOWL), ellipse(160, 68, 24, 5), ellipse(160, 92, 23, 4.2, { 'stroke-width': 1.6 }), path('M160 118 L160 162'),
      ellipse(160, 166, 20, 4.5, { fill: 'paper' })),
  ));
}

{
  // Beer in the Maßkrug, the head running over.
  const GLASS = 'M72 70 L76 168 C76 172 79 174 83 174 L141 174 C145 174 148 172 148 168 L152 70 Z';
  const BEER = 'M74 88 L77 164 L147 164 L150 88 Z';
  const HEAD = 'M66 72 C60 60 72 50 84 54 C88 44 102 44 108 50 C114 42 130 42 136 50 C144 44 158 50 156 62 C164 66 162 78 154 80 L152 96 C147 100 143 92 138 95 C132 98 126 90 116 94 C108 98 100 90 92 94 C84 98 80 90 74 92 L72 80 C68 78 66 76 66 72 Z';
  draw('das Bier', picture(
    pencil(shadow(116, 58, 176), path(BEER, { fill: P.ochre })),
    pen(path(GLASS), path('M151 84 C182 82 190 92 190 112 C190 136 182 148 149 150 M150 98 C170 98 176 102 176 114 C176 128 170 136 149 136'),
      path('M77 164 L147 164', { 'stroke-width': 1.8 }), path(HEAD, { fill: 'paper' }),
      path('M90 112 L91 152 M102 106 L103 150', { 'stroke-width': 1.6 }),
      circle(126, 140, 1.8, { 'stroke-width': 1.3 }), circle(134, 124, 1.4, { 'stroke-width': 1.3 }), circle(120, 118, 1.4, { 'stroke-width': 1.3 })),
  ));
}

{
  // Cola: a tall glass with ice, a straw and lemon. Nothing on it names a maker.
  const t = tumbler(112, 56, 170, 31, 25);
  const ice = (x: number, y: number, a: number) => path(lay('M-8 -8 L8 -8 L8 8 L-8 8 Z', [x, y], a), { fill: 'paper', 'stroke-width': 1.6 });
  const LEMON = (a: number) => { const q = onEllipse(146, 58, 13, 13, a); return d`M146 58 L${q[0]} ${q[1]}`; };
  draw('die Cola', picture(
    pencil(shadow(116, 40, 174), path(t.level(70), { fill: P.brown }), circle(146, 58, 15, { fill: P.ochre })),
    pen(t.ink, t.surface(70), ice(100, 84, 14), ice(124, 90, -10), ice(110, 106, 30),
      path('M118 150 L134 28 L140 29 L124 151 Z', { fill: 'paper' }), path('M129 66 L134 67 M127 80 L132 81', { 'stroke-width': 1.3 }),
      ...[[96, 132], [106, 146], [124, 128], [116, 156], [100, 118]].map(([x, y]) => circle(x, y, 2, { fill: 'paper', 'stroke-width': 1.3 })),
      circle(146, 58, 15, { fill: 'paper' })),
    pencil(circle(146, 58, 15, { fill: P.ochre })),
    pen(circle(146, 58, 15), circle(146, 58, 12, { 'stroke-width': 1.3 }), path([20, 80, 140, 200, 260, 320].map(LEMON).join(' '), { 'stroke-width': 1.3 })),
  ));
}

{
  // Drinks: three different ones on a tray.
  const t = tumbler(68, 74, 148, 20, 16);
  const BOTTLE = 'M112 44 L124 44 L124 62 C124 70 136 74 136 86 L136 144 C136 147 134 148 131 148 L105 148 C102 148 100 147 100 144 L100 86 C100 74 112 70 112 62 Z';
  const k = cup(174, 116, 20);
  draw('das Getränk', picture(
    pencil(ellipse(120, 156, 102, 16, { fill: P.graphite }), path(t.level(86), { fill: P.coral }), path(BOTTLE, { fill: P.sky }), rect(111, 36, 14, 9, { fill: P.coral })),
    pen(ellipse(120, 154, 102, 16), path('M22 156 C30 170 210 170 218 156', { 'stroke-width': 1.6 }),
      t.ink, t.surface(86), path('M72 120 L86 54 L90.5 55 L77 121 Z', { fill: 'paper' }),
      path(BOTTLE), rect(111, 36, 14, 9, { rx: 1.5 }), gleam(106, 90, 106, 138, 2.5),
      path(k.body, { fill: 'paper' }), k.ink, steam(174, 104, 8)),
  ));
}

// ====================================================================================
// Dishes.

{
  // Soup steaming in a bowl, the spoon in it.
  const b = bowl(120, 98, 76, 58);
  draw('die Suppe', picture(
    pencil(shadow(120, 50, 166), path(b.body, { fill: P.sky }), ellipse(120, 100, 68, 13, { fill: P.coral })),
    pen(path(b.body), path(b.rim), path(b.foot), ellipse(120, 100, 68, 13, { 'stroke-width': 1.6 }),
      path('M150 100 L186 58 C189 55 193 58 191 61 L156 102 Z', { fill: 'paper' }), gleam(88, 98, 110, 96, 1.6), steam(104, 82, 15)),
  ));
}

{
  // A Streuselkuchen with a slice cut out: two crumb faces in the notch.
  const T = [120, 80, 68, 20] as const; const B = [120, 124, 68, 20] as const;
  const a120 = onEllipse(...T, 120); const a60 = onEllipse(...T, 60);
  const b120 = onEllipse(...B, 120); const b60 = onEllipse(...B, 60);
  const TOP = `M${P2(a120)}${arc(...T, 120, 420)} L120 80 Z`;
  const LEFT = `M52 80 L52 124${arc(...B, 180, 120)} L${P2(a120)}${arc(...T, 120, 180)} Z`;
  const RIGHT = `M188 80 L188 124${arc(...B, 0, 60)} L${P2(a60)}${arc(...T, 60, 0)} Z`;
  const CUTL = `M${P2(a120)} L120 80 L120 124 L${P2(b120)} Z`;
  const CUTR = `M${P2(a60)} L120 80 L120 124 L${P2(b60)} Z`;
  const crumbs = 'M78 72 C80 69 84 69 85 72 M98 66 C100 63 104 63 105 66 M124 64 C126 61 130 61 131 64 M148 68 C150 65 154 65 155 68 M168 76 C170 73 174 73 175 76 M70 86 C72 83 76 83 77 86 M160 88 C162 85 166 85 167 88 M110 74 C112 71 116 71 117 74 M138 76 C140 73 144 73 145 76';
  draw('der Kuchen', picture(
    pencil(shadow(120, 96, 158)),
    pen(plate(120, 138, 100)),
    pencil(path(TOP, { fill: P.ochre }), path(LEFT, { fill: P.ochre }), path(RIGHT, { fill: P.ochre }), path(CUTL, { fill: P.camel }), path(CUTR, { fill: P.camel })),
    pen(path(TOP), path(LEFT), path(RIGHT), path(CUTL), path(CUTR), path(crumbs, { 'stroke-width': 1.6 }),
      ticks([[100, 104, 2, 1], [108, 118, 1, 2], [134, 108, 2, -1], [142, 124, 1, 2]], 1.6)),
  ));
}

{
  // Pizza from a little above: crust, tomato, melted cheese, salami and basil; cut.
  const CHEESE = 'M62 104 C66 90 92 84 104 92 C112 80 140 82 146 92 C160 86 178 96 176 108 C182 118 160 126 146 120 C136 130 112 128 104 120 C90 128 64 124 66 114 C60 112 58 108 62 104 Z';
  const SAL: Pt[] = [[82, 100], [118, 94], [154, 102], [100, 116], [140, 114]];
  const BASIL = (x: number, y: number, a: number) => lay('M0 0 C4 -6 12 -6 16 0 C12 6 4 6 0 0 Z', [x, y], a);
  draw('die Pizza', picture(
    pencil(ellipse(120, 106, 92, 42, { fill: P.camel }), ellipse(120, 106, 78, 34, { fill: P.brick })),
    pen(ellipse(120, 106, 92, 42), path('M28 106 C30 136 210 136 212 106', { 'stroke-width': 1.6 }),
      ellipse(120, 106, 78, 34, { 'stroke-width': 1.6 }), path(CHEESE, { fill: 'paper', 'stroke-width': 1.6 })),
    pencil(...SAL.map(([x, y]) => ellipse(x, y, 10, 6, { fill: P.brick })), path(BASIL(126, 106, -20), { fill: P.leaf }), path(BASIL(90, 86, 30), { fill: P.leaf }), path(BASIL(162, 116, 160), { fill: P.leaf })),
    pen(...SAL.map(([x, y]) => ellipse(x, y, 10, 6)), path(BASIL(126, 106, -20)), path(BASIL(90, 86, 30)), path(BASIL(162, 116, 160)),
      path('M120 106 L120 148 M120 106 L36 92 M120 106 L196 82', { 'stroke-width': 1.6 })),
  ));
}

{
  // A bowl of mixed salad: leaves over the rim, tomato and cucumber, the servers in it.
  const b = bowl(120, 104, 78, 58);
  const LEAVES = 'M46 104 C40 88 54 74 70 80 C72 64 94 58 104 70 C112 54 134 54 140 66 C150 56 172 62 172 78 C188 76 198 92 192 104 C160 112 80 112 46 104 Z';
  const veins = 'M70 80 C76 88 80 96 82 104 M104 70 C106 82 108 92 110 104 M140 66 C138 80 138 92 140 104 M172 78 C166 88 164 96 162 104';
  draw('der Salat', picture(
    pencil(path(LEAVES, { fill: P.leaf })),
    pen(path(LEAVES), path(veins, { 'stroke-width': 1.6 }),
      path('M150 70 L176 20 C178 16 184 18 182 22 L158 74 Z', { fill: 'paper' }), path(b.body, { fill: 'paper' })),
    pencil(path(b.body, { fill: P.sky }), path('M80 96 L98 82 L104 100 Z', { fill: P.brick }), path('M126 92 L146 84 L144 104 Z', { fill: P.brick })),
    pen(path(b.body), path(b.foot), path('M80 96 L98 82 L104 100 Z'), path('M126 92 L146 84 L144 104 Z'),
      ellipse(116, 96, 10, 5, { fill: 'paper' }), ellipse(116, 96, 6, 3, { 'stroke-width': 1.3 }), ellipse(162, 98, 9, 4.5, { fill: 'paper' }), ellipse(162, 98, 5.5, 2.6, { 'stroke-width': 1.3 }),
      path('M54 100 L60 104 M180 100 L186 104', { 'stroke-width': 1.3 })),
  ));
}

{
  // A roast chicken on its platter, the drumsticks up, parsley beside. Bones and
  // knobs are what make it a bird and not a loaf.
  const BODY = 'M46 134 C40 104 68 80 106 80 C140 80 166 96 172 120 C176 138 166 150 142 150 L72 150 C56 150 48 144 46 134 Z';
  const MEAT = 'M0 -13 C14 -14 30 -8 40 -4 L40 4 C30 8 14 14 0 13 C-8 12 -12 6 -12 0 C-12 -6 -8 -12 0 -13 Z';
  const BONE = 'M38 -3 L50 -3 C50 -8 58 -9 59 -4 C64 -4 64 4 59 4 C58 9 50 8 50 3 L38 3 Z';
  const legs: [Pt, number][] = [[[132, 98], -64], [[150, 106], -46]];
  const PARSLEY = 'M40 154 C34 148 40 140 46 144 C46 136 56 136 56 144 C62 140 68 148 62 154 Z';
  const P2b = mapPath(PARSLEY, ([x, y]) => [x + 146, y]);
  draw('das Hähnchen', picture(
    pencil(shadow(120, 100, 168)),
    pen(plate(120, 150, 104)),
    pencil(path(BODY, { fill: P.camel }), path(PARSLEY, { fill: P.leaf }), path(P2b, { fill: P.leaf })),
    pen(path(BODY), path('M74 122 C84 104 110 100 128 112 C114 126 92 130 74 122 Z', { 'stroke-width': 1.8 }),
      gleam(62, 104, 100, 86, 3), path(PARSLEY), path(P2b),
      ...legs.flatMap(([o, a]) => [path(lay(BONE, o, a), { fill: 'paper' }), path(lay(MEAT, o, a), { fill: 'paper' })])),
    pencil(...legs.map(([o, a]) => path(lay(MEAT, o, a), { fill: P.camel }))),
    pen(...legs.map(([o, a]) => path(lay(MEAT, o, a))), ticks([[90, 92, 2, 1], [140, 128, 2, 1], [60, 130, 1, 2], [112, 138, 2, 1]], 1.6)),
  ));
}

{
  // Breakfast laid out: coffee, orange juice, a roll on its plate, an egg in its cup.
  const k = cup(66, 102, 22);
  const t = tumbler(128, 66, 130, 17, 14);
  const ROLL = 'M84 150 C80 132 94 118 114 118 C134 118 146 132 142 148 C140 154 130 157 114 157 C98 157 86 155 84 150 Z';
  const EGGCUP = 'M172 136 C172 148 180 152 180 158 L174 166 L202 166 L196 158 C196 152 204 148 204 136 Z';
  const EGG = 'M188 94 C176 94 170 112 170 124 C170 134 178 140 188 140 C198 140 206 134 206 124 C206 112 200 94 188 94 Z';
  draw('das Frühstück', picture(
    pencil(k.saucer(P.sky), path(t.level(76), { fill: P.coral })),
    pen(t.ink, t.surface(76), path(k.body, { fill: 'paper' })),
    pencil(path(k.body, { fill: P.sky })),
    pen(k.ink, steam(66, 88, 8), plate(114, 156, 48), path(ROLL, { fill: 'paper' })),
    pencil(path(ROLL, { fill: P.camel }), path(EGGCUP, { fill: P.sky })),
    pen(path(ROLL), path('M94 136 C102 126 124 124 134 132 C124 134 104 134 94 136 Z', { fill: 'paper' }),
      path(EGG, { fill: 'paper' }), path(EGGCUP), path('M172 136 C180 141 196 141 204 136', { 'stroke-width': 1.6 }), gleam(178, 106, 176, 124, 2.4),
      path('M16 172 C70 169 170 169 224 172', { 'stroke-width': 1.6 })),
  ));
}


// ====================================================================================
// What the table is laid with.

{
  // A plate, its rim painted blue.
  draw('der Teller', picture(
    pencil(shadow(120, 86, 146), ellipse(120, 104, 94, 32, { fill: P.sky })),
    pen(path('M26 104 C26 150 214 150 214 104', { 'stroke-width': 1.8 }), ellipse(120, 104, 94, 32),
      ellipse(120, 106, 66, 21, { fill: 'paper' }), path('M60 100 C74 92 100 90 120 90 C140 90 166 92 180 100', { 'stroke-width': 1.6 })),
  ));
}

{
  // The kitchen knife, its handle riveted.
  const HANDLE = 'M0 -6 C0 -9 3 -10 6 -10 L64 -9 C66 -9 68 -8 68 -6 L68 7 C68 9 66 10 64 10 L6 10 C3 10 0 9 0 6 Z';
  const BOLSTER = 'M68 -10 L76 -11 L76 13 L68 10 Z';
  const BLADE = 'M76 -11 L176 -10 C182 -10 186 -8 192 -6 C172 6 142 18 106 22 L76 22 Z';
  const o: Pt = [36, 160]; const a = -33;
  draw('das Messer', picture(
    pencil(path(lay(HANDLE, o, a), { fill: P.brown }), path(lay(BLADE, o, a), { fill: P.graphite }), path(lay(BOLSTER, o, a), { fill: P.graphite })),
    pen(path(lay(HANDLE, o, a)), path(lay(BOLSTER, o, a)), path(lay(BLADE, o, a)),
      ...[20, 36, 52].map((x) => { const q = place(o, a)([x, 0]); return circle(q[0], q[1], 2.4, { fill: 'paper', 'stroke-width': 1.6 }); }),
      path(lay('M86 -4 L172 -4', o, a), { 'stroke-width': 1.6 }), path(lay('M86 13 C112 13 138 8 158 1 C138 11 112 16 86 16 Z', o, a), { fill: 'paper', stroke: 'none' })),
  ));
}

{
  // The fork, four tines.
  const HEAD = 'M100 -3 C110 -3 116 -12.5 124 -12.5 L176 -12.5 C178 -12.5 178 -8.5 176 -8.5 L129 -8.5 C127 -8.5 127 -5.5 129 -5.5 L176 -5.5 C178 -5.5 178 -1.5 176 -1.5 L129 -1.5 C127 -1.5 127 1.5 129 1.5 L176 1.5 C178 1.5 178 5.5 176 5.5 L129 5.5 C127 5.5 127 8.5 129 8.5 L176 8.5 C178 8.5 178 12.5 176 12.5 L124 12.5 C116 12.5 110 3 100 3 Z';
  const HANDLE = 'M100 -3 L10 -8 C3 -8 0 -5 0 0 C0 5 3 8 10 8 L100 3 Z';
  const o: Pt = [42, 160]; const a = -35;
  draw('die Gabel', picture(
    pencil(path(lay(HANDLE, o, a), { fill: P.graphite }), path(lay(HEAD, o, a), { fill: P.graphite })),
    pen(path(lay(HANDLE, o, a)), path(lay(HEAD, o, a)), path(lay('M16 -2 L92 -1', o, a), { 'stroke-width': 1.3 })),
  ));
}

{
  // The spoon, light in its bowl.
  const HANDLE = 'M104 -3 L10 -7 C3 -7 0 -5 0 0 C0 5 3 7 10 7 L104 3 Z';
  const BOWL = 'M100 0 C100 -12 116 -18 136 -18 C158 -18 172 -10 172 0 C172 10 158 18 136 18 C116 18 100 12 100 0 Z';
  const o: Pt = [40, 158]; const a = -34;
  draw('der Löffel', picture(
    pencil(path(lay(HANDLE, o, a), { fill: P.graphite }), path(lay(BOWL, o, a), { fill: P.graphite })),
    pen(path(lay(HANDLE, o, a)), path(lay(BOWL, o, a)), path(lay('M110 6 C118 14 152 15 164 5', o, a), { 'stroke-width': 1.6 }),
      path(lay('M118 -8 C126 -12 142 -12 150 -9 C142 -6 128 -5 118 -8 Z', o, a), { fill: 'paper', stroke: 'none' }), path(lay('M16 -2 L94 -1', o, a), { 'stroke-width': 1.3 })),
  ));
}

{
  // A swing-top bottle (Bügelflasche): green glass, the porcelain stopper clipped on.
  const BOTTLE = 'M108 44 L132 44 L132 72 C132 84 148 90 148 106 L148 168 C148 172 146 174 142 174 L98 174 C94 174 92 172 92 168 L92 106 C92 90 108 84 108 72 Z';
  draw('die Flasche', picture(
    pencil(shadow(120, 34, 176), path(BOTTLE, { fill: P.leaf }), rect(108, 38, 24, 5, { fill: P.brick })),
    pen(path(BOTTLE), rect(108, 38, 24, 5, { rx: 1 }), path('M106 38 C106 26 134 26 134 38 Z', { fill: 'paper' }),
      path('M108 32 C100 40 100 52 106 58 M132 32 C140 40 140 52 134 58 M106 58 L134 58', { 'stroke-width': 1.6 }),
      gleam(100, 108, 100, 160, 3.5), path('M108 70 L132 70', { 'stroke-width': 1.6 })),
  ));
}

{
  // A pot of yoghurt, opened: its foil lid beside it on the table, a spoon in the pot.
  const POT = 'M72 78 L84 166 C84 172 148 172 148 166 L160 78 Z';
  const LID = 'M146 166 C146 158 168 154 190 154 C212 154 226 158 226 166 C226 174 212 178 190 178 C168 178 146 174 146 166 Z';
  draw('der Joghurt', picture(
    pencil(shadow(116, 42, 174), path(POT, { fill: P.sky }), path(LID, { fill: P.graphite })),
    pen(path(POT), ellipse(116, 78, 46, 11, { fill: 'paper' }), ellipse(116, 78, 40, 8.5, { 'stroke-width': 1.6 }),
      path('M92 80 C100 73 114 75 116 79 C120 85 136 83 140 78', { 'stroke-width': 1.6 }),
      path('M120 80 L150 28 C152 24 158 26 156 30 L128 82 Z', { fill: 'paper' }), path('M82 112 L152 112 M85 134 L149 134', { 'stroke-width': 1.6 }),
      path(LID), path('M226 164 C230 160 234 160 234 164', { 'stroke-width': 1.6 }), path('M160 164 C176 160 204 160 216 164', { 'stroke-width': 1.3 })),
  ));
}

{
  // Strawberry jam in a jar, the cloth cap tied on; one berry beside.
  const JAR = 'M82 86 C78 90 76 96 76 104 L76 162 C76 170 80 174 88 174 L136 174 C144 174 148 170 148 162 L148 104 C148 96 146 90 142 86 Z';
  const JAM = 'M78 102 L78 162 C78 168 82 172 88 172 L136 172 C142 172 146 168 146 162 L146 102 Z';
  const CLOTH = 'M72 74 C70 60 86 50 112 50 C138 50 154 60 152 74 C156 82 150 90 146 92 C140 96 136 90 130 94 C124 98 118 90 112 94 C106 98 100 90 94 94 C88 98 84 90 78 92 C72 90 68 82 72 74 Z';
  const BERRY = 'M180 140 C168 140 162 150 168 162 C172 170 178 174 182 174 C186 174 194 168 196 160 C200 148 192 140 180 140 Z';
  draw('die Marmelade', picture(
    pencil(path(JAM, { fill: P.brick }), path(CLOTH, { fill: P.sky }), path(BERRY, { fill: P.brick }), path('M172 142 L176 134 L182 140 L188 133 L190 142 Z', { fill: P.leaf })),
    pen(path(JAR), path('M78 102 L146 102', { 'stroke-width': 1.8 }), gleam(86, 112, 86, 160, 3), path(CLOTH),
      path('M92 56 L86 90 M112 52 L112 92 M132 56 L138 90 M74 70 C96 66 128 66 150 70', { 'stroke-width': 1.3 }),
      path('M80 86 C100 90 124 90 144 86', { 'stroke-width': 2.2 }), path('M108 89 C100 98 96 104 92 104 M112 89 C116 100 122 104 128 104', { 'stroke-width': 1.6 }),
      path(BERRY), path('M172 142 L176 134 L182 140 L188 133 L190 142 Z'), ticks([[176, 152, 1, 1], [186, 150, 1, 1], [180, 162, 1, 1], [190, 160, 1, 1]], 2)),
  ));
}

{
  // A bar of chocolate, the wrapper and foil torn back, a piece broken off in front.
  const o: Pt = [30, 102]; const a = -12;
  const sq = (i: number, j: number) => lay(d`M${92 + i * 27} ${6 + j * 21} L${114 + i * 27} ${6 + j * 21} L${114 + i * 27} ${23 + j * 21} L${92 + i * 27} ${23 + j * 21} Z`, o, a);
  const SQUARES = [0, 1, 2].flatMap((i) => [0, 1].map((j) => sq(i, j))).join(' ');
  const BAR = lay('M84 0 L176 0 L176 50 L84 50 Z', o, a); const EDGE = lay('M84 50 L176 50 L176 57 L84 57 Z', o, a);
  const FOIL = lay('M64 -3 L76 4 L72 12 L80 20 L74 30 L82 38 L76 46 L84 53 L64 56 Z', o, a);
  const WRAP = lay('M0 -6 L64 -6 L64 59 L0 59 Z', o, a);
  const PIECE = lay('M0 0 L22 0 L22 17 L0 17 Z', [150, 150], 18); const PIECE2 = lay('M0 17 L22 17 L22 22 L0 22 Z', [150, 150], 18);
  draw('die Schokolade', picture(
    pencil(path(BAR + EDGE, { fill: P.brown }), path(FOIL, { fill: P.graphite }), path(WRAP, { fill: P.coral }), path(PIECE + PIECE2, { fill: P.brown })),
    pen(path(BAR), path(EDGE), path(SQUARES, { 'stroke-width': 1.6 }), path(FOIL), path(WRAP), path(lay('M8 6 L56 6 M8 47 L56 47', o, a), { 'stroke-width': 1.6 }),
      path(PIECE), path(PIECE2)),
  ));
}

// ====================================================================================
// Skipped, with the reason (docs/PICTOGRAMS.md, Part II, H7).

skip('DOUBT', 'Food in general: a spread of dishes is read as a meal or as one of the dishes.', 'das Essen');
skip('TEXT', 'A menu is its writing.', 'die Speisekarte');
skip('FACE', 'Tasting good is in the face, and the figures have none.', 'schmecken');
skip('DOUBT', 'A dish is whichever dish is drawn.', 'das Gericht (Essen)');
skip('DOUBT', 'A starter is a small plate of something; nothing says it comes first.', 'die Vorspeise');
skip('DOUBT', 'Coins left on a saucer are read as money.', 'das Trinkgeld');
skip('DOUBT', 'Ordering is a guest speaking and a waiter writing; the picture says waiter.', 'bestellen');
skip('DOUBT', 'A Lokal is drawn as a restaurant or a pub, both their own cards.', 'das Lokal');
skip('TEXT', 'A bill is its writing.', 'die Rechnung');
skip('BLIND', 'Drawn twice, a person at the breakfast table with a cup and then biting a roll; both testers named the meal ("breakfast", the act only as an alternative), so English names the verb and the noun alike and the picture cannot part them.', 'frühstücken');

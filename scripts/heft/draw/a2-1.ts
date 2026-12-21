// A2 01: the four A2 words the pictograms drew (der Berg, der Regenschirm, die Kerze,
// springen), drawn again in the Heft's hand, so that no word shows a pictogram. The rest
// of A2 waits for its own batch.
import { P, path, circle, pen, pencil, picture, ground, shadow, person, layers3, drop } from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

{
  // The mountain: a peak above the meadows, snow on its summit and rock below it, a
  // lower peak behind, two birds for its height.
  const BACK = 'M120 176 L176 64 L232 160 V176 Z';
  const BACK_SNOW = 'M165 86 L176 64 L188.8 86 L182 82 L177 89 L171 82 Z';
  const MAIN = 'M16 176 L62 112 L76 120 L110 30 L134 72 L146 64 L200 176 Z';
  const SNOW = 'M96.4 66 L110 30 L126 58 L120 55 L115 63 L108 56 L102 65 Z';
  const MEADOW = 'M8 176 C30 152 60 146 86 156 C110 146 150 144 176 154 C196 146 220 148 234 156 V176 Z';
  const EDGE = 'M8 176 C30 152 60 146 86 156 C110 146 150 144 176 154 C196 146 220 148 234 156';
  draw('der Berg', picture(
    pencil(path(BACK, { fill: P.graphite })),
    pen(path(BACK), path(BACK_SNOW, { fill: 'paper', 'stroke-width': 2 }), path(MAIN, { fill: 'paper', stroke: 'none' })),
    pencil(path(MAIN, { fill: P.graphite })),
    pen(path(MAIN), path(SNOW, { fill: 'paper', 'stroke-width': 2 }),
      path('M68 136 L80 124 M90 104 L98 94 M124 90 L132 102 M142 118 L152 110 M160 130 L168 124 M84 140 L92 132', { 'stroke-width': 1.3 }),
      path(MEADOW, { fill: 'paper', stroke: 'none' })),
    pencil(path(MEADOW, { fill: P.leaf })),
    pen(path(EDGE, { 'stroke-width': 2 }), path('M40 166 L38 160 M44 166 L45 160 M120 164 L118 158 M124 164 L125 158 M196 166 L194 160 M200 166 L201 160', { 'stroke-width': 1.6 }),
      path('M34 46 C37 42 40 42 42 46 C44 42 47 42 50 46 M56 60 C58 57 60 57 62 60 C64 57 66 57 68 60', { 'stroke-width': 1.6 }), ground(8, 232)),
  ));
}

{
  // The umbrella: open in the rain, the drops falling round it and none under it.
  const CANOPY = 'M44 106 C44 66 78 44 120 44 C162 44 196 66 196 106 C187 96 168 96 158 106 C149 96 130 96 120 106 C111 96 92 96 82 106 C73 96 54 96 44 106 Z';
  const DROPS: [number, number][] = [[52, 14], [86, 8], [154, 8], [188, 16], [26, 52], [214, 56], [22, 104], [216, 110], [36, 146], [204, 150]];
  draw('der Regenschirm', picture(
    pencil(path(CANOPY, { fill: P.coral }), ...DROPS.map(([x, y]) => drop(x, y, 1, { fill: P.sky }))),
    pen(path(CANOPY), path('M120 44 C104 58 88 80 82 106 M120 44 V106 M120 44 C136 58 152 80 158 106', { 'stroke-width': 2 }),
      path('M120 44 V32', { 'stroke-width': 3 }), circle(120, 30, 2.5, { fill: 'paper', 'stroke-width': 2 }),
      path('M120 106 V164 C120 180 98 180 98 166', { 'stroke-width': 4.5 }),
      ...DROPS.map(([x, y]) => drop(x, y, 1, { 'stroke-width': 2 }))),
  ));
}

{
  // The candle: a white candle on its dish, lit, a drop of wax run down its side.
  const DISH = 'M70 164 C70 156 170 156 170 164 C170 172 70 172 70 164 Z';
  const BODY = 'M100 88 V160 C100 166 140 166 140 160 V88 Z';
  const TOP = 'M100 88 C100 82 140 82 140 88 C140 94 100 94 100 88 Z';
  const FLAME = 'M120 80 C110 74 109 60 113 50 C116 44 119 38 120 30 C121 38 124 44 127 50 C131 60 130 74 120 80 Z';
  const CORE = 'M120 77 C115 73 114 66 116 60 C118 56 119 52 120 48 C121 52 122 56 124 60 C126 66 125 73 120 77 Z';
  draw('die Kerze', picture(
    pencil(path(DISH, { fill: P.graphite })),
    pen(path(DISH), path('M86 162 C100 166 140 166 154 162', { 'stroke-width': 1.3 }), path(BODY, { fill: 'paper' }), path(TOP, { fill: 'paper', 'stroke-width': 2 }),
      path('M129 92 C130 100 134 102 134 108 C134 113 128 113 128 108 C128 102 127 98 127 93', { fill: 'paper', 'stroke-width': 2 }),
      path('M106 104 V146', { 'stroke-width': 1.3 }), path('M120 88 V79', { 'stroke-width': 2 })),
    pencil(path(FLAME, { fill: P.ochre }), path(CORE, { fill: P.coral })),
    pen(path(FLAME), path(CORE, { 'stroke-width': 1.6 }),
      path('M98 58 L90 55 M100 42 L93 35 M142 58 L150 55 M140 42 L147 35 M120 22 V14', { 'stroke-width': 1.8 })),
  ));
}

{
  // Jumping: a star jump seen from the front, arms and legs flung out, both feet off
  // the ground over the shadow left below.
  const f = person(120, { skin: P.skin4, hair: 'curly', top: P.sky, trousers: P.sky, shorts: true },
    { left: [[95, 28], [81, 12]], right: [[145, 28], [159, 12]], leftLeg: [[108, 118], [96, 144]], rightLeg: [[132, 118], [144, 144]], dy: -20, sleeves: 'short' });
  draw('springen', picture(
    pencil(shadow(120, 34)),
    ...layers3(f, { front: `${path('M94 156 V166 M146 156 V166', { 'stroke-width': 1.8 })}${ground(48, 192)}` }),
  ));
}

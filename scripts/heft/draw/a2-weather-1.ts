// A2 weather 01: weather, sky and landscape. Each picture has one clear subject with room
// round it. The cloud is alone, the overcast sky hides the sun behind several. The beach
// is sand with a parasol, the Strandkorb is the chair, the coast is cliffs and a light.
// The hill is green and low; the summit is a top with its cross, seen from close by.
import {
  P, d, path, circle, rect, pen, pencil, picture, ground, shadow, person, drop,
  circlePath, roundRect, mapPath, turn, hand, scaled, smaller, at,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

/** A cloud, its flat base at y, from x0 to x1 (the A1 weather's shape). */
const cloud = (x0: number, x1: number, y: number) => {
  const k = (x1 - x0) / 140;
  const X = (u: number) => x0 + u * k; const Y = (u: number) => y - u * k;
  return d`M${X(10)} ${y} C${X(-4)} ${y} ${X(-6)} ${Y(26)} ${X(12)} ${Y(30)} C${X(10)} ${Y(50)} ${X(36)} ${Y(58)} ${X(50)} ${Y(46)} C${X(56)} ${Y(70)} ${X(92)} ${Y(72)} ${X(98)} ${Y(48)} C${X(116)} ${Y(56)} ${X(134)} ${Y(40)} ${X(128)} ${Y(24)} C${X(146)} ${Y(20)} ${X(146)} ${y} ${X(130)} ${y} Z`;
};
const mask = (dd: string) => path(dd, { fill: 'paper', stroke: 'none' });
/** A little bird far off. */
const bird = (x: number, y: number) => d`M${x} ${y} C${x + 3} ${y - 4} ${x + 6} ${y - 4} ${x + 8} ${y} C${x + 10} ${y - 4} ${x + 13} ${y - 4} ${x + 16} ${y}`;
/** The frame of a view. */
const FRAME = 'M14 30 C14 22 20 16 28 16 H212 C220 16 226 22 226 30 V170 C226 178 220 184 212 184 H28 C20 184 14 178 14 170 Z';

{
  // The cloud: one big cloud alone, its underside shaded blue.
  const C = cloud(30, 210, 148);
  draw('die Wolke', picture(
    pencil(path(C, { fill: P.sky })),
    pen(path(C), path('M112 74 C118 65 130 62 140 68 M62 98 C65 92 71 89 78 90', { 'stroke-width': 2 }),
      path('M54 138 H104 M118 138 H150', { 'stroke-width': 1.4 })),
  ));
}

{
  // Overcast: the sun almost gone behind three grey clouds.
  const BACK = cloud(20, 124, 98); const MID = cloud(100, 222, 126); const FRONT = cloud(24, 178, 172);
  draw('bewölkt', picture(
    pencil(circle(146, 58, 32, { fill: P.ochre })),
    pen(circle(146, 58, 32), path('M146 17 V8 M178 28 L186 20 M188 58 H200 M114 28 L107 21', { 'stroke-width': 3.4 }),
      mask(BACK), mask(MID)),
    pencil(path(BACK, { fill: P.graphite }), path(MID, { fill: P.graphite })),
    pen(path(BACK), path(MID), mask(FRONT)),
    pencil(path(FRONT, { fill: P.graphite })),
    pen(path(FRONT)),
  ));
}

{
  // Fog: firs standing in it, cut through by soft pale banks that have no hard edge, so
  // that trunk and branches come and go.
  const fir = (x: number, top: number, w: number) => d`M${x} ${top} L${x + w * 0.55} ${top + 34} H${x + w * 0.28} L${x + w * 0.8} ${top + 68} H${x + w * 0.5} L${x + w} ${top + 108} H${x - w} L${x - w * 0.5} ${top + 68} H${x - w * 0.8} L${x - w * 0.28} ${top + 34} H${x - w * 0.55} Z`;
  const FIRS = [fir(64, 32, 32), fir(128, 56, 24), fir(182, 18, 34)].join(' ');
  const TRUNKS = 'M64 140 V172 M128 164 V174 M182 126 V172';
  const bank = (x0: number, x1: number, y: number) =>
    d`M${x0} ${y} C${x0 + 26} ${y - 12} ${x0 + 52} ${y + 2} ${(x0 + x1) / 2} ${y - 4} C${x1 - 46} ${y - 12} ${x1 - 20} ${y} ${x1} ${y - 4}`;
  const under = (x0: number, x1: number, y: number) => bank(x0, x1, y)
    + d` C${x1 + 12} ${y - 2} ${x1 + 12} ${y + 12} ${x1} ${y + 14} C${x1 - 30} ${y + 8} ${x1 - 60} ${y + 20} ${(x0 + x1) / 2} ${y + 14} C${x0 + 54} ${y + 8} ${x0 + 26} ${y + 20} ${x0} ${y + 14} C${x0 - 10} ${y + 12} ${x0 - 10} ${y + 2} ${x0} ${y} Z`;
  const B: [number, number, number][] = [[20, 192, 94], [48, 220, 126], [18, 200, 156]];
  draw('der Nebel', picture(
    pencil(path(FIRS, { fill: P.leaf })),
    pen(path(FIRS), path(TRUNKS, { 'stroke-width': 4 }), mask(B.map((b) => under(...b)).join(' '))),
    pencil(path(B.map(([x0, x1, y]) => bank(x0 + 8, x1 - 8, y + 7)).join(' '), { fill: 'none', stroke: P.graphite, 'stroke-width': 10 })),
    pen(path(B.map((b) => bank(...b)).join(' '), { 'stroke-width': 2.2 }),
      path('M26 108 C50 102 70 112 96 107 M146 140 C170 134 192 144 214 138 M30 170 C54 164 76 174 104 169', { 'stroke-width': 1.5 }),
      path('M14 48 H38 M22 60 H50 M100 32 H132 M108 44 H126 M206 176 H226 M14 186 H60 M120 186 H190', { 'stroke-width': 1.8 })),
  ));
}

{
  // The thunderstorm: a heavy cloud, the lightning out of it, rain on both sides.
  const C = cloud(36, 204, 96);
  const BOLT = 'M118 86 H152 L130 122 H150 L98 184 L112 138 H92 Z';
  const DROPS: [number, number][] = [[52, 106], [76, 126], [48, 144], [70, 164], [182, 106], [164, 132], [192, 144], [166, 164]];
  draw('das Gewitter', picture(
    pencil(path(C, { fill: P.graphite }), ...DROPS.map(([x, y]) => drop(x, y, 1.2, { fill: P.sky }))),
    pen(path(C), path('M58 68 C62 62 70 60 76 63 M110 47 C116 40 128 39 134 45', { 'stroke-width': 1.6 }),
      ...DROPS.map(([x, y]) => drop(x, y, 1.2, { 'stroke-width': 2 })), mask(BOLT)),
    pencil(path(BOLT, { fill: P.ochre })),
    pen(path(BOLT, { 'stroke-width': 3 })),
  ));
}

{
  // The storm: a tree bent hard over, an umbrella blown inside out and torn away, leaves
  // and gusts flying.
  const TRUNK = 'M40 176 C46 140 56 110 84 88 C92 82 100 78 110 76 L112 86 C100 90 86 98 78 112 C68 130 64 152 66 176 Z';
  const CROWN = 'M92 90 C80 80 82 60 98 54 C98 38 120 28 134 38 C148 30 166 40 166 52 C184 50 200 62 196 74 C210 76 222 86 214 94 C204 90 196 92 190 98 C182 90 170 92 164 100 C154 92 140 92 134 102 C122 96 104 98 92 90 Z';
  // Inside out: a cup open upwards, its ribs showing, on a crooked stick.
  const CUP = 'M128 116 C136 140 152 150 170 148 C190 146 204 130 208 106 C196 116 188 116 182 108 C176 122 164 124 158 114 C150 126 138 126 128 116 Z';
  const lf = (x: number, y: number, a: number) => mapPath(d`M${x - 8} ${y} C${x - 3} ${y - 7} ${x + 4} ${y - 6} ${x + 8} ${y} C${x + 3} ${y + 6} ${x - 3} ${y + 6} ${x - 8} ${y} Z`, turn([x, y], a));
  const LEAVES = [lf(214, 40, 20), lf(218, 134, -30), lf(108, 130, 15)].join(' ');
  draw('der Sturm', picture(
    pencil(path(TRUNK, { fill: P.brown }), path(LEAVES, { fill: P.leaf })),
    pen(path(TRUNK), path(CROWN, { fill: 'paper' }), path(LEAVES, { 'stroke-width': 1.8 })),
    pencil(path(CROWN, { fill: P.leaf })),
    pen(path(CROWN)),
    pencil(path(CUP, { fill: P.coral })),
    pen(path(CUP), path('M168 147 C158 138 150 126 148 120 M169 147 C170 136 170 126 170 117 M170 147 C182 138 190 122 192 114', { 'stroke-width': 1.8 }),
      path('M169 148 L160 172 C157 180 146 176 150 168', { 'stroke-width': 4 }),
      path('M14 46 H62 C74 46 78 34 68 30 M16 68 H54 M10 90 H36 M92 152 H120 M86 166 H134', { 'stroke-width': 3 }),
      ground(16, 120)),
  ));
}

{
  // Hail: balls of ice shot from the cloud, bouncing off the ground.
  const C = cloud(42, 198, 86);
  const STONES: [number, number, number][] = [[62, 110, 8], [116, 102, 7], [168, 116, 8], [94, 140, 8], [144, 138, 7], [44, 166, 9], [112, 168, 9], [190, 165, 9], [154, 170, 6], [78, 170, 6]];
  draw('der Hagel', picture(
    pencil(path(C, { fill: P.graphite }), ...STONES.map(([x, y, r]) => circle(x, y, r, { fill: P.sky }))),
    pen(path(C), ...STONES.map(([x, y, r]) => circle(x, y, r, { 'stroke-width': 2.4 })),
      path('M66 92 L63 99 M118 91 L117 92 M163 92 L167 103 M100 114 L96 127 M137 116 L142 127', { 'stroke-width': 2.2 }),
      path('M28 152 C32 144 38 144 40 152 M58 156 C62 146 70 146 74 156 M96 154 C100 144 106 146 108 154 M172 152 C176 142 184 142 186 151 M204 156 C208 148 214 150 216 158', { 'stroke-width': 1.6 }),
      ground(16, 224)),
  ));
}

{
  // The rainbow: three broad bands from cloud to cloud.
  const band = (r0: number, r1: number) => {
    const k = 0.5523; const cy = 156;
    return d`M${120 - r0} ${cy} C${120 - r0} ${cy - r0 * k} ${120 - r0 * k} ${cy - r0} 120 ${cy - r0} C${120 + r0 * k} ${cy - r0} ${120 + r0} ${cy - r0 * k} ${120 + r0} ${cy} H${120 + r1} C${120 + r1} ${cy - r1 * k} ${120 + r1 * k} ${cy - r1} 120 ${cy - r1} C${120 - r1 * k} ${cy - r1} ${120 - r1} ${cy - r1 * k} ${120 - r1} ${cy} Z`;
  };
  const LEFT = cloud(8, 90, 172); const RIGHT = cloud(150, 232, 172);
  draw('der Regenbogen', picture(
    pencil(path(band(104, 87), { fill: P.coral }), path(band(87, 70), { fill: P.ochre }), path(band(70, 53), { fill: P.sky })),
    pen(path(band(104, 87)), path(band(87, 70)), path(band(70, 53)), path(`${LEFT} ${RIGHT}`, { fill: 'paper' })),
  ));
}

{
  // The thermometer: the outdoor one on its wooden board, the red column up to a warm day.
  const BOARD = roundRect(78, 12, 84, 176, 24);
  const GLASS = 'M108 40 C108 24 132 24 132 40 V128 C142 134 146 144 144 154 C142 168 132 176 120 176 C108 176 98 168 96 154 C94 144 98 134 108 128 Z';
  const RED = 'M115 72 H125 V136 C133 139 137 145 137 153 C137 163 130 169 120 169 C110 169 103 163 103 153 C103 145 107 139 115 136 Z';
  draw('das Thermometer', picture(
    pencil(path(BOARD, { fill: P.camel })),
    pen(path(BOARD), path(GLASS, { fill: 'paper' })),
    pencil(path(RED, { fill: P.brick })),
    pen(path(GLASS), path(RED, { 'stroke-width': 1.8 }),
      path('M138 46 H152 M138 60 H146 M138 74 H152 M138 88 H146 M138 102 H152 M138 116 H146 M102 46 H90 M102 60 H95 M102 74 H90 M102 88 H95 M102 102 H90 M102 116 H95', { 'stroke-width': 2 }),
      circle(120, 19, 3, { 'stroke-width': 2 })),
  ));
}

{
  // The snowman: three balls, an old pot of a hat, a striped scarf, a carrot and a broom.
  const BASE = circlePath(116, 141, 37);
  const BODY = circlePath(116, 92, 27);
  const HEAD = circlePath(116, 53, 20);
  const HAT = 'M101 36 L104 12 H130 L132 36 Z';
  const SCARF = 'M97 67 C108 76 126 76 136 67 L139 76 C132 80 128 82 124 82 L132 108 L119 111 L113 83 C106 83 99 80 94 76 Z';
  const NOSE = 'M118 50 L148 57 L118 60 Z';
  const BROOM = 'M176 66 L194 44 C200 46 208 52 210 58 L188 78 Z';
  draw('der Schneemann', picture(
    pen(path('M92 92 L60 74 L46 62 M60 74 L46 78 M140 94 L170 88', { 'stroke-width': 3.6 }),
      path(BASE, { fill: 'paper' }), path(BODY, { fill: 'paper' }), path(HEAD, { fill: 'paper' })),
    pencil(path('M84 150 C90 170 110 178 130 172 C112 172 94 166 84 150 Z M94 100 C100 114 114 118 126 116 C112 112 100 108 94 100 Z', { fill: P.sky }),
      path(SCARF, { fill: P.coral }), path(NOSE, { fill: P.coral }), path(HAT, { fill: P.brown }), path(BROOM, { fill: P.brown })),
    pen(path(SCARF, { fill: 'none' }), path('M122 96 L130 94 M124 103 L131 101', { 'stroke-width': 1.6 }), path(NOSE),
      path(HAT), path('M93 36 H141', { 'stroke-width': 4.5 }),
      circle(116, 126, 3.5), circle(116, 142, 3.5), circle(116, 158, 3.5),
      path('M164 174 L184 72', { 'stroke-width': 4 }), path(BROOM), path('M184 66 L198 54 M188 72 L204 58', { 'stroke-width': 1.5 }),
      ground(46, 196)),
  ));
}

{
  // Sunset: half a big sun sinking into the water, the evening sky coral, its path of
  // light on the waves.
  const SKY = 'M14 30 C14 22 20 16 28 16 H212 C220 16 226 22 226 30 V118 H14 Z';
  const SEA = 'M14 118 H226 V170 C226 178 220 184 212 184 H28 C20 184 14 178 14 170 Z';
  const SUN = 'M74 118 C74 93 94 72 120 72 C146 72 166 93 166 118 Z';
  draw('der Sonnenuntergang', picture(
    pencil(path(SKY, { fill: P.coral }), path(SEA, { fill: P.sky })),
    pen(mask(SUN)),
    pencil(path(SUN, { fill: P.ochre })),
    pen(path(FRAME), path('M14 118 H226'), path(SUN),
      path('M120 60 V46 M84 72 L74 61 M156 72 L166 61 M64 96 L50 91 M176 96 L190 91', { 'stroke-width': 3 }),
      path(`${bird(36, 46)} ${bird(62, 34)}`, { 'stroke-width': 2 })),
    pencil(path('M88 128 H152 M98 144 H142 M108 160 H132 M115 174 H125', { fill: 'none', stroke: P.ochre, 'stroke-width': 7 })),
    pen(path('M86 128 H150 M98 144 H140 M108 160 H130 M32 138 H58 M178 134 H204 M42 164 H70 M164 160 H196', { 'stroke-width': 2 })),
  ));
}

{
  // The shadow: someone in a low sun before a wall, and their big dark copy on it,
  // waving back.
  const who = { skin: P.skin2, hair: 'short' as const, hairPencil: P.brown, top: P.brown };
  const fp = person(58, who, { right: [[82, 66], [88, 44]], leftLeg: [[50, 138], [48, 167]], rightLeg: [[66, 138], [68, 167]] });
  // One outline round the whole figure, then the same outline thrown larger on the wall.
  const SHAPE = 'M44 173 L47 110 L45 80 L37 110 C34 115 26 112 28 107 L38 70 C40 64 46 61 53 60 C40 54 42 30 58 30 C74 30 76 54 63 60 L72 62 L80 60 L82 42 C82 34 94 34 94 42 L93 64 C91 70 84 74 72 76 L70 110 L72 173 L62 173 L58 118 L54 173 Z';
  const SHADOW = mapPath(SHAPE, ([x, y]) => [146 + (x - 58) * 1.3, 172 - (173 - y) * 1.14]);
  const FLOOR = 'M46 174 L127 170 H170 L164 180 L62 182 Z';
  draw('der Schatten', picture(
    pencil(path(SHADOW, { fill: P.graphite }), path(FLOOR, { fill: P.graphite })),
    pen(path('M10 172 H42 M76 172 H128 M168 172 H230', { 'stroke-width': 1.8 }), fp.back),
    pencil(fp.fill),
    pen(fp.front, circle(24, 34, 11), path('M24 18 V11 M24 50 V57 M8 34 H5 M40 34 H47 M13 23 L8 18 M35 23 L40 18 M13 45 L8 50', { 'stroke-width': 2.4 })),
  ));
}

{
  // The Earth: the globe out among the stars, its green lands and the little moon.
  const GLOBE = circlePath(116, 104, 74);
  const LAND = 'M66 68 C76 52 98 46 112 52 C120 58 108 66 112 72 C122 74 132 80 126 90 C116 96 108 88 100 94 C96 102 106 108 98 114 C86 116 88 100 78 98 C68 96 58 82 66 68 Z'
    + ' M118 112 C130 106 144 112 144 122 C156 126 152 138 140 144 C136 152 134 166 124 164 C118 156 124 146 116 138 C110 130 110 118 118 112 Z'
    + ' M144 52 C156 50 172 62 180 76 C184 88 178 96 172 90 C166 90 164 100 156 94 C150 86 160 80 150 74 C140 68 134 56 144 52 Z';
  draw('die Erde', picture(
    pencil(path(GLOBE, { fill: P.sky })),
    pen(path(LAND, { fill: 'paper', stroke: 'none' })),
    pencil(path(LAND, { fill: P.leaf })),
    pen(path(LAND, { 'stroke-width': 2 }), path(GLOBE), circle(210, 38, 14, { fill: 'paper' }), circle(206, 35, 3.5, { 'stroke-width': 1.6 }), circle(214, 44, 2.5, { 'stroke-width': 1.5 }),
      path('M30 34 V46 M24 40 H36 M212 162 V172 M207 167 H217 M28 160 V168 M24 164 H32 M160 14 V22 M156 18 H164', { 'stroke-width': 2 })),
  ));
}

{
  // The island: one palm on a mound of sand, the sea all the way round it.
  const SEA = 'M16 146 C16 126 62 114 120 114 C178 114 224 126 224 146 C224 170 178 188 120 188 C62 188 16 170 16 146 Z';
  const SAND = 'M40 150 C52 122 84 108 122 108 C162 108 192 124 204 150 C172 166 72 166 40 150 Z';
  const TRUNK = 'M108 128 C112 100 118 76 132 56 L142 62 C130 82 124 104 122 128 Z';
  const FRONDS = 'M137 58 C124 34 96 32 80 52 C100 48 118 52 137 58 Z M137 58 C114 56 96 72 94 92 C108 76 122 68 137 58 Z M137 58 C136 32 156 16 180 22 C162 30 150 42 137 58 Z M137 58 C158 40 188 44 200 66 C180 56 160 54 137 58 Z M137 58 C160 62 174 76 176 96 C164 80 152 70 137 58 Z';
  draw('die Insel', picture(
    pencil(path(SEA, { fill: P.sky })),
    pen(path('M26 138 C32 134 38 134 44 138 M200 136 C206 132 212 132 218 138 M34 168 C40 164 46 164 52 168 M100 180 C106 176 112 176 118 180 C124 176 130 176 136 180 M184 172 C190 168 196 168 202 172', { 'stroke-width': 2 }),
      mask(SAND)),
    pencil(path(SAND, { fill: P.camel })),
    pen(path(SAND), path('M36 154 C70 174 176 174 208 154', { 'stroke-width': 1.6 }), path(TRUNK, { fill: 'paper' })),
    pencil(path(TRUNK, { fill: P.camel }), path(FRONDS, { fill: P.leaf })),
    pen(path(TRUNK), path('M112 112 L123 114 M115 96 L126 99 M121 80 L131 85', { 'stroke-width': 1.6 }), path(FRONDS),
      circle(132, 66, 5, { fill: 'paper' }), circle(143, 68, 5, { fill: 'paper' })),
  ));
}

{
  // The beach: the flat sand running into the surf, a striped parasol stuck in it, a
  // towel spread out and a ball.
  const SEA = 'M10 62 H230 V108 C206 116 190 100 164 108 C138 116 122 100 96 108 C70 116 46 102 10 110 Z';
  const SAND = 'M10 110 C46 102 70 116 96 108 C122 100 138 116 164 108 C190 100 206 116 230 108 V188 H10 Z';
  const DOME = 'M30 86 C34 48 66 30 98 34 C128 38 150 62 150 94 C140 86 128 86 120 90 C112 80 100 78 90 81 C82 72 68 72 60 78 C52 74 38 78 30 86 Z';
  const MID = 'M97 34 C80 44 66 60 60 78 C68 72 82 72 90 81 C90 62 92 46 97 34 Z';
  const RIGHT = 'M97 34 C112 48 120 68 120 90 C128 86 140 86 150 94 C148 60 126 38 97 34 Z';
  const TOWEL = 'M130 148 L206 142 L220 174 L140 180 Z';
  draw('der Strand', picture(
    pencil(path(SEA, { fill: P.sky }), path(SAND, { fill: P.camel })),
    pen(path('M10 62 H230'), path('M10 110 C46 102 70 116 96 108 C122 100 138 116 164 108 C190 100 206 116 230 108'),
      path('M160 80 C166 76 172 76 178 80 C184 76 190 76 196 80 M186 94 C192 90 198 90 204 94 M18 98 C24 94 30 94 36 98', { 'stroke-width': 2 }),
      path('M94 64 L76 170', { 'stroke-width': 4 }), mask(DOME), mask(TOWEL)),
    pencil(path(MID, { fill: P.coral }), path(RIGHT, { fill: P.coral }), path(TOWEL, { fill: P.coral })),
    pen(path(DOME), path(MID), path(RIGHT, { 'stroke-width': 2 }), path('M96 34 L97 26', { 'stroke-width': 3 }),
      path(TOWEL), path('M146 149 L156 178 M188 144 L202 175', { 'stroke-width': 1.6 }),
      circle(202, 130, 12, { fill: 'paper' }), path('M202 118 C192 124 192 136 202 142 M202 118 C212 124 212 136 202 142', { 'stroke-width': 1.6 }),
      path('M42 166 L45 157 L49 165 L58 165 L51 171 L54 180 L45 175 L37 181 L40 171 L33 166 Z', { 'stroke-width': 1.8 })),
  ));
}

{
  // The Strandkorb: the wicker beach chair of the German coast, hooded, striped inside,
  // its two footrests pulled out.
  const BODY = 'M50 162 L46 68 C46 32 70 18 120 18 C170 18 194 32 194 68 L190 162 Z';
  const INSIDE = 'M66 138 V74 C66 56 84 48 120 48 C156 48 174 56 174 74 V138 Z';
  const AWNING = 'M58 58 C62 30 90 24 120 24 C150 24 178 30 182 58 L190 80 C178 90 166 72 154 80 C143 90 131 72 120 80 C109 90 97 72 86 80 C74 90 62 72 50 80 Z';
  const STRIPES = 'M78 76 H92 V138 H78 Z M113 76 H127 V138 H113 Z M148 76 H162 V138 H148 Z';
  const SEAT = 'M62 126 H178 V146 H62 Z';
  const FEET = 'M68 146 L58 172 H108 L112 146 Z M128 146 L132 172 H182 L172 146 Z';
  draw('der Strandkorb', picture(
    pencil(path(BODY, { fill: P.camel })),
    pen(path(BODY), path(INSIDE, { fill: 'paper' })),
    pencil(path(STRIPES, { fill: P.coral }), path(AWNING, { fill: P.coral })),
    pen(path(INSIDE), mask(AWNING), mask(SEAT), mask(FEET)),
    pencil(path(AWNING, { fill: P.coral }), path(SEAT, { fill: P.sky }), path(FEET, { fill: P.camel })),
    pen(path(AWNING), path('M86 80 C86 56 94 34 104 25 M120 80 V24 M154 80 C154 56 146 34 136 25', { 'stroke-width': 1.6 }),
      path(SEAT), path(FEET), path('M66 154 H107 M62 162 H106 M133 154 H175 M134 162 H178', { 'stroke-width': 1.5 }),
      path('M50 96 L66 92 M50 116 L66 112 M50 140 L62 136 M190 96 L174 92 M190 116 L174 112 M190 140 L178 136', { 'stroke-width': 1.6 }),
      path('M54 162 V176 M186 162 V176', { 'stroke-width': 4 }), ground(26, 214)),
  ));
}

{
  // The coast: the line where land meets sea, winding from the front away to the horizon.
  // Green land with its sand edge on the left, waves on the right, one headland with a
  // tiny lighthouse far off.
  // The shore: from the horizon at the far left, out round the headland, in to a bay,
  // out again and down to the front.
  const SHORE = 'M 86 66 C 108 68 156 66 162 74 C 166 82 108 80 100 92 C 92 106 166 108 170 124 C 174 140 112 146 112 160 C 112 172 132 178 138 184';
  const LAND = 'M 14 66 H 86 C 108 68 156 66 162 74 C 166 82 108 80 100 92 C 92 106 166 108 170 124 C 174 140 112 146 112 160 C 112 172 132 178 138 184 H 28 C 20 184 14 178 14 170 Z';
  const INNER = 'M 68 66 C 94 72 136 70 140 75 C 134 78 92 78 78 90 C 62 106 140 112 142 123 C 142 134 82 142 82 160 C 82 170 94 178 100 184';
  const GREEN = 'M 14 66 H 68 C 94 72 136 70 140 75 C 134 78 92 78 78 90 C 62 106 140 112 142 123 C 142 134 82 142 82 160 C 82 170 94 178 100 184 H 28 C 20 184 14 178 14 170 Z';
  const SEA = 'M 86 66 H 226 V 170 C 226 178 220 184 212 184 H 138 C 132 178 112 172 112 160 C 112 146 174 140 170 124 C 166 108 92 106 100 92 C 108 80 166 82 162 74 C 156 66 108 68 86 66 Z';
  draw('die Küste', picture(
    pencil(path(SEA, { fill: P.sky }), path(LAND, { fill: P.camel }), path(GREEN, { fill: P.leaf })),
    pen(path('M14 66 H226'), path(SHORE, { 'stroke-width': 3.4 }), path(INNER, { 'stroke-width': 1.6 }),
      // surf along the shore, then open water
      path('M 174 72 C 177 76 177 80 173 83 M 110 95 C 114 99 122 101 130 103 M 180 117 C 184 123 182 130 177 135 M 124 159 C 124 166 132 172 142 176', { 'stroke-width': 2 }),
      path('M 194 90 C 198 86 204 86 208 90 C 212 86 218 86 222 90 M 190 140 C 194 136 200 136 204 140 C 208 136 214 136 218 140 M 164 164 C 168 160 174 160 178 164 C 182 160 188 160 192 164 M 204 112 C 208 108 214 108 218 112 M 142 98 C 146 95 150 95 154 98', { 'stroke-width': 2.2 }),
      path('M26 116 L24 109 M30 116 L32 110 M40 150 L38 143 M44 150 L46 144 M24 170 L22 163 M28 170 L30 164 M44 84 L43 79 M48 84 L49 80', { 'stroke-width': 1.6 }),
      // the lighthouse on the far headland
      path('M 142 70 L 144 46 H 152 L 154 70 Z', { fill: 'paper', 'stroke-width': 2 }), path('M 143 46 C 143 39 153 39 153 46 Z M 148 40 V 36 M 157 46 L 165 43 M 157 52 L 165 54 M 139 46 L 131 43', { fill: 'paper', 'stroke-width': 1.8 })),
    pencil(path('M 143.5 54 H 152.5 L 153 62 H 143 Z', { fill: P.camel })),
    pen(path('M 143.5 54 H 152.5 M 143 62 H 153', { 'stroke-width': 1.4 }), path(FRAME), path(`${bird(174, 40)} ${bird(198, 50)} ${bird(36, 36)}`, { 'stroke-width': 1.8 })),
  ));
}

{
  // Dunes: soft heaps of sand one behind another, marram grass bowing on their crests,
  // a sand fence, a strip of sea beyond.
  const SEA = 'M10 80 H230 V112 H10 Z';
  const BACK = 'M80 140 C118 118 140 60 180 58 C204 58 214 84 230 94 V176 H80 Z';
  const FRONT = 'M10 176 V128 C34 114 52 80 82 82 C112 84 124 128 154 142 C174 150 202 136 230 146 V176 Z';
  const blade = (x: number, y: number, dx: number, dy: number) => d`M${x - 3} ${y} C${x - 2} ${y - dy * 0.7} ${x + dx * 0.5} ${y - dy * 1.1} ${x + dx} ${y - dy} C${x + dx * 0.55} ${y - dy * 0.8} ${x + 3} ${y - dy * 0.5} ${x + 3} ${y} Z`;
  const tuft = (x: number, y: number) => [blade(x - 4, y, -20, 22), blade(x, y, -8, 36), blade(x + 3, y, 10, 40), blade(x + 7, y, 24, 24)].join(' ');
  const GRASS = [tuft(72, 90), tuft(184, 66), tuft(38, 122)].join(' ');
  draw('die Düne', picture(
    pencil(path(SEA, { fill: P.sky })),
    pen(path('M10 80 H230'), path('M24 94 C30 90 36 90 42 94 M112 98 C118 94 124 94 130 98 M36 108 C42 104 48 104 54 108', { 'stroke-width': 1.8 }), mask(BACK)),
    pencil(path(BACK, { fill: P.camel })),
    pen(path('M80 140 C118 118 140 60 180 58 C204 58 214 84 230 94'), mask(FRONT)),
    pencil(path(FRONT, { fill: P.camel })),
    pen(path('M10 128 C34 114 52 80 82 82 C112 84 124 128 154 142 C174 150 202 136 230 146'),
      path('M82 82 C74 106 98 128 92 154 M180 58 C172 80 192 96 186 124', { 'stroke-width': 1.6 }),
      path('M134 164 L136 144 M150 168 L152 150 M166 166 L167 146 M182 168 L185 148 M198 165 L199 147 M214 167 L218 149', { 'stroke-width': 3 }),
      path('M135 152 C160 160 190 150 217 156', { 'stroke-width': 1.5 }),
      path('M24 158 C44 152 62 160 80 156', { 'stroke-width': 1.3 }), ground(10, 230), mask(GRASS)),
    pencil(path(GRASS, { fill: P.leaf })),
    pen(path(GRASS, { 'stroke-width': 1.6 })),
  ));
}

{
  // The hill: one low round green rise, a path winding up it to a tree on top.
  const HILL = 'M12 176 C48 172 62 84 122 84 C182 84 192 172 228 176 Z';
  const PATH = 'M84 176 C96 154 154 152 140 130 C130 118 106 112 118 86 L126 86 C118 110 144 114 156 128 C174 154 118 160 116 176 Z';
  const CROWN = 'M106 56 C92 54 90 36 104 32 C104 18 126 12 134 24 C150 22 158 40 146 48 C148 60 132 66 124 58 C118 64 108 62 106 56 Z';
  draw('der Hügel', picture(
    pencil(path(HILL, { fill: P.leaf })),
    pen(path(HILL), path(PATH, { fill: 'paper', stroke: 'none' })),
    pencil(path(PATH, { fill: P.camel })),
    pen(path(PATH, { 'stroke-width': 1.8 }), path('M119 90 V56 H129 V90 Z', { fill: 'paper', 'stroke-width': 2.2 }), path(CROWN, { fill: 'paper' })),
    pencil(path(CROWN, { fill: P.leaf }), path('M119 62 H129 V86 H119 Z', { fill: P.brown })),
    pen(path(CROWN), path('M52 150 L50 143 M56 150 L58 144 M184 142 L182 135 M188 142 L190 136 M78 118 L77 112 M82 118 L84 112', { 'stroke-width': 1.6 }),
      path(`${bird(182, 52)} ${bird(38, 70)}`, { 'stroke-width': 1.8 }), ground(8, 232)),
  ));
}

{
  // The summit: the very top of a rock, the cross that German-speaking peaks carry, and a
  // climber who has arrived, arms up. The clouds are below.
  const ROCK = 'M26 188 L54 158 L60 134 L96 128 L112 126 L164 128 L178 154 L190 158 L216 188 Z';
  const who = { skin: P.skin3, hair: 'curly' as const, hairPencil: P.brown, top: P.coral };
  const fp = smaller(0.76, 136, person(136, who, { left: [[110, 66], [100, 44]], right: [[162, 66], [172, 44]], hands: { left: true, right: true }, leftLeg: [[124, 138], [118, 167]], rightLeg: [[148, 138], [154, 167]] }));
  const up = (s: string) => `<g>${at(0, -49, s)}</g>`;
  const SEA = `${cloud(14, 90, 184)} ${cloud(152, 222, 180)}`;
  draw('der Gipfel', picture(
    pencil(path(ROCK, { fill: P.brown })),
    pen(path(ROCK), path('M112 126 L120 150 L108 176 M164 128 L152 150 L166 172 M72 164 L80 180', { 'stroke-width': 1.6 }),
      path('M78 129 V40 M58 62 H98', { 'stroke-width': 5.5 })),
    up(pen(fp.back)),
    up(pencil(fp.fill)),
    up(pen(fp.front)),
    pen(path(SEA, { fill: 'paper' }), path(`${bird(188, 60)} ${bird(24, 100)}`, { 'stroke-width': 1.8 })),
  ));
}

{
  // The valley: two wooded slopes falling to the middle, a river and a village with its
  // church down between them.
  const FAR = 'M58 112 L100 66 L122 86 L146 58 L188 112 Z';
  const LEFT = 'M14 40 C40 46 60 90 80 112 C92 128 100 134 108 136 L86 184 H28 C20 184 14 178 14 170 Z';
  const RIGHT = 'M226 34 C200 46 182 92 162 114 C150 128 140 134 132 136 L156 184 H212 C220 184 226 178 226 170 Z';
  const FLOOR = 'M76 114 C92 134 100 136 108 136 H132 C140 134 150 128 166 112 L170 184 H72 Z';
  const RIVER = 'M112 136 C110 148 134 154 122 164 C110 172 100 176 102 184 H140 C132 176 146 168 144 160 C142 150 118 148 120 136 Z';
  const fir = (x: number, y: number) => d`M${x} ${y - 16} L${x + 8} ${y} H${x - 8} Z`;
  const FIRS = [fir(36, 92), fir(52, 120), fir(34, 136), fir(204, 92), fir(188, 122), fir(208, 136)].join(' ');
  const house = (x: number, y: number) => d`M${x} ${y} V${y - 14} L${x + 11} ${y - 24} L${x + 22} ${y - 14} V${y} Z`;
  const roof = (x: number, y: number) => d`M${x} ${y - 14} L${x + 11} ${y - 24} L${x + 22} ${y - 14} Z`;
  draw('das Tal', picture(
    pen(path(FAR), mask(FLOOR), mask(LEFT), mask(RIGHT)),
    pencil(path(LEFT, { fill: P.leaf }), path(RIGHT, { fill: P.leaf }), path(RIVER, { fill: P.sky })),
    pen(path(LEFT), path(RIGHT), path(RIVER, { 'stroke-width': 2 }), path(FIRS, { 'stroke-width': 2 }),
      path(`${house(76, 160)} ${house(146, 162)} ${house(160, 148)}`, { fill: 'paper', 'stroke-width': 2.2 }),
      path('M98 148 V122 L104 108 L110 122 V148 Z M104 108 V100 M100 104 H108', { fill: 'paper', 'stroke-width': 2.2 })),
    pencil(path(`${roof(76, 160)} ${roof(146, 162)} ${roof(160, 148)} M98 122 L104 108 L110 122 Z`, { fill: P.brick })),
    pen(path(FRAME), circle(190, 34, 8, { 'stroke-width': 2 }), path(`${bird(92, 40)} ${bird(120, 32)}`, { 'stroke-width': 1.8 })),
  ));
}

{
  // The view: a wide land across the whole board, hills, a lake with a sail, a village
  // under the sun, and in front the railing with its coin telescope, turned to look.
  const FAR = 'M14 78 C34 50 58 48 82 70 C104 46 138 40 164 70 C186 52 210 54 226 66 V100 H14 Z';
  const NEAR = 'M14 92 C44 74 76 84 100 96 C130 108 176 80 226 90 V170 H14 Z';
  const LAKE = 'M70 122 C74 108 122 104 156 108 C196 112 208 126 184 136 C150 148 66 140 70 122 Z';
  // The telescope: a fat rounded barrel on a fork and post, the eyepiece towards us.
  const BARREL = 'M42 112 L48 98 C50 94 54 93 58 94 L112 106 L114 101 L128 104 C132 105 133 108 132 112 L128 128 C127 132 124 133 120 132 L106 129 L107 124 L52 112 L50 117 L44 115 C42 115 41 114 42 112 Z';
  const POST = 'M76 128 H90 L92 182 H74 Z';
  const house = (x: number, y: number) => d`M${x} ${y} V${y - 11} L${x + 8} ${y - 19} L${x + 16} ${y - 11} V${y} Z`;
  const roof = (x: number, y: number) => d`M${x} ${y - 11} L${x + 8} ${y - 19} L${x + 16} ${y - 11} Z`;
  draw('die Aussicht', picture(
    pencil(path(FAR, { fill: P.sky }), path(NEAR, { fill: P.leaf })),
    pen(path('M14 78 C34 50 58 48 82 70 C104 46 138 40 164 70 C186 52 210 54 226 66', { 'stroke-width': 2.2 }),
      path('M14 92 C44 74 76 84 100 96 C130 108 176 80 226 90'), mask(LAKE)),
    pencil(path(LAKE, { fill: P.sky }), path(`${roof(172, 104)} ${roof(204, 108)} M190 90 L196 74 L202 90 Z`, { fill: P.brick })),
    pen(path(LAKE, { 'stroke-width': 2 }), path('M138 126 H166 L160 132 H144 Z M152 123 V108 L164 122 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M92 126 H108 M110 134 H128', { 'stroke-width': 1.5 }),
      path(`${house(172, 104)} ${house(204, 108)} M190 108 V90 L196 74 L202 90 V108 Z`, { fill: 'none', 'stroke-width': 2 }),
      circle(196, 34, 13, { fill: 'paper' }), path('M196 14 V8 M216 34 H222 M210 20 L216 14 M176 34 H170 M182 20 L176 14', { 'stroke-width': 2.4 }),
      path(`${bird(96, 34)} ${bird(120, 26)}`, { 'stroke-width': 1.8 }),
      path('M10 154 H230', { 'stroke-width': 5 }), path('M22 154 V188 M50 154 V188 M134 154 V188 M162 154 V188 M190 154 V188 M218 154 V188', { 'stroke-width': 3.4 }),
      path(POST, { fill: 'paper' }), path('M70 116 C70 134 96 134 98 122', { 'stroke-width': 4.5 }), path(BARREL, { fill: 'paper' })),
    pencil(path(BARREL, { fill: P.brick }), path(POST, { fill: P.brick })),
    pen(path(BARREL), path(POST), path('M112 106 L107 124 M58 94 L52 112', { 'stroke-width': 2 }), circle(84, 116, 4.5, { fill: 'paper', 'stroke-width': 2.2 }),
      rect(77, 142, 12, 16, { rx: 2, fill: 'paper', 'stroke-width': 2 }), path('M83 146 V153', { 'stroke-width': 1.8 }), path('M64 184 H102', { 'stroke-width': 5 })),
  ));
}

{
  // The stone: one big grey rock with flat broken faces, its shaded side hatched, a
  // pebble beside it in the grass.
  const STONE = 'M30 164 L44 114 C46 108 50 104 56 100 L94 62 C98 59 102 58 108 58 L154 70 C160 72 164 74 168 80 L200 118 C202 122 204 126 204 132 L198 166 C196 172 192 175 186 175 L52 176 C40 176 32 172 30 164 Z';
  draw('der Stein', picture(
    pencil(shadow(120, 98), path(STONE, { fill: P.graphite }), path('M122 108 L168 80 L200 118 L204 132 L198 166 L186 175 L134 175 Z', { fill: P.graphite })),
    pen(path(STONE), path('M44 114 L82 106 L122 108 L168 80 M82 106 L108 58 M122 108 L134 175', { 'stroke-width': 2.2 }),
      path('M150 132 L166 120 M152 148 L180 128 M156 162 L188 140 M170 166 L190 152 M62 134 L68 132 M88 154 L90 156 M100 128 L106 124', { 'stroke-width': 1.5 }),
      path('M198 176 C200 162 226 160 228 176 Z', { fill: 'paper' }),
      path('M26 176 C24 166 20 162 14 160 M29 176 C29 164 30 158 34 152 M32 176 C36 170 40 167 45 167', { 'stroke-width': 2.2 }),
      ground(8, 232)),
  ));
}

{
  // Sand: running through a hand onto its heap, a shell lying on it.
  const HEAP = 'M16 176 C54 170 82 108 120 104 C160 108 186 170 224 176 Z';
  const STREAM = 'M126 58 C130 72 128 90 122 106 H116 C121 90 122 74 118 60 Z';
  const h = hand(106, 40, P.skin2);
  const big = (m: string) => scaled(2, [106, 40], m);
  const SHELL = 'M152 166 C142 152 152 140 164 140 C178 140 186 154 174 166 Z';
  const DOTS: [number, number][] = [[68, 160], [90, 140], [108, 124], [128, 134], [104, 156], [134, 158], [82, 170], [120, 114], [144, 130], [52, 170], [196, 170], [96, 122], [148, 176], [116, 148], [118, 172]];
  draw('der Sand', picture(
    pencil(path(HEAP, { fill: P.camel }), path(STREAM, { fill: P.camel })),
    pen(path(HEAP), path('M126 58 C130 72 128 90 122 106 M118 60 C122 74 121 90 116 106', { 'stroke-width': 1.5 }),
      path(SHELL, { fill: 'paper', 'stroke-width': 2.2 }), path('M174 166 L164 141 M174 166 L152 148 M174 166 L177 146', { 'stroke-width': 1.3 }),
      ...DOTS.map(([x, y]) => circle(x, y, 1.3, { 'stroke-width': 1.5 })),
      path('M108 102 L101 95 M132 103 L140 97 M98 93 V92 M144 88 V87 M122 70 V72 M123 84 V86 M120 96 V97 M134 76 V77 M110 80 V81', { 'stroke-width': 2.2 }),
      ground(8, 232), big(h.mask)),
    pencil(big(h.fill)),
    pen(big(h.ink)),
  ));
}

{
  // To grow: the same plant three times, a sprout, a young plant, and one in flower.
  const SOIL = 'M14 176 C24 162 44 160 60 164 C90 156 120 166 140 162 C170 154 200 158 226 176 Z';
  const leafAt = (x: number, y: number, dx: number, dy: number) => d`M${x} ${y} C${x + dx * 0.2 + dy * 0.5} ${y + dy * 0.2 - dx * 0.5} ${x + dx * 0.8 + dy * 0.3} ${y + dy * 0.8 - dx * 0.3} ${x + dx} ${y + dy} C${x + dx * 0.8 - dy * 0.3} ${y + dy * 0.8 + dx * 0.3} ${x + dx * 0.2 - dy * 0.5} ${y + dy * 0.2 + dx * 0.5} ${x} ${y} Z`;
  const LEAVES = [leafAt(46, 144, -20, -12), leafAt(46, 144, 20, -12),
    leafAt(108, 138, -28, -12), leafAt(108, 138, 28, -12), leafAt(108, 112, -22, -16), leafAt(108, 112, 22, -16),
    leafAt(182, 142, -34, -12), leafAt(182, 142, 34, -12), leafAt(182, 108, -30, -16), leafAt(182, 108, 30, -16)].join(' ');
  const petals = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5; const q = (t: number, r: number): [number, number] => [182 + r * Math.cos(a + t), 46 + r * Math.sin(a + t)];
    const [p0, p1, p2, p3] = [q(-0.3, 12), q(-0.3, 34), q(0.3, 34), q(0.3, 12)];
    return d`M${p0[0]} ${p0[1]} C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]} Z`;
  }).join(' ');
  draw('wachsen', picture(
    pen(path('M46 168 V144 M108 166 V100 M182 166 V58', { 'stroke-width': 4 })),
    pencil(path(SOIL, { fill: P.brown }), path(LEAVES, { fill: P.leaf }), path(petals, { fill: P.ochre })),
    pen(path(SOIL), path(LEAVES, { 'stroke-width': 2.2 }), path(petals, { 'stroke-width': 2.2 }), circle(182, 46, 13, { fill: 'paper' }),
      path('M176 42 L178 44 M186 40 L188 42 M180 50 L182 52 M188 48 L189 49', { 'stroke-width': 1.8 }),
      path(leafAt(108, 100, -8, -20) + ' ' + leafAt(108, 100, 8, -20), { 'stroke-width': 2.2 })),
  ));
}

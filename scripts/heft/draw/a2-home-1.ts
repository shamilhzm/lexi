// A2 home 1: rooms, the outside of a house, and the things in them. Where A1 already
// drew the near neighbour, the picture here is built to differ from it: a bedroom is a
// room (not the bed alone), the bathtub stands without its bathroom, the alarm clock has
// bells and feet, the dining table has its chairs drawn up.
import {
  P, d, path, circle, ellipse, rect, pen, pencil, picture, shadow, ground, roundRect,
  table, shelf, gleam, drop, circlePath, mapPath, turn, scaled, type Pt,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw, skip } = c;

/** Short ink strokes [x, y, dx, dy]. */
const ticks = (pts: [number, number, number, number][], w = 1.6) => path(pts.map(([x, y, dx, dy]) => d`M${x} ${y} L${x + dx} ${y + dy}`).join(' '), { 'stroke-width': w });

// ====================================================================================
// The rooms.

{
  // The bedroom at night: the walls and floor of a room, the moon in the window between
  // its curtains, the bed, the lamp lit on its bedside table, a rug.
  const WALL = 'M24 22 H216 V140 H24 Z';
  const FLOOR = 'M24 140 H216 L232 182 H8 Z';
  const HEAD = 'M38 160 V92 C38 86 42 84 46 84 C50 84 54 86 54 92 V160 Z';
  const DUVET = 'M84 116 C84 112 88 110 92 110 H150 C156 110 158 114 158 118 V138 C134 141 106 141 84 138 Z';
  const PILLOW = 'M56 126 C54 112 62 108 72 109 C82 110 88 114 86 126 Z';
  const CURTL = 'M86 34 H102 C102 56 98 70 92 78 C96 86 98 90 98 96 H86 Z';
  const CURTR = 'M162 34 H146 C146 56 150 70 156 78 C152 86 150 90 150 96 H162 Z';
  const SHADE = 'M174 96 H198 L204 118 H168 Z';
  const RUG = 'M76 166 H178 L186 176 H68 Z';
  draw('das Schlafzimmer', picture(
    pencil(rect(98, 40, 52, 48, { fill: P.sky }), path(RUG, { fill: P.coral })),
    pen(path(WALL), path('M24 140 L8 182 M216 140 L232 182', {}), rect(98, 40, 52, 48), path('M124 40 V88', { 'stroke-width': 1.8 }),
      path('M141 49 C133 49 130 60 137 65 C131 66 126 62 126 56 C126 49 134 45 141 49 Z', { 'stroke-width': 1.8 }),
      path(CURTL, { fill: 'paper' }), path(CURTR, { fill: 'paper' }), path('M80 34 H168', { 'stroke-width': 3 }), path(RUG)),
    pen(path(HEAD, { fill: 'paper' }), rect(54, 138, 108, 12, { fill: 'paper' }), path(roundRect(54, 126, 104, 14, 4), { fill: 'paper' }),
      path(PILLOW, { fill: 'paper' }), path(DUVET, { fill: 'paper' }), path('M54 150 V162 M158 150 V162', { 'stroke-width': 3 }),
      rect(170, 134, 32, 28, { fill: 'paper' }), path(SHADE, { fill: 'paper' })),
    pencil(path(DUVET, { fill: P.sky }), path(HEAD, { fill: P.camel }), rect(54, 138, 108, 12, { fill: P.camel }), rect(170, 134, 32, 28, { fill: P.camel }),
      path(SHADE, { fill: P.coral }), path(CURTL + ' ' + CURTR, { fill: P.coral })),
    pen(path(DUVET), path('M84 116 H102 L100 140', { 'stroke-width': 1.8 }), path(HEAD), rect(54, 138, 108, 12), rect(170, 134, 32, 28),
      path('M170 146 H202 M182 140 H190', { 'stroke-width': 1.8 }), path(SHADE), path('M186 118 V134', { 'stroke-width': 3 })),
  ));
}

{
  // The living room: the walls and floor, a picture hung up, the sofa with a cushion, the
  // coffee table on a rug, the standard lamp and a tall plant.
  const WALL = 'M24 24 H216 V136 H24 Z';
  const BACK = 'M66 100 C66 94 70 92 76 92 H158 C164 92 168 94 168 100 V128 H66 Z';
  const ARMS = 'M54 118 C54 112 58 110 63 110 C68 110 72 112 72 118 V150 H54 Z M162 118 C162 112 166 110 171 110 C176 110 180 112 180 118 V150 H162 Z';
  const SEAT = 'M72 128 H162 V150 H72 Z';
  const CUSHION = 'M80 108 C88 106 96 106 102 108 C100 116 100 122 102 128 C94 126 88 126 80 128 C82 122 82 116 80 108 Z';
  const SHADE = 'M188 60 H210 L216 82 H182 Z';
  const RUG = 'M52 156 H184 L198 180 H38 Z';
  const LEAVES = 'M40 130 C26 122 24 104 28 94 C38 102 42 116 40 130 Z M40 130 C36 112 40 94 48 84 C54 98 50 118 40 130 Z M40 130 C46 118 54 110 62 110 C58 120 52 128 40 130 Z';
  draw('das Wohnzimmer', picture(
    pencil(path(RUG, { fill: P.ochre }), path(LEAVES, { fill: P.leaf })),
    pen(path(WALL), path('M24 136 L8 182 M216 136 L232 182'), path(RUG), rect(92, 42, 52, 34, { fill: 'paper' }), path('M96 72 L110 54 L120 66 L128 58 L140 72', { 'stroke-width': 1.6 }),
      circle(132, 50, 3, { 'stroke-width': 1.4 }), path('M199 82 V164 M188 164 H210', { 'stroke-width': 3 }),
      path(LEAVES), path('M30 134 H50 L47 154 H33 Z', { fill: 'paper' })),
    pencil(path(SHADE, { fill: P.ochre })),
    pen(path(SHADE), path(BACK, { fill: 'paper', stroke: 'none' }), path(SEAT, { fill: 'paper', stroke: 'none' }), path(ARMS, { fill: 'paper' })),
    pencil(path(BACK, { fill: P.coral }), path(SEAT, { fill: P.coral }), path(ARMS, { fill: P.coral })),
    pen(path('M66 111 V100 C66 94 70 92 76 92 H158 C164 92 168 94 168 100 V111'), path('M72 128 H162 M72 150 H162'), path(ARMS), path('M117 92 V150', { 'stroke-width': 1.8 }), path(CUSHION, { fill: 'paper' }),
      path('M58 150 V156 M176 150 V156', { 'stroke-width': 3 }),
      path('M96 172 V160 M140 172 V160', { 'stroke-width': 3 }), rect(86, 154, 64, 7, { rx: 3, fill: 'paper' }), path('M106 144 H118 V154 H106 Z M118 146 C123 146 123 152 118 152', { fill: 'paper', 'stroke-width': 2 })),
  ));
}

{
  // The cellar, from inside: brick, a small window high up, the steps coming down, a
  // shelf of preserving jars and bottles.
  const WINDOW = 'M122 26 H172 V50 H122 Z';
  const STAIR = 'M16 68 H36 V86 H52 V104 H68 V122 H84 V140 H100 V158 H116 V176 H16 Z';
  const jar = (x: number, y: number) => roundRect(x, y, 20, 24, 5);
  const bottle = (x: number) => d`M${x} 174 V160 C${x} 155 ${x + 4} 155 ${x + 4} 151 V146 H${x + 10} V151 C${x + 10} 155 ${x + 14} 155 ${x + 14} 160 V174 Z`;
  const jars = [jar(132, 76), jar(158, 76), jar(184, 76), jar(132, 112), jar(158, 112), jar(184, 112)].join(' ');
  const bottles = [bottle(134), bottle(154), bottle(174), bottle(194)].join(' ');
  const bricks = 'M24 30 H42 M50 30 H72 M36 42 H56 M80 42 H98 M188 36 H212 M200 48 H222 M78 64 H100 M88 76 H104';
  draw('der Keller', picture(
    pencil(path(STAIR, { fill: P.graphite }),
      path('M22 28 H44 V34 H22 Z M54 40 H80 V46 H54 Z M186 34 H212 V40 H186 Z M74 62 H100 V68 H74 Z', { fill: P.brick })),
    pen(rect(12, 16, 216, 160), path(bricks, { 'stroke-width': 1.3 }), rect(118, 22, 58, 32, { fill: 'paper' }), path(STAIR),
      path('M36 68 L116 158', { 'stroke-width': 1.3 }), path('M18 34 L112 128 M42 58 V86 M74 90 V122 M106 122 V158', { 'stroke-width': 3 }),
      path('M126 66 V176 M212 66 V176', { 'stroke-width': 3 }), path(jars, { fill: 'paper' }), path(bottles, { fill: 'paper' })),
    pencil(path(WINDOW, { fill: P.sky }), path(jars, { fill: P.brick }), path('M126 100 H212 V106 H126 Z M126 136 H212 V142 H126 Z', { fill: P.graphite })),
    pen(path(WINDOW, { 'stroke-width': 1.8 }), path('M147 26 V50 M126 50 L128 41 M131 50 V43 M135 50 L138 42 M157 50 L156 43 M161 50 L163 40 M166 50 L168 44', { 'stroke-width': 1.8 }),
      path(jars), path(bottles), path('M126 100 H212 V106 H126 Z M126 136 H212 V142 H126 Z'),
      path('M134 82 H150 M160 82 H176 M186 82 H202 M134 118 H150 M160 118 H176 M186 118 H202', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// The outside of the house.

{
  // The garage: its door rolled half up, the back of the car showing under it.
  const HOUSE = 'M28 176 V46 H212 V176 Z';
  const ROOF = 'M20 32 H220 V46 H20 Z';
  const HOLE = 'M50 70 H190 V176 H50 Z';
  const DOOR = 'M50 70 H190 V116 H50 Z';
  const CAR = 'M70 164 V144 C70 140 74 138 80 137 L90 122 C92 119 94 118 98 118 H142 C146 118 148 119 150 122 L160 137 C166 138 170 140 170 144 V164 Z';
  const wheels = roundRect(76, 160, 18, 16, 4) + ' ' + roundRect(146, 160, 18, 16, 4);
  draw('die Garage', picture(
    pencil(path(ROOF, { fill: P.brick }), path(HOLE, { fill: P.graphite })),
    pen(path(HOUSE), path(ROOF), path(HOLE), path(wheels, { fill: 'paper' }), path(CAR, { fill: 'paper' })),
    pencil(path(CAR, { fill: P.sky })),
    pen(path(CAR), path('M94 137 L101 124 H139 L146 137 Z', { fill: 'paper', 'stroke-width': 2 }), path('M76 146 H92 V152 H76 Z M148 146 H164 V152 H148 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M108 150 H132 V158 H108 Z', { fill: 'paper', 'stroke-width': 1.6 }),
      path(DOOR, { fill: 'paper' }), path('M50 82 H190 M50 94 H190 M50 105 H190', { 'stroke-width': 1.6 }), path('M110 111 H130', { 'stroke-width': 3 }), ground(10, 230)),
  ));
}

{
  // The roof: large, tiled, with its chimney and a dormer; of the house below only the
  // tops of two walls, running out of the picture.
  const ROOF = 'M16 138 L66 52 H174 L224 138 Z';
  const CHIM = 'M146 28 H166 V70 H146 Z';
  const DORM = 'M96 126 V98 L120 78 L144 98 V126 Z';
  const rows: [number, number, number][] = [[66, 58, 182], [84, 47.5, 192.5], [102, 37, 203], [120, 26.5, 213.5]];
  const tiles = rows.map(([y, x0, x1]) => {
    let s = d`M${x0} ${y}`;
    for (let x = x0; x < x1 - 1; x += (x1 - x0) / Math.round((x1 - x0) / 17)) {
      const w = (x1 - x0) / Math.round((x1 - x0) / 17);
      s += d` C${x + 2} ${y + 8} ${x + w - 2} ${y + 8} ${x + w} ${y}`;
    }
    return s;
  }).join(' ');
  draw('das Dach', picture(
    pencil(path(CHIM, { fill: P.graphite })),
    pen(path(CHIM), rect(142, 24, 28, 8, { fill: 'paper' }), path(ROOF, { fill: 'paper' })),
    pencil(path(ROOF, { fill: P.brick })),
    pen(path(ROOF), path(tiles, { 'stroke-width': 1.6 }), path(DORM, { fill: 'paper' }), path('M88 102 L120 74 L152 102', { 'stroke-width': 4.5 }),
      circle(120, 106, 12), path('M120 94 V118 M108 106 H132', { 'stroke-width': 1.8 }),
      path('M30 138 V170 M210 138 V170', {}), path('M14 138 H226', { 'stroke-width': 4 })),
  ));
}

{
  // The terrace: paving against the house at ground level, the door out to it, a table
  // and chair under a parasol.
  const FLOOR = 'M50 134 H206 L232 182 H10 Z';
  const DOOR = 'M22 50 H58 V134 H22 Z';
  const SHADE = 'M84 74 C92 42 120 34 144 34 C168 34 196 42 204 74 C194 68 184 68 174 74 C164 68 154 68 144 74 C134 68 124 68 114 74 C104 68 94 68 84 74 Z';
  draw('die Terrasse', picture(
    pencil(path(FLOOR, { fill: P.camel }), path(DOOR, { fill: P.sky })),
    pen(path('M10 24 H66 V134', {}), path(DOOR), path('M40 50 V134 M22 92 H58', { 'stroke-width': 1.8 }), path(FLOOR),
      path('M34 150 H214 M22 166 H223 M78 134 L58 182 M122 134 L116 182 M166 134 L176 182', { 'stroke-width': 1.3 })),
    pencil(path(SHADE, { fill: P.coral })),
    pen(path(SHADE), path('M144 34 V28 M144 72 V162', { 'stroke-width': 3 }), path('M144 36 C130 44 118 56 114 72 M144 36 C158 44 170 56 174 72', { 'stroke-width': 1.6 }),
      path('M80 108 C82 102 94 102 96 108 L101 140 H90 C88 130 84 118 80 108 Z', { fill: 'paper' }), path('M85 112 H93 M87 120 H94 M89 128 H96', { 'stroke-width': 1.8 }),
      path(roundRect(89, 140, 32, 7, 3), { fill: 'paper' }), path('M93 147 C92 156 89 162 86 168 M116 147 C117 156 119 162 122 168', { 'stroke-width': 3.5 }), ellipse(150, 122, 30, 7, { fill: 'paper' }), path('M132 164 L144 150 L156 164', { 'stroke-width': 3 }),
      path('M134 104 H146 V118 C143 121 137 121 134 118 Z M162 108 H172 V119 H162 Z', { fill: 'paper', 'stroke-width': 2 }),
      path('M200 166 L196 148 H222 L218 166 Z', { fill: 'paper' }), path('M208 148 C198 140 198 130 200 126 C208 130 210 140 208 148 C210 136 216 130 224 130 C222 140 216 146 208 148', { 'stroke-width': 2 })),
  ));
}

{
  // The heating: a ribbed radiator under a window sill, its valve and pipe, the warm air
  // rising from it.
  const ribs = [58, 78, 98, 118, 138, 158].map((x) => roundRect(x, 78, 18, 84, 9)).join(' ');
  draw('die Heizung', picture(
    pencil(path(ribs, { fill: P.graphite })),
    pen(path('M62 162 V176 M172 162 V176', { 'stroke-width': 4 }), path('M52 92 H182 M52 148 H182', { 'stroke-width': 4 }), path(ribs, { fill: 'paper' })),
    pencil(path(ribs, { fill: P.graphite }), path(roundRect(184, 80, 28, 24, 8), { fill: P.coral }),
      path('M82 66 C72 54 92 42 82 26 M118 66 C108 54 128 42 118 26 M154 66 C144 54 164 42 154 26', { fill: 'none', stroke: P.coral, 'stroke-width': 7 })),
    pen(path(ribs), path(roundRect(184, 80, 28, 24, 8)), path('M191 82 V102 M197 82 V102', { 'stroke-width': 1.6 }), path('M205 87 V94', { 'stroke-width': 3 }),
      path('M82 66 C72 54 92 42 82 26 M118 66 C108 54 128 42 118 26 M154 66 C144 54 164 42 154 26'), ground(30, 220)),
  ));
}

// ====================================================================================
// The bathroom.

{
  // The bathtub alone, on claw feet, seen a little from above so it is empty inside: the
  // mixer tap at one end, a towel over the rim.
  const RIM = 'M22 84 C22 68 66 66 120 66 C174 66 218 68 218 84 C218 100 174 102 120 102 C66 102 22 100 22 84 Z';
  const INSIDE = 'M34 84 C36 74 70 73 120 73 C170 73 204 74 206 84 C202 93 170 94 120 94 C70 94 38 93 34 84 Z';
  const BODY = 'M24 90 C30 130 40 152 74 156 H166 C200 152 210 130 216 90 C200 104 160 102 120 102 C80 102 40 104 24 90 Z';
  const FEET = 'M58 150 C46 156 52 166 46 176 H62 C60 168 70 166 74 156 Z M182 150 C194 156 188 166 194 176 H178 C180 168 170 166 166 156 Z';
  const TOWEL = 'M78 96 C88 92 104 92 114 97 L118 142 L111 138 L104 143 L97 138 L90 143 L83 138 L76 141 Z';
  draw('die Badewanne', picture(
    pencil(shadow(120, 96, 177)),
    pen(path(FEET, { fill: 'paper' }), path(BODY, { fill: 'paper' }), path(RIM, { fill: 'paper' }), path(INSIDE),
      path('M186 74 V48 C186 40 166 40 166 50 V56', { 'stroke-width': 5 }), path('M180 74 H194', { 'stroke-width': 3 }), path('M202 76 V66 M197 66 H207', { 'stroke-width': 3 }),
      ellipse(160, 86, 6, 2.4, { 'stroke-width': 1.6 })),
    pencil(path(BODY, { fill: P.ochre })),
    pen(path(BODY), path(TOWEL, { fill: 'paper' })),
    pencil(path(TOWEL, { fill: P.coral })),
    pen(path(TOWEL), path('M80 128 H116', { 'stroke-width': 1.6 })),
  ));
}

{
  // The washbasin on its pedestal, a little from above: the tap running into it, a bar of
  // soap on the back ledge.
  const TOP = 'M38 92 C38 74 76 72 120 72 C164 72 202 74 202 92 C202 112 166 118 120 118 C74 118 38 112 38 92 Z';
  const IN = 'M54 94 C56 86 80 85 120 85 C160 85 184 86 186 94 C180 108 154 110 120 110 C86 110 60 108 54 94 Z';
  const BODY = 'M38 94 C40 122 70 140 104 142 H136 C170 140 200 122 202 94 C194 112 162 118 120 118 C78 118 46 112 38 94 Z';
  const PED = 'M102 141 C106 154 106 164 100 176 H140 C134 164 134 154 138 141 Z';
  const SOAP = 'M56 78 C56 70 80 70 80 78 C80 84 56 84 56 78 Z';
  draw('das Waschbecken', picture(
    pencil(path(IN, { fill: P.sky }), shadow(120, 40, 177)),
    pen(path(PED, { fill: 'paper' }), path(BODY, { fill: 'paper' }), path(TOP, { fill: 'paper' }), path(IN),
      ellipse(120, 102, 7, 2.6, { 'stroke-width': 1.8 }), path(SOAP, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.sky }), path(SOAP, { fill: P.coral })),
    pen(path(BODY), path(SOAP),
      path('M112 78 V52 C112 36 136 34 140 50 L140 56 H130 V52 C130 47 124 48 124 54 V78 Z', { fill: 'paper' }), path('M100 80 H136', { 'stroke-width': 3 }),
      path('M112 62 L94 54', { 'stroke-width': 5 }), drop(135, 63, 1, { fill: 'paper', 'stroke-width': 2 }), drop(135, 82, 0.9, { fill: 'paper', 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// Things in the rooms.

{
  // The German socket (Schuko): a square cover, the round well, two holes side by side
  // and the earth clips at the top and the bottom.
  const PLATE = roundRect(48, 28, 144, 144, 18);
  draw('die Steckdose', picture(
    pencil(path(PLATE + ' ' + circlePath(120, 100, 54, true), { fill: P.sky }), circle(120, 100, 48, { fill: P.graphite })),
    pen(path(PLATE), circle(120, 100, 54), circle(120, 100, 48, { 'stroke-width': 1.8 }),
      circle(101, 100, 9, { fill: 'paper', 'stroke-width': 4 }), circle(139, 100, 9, { fill: 'paper', 'stroke-width': 4 }),
      path('M112 52 H128 V64 C126 69 114 69 112 64 Z M112 148 H128 V136 C126 131 114 131 112 136 Z', { fill: 'paper' })),
  ));
}

{
  // A plump cushion with pinched corners, a button in its middle and a braided edge.
  const CUSH = 'M46 46 C76 62 164 62 194 46 C180 76 180 132 196 164 C164 150 76 150 44 164 C60 132 60 76 46 46 Z';
  draw('das Kissen', picture(
    pencil(shadow(120, 72, 176), path(CUSH, { fill: P.ochre })),
    pen(path(CUSH), path('M60 62 C90 72 150 72 180 62 C170 86 170 122 181 148 C152 138 88 138 59 148 C70 122 70 86 60 62 Z', { 'stroke-width': 1.3 }),
      circle(120, 105, 7, { fill: 'paper' }),
      path('M111 101 C104 98 98 94 94 90 M129 101 C136 98 142 94 146 90 M111 110 C104 113 98 117 94 121 M129 110 C136 113 142 117 146 121', { 'stroke-width': 1.8 })),
  ));
}

{
  // A thick woollen blanket folded in two: the check across its top, the puffy round fold
  // in front with the fringe of its end below, one corner turned softly back.
  const TOP = 'M62 56 C96 50 122 50 150 53 C168 62 186 78 198 94 C203 104 208 118 212 130 C160 122 88 122 36 130 C42 108 52 78 62 56 Z';
  const FRONT = 'M38 128 C86 120 162 120 210 128 C228 134 228 158 210 162 C164 170 84 170 38 162 C20 158 20 134 38 128 Z';
  const FLAP = 'M150 53 C168 62 186 78 198 94 C186 100 168 101 156 97 C150 86 148 68 150 53 Z';
  const CHECK = 'M88 53 C82 76 76 102 72 124 L90 123 C92 102 96 76 102 52 Z M138 52 C140 76 144 102 146 123 L164 124 C162 102 156 76 152 52 Z M55 78 L51 93 C98 87 156 87 201 98 L195 84 C150 73 100 72 55 78 Z';
  const CHECKF = 'M72 124 L90 123 C92 136 92 152 90 167 L72 166 C74 152 74 136 72 124 Z M146 123 L164 124 C162 136 162 152 164 167 L146 168 C144 152 144 136 146 123 Z';
  const fringe = [46, 58, 70, 82, 94, 106, 118, 130, 142, 154, 166, 178, 190, 202].map((x) => d`M${x} ${x < 50 || x > 196 ? 163 : 167} L${x - 1} 178`).join(' ');
  draw('die Decke (Bett)', picture(
    pencil(path(TOP + ' ' + FRONT, { fill: P.leaf })),
    pen(path(fringe, { 'stroke-width': 2.2 }), path(TOP), path(FRONT, { fill: 'paper', stroke: 'none' })),
    pencil(path(FRONT, { fill: P.leaf }), path(CHECK + ' ' + CHECKF, { fill: P.ochre })),
    pen(path(FRONT), path(CHECK + ' ' + CHECKF, { 'stroke-width': 1.3 }), path('M40 147 C92 140 158 140 212 147', { 'stroke-width': 1.8 }), path(FLAP, { fill: 'paper' })),
    pencil(path(FLAP, { fill: P.ochre })),
    pen(path(FLAP)),
  ));
}

{
  // The alarm clock: two bells and the hammer between them, a round face, two feet.
  const bellL = 'M54 62 C42 44 56 24 76 26 C88 28 94 36 94 40 Z';
  const bellR = 'M186 62 C198 44 184 24 164 26 C152 28 146 36 146 40 Z';
  const marks: [number, number, number, number][] = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6; const r = i % 3 ? 41 : 37;
    return [120 + r * Math.cos(a), 106 + r * Math.sin(a), (46 - r) * Math.cos(a), (46 - r) * Math.sin(a)];
  });
  draw('der Wecker', picture(
    pencil(shadow(120, 62, 177), path(bellL + ' ' + bellR, { fill: P.graphite })),
    pen(path(bellL), path(bellR), path('M82 154 L66 174 M158 154 L174 174', { 'stroke-width': 5.5 }), path('M70 54 L62 40 M170 54 L178 40 M120 48 V28', { 'stroke-width': 3.5 }),
      circle(120, 26, 6, { fill: 'paper' }), circle(120, 106, 62, { fill: 'paper' })),
    pencil(path(circlePath(120, 106, 62) + ' ' + circlePath(120, 106, 50, true), { fill: P.coral })),
    pen(circle(120, 106, 62), circle(120, 106, 50), ticks(marks, 2.2), path('M120 106 L96 92 M120 106 L120 70', { 'stroke-width': 4.5 }), circle(120, 106, 4, { fill: 'paper' }),
      path('M34 44 L24 38 M32 60 L20 60 M206 44 L216 38 M208 60 L220 60', { 'stroke-width': 2.2 })),
  ));
}

skip('BLIND', 'drawn twice, one shelf on its brackets and two on a wall; both testers said *shelf*, which is das Regal. Beside das Regal it was told apart.', 'das Wandregal');

{
  // The dining table: laid for two, a bowl of fruit in the middle, a chair drawn up at
  // each end, the lamp hanging low over it.
  const T = table(62, 178, 112, P.brown);
  const chair = (x: number, f: number) => d`M${x} 66 C${x + 2 * f} 64 ${x + 6 * f} 64 ${x + 8 * f} 66 L${x + 10 * f} 134 H${x + 38 * f} V142 H${x + 37 * f} V176 H${x + 31 * f} V142 H${x + 10 * f} L${x + 9 * f} 176 H${x + 2 * f} Z`;
  const BOWL = 'M100 92 H140 C140 104 132 109 120 109 C108 109 100 104 100 92 Z';
  const SHADE = 'M100 52 C100 36 108 30 120 30 C132 30 140 36 140 52 Z';
  draw('der Esstisch', picture(
    pencil(shadow(120, 100, 177), path(chair(22, 1) + ' ' + chair(218, -1), { fill: P.brown })),
    pen(path(chair(22, 1)), path(chair(218, -1))),
    pencil(T.fill, path(SHADE, { fill: P.coral })),
    pen(T.ink, path('M120 8 V30', { 'stroke-width': 2.2 }), path(SHADE), path('M110 58 L106 66 M120 59 V69 M130 58 L134 66', { 'stroke-width': 1.6 }),
      path(BOWL, { fill: 'paper' }), path('M104 92 C104 82 116 82 116 92 M116 90 C116 80 130 80 130 90 M128 92 C130 84 138 86 137 92'),
      ellipse(80, 110, 14, 2.6, { fill: 'paper' }), ellipse(160, 110, 14, 2.6, { fill: 'paper' })),
  ));
}

{
  // Furniture: an armchair, a chest of drawers with a lamp on it, and a chair, set down
  // together.
  const BACK = 'M28 92 C28 82 34 78 42 78 H74 C82 78 88 82 88 92 V140 H28 Z';
  const ARMS = 'M16 120 C16 112 20 110 26 110 C32 110 36 112 36 120 V164 H16 Z M80 120 C80 112 84 110 90 110 C96 110 100 112 100 120 V164 H80 Z';
  const SEAT = 'M36 134 H80 V164 H36 Z';
  const CHEST = 'M108 98 H170 V168 H108 Z';
  const CHAIR = 'M184 72 H190 V122 H184 Z M212 72 H218 V122 H212 Z M190 78 H212 V94 H190 Z M178 122 H224 V134 H178 Z M183 134 H190 V176 H183 Z M212 134 H219 V176 H212 Z';
  const SHADE = 'M128 46 H154 L162 72 H120 Z';
  draw('die Möbel', picture(
    pencil(path(BACK + ' ' + SEAT, { fill: P.coral }), path(ARMS, { fill: P.coral }), path(CHEST, { fill: P.camel }), path(CHAIR, { fill: P.camel }), path(SHADE, { fill: P.sky })),
    pen(path('M28 114 V92 C28 82 34 78 42 78 H74 C82 78 88 82 88 92 V114'), path('M36 134 H80 M36 164 H80'), path(ARMS), path('M20 164 V176 M32 164 V176 M84 164 V176 M96 164 V176', { 'stroke-width': 3 }),
      rect(104, 92, 70, 8, { rx: 2 }), path(CHEST), path('M114 106 H164 V124 H114 Z M114 128 H164 V146 H114 Z M114 150 H164 V164 H114 Z', { 'stroke-width': 1.6 }),
      circle(139, 115, 2.6, { fill: 'paper', 'stroke-width': 1.8 }), circle(139, 137, 2.6, { fill: 'paper', 'stroke-width': 1.8 }), circle(139, 157, 2.6, { fill: 'paper', 'stroke-width': 1.8 }),
      path('M112 168 V176 M166 168 V176', { 'stroke-width': 3 }), path(SHADE), path('M141 72 V92 M132 92 H150', { 'stroke-width': 3 }), path(CHAIR), ground(8, 232)),
  ));
}

{
  // The front door, from outside: the little roof over it, a lantern beside it, the
  // letter slot, the step with its mat, a potted box tree.
  const DOOR = 'M80 56 H148 V164 H80 Z';
  const HOOD = 'M62 46 L114 18 L166 46 Z';
  const STEP = 'M62 164 H166 V176 H62 Z';
  const BUSH = circlePath(196, 128, 18);
  const LAMP = 'M40 72 H56 L53 94 H43 Z';
  draw('die Haustür', picture(
    pencil(path(DOOR, { fill: P.brick }), path(BUSH, { fill: P.leaf }), path(LAMP, { fill: P.ochre })),
    pen(rect(72, 48, 84, 116), path(DOOR), path(HOOD, { fill: 'paper' }), path('M90 66 H138 V92 H90 Z', { fill: 'paper', 'stroke-width': 1.8 }), path('M114 66 V92', { 'stroke-width': 1.8 }),
      path('M96 112 H132 V120 H96 Z', { fill: 'paper', 'stroke-width': 2.2 }), circle(138, 130, 4.5, { fill: 'paper' }),
      path(BUSH), path('M196 146 V154', { 'stroke-width': 4 }), path('M180 154 H212 L207 176 H185 Z', { fill: 'paper' })),
    pen(path(STEP, { fill: 'paper' }), path(LAMP), path('M36 72 L48 62 L60 72 Z M48 94 V100', { 'stroke-width': 2.2 }), path('M30 84 L24 82 M66 84 L72 82', { 'stroke-width': 1.6 }),
      path('M88 164 H140 V169 H88 Z', { fill: 'paper', 'stroke-width': 1.8 }), ground(16, 226)),
  ));
}

{
  // The stove: an iron wood stove on its legs, the fire behind its window, the pipe going
  // up, split logs beside it.
  const BODY = roundRect(62, 76, 100, 84, 8);
  const PIPE = 'M100 68 V16 H124 V68 Z';
  const WIN = 'M76 92 C76 88 80 86 84 86 H140 C144 86 148 88 148 92 V132 H76 Z';
  const FIRE = 'M84 128 C80 114 88 108 92 100 C94 110 100 110 100 114 C100 102 110 98 112 90 C118 102 126 106 124 116 C128 112 132 108 132 102 C140 112 144 120 138 128 Z';
  const logs: Pt[] = [[188, 164], [212, 164], [200, 143]];
  draw('der Ofen', picture(
    pencil(path(PIPE + ' ' + BODY, { fill: P.graphite }), ...logs.map(([x, y]) => circle(x, y, 12, { fill: P.brown }))),
    pen(path(PIPE), path('M100 34 H124', { 'stroke-width': 1.8 }), rect(56, 68, 112, 10, { rx: 3, fill: 'paper' }), path(BODY), path(WIN, { fill: 'paper' }),
      path('M72 142 H152'), path('M132 150 H146', { 'stroke-width': 4 }), path('M74 160 L68 176 M150 160 L156 176', { 'stroke-width': 5 }),
      ...logs.map(([x, y]) => circle(x, y, 12)), ...logs.map(([x, y]) => circle(x, y, 5, { 'stroke-width': 1.6 }))),
    pencil(path(FIRE, { fill: P.coral })),
    pen(path(FIRE), ground(30, 232)),
  ));
}

{
  // The vase: tall, round-bellied, with a painted band, one tulip in it.
  const VASE = 'M102 76 H138 C134 90 138 96 146 106 C164 126 160 160 140 176 H100 C80 160 76 126 94 106 C102 96 106 90 102 76 Z';
  const BAND = 'M85 126 C106 134 134 134 155 126 L156 148 C134 156 106 156 84 148 Z';
  const HEAD = 'M106 24 L113 32 L120 20 L127 32 L134 24 C137 42 132 54 120 54 C108 54 103 42 106 24 Z';
  const LEAF = 'M118 76 C104 66 96 54 94 40 C108 46 116 58 118 76 Z';
  draw('die Vase', picture(
    pencil(path(HEAD, { fill: P.coral }), path(LEAF, { fill: P.leaf })),
    pen(path(HEAD), path(LEAF), path('M119 54 C120 62 121 68 121 76', { 'stroke-width': 3 }), path(VASE, { fill: 'paper' })),
    pencil(path(VASE, { fill: P.sky })),
    pen(path(VASE), path(BAND, { fill: 'paper' }), path('M90 141 L98 135 L106 145 L114 138 L122 147 L130 138 L138 145 L146 135 L151 141', { 'stroke-width': 1.8 }),
      ellipse(120, 76, 22, 5, { fill: 'paper' }), path('M120 66 C121 70 121 73 121 76', { 'stroke-width': 3 }), gleam(100, 108, 92, 122, 3), ground(50, 190)),
  ));
}

{
  // The towel folded over its rail, two stripes near the end and a fringe.
  const FRONT = 'M68 52 C68 40 76 38 84 38 H156 C164 38 172 40 172 52 L176 162 H64 Z';
  const fringe = [70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170].map((x) => d`M${x} 162 V175`).join(' ');
  const STRIPES = 'M66 128 H174 L175 138 H65 Z M65 146 H175 L175.5 151 H64.5 Z';
  draw('das Handtuch', picture(
    pen(path('M32 49 C90 49 150 51 208 50', { 'stroke-width': 5.5 }), circle(30, 50, 7, { fill: 'paper' }), circle(210, 50, 7, { fill: 'paper' }),
      path(FRONT, { fill: 'paper' })),
    pencil(path(FRONT, { fill: P.coral })),
    pen(path(FRONT), path('M70 56 C100 52 140 52 170 56', { 'stroke-width': 1.8 }), path(STRIPES, { fill: 'paper', 'stroke-width': 1.8 }), path(fringe, { 'stroke-width': 2 }),
      path('M94 66 C92 86 96 104 92 120 M146 64 C148 84 144 100 148 118', { 'stroke-width': 1.3 })),
  ));
}

{
  // The vacuum cleaner: the drum on its wheel, the hose arching to the tube, the nozzle
  // on the floor with crumbs just ahead of it.
  const DRUM = 'M28 156 C28 122 46 104 74 104 C100 104 114 124 114 146 C114 158 108 164 98 164 H38 C32 164 28 162 28 156 Z';
  const NOZ = 'M164 164 H202 C206 166 208 170 208 176 H158 C158 170 160 166 164 164 Z';
  draw('der Staubsauger', picture(
    pencil(path(DRUM, { fill: P.sky }), path(NOZ, { fill: P.graphite })),
    pen(path(DRUM), path('M50 110 C56 90 90 90 98 110', { 'stroke-width': 4.5 }), path('M40 138 C58 130 90 130 112 138', { 'stroke-width': 1.8 }),
      circle(88, 126, 5, { fill: 'paper' }), circle(56, 160, 16, { fill: 'paper' }), circle(56, 160, 5),
      path('M108 130 C128 112 110 54 140 48 C152 46 158 54 160 62', { 'stroke-width': 5.5 }), path('M154 34 L182 164', { 'stroke-width': 4.5 }),
      path(roundRect(146, 22, 14, 20, 6), { fill: 'paper', 'stroke-width': 3 }), path(NOZ),
      circle(218, 172, 2.2, { 'stroke-width': 2 }), circle(226, 166, 1.6, { 'stroke-width': 1.8 }), circle(228, 175, 1.4, { 'stroke-width': 1.8 })),
  ));
}

{
  // The small pedal bin indoors: its lid tipped up by the pedal, a crumpled paper about
  // to drop in.
  const BODY = 'M80 90 H160 L154 168 C153 173 150 176 146 176 H94 C90 176 87 173 86 168 Z';
  const LID = 'M78 80 C74 62 90 40 112 30 C128 24 140 28 142 34 C130 42 100 68 84 86 Z';
  const BALL = 'M162 34 L174 28 L184 34 L192 44 L184 52 L186 62 L174 60 L164 64 L160 52 L154 46 Z';
  draw('der Mülleimer', picture(
    pencil(path(BODY, { fill: P.leaf }), path(LID, { fill: P.leaf })),
    pen(path(BODY), path(LID), ellipse(120, 90, 40, 7, { fill: 'paper' }), path('M86 112 C110 114 134 114 154 112', { 'stroke-width': 1.8 }),
      path('M104 122 V164 M120 122 V164 M136 122 V164', { 'stroke-width': 1.3 }),
      path('M158 164 L170 170 H188 V176 H166 L154 172', { fill: 'paper' }), path(BALL, { fill: 'paper' }),
      path('M164 42 L174 44 L178 36 M174 44 L172 54 L182 50', { 'stroke-width': 1.3 }), path('M168 70 L164 78 M180 68 L180 78', { 'stroke-width': 1.6 }), ground(56, 210)),
  ));
}

{
  // The wheelie bin: a tall tapered body, the hinged lid with its lip, the handle at the
  // back and its two wheels.
  const BODY = 'M66 56 H172 L162 166 H82 Z';
  // The lid is hinged at the back and stands a little open.
  const tip = turn([178, 56], 9);
  const LID = mapPath('M58 56 C58 40 68 34 82 34 H164 C176 34 180 44 180 56 Z', tip);
  const LIP = mapPath('M56 56 L180 56 L180 63 L56 63 Z', tip);
  draw('die Mülltonne', picture(
    pencil(path(BODY + ' ' + LID, { fill: P.graphite })),
    pen(path(BODY), path(LID), path(LIP, { fill: 'paper' }), path('M172 60 H192 V72', { 'stroke-width': 4.5 }),
      path('M84 76 H154 L152 92 H86 Z', { 'stroke-width': 1.8 }), path('M94 100 L98 152 M119 100 V152 M144 100 L140 152', { 'stroke-width': 1.8 }),
      ...[82, 162].flatMap((x) => [circle(x, 162, 14, { fill: 'paper' }), circle(x, 162, 5)]), ground(30, 214)),
  ));
}

{
  // The clothes hanger alone, large: the metal hook, the curved wooden shoulders, the
  // bar for the trousers.
  const WOOD = 'M120 70 C132 70 144 78 160 86 L212 112 C224 118 222 134 208 132 C190 124 170 112 150 104 C132 96 108 96 90 104 C70 112 50 124 32 132 C18 134 16 118 28 112 L80 86 C96 78 108 70 120 70 Z';
  draw('der Kleiderbügel', picture(
    pencil(path(WOOD, { fill: P.camel })),
    pen(path('M42 126 V152 H198 V126', { 'stroke-width': 5 }), path(WOOD),
      path('M120 70 V56 C120 48 138 46 138 34 C138 16 104 16 104 36', { 'stroke-width': 4.5 }), rect(113, 64, 14, 10, { rx: 2, fill: 'paper' }),
      path('M48 114 C68 104 86 90 104 86 M136 86 C156 92 174 104 190 112', { 'stroke-width': 1.3 })),
  ));
}

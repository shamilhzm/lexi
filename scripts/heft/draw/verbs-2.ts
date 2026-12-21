// Verbs 02: the core verbs a body can show. One figure at the most legible moment, with
// one prop at most. A verb of the mind (to know, to understand, to believe), of having,
// of giving and taking, and the modal verbs have no picture of their own; a verb whose
// picture is another word's (carrying is umziehen, waiting is the stop) is skipped.
import { P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, person, figure, layers3, steam, gleam, hand } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

/** A chair seen from the side, its back on the left: the seat at y 122. */
const CHAIR = 'M72 70 V176 M72 122 H108 M106 122 V176';

/** Joined-up handwriting along a line that falls by `slope` per unit of x: loops of
 *  two heights in words, no letters. */
function cursive(x0: number, x1: number, y0: number, slope = -0.1): string {
  const parts: string[] = []; let x = x0; let i = 0;
  const at = (xx: number) => y0 + slope * (xx - x0);
  while (x < x1 - 10) {
    const word = 3 + (i % 3);
    let s = d`M${x} ${at(x)}`;
    for (let k = 0; k < word && x < x1 - 10; k++) {
      const h = (i + k) % 3 === 1 ? 12 : 6; const y = at(x); const y2 = at(x + 8);
      s += d` C${x + 6} ${y - 2} ${x + 7} ${y - h} ${x + 4} ${y - h} C${x + 1} ${y - h} ${x + 2} ${y2 - 1} ${x + 8} ${y2}`;
      x += 8;
    }
    parts.push(s); x += 8; i++;
  }
  return parts.join(' ');
}

// ====================================================================================
// At the table and the desk.

{
  // Eating: at the table, the spoon at the mouth, the soup steaming.
  const f = figure({
    head: [110, 56], neck: [106, 70], hip: [98, 118],
    farArm: [[104, 76], [118, 100], [140, 108]], nearArm: [[106, 76], [128, 92], [123, 70]],
    farLeg: [[96, 118], [128, 120], [130, 168]], nearLeg: [[100, 118], [132, 118], [136, 168]],
  }, { skin: P.skin1, hair: 'long', top: P.coral });
  const CLOTH = 'M120 112 H222 V160 C214 164 206 158 198 162 C190 166 180 160 172 164 C164 168 154 160 146 164 C138 168 128 162 120 164 Z';
  const BOWL = 'M144 100 H190 C188 110 180 112 167 112 C154 112 146 110 144 100 Z';
  draw('essen', picture(
    pen(path(CHAIR, { 'stroke-width': 3 })),
    ...layers3(f),
    pen(path(CLOTH, { fill: 'paper', stroke: 'none' })),
    pencil(path(CLOTH, { fill: P.sky })),
    pen(path(CLOTH), path('M136 112 V162 M168 112 V164 M204 112 V160', { 'stroke-width': 1.3 }), path(BOWL, { fill: 'paper' }), path('M150 104 C160 107 174 107 184 104', { 'stroke-width': 1.3 }), steam(167, 94, 9),
      path('M124 72 L121 60', { 'stroke-width': 2.2 }), ellipse(120.5, 57, 3, 4.5, { fill: 'paper', 'stroke-width': 1.8 }), ground(56, 228)),
  ));
}

{
  // Working: at the desk, both hands on the laptop, the coffee beside it.
  const f = figure({
    head: [112, 54], neck: [108, 68], hip: [98, 118], tilt: 8,
    farArm: [[106, 74], [122, 98], [146, 106]], nearArm: [[108, 74], [126, 100], [152, 108]],
    farLeg: [[96, 118], [128, 120], [130, 168]], nearLeg: [[100, 118], [132, 118], [136, 168]],
    hands: { far: false },
  }, { skin: P.skin3, hair: 'short', top: P.sky, trousers: P.camel });
  const DESK = 'M118 112 H226 V120 H118 Z';
  const LID = 'M176 70 L202 76 L192 112 L166 108 Z';
  draw('arbeiten', picture(
    pen(path(CHAIR, { 'stroke-width': 3 })),
    ...layers3(f),
    pen(path('M126 120 V176 M218 120 V176', { 'stroke-width': 4 }), path(LID, { fill: 'paper' })),
    pencil(path(DESK, { fill: P.camel }), path(LID, { fill: P.sky })),
    pen(path(DESK), path(LID), path('M140 108 H192 V112 H140 Z', { fill: 'paper', 'stroke-width': 2 }), path('M146 110 H184', { 'stroke-width': 1.3 }),
      path('M204 94 H218 V110 C218 112 216 112 214 112 H208 C206 112 204 112 204 110 Z', { fill: 'paper', 'stroke-width': 2 }), path('M218 98 C223 98 223 106 218 106', { 'stroke-width': 1.8 }),
      ground(56, 230)),
  ));
}

{
  // Studying: at the desk, the head on one hand, the pen in the other, the books piled.
  const f = figure({
    head: [116, 60], neck: [110, 72], hip: [98, 118], tilt: 22,
    farArm: [[108, 78], [130, 108], [124, 68]], nearArm: [[110, 78], [124, 102], [150, 106]],
    farLeg: [[96, 118], [128, 120], [130, 168]], nearLeg: [[100, 118], [132, 118], [136, 168]],
  }, { skin: P.skin2, hair: 'curly', top: P.leaf });
  const DESK = 'M118 112 H226 V120 H118 Z';
  const BOOKS = 'M186 80 H220 V90 H186 Z M182 90 H222 V101 H182 Z M188 101 H218 V112 H188 Z';
  const OPEN = 'M132 112 L140 104 H156 L158 112 Z M158 112 L160 104 H176 L182 112 Z';
  draw('lernen', picture(
    pen(path(CHAIR, { 'stroke-width': 3 })),
    ...layers3(f),
    pen(path('M126 120 V176 M218 120 V176', { 'stroke-width': 4 }), path(BOOKS, { fill: 'paper' }), path(OPEN, { fill: 'paper' })),
    pencil(path(DESK, { fill: P.camel })),
    pen(path(DESK), path(BOOKS), path('M190 85 H214 M186 95 H216 M192 106 H212', { 'stroke-width': 1.3 }), path(OPEN, { 'stroke-width': 1.8 }), path('M143 108 H154 M162 108 H174', { 'stroke-width': 1.3 }),
      path('M152 106 L160 96', { 'stroke-width': 2.2 }), ground(56, 230)),
  ));
}

{
  // Writing: the hand with the pen, the line half written.
  const SHEET = 'M34 52 L170 40 L184 160 L48 172 Z';
  const lines = [70, 92, 114].map((y) => cursive(50, 162, y)).join(' ') + ' ' + cursive(52, 118, 136);
  const PEN = 'M120 138 L123.5 129.5 L164 93 L171 100 L130.5 136 Z';
  const h = hand(150, 112, P.skin2, -1);
  const SLEEVE = 'M177 103 L232 97 L232 127 L177 121 Z';
  draw('schreiben', picture(
    pen(path(SHEET, { fill: 'paper' }), path(lines, { 'stroke-width': 1.6 })),
    pencil(path(PEN, { fill: P.sky })),
    pen(path(PEN), path('M120 138 L122 134', { 'stroke-width': 2.4 }), h.mask, path(SLEEVE, { fill: 'paper', stroke: 'none' })),
    pencil(h.fill, path(SLEEVE, { fill: P.coral })),
    pen(h.ink, path(SLEEVE), path('M186 104 L188 122 M204 101 L206 124', { 'stroke-width': 1.3 })),
  ));
}

// ====================================================================================
// The body.

{
  // Sitting: upright on a chair, the hands on the knees.
  const f = figure({
    head: [98, 56], neck: [96, 70], hip: [92, 118],
    farArm: [[94, 76], [100, 98], [120, 114]], nearArm: [[96, 76], [104, 98], [126, 114]],
    farLeg: [[90, 118], [122, 120], [124, 168]], nearLeg: [[94, 118], [128, 118], [130, 168]],
  }, { skin: P.skin4, hair: 'bun', top: P.ochre, trousers: P.brown });
  draw('sitzen', picture(
    pen(path('M72 66 V176 M106 122 V176', { 'stroke-width': 3.4 }), path('M70 118 H110 V124 H70 Z', { fill: 'paper', 'stroke-width': 2.4 }), path('M72 74 H78 M72 98 H78', { 'stroke-width': 2 })),
    ...layers3(f, { front: ground(50, 170) }),
  ));
}

{
  // Lying down: flat on the mat, a cushion under the head, one knee up.
  const f = figure({
    head: [42, 150], neck: [56, 154], hip: [106, 158], tilt: -90,
    farArm: [[60, 154], [84, 160], [104, 162]], nearArm: [[60, 155], [84, 162], [106, 165]],
    farLeg: [[104, 158], [144, 160], [184, 162]], nearLeg: [[108, 158], [138, 134], [166, 162]],
    farFoot: 0, nearFoot: 0,
  }, { skin: P.skin1, hair: 'short', top: P.sky });
  const MAT = 'M14 164 H226 V172 H14 Z';
  draw('liegen', picture(
    pencil(path(MAT, { fill: P.coral })),
    pen(path(MAT), path('M22 150 C22 140 50 140 52 150 V164 H22 Z', { fill: 'paper' }), ground(8, 232)),
    ...layers3(f),
    pen(ellipse(188, 162, 5, 3.5, { fill: 'paper', 'stroke-width': 2 }), ellipse(170, 162, 5, 3.5, { fill: 'paper', 'stroke-width': 2 })),
  ));
}

{
  // Getting up (drawing 2): rising off the edge of the bed, one hand pushing on the
  // mattress, the other on the knee, the blanket thrown back. Drawing 1 sat on the edge
  // stretching, an alarm clock ringing, and alone it was named "wake up" (aufwachen).
  const f = figure({
    head: [164, 66], neck: [158, 79], hip: [138, 116],
    farArm: [[154, 84], [140, 102], [128, 120]], nearArm: [[158, 84], [172, 104], [166, 126]],
    farLeg: [[136, 116], [160, 134], [150, 168]], nearLeg: [[140, 116], [166, 132], [158, 168]],
  }, { skin: P.skin3, hair: 'short', top: P.sky, trousers: P.sky });
  const BED = 'M14 122 H134 V146 H14 Z';
  const BLANKET = 'M42 120 C54 113 66 121 78 115 C88 111 96 116 102 119 L104 142 C92 146 80 140 68 145 C58 149 48 143 42 145 Z';
  draw('aufstehen', picture(
    pen(path('M14 84 V176 M130 146 V176', { 'stroke-width': 4 }), path(BED, { fill: 'paper' }), path('M18 110 C18 100 40 100 40 110 V122 H18 Z', { fill: 'paper' })),
    pencil(path(BLANKET, { fill: P.coral })),
    pen(path(BLANKET), path('M60 119 C62 128 61 136 63 144 M84 116 C86 126 85 134 87 142', { 'stroke-width': 1.3 })),
    ...layers3(f),
    pen(path('M116 112 V98 M123 106 V90', { 'stroke-width': 1.6 }), ground(8, 230)),
  ));
}

{
  // Listening: a hand cupped behind the ear, turned to where the sound comes from.
  const f = person(128, { skin: P.skin3, hair: 'curly', top: P.leaf, trousers: P.brown }, { left: [[100, 74], [110, 46]], hands: { left: true } });
  draw('hören', picture(
    ...layers3(f, { front: ground(86, 172) }),
    pen(path('M107 37 C100 41 100 51 107 55', { 'stroke-width': 3 }),
      path('M84 32 C91 39 91 53 84 60 M72 24 C82 34 82 58 72 68 M60 16 C73 29 73 63 60 76', { 'stroke-width': 2 })),
  ));
}

{
  // Smelling: the flower held to the nose, the scent rising.
  const f = figure({
    head: [112, 46], neck: [109, 60], hip: [105, 108], tilt: -6,
    farArm: [[107, 66], [100, 88], [100, 106]], nearArm: [[109, 66], [126, 84], [130, 62]],
    farLeg: [[103, 108], [98, 138], [94, 168]], nearLeg: [[107, 108], [112, 138], [116, 168]],
  }, { skin: P.skin1, hair: 'bun', top: P.leaf });
  const PETALS = [0, 72, 144, 216, 288].map((a) => {
    const r = (a * Math.PI) / 180;
    return circle(142 + Math.cos(r) * 7, 42 + Math.sin(r) * 7, 5.2);
  });
  draw('riechen', picture(
    ...layers3(f, { front: ground(70, 150) }),
    pen(path('M142 50 C138 56 134 60 130 66', { 'stroke-width': 2 }), path('M135 58 C141 55 146 59 144 64 C139 65 135 62 135 58 Z', { fill: 'paper', 'stroke-width': 1.6 })),
    pencil(...PETALS.map((p) => p.replace('<circle', `<circle fill="${P.coral}"`))),
    pen(...PETALS, circle(142, 42, 3.4, { fill: 'paper', 'stroke-width': 1.8 }),
      path('M160 34 C156 28 164 24 160 18 M168 40 C164 34 172 30 168 24 M152 28 C148 22 156 18 152 12', { 'stroke-width': 1.6 })),
  ));
}

// ====================================================================================
// With one tool.

{
  // Searching: bent low, the magnifying glass out over the ground.
  const f = figure({
    head: [128, 68], neck: [118, 78], hip: [90, 112], tilt: 34,
    farArm: [[116, 84], [118, 106], [112, 124]], nearArm: [[118, 84], [140, 100], [158, 110]],
    farLeg: [[88, 112], [100, 140], [90, 170]], nearLeg: [[92, 112], [118, 138], [114, 170]],
  }, { skin: P.skin2, hair: 'short', top: P.coral });
  draw('suchen', picture(
    ...layers3(f),
    pencil(circle(178, 134, 13, { fill: P.sky })),
    pen(path('M158 110 L170 124', { 'stroke-width': 4.5 }), circle(178, 134, 13), circle(178, 134, 16, { 'stroke-width': 2 }), gleam(172, 126, 170, 138, 2.5),
      ground(56, 214)),
  ));
}

{
  // Repairing: kneeling at the bicycle turned over, the spanner at the hub.
  const f = figure({
    head: [78, 74], neck: [78, 88], hip: [70, 130], tilt: 14,
    farArm: [[76, 94], [94, 112], [114, 106]], nearArm: [[80, 94], [104, 110], [124, 104]],
    farLeg: [[68, 130], [76, 172], [44, 172]], nearLeg: [[72, 130], [104, 138], [104, 170]],
    farFoot: 0,
  }, { skin: P.skin4, hair: 'short', top: P.sky, trousers: P.sky });
  const FRAME = 'M136 104 L168 98 L154 140 Z M154 140 H196 L168 98 M196 140 L208 104';
  const spokes = (cx: number, r: number) => [0, 30, 60, 90, 120, 150].map((a) => {
    const t = (a * Math.PI) / 180; return d`M${cx - Math.cos(t) * r} ${104 - Math.sin(t) * r} L${cx + Math.cos(t) * r} ${104 + Math.sin(t) * r}`;
  }).join(' ');
  draw('reparieren', picture(
    pen(circle(136, 104, 26), circle(136, 104, 21, { 'stroke-width': 1.6 }), circle(208, 104, 24), circle(208, 104, 19, { 'stroke-width': 1.6 }),
      path(`${spokes(136, 21)} ${spokes(208, 19)}`, { 'stroke-width': 1.3 }), circle(136, 104, 3, { fill: 'paper', 'stroke-width': 2 }), circle(208, 104, 3, { fill: 'paper', 'stroke-width': 2 })),
    pencil(path(FRAME, { fill: 'none', stroke: P.coral, 'stroke-width': 7 })),
    pen(path(FRAME, { 'stroke-width': 2.6 }), circle(168, 98, 5, { fill: 'paper', 'stroke-width': 2 }), path('M168 98 L178 88 M174 86 H182', { 'stroke-width': 2.4 }),
      path('M154 140 L152 160', { 'stroke-width': 3 }), path('M140 166 C140 160 164 160 166 166 Z', { fill: 'paper', 'stroke-width': 2.4 }), path('M196 140 V162 M184 166 C188 162 204 162 208 166', { 'stroke-width': 3 })),
    ...layers3(f),
    pen(path('M122 104 L136 102', { 'stroke-width': 4 }), path('M136 98 C142 98 144 104 140 108', { 'stroke-width': 2.6 }), ground(20, 230)),
  ));
}

{
  // Grilling: at the kettle barbecue, tongs on the sausages, the smoke going up.
  const f = figure({
    head: [92, 44], neck: [89, 58], hip: [85, 106],
    farArm: [[87, 64], [80, 86], [82, 104]], nearArm: [[89, 64], [110, 82], [132, 94]],
    farLeg: [[83, 106], [78, 138], [74, 168]], nearLeg: [[87, 106], [92, 138], [96, 168]],
  }, { skin: P.skin2, hair: 'short', top: P.coral });
  const BOWL = 'M138 112 H210 C210 132 194 144 174 144 C154 144 138 132 138 112 Z';
  const SAUSAGES = 'M148 104 H164 C168 104 168 110 164 110 H148 C144 110 144 104 148 104 Z M170 104 H186 C190 104 190 110 186 110 H170 C166 110 166 104 170 104 Z M192 104 H204 C208 104 208 110 204 110 H192 C188 110 188 104 192 104 Z';
  draw('grillen', picture(
    ...layers3(f, { front: ground(56, 120) }),
    pen(path('M152 138 L142 176 M196 138 L206 176 M174 144 V176', { 'stroke-width': 3 })),
    pencil(path(BOWL, { fill: P.graphite }), path(SAUSAGES, { fill: P.coral })),
    pen(path(BOWL), path('M134 112 H214', { 'stroke-width': 3 }), path(SAUSAGES, { 'stroke-width': 1.8 }),
      path('M132 94 L156 102 M132 96 L154 106', { 'stroke-width': 2 }),
      path('M162 96 C152 84 170 76 160 62 M184 96 C176 82 194 74 186 58 M206 98 C200 88 212 82 206 72', { 'stroke-width': 1.8 }), ground(130, 222)),
  ));
}

{
  // Thinking: the chin on the hand, the thought rising in a cloud.
  const f = figure({
    head: [96, 58], neck: [93, 72], hip: [89, 120], tilt: -10,
    farArm: [[91, 78], [100, 102], [114, 104]], nearArm: [[93, 78], [112, 100], [107, 70]],
    farLeg: [[87, 120], [84, 146], [80, 170]], nearLeg: [[91, 120], [96, 146], [100, 170]],
  }, { skin: P.skin1, hair: 'short', top: P.sky, trousers: P.brown });
  const CLOUD = 'M146 50 C138 50 136 38 144 35 C144 24 158 18 166 25 C172 15 192 16 194 28 C204 28 210 40 202 47 C206 58 192 64 182 57 C176 66 158 66 154 57 C146 60 140 55 146 50 Z';
  draw('denken', picture(
    ...layers3(f, { front: ground(56, 140) }),
    pen(path(CLOUD, { fill: 'paper' }), circle(118, 46, 3, { fill: 'paper', 'stroke-width': 2 }), circle(130, 40, 5, { fill: 'paper', 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('ABSTRACT', 'A verb of being, having, knowing or meaning has no picture of its own.', 'sein', 'haben', 'werden', 'machen', 'tun', 'heißen', 'finden', 'verstehen', 'wissen', 'kennen', 'glauben',
  'brauchen', 'bleiben', 'gehören', 'gefallen', 'fehlen', 'erlauben', 'stattfinden', 'erreichen', 'erledigen', 'aussehen', 'versuchen', 'ausprobieren', 'vergessen', 'bekommen', 'benutzen',
  'planen', 'organisieren', 'anbieten', 'abgeben', 'danken', 'wiederholen', 'leben');
skip('TIME', 'Beginning, stopping and lasting are moments in time, not things to see.', 'beginnen', 'anfangen', 'starten', 'aufhören', 'dauern');
skip('TEXT', 'A cost is a figure on a tag.', 'kosten');
skip('FUNCTION', 'A modal verb has no picture of its own.', 'können', 'wollen', 'mögen', 'sollen', 'müssen', 'dürfen');
skip('DOUBT', 'Every figure stands: standing is no picture of its own.', 'stehen');
skip('FACE', 'Seeing is the eyes, and Heftskizze draws no faces.', 'sehen');
skip('DOUBT', 'Speaking, asking, answering and saying are two people and their bubbles, which a tester names as talking.', 'sprechen', 'sagen', 'fragen', 'antworten');
skip('DOUBT', 'Giving, taking, bringing and fetching are one picture seen from two sides.', 'geben', 'nehmen', 'bringen', 'holen', 'mitbringen', 'mitnehmen', 'abholen');
skip('DOUBT', 'Coming, meeting, visiting and coming along are two people at a door, named as the visit.', 'kommen', 'treffen', 'besuchen', 'mitkommen');
skip('DOUBT', 'Living somewhere is a house, which a tester names as the house.', 'wohnen');
skip('DOUBT', 'Helping takes two, and a tester names the fall or the lift instead.', 'helfen');
skip('DOUBT', 'Opening and closing are a door or a box, named for the door or the box.', 'öffnen', 'aufmachen', 'schließen');
skip('DOUBT', 'Carrying is the moving box (umziehen), the child on the shoulders (der Vater) or the shopping (einkaufen), each drawn for its own word.', 'tragen');
skip('DOUBT', 'Waiting is someone at a stop or looking at a watch, which a tester names as the stop or the time.', 'warten');
skip('DOUBT', 'Pressing, switching and turning are a finger on a button, named as the button or the light.', 'drücken', 'anmachen', 'einschalten', 'ausmachen', 'umdrehen');
skip('DOUBT', 'Holding on and holding are a hand on a rail, named as the rail.', 'festhalten', 'halten');
skip('DOUBT', 'Filling is pouring, and sending is posting: a tester names the jug or the letter.', 'füllen', 'schicken');
skip('DOUBT', 'Copying is a copier, which a tester names as a printer.', 'kopieren');
skip('DOUBT', 'Paying attention is a face.', 'aufpassen');
skip('DOUBT', 'Love is a heart, which a tester names as the heart, or a hug, which is umarmen.', 'lieben');

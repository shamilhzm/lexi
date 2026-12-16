// The kit, drawn once so it can be looked at: not words, never built
// (`scripts/heft/build.ts` skips files that start with `_`).
import { P, picture, pen, pencil, person, figure, layers3, ground, shadow, hanger, table, shelf, hand, steam, rect } from '../kit.ts';

const people = [
  { skin: P.skin1, hair: 'short' as const, top: P.coral, trousers: P.graphite },
  { skin: P.skin2, hair: 'bun' as const, hairPencil: P.ochre, top: P.sky },
  { skin: P.skin3, hair: 'long' as const, top: P.leaf, trousers: P.brown },
  { skin: P.skin4, hair: 'curly' as const, top: P.camel, garment: 'dress' as const },
];

export const drawings: Record<string, string> = {};
people.forEach((who, i) => {
  drawings[`kit:person-${i + 1}`] = picture(pen(ground(90, 150)), ...layers3(person(120, who)));
});
drawings['kit:profile'] = picture(pen(ground(80, 170)), ...layers3(figure({
  head: [124, 41], neck: [121, 56], hip: [117, 103],
  farArm: [[119, 62], [108, 82], [100, 98]], nearArm: [[121, 62], [132, 80], [140, 92]],
  farLeg: [[115, 103], [104, 136], [96, 168]], nearLeg: [[119, 103], [130, 134], [138, 166]],
}, { skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.sky })));

const t = table(60, 180);
const cup = picture(pencil(rect(108, 100, 24, 20, { fill: P.coral })), pen(rect(108, 100, 24, 20, { rx: 3 }), steam(120, 94, 7)));
drawings['kit:table'] = picture(pencil(shadow(120, 70), t.fill), pen(t.ink), cup);
const s = shelf(50, 190, 110);
drawings['kit:shelf'] = picture(pencil(s.fill), pen(s.ink));
drawings['kit:hanger'] = picture(pen(hanger(120)));
const h = hand(120, 100, P.skin2);
drawings['kit:hand'] = picture(pencil(h.fill), pen(h.ink));

export const skips = {};

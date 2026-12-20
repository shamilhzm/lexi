// Nature 02: plants, water and animals. The tree is the seasons' tree in leaf, and the
// forest is trees in two rows. Lake, river and sea are each a view, told apart by their
// shores: a lake has land all round it, a river runs off to the horizon between its banks,
// the sea has no far shore at all. The animals stand in profile on the ground line; the
// cat sits and looks at us.
import { P, d, n, path as inkPath, circle, pen, pencil, picture, ground, TREE } from '../kit.ts';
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

/** A view: the picture's rounded frame. */
const FRAME = 'M8 20 C8 12 12 8 20 8 H220 C228 8 232 12 232 20 V180 C232 188 228 192 220 192 H20 C12 192 8 188 8 180 Z';
/** Grass in tufts along the ground. */
const tufts = (...xs: number[]) => xs.map((x) => d`M${x} 176 C${x - 2} 170 ${x - 5} 166 ${x - 9} 163 M${x} 176 C${x} 170 ${x + 1} 164 ${x + 2} 158 M${x} 176 C${x + 2} 171 ${x + 5} 168 ${x + 9} 166`).join(' ');
/** A fir: three tiers on a short trunk, its foot at (x, base). */
const fir = (x: number, base: number, h: number, w: number) => ({
  crown: d`M${x} ${base - h} L${x + 0.25 * w} ${base - 0.7 * h} L${x + 0.15 * w} ${base - 0.7 * h} L${x + 0.38 * w} ${base - 0.42 * h} L${x + 0.25 * w} ${base - 0.42 * h} L${x + 0.5 * w} ${base - 0.12 * h} L${x - 0.5 * w} ${base - 0.12 * h} L${x - 0.25 * w} ${base - 0.42 * h} L${x - 0.38 * w} ${base - 0.42 * h} L${x - 0.15 * w} ${base - 0.7 * h} L${x - 0.25 * w} ${base - 0.7 * h} Z`,
  trunk: d`M${x - 0.08 * w} ${base - 0.12 * h} H${x + 0.08 * w} V${base} H${x - 0.08 * w} Z`,
});
/** Waves: a row of arcs from x0 to x1 at y, each w wide. */
const waves = (y: number, x0: number, x1: number, w: number) => {
  let s = `M${n(x0)} ${n(y)}`;
  for (let x = x0; x + w <= x1 + 0.1; x += w) s += ` C${n(x + w * 0.25)} ${n(y - w * 0.3)} ${n(x + w * 0.75)} ${n(y - w * 0.3)} ${n(x + w)} ${n(y)}`;
  return s;
};
/** A flower of five round petals, centred at (x, y), r to the petal tips. */
const flower = (x: number, y: number, r: number) => {
  const at = (deg: number, q: number) => { const a = (deg * Math.PI) / 180; return `${n(x + q * Math.cos(a))} ${n(y + q * Math.sin(a))}`; };
  return `M${at(-126, r * 0.3)} ${[0, 1, 2, 3, 4].map((k) => { const t = k * 72 - 90; return `C${at(t - 12, r * 1.3)} ${at(t + 12, r * 1.3)} ${at(t + 36, r * 0.3)}`; }).join(' ')} Z`;
};

// ====================================================================================
// Plants.

{
  // The tree: in full leaf on its ground line, grass at its foot.
  draw('der Baum', picture(
    pencil(path(TREE.trunk, { fill: P.brown })),
    pen(path(TREE.trunk), path(TREE.crown, { fill: 'paper' })),
    pencil(path(TREE.crown, { fill: P.leaf })),
    pen(path(TREE.crown), path('M82 74 C86 70 92 70 96 74 M132 56 C136 52 142 52 146 56 M150 90 C154 86 160 86 164 90 M104 98 C108 94 114 94 118 98 M70 96 C74 92 80 92 84 96', { 'stroke-width': 1.6 }),
      path(tufts(54, 78, 156, 182), { 'stroke-width': 2 }), ground(30, 210)),
  ));
}

{
  // The forest: firs behind, and in front two broad trees either side of a tall fir.
  const BACK = [fir(30, 150, 92, 46), fir(84, 146, 100, 50), fir(150, 146, 100, 50), fir(206, 150, 92, 46)];
  const FRONT_FIR = fir(118, 176, 136, 64);
  const broad = (x: number) => ({
    crown: d`M${x - 26} 138 C${x - 36} 128 ${x - 30} 108 ${x - 14} 106 C${x - 12} 88 ${x + 12} 86 ${x + 16} 104 C${x + 32} 104 ${x + 38} 126 ${x + 26} 138 Z`,
    trunk: d`M${x - 4} 176 V134 H${x + 4} V176 Z`,
  });
  const L = broad(56); const R = broad(184);
  const crowns = (t: { crown: string }[]) => t.map((x) => x.crown).join(' ');
  const trunks = (t: { trunk: string }[]) => t.map((x) => x.trunk).join(' ');
  const front = [L, FRONT_FIR, R];
  draw('der Wald', picture(
    pencil(path(crowns(BACK), { fill: P.leaf }), path(trunks(BACK), { fill: P.brown })),
    pen(path(crowns(BACK)), path(trunks(BACK)), path(`${trunks(front)} ${crowns(front)}`, { fill: 'paper' })),
    pencil(path(trunks(front), { fill: P.brown }), path(crowns(front), { fill: P.leaf })),
    pen(path(trunks(front)), path(crowns(front)), ground(10, 230)),
  ));
}

{
  // The flower: one bloom on its stem, two leaves, grass at its foot.
  const BLOOM = flower(120, 62, 36);
  const LEAVES = 'M120 142 C104 126 84 126 78 134 C90 148 108 150 120 142 Z M121 122 C136 106 156 108 162 116 C150 130 132 132 121 122 Z';
  draw('die Blume', picture(
    pencil(path(BLOOM, { fill: P.coral }), circle(120, 62, 12, { fill: P.ochre }), path(LEAVES, { fill: P.leaf })),
    pen(path('M120 74 C118 110 122 146 120 176', { 'stroke-width': 3 }), path(LEAVES), path('M120 142 C108 136 96 134 86 134 M121 122 C134 116 146 114 154 116', { 'stroke-width': 1.3 }),
      path(BLOOM), circle(120, 62, 12), path('M114 58 L116 60 M124 56 L125 58 M120 66 L121 68 M126 64 L127 66 M113 66 L114 68', { 'stroke-width': 1.6 }),
      path(tufts(92, 148), { 'stroke-width': 2 }), ground(70, 170)),
  ));
}

{
  // The rose: a red bloom curled at its heart, sepals under it, a thorny stem.
  const BLOOM = 'M90 52 C88 74 102 92 120 92 C138 92 152 74 150 52 C150 36 136 26 120 26 C104 26 90 36 90 52 Z';
  const HEART = 'M120 44 C120 38.7 128 38.7 128 44 C128 54.7 112 54.7 112 44 C112 28 136 28 136 44 C136 60 108 62 102 50';
  const GREEN = 'M110 88 L101 99 L118 92 Z M130 88 L139 99 L122 92 Z M121 128 C136 114 154 116 160 124 C148 136 132 136 121 128 Z M119 152 C104 138 86 140 80 148 C92 160 108 160 119 152 Z';
  draw('die Rose', picture(
    pencil(path(BLOOM, { fill: P.brick }), path(GREEN, { fill: P.leaf })),
    pen(path('M120 90 C122 120 118 148 120 176', { 'stroke-width': 3 }), path('M121 110 L129 106 L122 116 M119 138 L111 134 L118 144 M120 164 L128 160 L121 170', { 'stroke-width': 1.8 }),
      path(GREEN), path('M121 128 C134 124 146 122 154 124 M119 152 C106 148 94 146 86 148', { 'stroke-width': 1.3 }),
      path(BLOOM), path(HEART, { 'stroke-width': 1.8 }), path('M90 54 C98 64 108 68 118 66 M150 54 C142 64 132 68 122 66 M100 80 C110 72 130 72 140 80', { 'stroke-width': 1.8 }),
      ground(84, 156)),
  ));
}

// ====================================================================================
// Water.

{
  // The lake: water with land all round it, firs on the far shore, reeds at the near one.
  const LAND = 'M8 96 C40 80 80 82 112 92 C146 80 196 80 232 94 V180 C232 188 228 192 220 192 H20 C12 192 8 188 8 180 Z';
  const WATER = 'M22 138 C24 116 216 116 218 138 C220 158 180 168 120 168 C60 168 20 158 22 138 Z';
  const FIRS = [fir(40, 114, 30, 16), fir(56, 116, 36, 18), fir(184, 112, 34, 17), fir(200, 114, 28, 15)].map((t) => t.crown).join(' ');
  const reeds = (x: number, k: 1 | -1) => d`M${x - 5 * k} 190 C${x - 7 * k} 185 ${x - 10 * k} 182 ${x - 14 * k} 180 M${x} 190 V180 M${x + 5 * k} 190 C${x + 7 * k} 186 ${x + 9 * k} 184 ${x + 12 * k} 182`;
  const heads = (x: number, k: 1 | -1) => d`M${x} 180 C${x - 2.5 * k} 177 ${x - 2.5 * k} 171 ${x} 168 C${x + 2.5 * k} 171 ${x + 2.5 * k} 177 ${x} 180 Z`;
  draw('der See', picture(
    pencil(path(LAND, { fill: P.leaf })),
    pen(path(FRAME), path('M8 96 C40 80 80 82 112 92 C146 80 196 80 232 94', { 'stroke-width': 2 }), path(FIRS, { 'stroke-width': 1.8 }), path(WATER, { fill: 'paper' })),
    pencil(path(WATER, { fill: P.sky })),
    pen(path(WATER), path('M48 132 H80 M150 128 H186 M96 144 H136 M58 154 H84 M160 150 H192', { 'stroke-width': 1.6 }),
      path(`${reeds(30, 1)} ${reeds(210, -1)}`, { 'stroke-width': 1.8 }), path(`${heads(30, 1)} ${heads(210, -1)}`, { fill: 'paper', 'stroke-width': 1.6 })),
  ));
}

{
  // The river, redraw 1: winding between few trees it was "landscape". Wide now, and
  // filling the view, its current drawn along it, stones on its near banks.
  const HILLS = 'M8 62 C40 50 80 50 104 58 C140 48 190 50 232 60';
  const LAND = `${HILLS} V180 C232 188 228 192 220 192 H20 C12 192 8 188 8 180 Z`;
  const RIVER = 'M100 58 C88 76 150 90 140 114 C128 142 44 150 34 192 H182 C178 160 214 134 196 106 C180 82 120 76 136 58 Z';
  const STONES = 'M14 186 C14 178 30 178 30 186 Z M196 188 C196 180 214 180 214 188 Z M216 186 C216 180 228 180 228 186 Z';
  draw('der Fluss', picture(
    pencil(path(LAND, { fill: P.leaf })),
    pen(path(FRAME), path(HILLS, { 'stroke-width': 2 }), path(RIVER, { fill: 'paper' })),
    pencil(path(RIVER, { fill: P.sky })),
    pen(path(RIVER), path('M110 70 C116 74 122 76 128 76 M152 98 C160 102 166 106 172 112 M156 128 C146 134 132 138 118 142 M104 160 C92 166 82 172 74 180 M150 166 C140 172 132 178 128 186 M178 126 C182 134 182 140 180 146', { 'stroke-width': 1.8 }),
      path(STONES, { fill: 'paper', 'stroke-width': 1.8 }), path(tufts(22, 214), { 'stroke-width': 1.8 })),
  ));
}

{
  // The sea: no far shore, only the horizon, the waves coming in, a sail far out.
  const SEA = 'M8 96 H232 V180 C232 188 228 192 220 192 H20 C12 192 8 188 8 180 Z';
  draw('das Meer', picture(
    pencil(path(SEA, { fill: P.sky }), circle(194, 40, 14, { fill: P.ochre })),
    pen(path(FRAME), path('M8 96 H232', { 'stroke-width': 2 }), circle(194, 40, 14),
      path(`${waves(116, 18, 222, 17)} ${waves(140, 14, 226, 26.5)} ${waves(168, 12, 228, 36)}`, { 'stroke-width': 2 }),
      path('M48 92 H80 L75 98 H53 Z', { fill: 'paper', 'stroke-width': 2 }), path('M64 92 V58', { 'stroke-width': 2 }),
      path('M66 60 L66 88 L84 88 Z M62 64 L62 88 L48 88 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      path('M112 46 C116 42 120 42 123 46 C126 42 130 42 134 46 M140 62 C143 59 146 59 148 62 C150 59 153 59 156 62', { 'stroke-width': 2 })),
  ));
}

// ====================================================================================
// Animals.

{
  // The dog: standing, tail up, ears hanging, a collar.
  const DOG = 'M74 100 C90 96 130 96 150 98 C154 86 158 74 166 64 C172 58 184 58 190 64 C196 70 200 72 206 76 C210 80 208 88 202 88 L186 88 C180 92 174 98 170 108 C168 118 168 130 168 140 L170 170 C172 172 176 174 176 176 L158 176 L156 140 C140 142 118 142 102 140 L100 170 C102 172 106 174 106 176 L88 176 L84 146 C78 138 72 126 72 112 C72 106 72 102 74 100 Z';
  const FAR = 'M140 136 L140 170 C142 172 146 174 146 176 L130 176 L130 136 Z M112 136 L116 170 C118 172 122 174 122 176 L106 176 L104 136 Z M76 104 C64 96 56 84 58 70 C60 66 66 66 66 70 C66 82 72 92 82 98 Z';
  const EAR = 'M168 62 C160 64 156 76 160 88 C164 92 170 88 172 80 C174 72 174 66 168 62 Z';
  draw('der Hund', picture(
    pencil(path(FAR, { fill: P.camel })),
    pen(path(FAR), path(DOG, { fill: 'paper' })),
    pencil(path(DOG, { fill: P.camel }), path(EAR, { fill: P.brown }), path('M152 94 C160 100 168 104 176 102', { fill: 'none', stroke: P.coral, 'stroke-width': 6 })),
    pen(path(DOG), path(EAR), circle(186, 70, 2, { 'stroke-width': 2.4 }), circle(206, 79, 2, { 'stroke-width': 2.6 }), path('M150 91 C158 98 168 102 178 99 M154 98 C162 104 170 107 178 105', { 'stroke-width': 1.6 }),
      path('M158 170 H170 M88 170 H100', { 'stroke-width': 1.3 }), ground(40, 200)),
  ));
}

{
  // The cat: sitting, tail curled out behind, looking at us; a ginger tabby.
  const BODY = 'M128 84 C108 92 86 112 84 140 C82 160 90 172 100 176 H164 C164 172 160 170 158 168 L156 124 C156 108 154 96 150 86 Z';
  const TAIL = 'M96 170 C76 172 60 164 58 148 C56 138 64 134 68 138 C68 152 80 160 98 160 Z';
  const HEAD = 'M118 66 C118 54 122 46 126 40 L124 22 L138 37 C140 37 142 37 144 37 L158 22 L156 40 C160 46 162 54 162 66 C162 80 152 88 140 88 C128 88 118 80 118 66 Z';
  const INNER = 'M127 38 L126 28 L134 36 Z M153 38 L154 28 L146 36 Z';
  draw('die Katze', picture(
    pencil(path(`${TAIL} ${BODY}`, { fill: P.ochre })),
    pen(path(TAIL), path(BODY), path('M146 122 V172 M100 176 C96 160 104 142 118 138 C128 136 134 150 132 176', { 'stroke-width': 1.8 }),
      path('M100 112 C106 116 110 116 114 112 M90 128 C96 132 102 132 106 128 M66 146 L72 142 M74 156 L80 150', { 'stroke-width': 1.6 }), path(HEAD, { fill: 'paper' })),
    pencil(path(HEAD, { fill: P.ochre }), path(INNER, { fill: P.coral })),
    pen(path(HEAD), path(INNER, { 'stroke-width': 1.3 }), circle(131, 62, 2.4, { 'stroke-width': 2.4 }), circle(149, 62, 2.4, { 'stroke-width': 2.4 }),
      path('M137 70 H143 L140 74 Z', { 'stroke-width': 1.6 }), path('M140 74 C139 78 135 79 133 77 M140 74 C141 78 145 79 147 77 M134 44 L135 50 M140 42 V48 M146 44 L145 50', { 'stroke-width': 1.6 }),
      path('M128 72 L108 68 M128 76 L108 79 M152 72 L172 68 M152 76 L172 79', { 'stroke-width': 1.3 }), ground(40, 200)),
  ));
}

{
  // The bird: a blue tit on a branch, singing.
  const BODY = 'M84 96 C84 72 102 58 124 60 C146 62 160 78 158 98 C156 118 140 130 118 130 C98 130 84 116 84 96 Z';
  const BLUE = 'M88 80 C92 66 106 58 122 60 C116 66 112 72 112 78 C104 78 96 79 88 80 Z M118 84 C138 80 156 90 160 106 C146 112 126 108 116 96 Z M152 108 L188 118 L183 128 L148 118 Z';
  const BREAST = 'M86 100 C90 118 106 128 122 128 C126 118 124 106 116 98 C106 98 96 99 86 100 Z';
  const BRANCH = 'M26 142 C80 136 150 138 216 146 L216 154 C150 146 80 144 26 150 Z';
  draw('der Vogel', picture(
    pencil(path(BRANCH, { fill: P.brown })),
    pen(path(BRANCH), path('M178 145 L192 130 M192 130 C192 118 202 110 214 110 C214 122 204 130 192 130 Z M192 130 L208 115', { 'stroke-width': 2 }), path(BODY, { fill: 'paper' })),
    pencil(path(BLUE, { fill: P.sky }), path(BREAST, { fill: P.ochre })),
    pen(path(BODY), path(BLUE), path(BREAST, { 'stroke-width': 1.6 }), path('M86 86 L72 90 L86 94', { 'stroke-width': 2.2 }), circle(99, 84, 2.2, { 'stroke-width': 2.4 }),
      path('M110 128 L108 140 M122 128 L124 140 M104 142 L108 140 L112 142 M120 142 L124 140 L128 142', { 'stroke-width': 2 }),
      path('M62 74 C58 70 58 64 62 60 M54 80 C46 72 46 60 54 52', { 'stroke-width': 1.8 })),
  ));
}

{
  // The horse: standing, its mane along the crest, its tail hanging.
  const HORSE = 'M70 96 C92 88 132 90 150 88 C158 74 166 60 176 48 L178 34 L186 44 C192 48 198 54 204 62 C210 70 216 80 220 88 C222 94 218 98 212 98 C206 98 200 94 196 88 C190 94 184 102 180 112 C178 118 176 124 174 128 L174 170 L180 176 H164 L164 132 C142 136 118 136 100 132 C98 140 92 148 92 156 L94 170 L100 176 H84 L82 156 C80 146 82 138 78 128 C74 120 68 108 70 96 Z';
  const MANE = 'M148 90 C156 76 164 62 174 50 L180 48 C176 62 168 78 162 94 Z M180 46 C188 50 190 56 188 62 C184 58 182 52 180 46 Z';
  const FAR = 'M152 130 L152 170 L158 176 H142 L142 130 Z M118 130 C118 142 114 150 116 158 L118 170 L124 176 H108 L106 158 C106 148 110 140 108 130 Z M72 98 C58 104 52 126 54 154 C58 150 62 150 66 154 C64 132 68 114 76 104 Z';
  draw('das Pferd', picture(
    pencil(path(FAR, { fill: P.brown })),
    pen(path(FAR), path(HORSE, { fill: 'paper' })),
    pencil(path(HORSE, { fill: P.camel })),
    pen(path(HORSE), path(MANE, { fill: 'paper' })),
    pencil(path(MANE, { fill: P.brown })),
    pen(path(MANE), path('M156 84 L152 90 M163 72 L158 80 M170 60 L165 68', { 'stroke-width': 1.3 }), circle(192, 62, 2.2, { 'stroke-width': 2.4 }), circle(215, 90, 1.6, { 'stroke-width': 2 }),
      path('M164 170 H174 M84 170 H94', { 'stroke-width': 1.3 }), path('M150 134 C150 124 152 114 156 108', { 'stroke-width': 1.6 }), ground(36, 206)),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('DOUBT', 'An animal is any one of them: a dog would be der Hund, a horse das Pferd.', 'das Tier');

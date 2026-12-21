// Heftskizze — a word's picture, drawn as if in the learner's own Heft.
//
// A Königsblau fountain-pen line over coloured pencil (the owner chose this style on
// 2026-12-16; the grammar is docs/PICTOGRAMS.md, Part II). This file is the hand's
// machine half, and it is three things:
//
//   1. **The pencil box.** Twelve pencils and nothing else. The ink is never written
//      into a picture: the app inks it in the theme's accent when it draws it
//      (`components/Heft.tsx`), so die Tafel (the dark theme) draws every picture in
//      its own accent and no picture needs a second drawing.
//   2. **The gate's deterministic part.** `validateHeft` runs when a batch is built
//      (`scripts/heft/build.ts`) and again in the app, immediately before the markup
//      becomes an SVG. The runtime pass is the security boundary, as `validatePicto`'s
//      is: nothing survives it except `g`, `path`, `circle`, `ellipse` and `rect` with
//      plain geometry, the box's pencils, the paper token and a translate.
//   3. **The renderer.** A picture is stored as layers. A layer that names a pencil is
//      coloured pencil: the renderer offsets it by (2, 2) and runs it through the shared
//      `pencil` filter, so the colour slips the line the way real pencil does. Every
//      other layer is ink: the shared `ink` filter gives it the pen's wobble. The two
//      filters (`HEFT_FILTERS`) are defined once per document, never per picture.
//
// Nothing here knows German: a second language pair draws with the same box.

export const HEFT_W = 240;
export const HEFT_H = 200;
/** No point may come nearer the edge than this: the pen's half-width (2.75) and its
 *  wobble (±1.2) still stay on the board, and nothing touches the edge. */
export const HEFT_MARGIN = 4;
/** The pencil layer's slip, applied by the renderer and never authored. */
export const PENCIL_OFFSET = 2;
/** Two figures with a prop need about 5 KB; the level budget bounds the whole file. */
export const HEFT_MAX_BYTES = 8192;
export const HEFT_MAX_LAYERS = 8;
export const HEFT_MAX_PENCILS = 3;
const MAX_NODES = 200;
const MAX_DEPTH = 4;

/** The pencil box (2026-12-16). The mockup's six, a leaf green, a muted ochre, a brick
 *  red and three more skin tones. None is an article highlighter (`#bfe0ff`, `#ffc8de`,
 *  `#bdeccd`) or the key yellow (`#ffe45e`): `heft.test.ts` pins both. */
export const PENCILS = {
  camel: '#dba45e',
  coral: '#ef8a6a',
  sky: '#94c3e6',
  graphite: '#b3b7be',
  brown: '#8a5a3b',
  leaf: '#8cb369',
  ochre: '#d9b24c',
  brick: '#c0573e',
  skin1: '#f0c4a2',
  skin2: '#d9a27c',
  skin3: '#b07650',
  skin4: '#7a4e34',
} as const;
export type Pencil = keyof typeof PENCILS;
const PENCIL_HEX = new Set<string>(Object.values(PENCILS));
export const PENCIL_NAME: Record<string, Pencil> = Object.fromEntries(
  Object.entries(PENCILS).map(([k, v]) => [v, k as Pencil])) as Record<string, Pencil>;

/** The one colour token a picture may name besides its pencils: the ground it is drawn
 *  on. An object in front masks what is behind it with paper, and the renderer swaps
 *  the token for the host's surface (`--color-bg` on the feed, `--color-card` on a card). */
export const PAPER = 'paper';

/** The ink's weights. 2.6 is the pen; 4–5.5 is a figure's limbs; 1.3–1.8 is texture. */
export const INK_WIDTH = 2.6;
const INK_RANGE: [number, number] = [1.3, 5.5];
const PENCIL_RANGE: [number, number] = [2, 10];

/** The two filters, exactly as the guide gives them. Defined once per document. */
export const HEFT_FILTERS =
  '<filter id="hs-ink" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>'
  + '<filter id="hs-pencil" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.75" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="p"/><feDisplacementMap in="p" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>';

// ---------------------------------------------------------------------------------
// Parsing. The stored markup is a closed language: tags and attributes, no text.

interface Node { tag: string; attrs: Record<string, string>; kids: Node[]; at: number }

const NUM = /^-?\d+(?:\.\d)?$/;
const TAG = /<(\/?)([a-z]+)((?:\s[a-z-]+="[^"<>]*")*)\s*(\/?)>/y;

const GEOMETRY: Record<string, string[]> = {
  g: [],
  path: ['d'],
  circle: ['cx', 'cy', 'r'],
  ellipse: ['cx', 'cy', 'rx', 'ry'],
  rect: ['x', 'y', 'width', 'height', 'rx', 'ry'],
};
const PAINT = ['fill', 'stroke', 'stroke-width'];
const REQUIRED: Record<string, string[]> = {
  path: ['d'], circle: ['cx', 'cy', 'r'], ellipse: ['cx', 'cy', 'rx', 'ry'], rect: ['x', 'y', 'width', 'height'],
};

function parse(inner: string, errs: string[]): Node[] {
  const root: Node = { tag: '#root', attrs: {}, kids: [], at: 0 };
  const stack: Node[] = [root];
  let i = 0;
  let count = 0;
  while (i < inner.length) {
    TAG.lastIndex = i;
    const m = TAG.exec(inner);
    if (!m) { errs.push(`unexpected markup at ${i}: "${inner.slice(i, i + 32)}"`); return []; }
    const at = i;
    i = TAG.lastIndex;
    const [, close, tag, attrStr, self] = m;
    if (close) {
      const top = stack.pop();
      if (attrStr || self || !top || top.tag !== tag || stack.length === 0) { errs.push(`unbalanced </${tag}> at ${at}`); return []; }
      continue;
    }
    if (!(tag in GEOMETRY)) { errs.push(`<${tag}> not allowed`); return []; }
    const attrs: Record<string, string> = {};
    for (const a of attrStr.matchAll(/\s([a-z-]+)="([^"]*)"/g)) {
      if (a[1] in attrs) errs.push(`<${tag}> repeats ${a[1]}`);
      attrs[a[1]] = a[2];
    }
    const node: Node = { tag, attrs, kids: [], at };
    if (++count > MAX_NODES) { errs.push(`more than ${MAX_NODES} elements`); return []; }
    stack[stack.length - 1].kids.push(node);
    if (tag === 'g') {
      if (self) { errs.push(`empty <g> at ${at}`); continue; }
      stack.push(node);
      if (stack.length - 1 > MAX_DEPTH) { errs.push(`nested deeper than ${MAX_DEPTH}`); return []; }
    } else if (!self) { errs.push(`<${tag}> must close itself`); return []; }
  }
  if (stack.length !== 1) errs.push('unclosed <g>');
  return root.kids;
}

// ---------------------------------------------------------------------------------
// Geometry: every point, control points included, inside the board. A Bézier stays
// inside the hull of its control points, so checking them bounds the curve.

const ARGS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, Z: 0 };

function pathPoints(d: string, errs: string[]): [number, number][] {
  const pts: [number, number][] = [];
  if (!/^M/.test(d)) { errs.push(`path must start with M: "${d.slice(0, 24)}"`); return pts; }
  const tokens = d.match(/[MLHVCSQTZ]|-?\d+(?:\.\d+)?/g) ?? [];
  if (d.replace(/[MLHVCSQTZ]|-?\d+(?:\.\d+)?/g, '').replace(/[\s,]/g, '') !== '') {
    errs.push(`path has something other than M L H V C S Q T Z and numbers: "${d.slice(0, 32)}"`);
    return pts;
  }
  let i = 0; let x = 0; let y = 0; let sx = 0; let sy = 0;
  let cmd = '';
  while (i < tokens.length) {
    const t = tokens[i];
    if (/^[A-Z]$/.test(t)) { cmd = t; i++; if (cmd === 'Z') { x = sx; y = sy; continue; } }
    else if (!cmd || cmd === 'Z') { errs.push(`number without a command in "${d.slice(0, 24)}"`); return pts; }
    const n = ARGS[cmd];
    const args = tokens.slice(i, i + n);
    if (args.length < n || args.some((a) => !NUM.test(a))) {
      errs.push(`"${cmd}" needs ${n} numbers of at most one decimal in "${d.slice(0, 32)}"`);
      return pts;
    }
    i += n;
    const v = args.map(Number);
    if (cmd === 'M') { x = v[0]; y = v[1]; sx = x; sy = y; pts.push([x, y]); cmd = 'L'; }
    else if (cmd === 'L' || cmd === 'T') { x = v[0]; y = v[1]; pts.push([x, y]); }
    else if (cmd === 'H') { x = v[0]; pts.push([x, y]); }
    else if (cmd === 'V') { y = v[0]; pts.push([x, y]); }
    else {
      for (let k = 0; k < n; k += 2) pts.push([v[k], v[k + 1]]);
      x = v[n - 2]; y = v[n - 1];
    }
  }
  return pts;
}

/** Points, circles and boxes of one element, in its layer's coordinates. */
function extent(node: Node, errs: string[]): [number, number, number, number] | null {
  const a = node.attrs;
  const num = (k: string) => Number(a[k]);
  switch (node.tag) {
    case 'path': {
      const pts = pathPoints(a.d ?? '', errs);
      if (!pts.length) return null;
      const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
      return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    }
    case 'circle': {
      if (!(num('r') > 0)) errs.push('circle r must be positive');
      return [num('cx') - num('r'), num('cy') - num('r'), num('cx') + num('r'), num('cy') + num('r')];
    }
    case 'ellipse': {
      if (!(num('rx') > 0) || !(num('ry') > 0)) errs.push('ellipse radii must be positive');
      return [num('cx') - num('rx'), num('cy') - num('ry'), num('cx') + num('rx'), num('cy') + num('ry')];
    }
    case 'rect': {
      if (!(num('width') > 0) || !(num('height') > 0)) errs.push('rect needs a positive size');
      if ((a.rx && num('rx') * 2 > num('width')) || (a.ry && num('ry') * 2 > num('height'))) errs.push('rect corner radius larger than the rect');
      return [num('x'), num('y'), num('x') + num('width'), num('y') + num('height')];
    }
  }
  return null;
}

// ---------------------------------------------------------------------------------
// Layers.

export type LayerKind = 'pencil' | 'ink';

function paints(n: Node, out: Set<string>) {
  for (const k of ['fill', 'stroke']) if (n.attrs[k] !== undefined) out.add(n.attrs[k]);
  n.kids.forEach((c) => paints(c, out));
}

/** A layer that names any pencil is coloured pencil; every other layer is ink. */
function kindOf(layer: Node): LayerKind {
  const used = new Set<string>();
  paints(layer, used);
  return [...used].some((v) => PENCIL_HEX.has(v)) ? 'pencil' : 'ink';
}

interface Walk { kind: LayerKind; dx: number; dy: number; fill?: string; stroke?: string }

export interface HeftReport {
  errors: string[];
  layers: LayerKind[];
  pencils: string[];
  /** The drawing's extent on the board, pencil slip included. */
  box: [number, number, number, number] | null;
}

/** Every rule the hand can check without rendering. `errors` empty means valid. */
export function inspectHeft(inner: string): HeftReport {
  const errs: string[] = [];
  const report: HeftReport = { errors: errs, layers: [], pencils: [], box: null };
  if (typeof inner !== 'string' || inner.length === 0) { errs.push('empty'); return report; }
  if (inner.length > HEFT_MAX_BYTES) errs.push(`${inner.length} bytes (max ${HEFT_MAX_BYTES})`);
  if (!/^[\x20-\x7e]*$/.test(inner)) { errs.push('only printable ASCII'); return report; }
  const top = parse(inner, errs);
  if (errs.length) return report;
  if (top.length === 0) { errs.push('no layers'); return report; }
  if (top.length > HEFT_MAX_LAYERS) errs.push(`${top.length} layers (max ${HEFT_MAX_LAYERS})`);
  const pencils = new Set<string>();
  let box: [number, number, number, number] | null = null;
  const lo = HEFT_MARGIN; const hiX = HEFT_W - HEFT_MARGIN; const hiY = HEFT_H - HEFT_MARGIN;

  // Each layer's own box: the renderer's filter region is that box plus 4%, so a layer
  // with no width or no height (one straight line) draws nothing.
  let layerBox: [number, number, number, number] | null = null;
  const visit = (n: Node, w: Walk) => {
    const a = n.attrs;
    const allowed = new Set([...GEOMETRY[n.tag], ...PAINT, ...(n.tag === 'g' ? ['transform'] : [])]);
    for (const k of Object.keys(a)) if (!allowed.has(k)) errs.push(`<${n.tag} ${k}> not allowed`);
    for (const k of REQUIRED[n.tag] ?? []) if (a[k] === undefined) errs.push(`<${n.tag}> needs ${k}`);
    for (const k of GEOMETRY[n.tag]) if (k !== 'd' && a[k] !== undefined && !NUM.test(a[k])) errs.push(`<${n.tag} ${k}="${a[k]}"> must be a number with at most one decimal`);
    let { dx, dy } = w;
    if (a.transform !== undefined) {
      const t = /^translate\((-?\d+(?:\.\d)?)[ ,](-?\d+(?:\.\d)?)\)$/.exec(a.transform);
      if (!t) errs.push(`transform "${a.transform}": only translate(x y)`);
      else { dx += Number(t[1]); dy += Number(t[2]); }
    }
    if (a['stroke-width'] !== undefined) {
      const sw = Number(a['stroke-width']);
      const [min, max] = w.kind === 'ink' ? INK_RANGE : PENCIL_RANGE;
      if (!NUM.test(a['stroke-width'])) errs.push(`stroke-width "${a['stroke-width']}" is not a number with at most one decimal`);
      else if (sw < min || sw > max) errs.push(`${w.kind} stroke-width ${sw} outside ${min}–${max}`);
    }
    const fill = a.fill ?? w.fill;
    const stroke = a.stroke ?? w.stroke;
    if (a.fill !== undefined) {
      const ok = w.kind === 'pencil' ? (PENCIL_HEX.has(a.fill) || a.fill === 'none') : (a.fill === PAPER || a.fill === 'none');
      if (!ok) errs.push(`${w.kind} layer: fill="${a.fill}" not allowed`);
      if (PENCIL_HEX.has(a.fill)) pencils.add(a.fill);
    }
    if (a.stroke !== undefined) {
      const ok = w.kind === 'pencil' ? (PENCIL_HEX.has(a.stroke) || a.stroke === 'none') : a.stroke === 'none';
      if (!ok) errs.push(`${w.kind} layer: stroke="${a.stroke}" not allowed`);
      if (PENCIL_HEX.has(a.stroke)) pencils.add(a.stroke);
    }
    if (n.tag === 'g') { n.kids.forEach((c) => visit(c, { kind: w.kind, dx, dy, fill, stroke })); return; }
    if (w.kind === 'pencil') {
      // A pencil shape with no pencil would paint in black, which is not in the box.
      if (fill === undefined) errs.push(`pencil <${n.tag}> at ${n.at} has no pencil fill`);
      else if (fill === 'none' && (stroke === undefined || stroke === 'none')) errs.push(`pencil <${n.tag}> at ${n.at} draws nothing`);
    }
    const e = extent(n, errs);
    if (!e) return;
    const slip = w.kind === 'pencil' ? PENCIL_OFFSET : 0;
    const b: [number, number, number, number] = [e[0] + dx + slip, e[1] + dy + slip, e[2] + dx + slip, e[3] + dy + slip];
    if (b[0] < lo || b[1] < lo || b[2] > hiX || b[3] > hiY) {
      errs.push(`<${n.tag}> at ${n.at} leaves the board (${b.map((v) => Math.round(v)).join(', ')})`);
    }
    box = box ? [Math.min(box[0], b[0]), Math.min(box[1], b[1]), Math.max(box[2], b[2]), Math.max(box[3], b[3])] : b;
    layerBox = layerBox ? [Math.min(layerBox[0], b[0]), Math.min(layerBox[1], b[1]), Math.max(layerBox[2], b[2]), Math.max(layerBox[3], b[3])] : b;
  };

  for (const layer of top) {
    if (layer.tag !== 'g') { errs.push(`<${layer.tag}> at the top level: a picture is a list of <g> layers`); continue; }
    const kind = kindOf(layer);
    report.layers.push(kind);
    layerBox = null;
    visit(layer, { kind, dx: 0, dy: 0 });
    const lb = layerBox as [number, number, number, number] | null;
    if (lb && (lb[2] - lb[0] < 1 || lb[3] - lb[1] < 1)) errs.push(`layer ${report.layers.length} is one straight line: the filter needs a box with width and height`);
  }
  if (pencils.size > HEFT_MAX_PENCILS) errs.push(`${pencils.size} pencils (max ${HEFT_MAX_PENCILS})`);
  report.pencils = [...pencils];
  report.box = box;
  return report;
}

/** Every rule the hand can check without rendering. Empty means valid. */
export function validateHeft(inner: string): string[] {
  return inspectHeft(inner).errors;
}

// ---------------------------------------------------------------------------------
// Rendering.

/** The top-level layers of a picture, as markup, with their kind. Assumes `inner`
 *  passed `validateHeft`; never call it on anything that has not. */
function layersOf(inner: string): { kind: LayerKind; markup: string }[] {
  const out: { kind: LayerKind; markup: string }[] = [];
  const top = parse(inner, []);
  for (let k = 0; k < top.length; k++) {
    const start = top[k].at;
    const end = k + 1 < top.length ? top[k + 1].at : inner.length;
    out.push({ kind: kindOf(top[k]), markup: inner.slice(start, end) });
  }
  return out;
}

export interface HeftRender {
  /** Attribute values for the root; a number is pixels. Default: the board's size. */
  width?: number | string;
  height?: number | string;
  /** The ground the picture sits on, for the paper masks: a CSS colour or `var(…)`. */
  paper?: string;
  /** The pen. `currentColor` in the app, so the host's accent inks it. */
  ink?: string;
}

/** The layers of a picture, wrapped in the shared filters: the inside of an `<svg>`
 *  whose viewBox is the board. Assumes `inner` passed `validateHeft`. */
export function heftLayers(inner: string, o: Pick<HeftRender, 'paper' | 'ink'> = {}): string {
  const paper = o.paper ?? 'var(--color-card)';
  const ink = o.ink ?? 'currentColor';
  return layersOf(inner).map(({ kind, markup }) => kind === 'pencil'
    ? `<g filter="url(#hs-pencil)" transform="translate(${PENCIL_OFFSET} ${PENCIL_OFFSET})" stroke-linecap="round" stroke-linejoin="round">${markup}</g>`
    : `<g filter="url(#hs-ink)" fill="none" stroke="${ink}" stroke-width="${INK_WIDTH}" stroke-linecap="round" stroke-linejoin="round">`
      + `${markup.replace(/ fill="paper"/g, ` style="fill:${paper}"`)}</g>`).join('');
}

/** A standalone document with its own filters. The app draws it once to a bitmap,
 *  on a ground of `none` with the ink and paper of the theme (`components/Heft.tsx`:
 *  set inline, the filters cost frames on every paint); review sheets and blind
 *  recognition paint a ground. Assumes `inner` passed `validateHeft`. */
export function heftDocument(inner: string, o: HeftRender & { ground?: string } = {}): string {
  const ground = o.ground ?? o.paper ?? '#ffffff';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HEFT_W} ${HEFT_H}" width="${o.width ?? HEFT_W}" height="${o.height ?? HEFT_H}">`
    + `<defs>${HEFT_FILTERS}</defs><rect width="${HEFT_W}" height="${HEFT_H}" fill="${ground}"/>`
    + `${heftLayers(inner, { paper: o.paper ?? ground, ink: o.ink ?? '#2b3ea6' })}</svg>`;
}

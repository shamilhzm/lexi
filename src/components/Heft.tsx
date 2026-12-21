// A word's Heftskizze: its picture, drawn as if in the learner's own Heft.
//
// Shown where a learner meets a word (the feed's slot, the full entry) and where they
// have already answered it (the card's back). Never where a word is tested: a picture
// on a card's front, in a drill, in a unit's test or in Prüfung would answer the
// question it asks. Never on a dictionary entry either, which is not a card
// (docs/PICTOGRAMS.md, Part II). One style only: a word without a Heftskizze shows no
// picture, never an old pictogram.
//
// The pictures are one file per level (`public/data/heft/<level>.json`, id → stored
// markup), fetched the first time a word of that level asks for its picture and never
// on the boot path. Each one passes `validateHeft` again here, before it becomes an
// SVG: the build checked it, and this second check is the security boundary.
//
// **Drawn once, shown as an image** *(2026-12-21)*. The pencil grain and the ink's
// wobble are SVG filters, and set inline WebKit runs them again whenever a slot is
// painted: on the iPhone SE simulator an automatic scroll through 23 feed slots had a
// p99 frame of 32 ms and 9 frames over 34 ms. Each picture is now drawn once, at the
// device's pixel density, to a PNG, and the same scroll ran at a p99 of 18 ms with no
// frame over 34 ms, as it did with the filters switched off. The ink is the theme's
// accent and the paper masks take the surface the picture sits on (the caller names
// it), both read when the picture is drawn, so die Tafel (the dark theme) draws its
// own copy.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { HEFT_W, HEFT_H, heftDocument, validateHeft } from '../lib/heft.ts';

const raw = new Map<string, string>();
const checked = new Map<string, string | null>();
const levels = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
let index: Promise<string[]> | null = null;

const get = (path: string): Promise<unknown> =>
  fetch(`${import.meta.env.BASE_URL || '/'}data/heft/${path}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);

function load(level: string): Promise<void> {
  const known = levels.get(level);
  if (known) return known;
  index ??= get('index.json').then((i) => Object.keys((i as { levels?: Record<string, number> } | null)?.levels ?? {}));
  const p = index.then(async (have) => {
    if (!have.includes(level)) return;
    const m = await get(`${level}.json`);
    if (m && typeof m === 'object') {
      for (const [id, inner] of Object.entries(m as Record<string, unknown>)) if (typeof inner === 'string') raw.set(id, inner);
    }
    listeners.forEach((fn) => fn());
  });
  levels.set(level, p);
  return p;
}

/** The picture's markup if it passes the validator; each word is checked once. */
function picture(id: string): string | null {
  if (!checked.has(id)) {
    const inner = raw.get(id);
    if (inner === undefined) return null;
    checked.set(id, validateHeft(inner).length === 0 ? inner : null);
  }
  return checked.get(id) ?? null;
}

const levelOf = (id: string) => /^[a-z]+:([A-C][12]):/.exec(id)?.[1] ?? null;

// ── The bitmap ───────────────────────────────────────────────────────────────────

/** A CSS colour as given, or the value a `var(--token)` has on the root right now. */
function resolve(color: string): string {
  const m = /^var\((--[\w-]+)\)$/.exec(color.trim());
  return m ? getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || '#ffffff' : color;
}

/** Draws the picture `w` pixels wide and returns it as a PNG object URL. */
async function paint(inner: string, w: number, ink: string, paper: string): Promise<string | null> {
  const h = Math.round((w * HEFT_H) / HEFT_W);
  const doc = heftDocument(inner, { width: w, height: h, ink, paper, ground: 'none' });
  const svg = URL.createObjectURL(new Blob([doc], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = svg;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')?.drawImage(img, 0, 0, w, h);
    const png = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
    canvas.width = canvas.height = 0; // the backing store goes now, not at the next GC
    return png ? URL.createObjectURL(png) : null;
  } catch {
    return null; // no picture, as for a word without one
  } finally {
    URL.revokeObjectURL(svg);
  }
}

interface Drawn { p: Promise<string | null>; url?: string | null }
const drawn = new Map<string, Drawn>();
/** About 64 pictures' PNGs at most; the oldest finished one goes first. An `<img>`
 *  that has already loaded keeps its picture when its URL is revoked. */
const KEEP = 64;
let queue: Promise<unknown> = Promise.resolve();

/** One picture at a time, each in a task of its own, so a page of slots coming near
 *  together never holds the main thread for longer than one drawing. */
function bitmap(key: string, inner: string, w: number, ink: string, paper: string): Promise<string | null> {
  const known = drawn.get(key);
  if (known) return known.p;
  const entry: Drawn = {
    p: queue.then(() => new Promise((r) => setTimeout(r, 0))).then(() => paint(inner, w, ink, paper)),
  };
  void entry.p.then((url) => { entry.url = url; });
  queue = entry.p;
  drawn.set(key, entry);
  for (const [k, e] of drawn) {
    if (drawn.size <= KEEP) break;
    if (e.url === undefined) continue; // still drawing: someone is waiting for it
    drawn.delete(k);
    if (e.url) URL.revokeObjectURL(e.url);
  }
  return entry.p;
}

// ── When to draw ─────────────────────────────────────────────────────────────────
// The feed mounts its slots a page at a time and never unmounts one, so drawing at
// mount would put a page of drawings into its first second. A picture is drawn when
// it comes within a screen and a half of its scroll container. The observer's root
// has to be that container: a margin on the viewport never reaches past the feed's
// own scroller.

const byRoot = new WeakMap<Element, IntersectionObserver>();
let viewportObserver: IntersectionObserver | null = null;
const wakers = new WeakMap<Element, () => void>();

function scrollRoot(el: Element): Element | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if (o === 'auto' || o === 'scroll') return p;
  }
  return null;
}

function whenNear(el: Element, fn: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') { fn(); return () => {}; }
  const root = scrollRoot(el);
  let io = root ? byRoot.get(root) : viewportObserver;
  if (!io) {
    io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) wakers.get(e.target)?.();
    }, { root, rootMargin: '150% 0px' });
    if (root) byRoot.set(root, io); else viewportObserver = io;
  }
  const observer = io;
  wakers.set(el, () => { observer.unobserve(el); wakers.delete(el); fn(); });
  observer.observe(el);
  return () => { observer.unobserve(el); wakers.delete(el); };
}

// ── The theme ────────────────────────────────────────────────────────────────────
// `theme.ts` sets a class on <html>; one observer tells every picture.

const themeListeners = new Set<() => void>();
let themeObserver: MutationObserver | null = null;
function onTheme(fn: () => void): () => void {
  themeListeners.add(fn);
  if (!themeObserver && typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(() => themeListeners.forEach((f) => f()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  return () => { themeListeners.delete(fn); };
}
const themeNow = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

export default function Heft({ id, width = 260, px, paper = 'var(--color-bg)', className = '', style, caption }: {
  id: string;
  /** CSS width; the height follows the board, 240 × 200. */
  width?: number | string;
  /** How wide to draw it, in CSS pixels, when `width` is not a number: its widest. */
  px?: number;
  /** The surface the picture sits on, for its paper masks: a CSS colour or `var(…)`. */
  paper?: string;
  className?: string;
  /** Style for the outer element (the feed collapses its gap with the picture). */
  style?: CSSProperties;
  /** A line under the picture where a learner stops to read (the full entry). */
  caption?: string;
}) {
  const [, bump] = useState(0);
  const level = levelOf(id);
  useEffect(() => {
    if (!level || raw.has(id)) return;
    const fn = () => bump((n) => n + 1);
    listeners.add(fn);
    void load(level);
    return () => { listeners.delete(fn); };
  }, [id, level]);
  const inner = picture(id);

  const box = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    return whenNear(el, () => setNear(true));
  }, [inner, near]);

  const theme = useSyncExternalStore(onTheme, themeNow, () => 'light');
  const want = `${id}|${theme}|${paper}`;
  const [shown, setShown] = useState<{ key: string; url: string | null } | null>(null);
  const [resized, setResized] = useState(0);
  useEffect(() => {
    if (!inner || !near) return;
    if (!box.current?.offsetWidth) {
      // Collapsed to nothing (the feed on a short screen): nothing to draw until a
      // resize gives it room, as when a phone turns to landscape and back.
      const again = () => setResized((n) => n + 1);
      addEventListener('resize', again, { once: true });
      return () => removeEventListener('resize', again);
    }
    let live = true;
    const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    const w = Math.round((px ?? (typeof width === 'number' ? width : HEFT_W)) * dpr);
    const ink = resolve('var(--color-accent)');
    const ground = resolve(paper);
    void bitmap(`${id}|${w}|${ink}|${ground}`, inner, w, ink, ground).then((url) => { if (live) setShown({ key: want, url }); });
    return () => { live = false; };
  }, [id, inner, near, want, paper, width, px, resized]);

  if (!inner) return null;
  // While a new theme's copy is drawn the old one stays; another word's never shows.
  const url = shown && (shown.key === want || shown.key.startsWith(`${id}|`)) ? shown.url : null;
  const art = (
    <span ref={box} aria-hidden="true" className="block mx-auto"
      style={{ width, maxWidth: '100%', aspectRatio: `${HEFT_W} / ${HEFT_H}` }}>
      {url && <img src={url} alt="" decoding="async" draggable={false}
        className="block w-full h-full pointer-events-none select-none" />}
    </span>
  );
  if (!caption) return <span aria-hidden="true" className={`block ${className}`} style={style}>{art}</span>;
  return (
    // Hidden from screen readers with the picture it labels: the word is the content.
    <figure aria-hidden="true" className={`flex flex-col items-center ${className}`} style={style}>
      {art}
      <figcaption className="text-2xs text-dim mt-0.5">{caption}</figcaption>
    </figure>
  );
}

// Focus that survives its control *(2026-12-26)*.
//
// Answering disables the options, the next card replaces the grade keys, and opening a
// page unmounts the button that opened it. Each time the browser drops focus on
// `<body>`, and a keyboard or screen-reader user starts again at the top of the
// document: past the skip link and nine controls of chrome, after every answer. The
// layers already hand focus back when they close (components/Layer.tsx); this does the
// same for everything that happens inside a page.
//
// One listener rather than an effect in every view, because the rule is one rule: when
// the control that was just pressed is gone or disabled and nothing else took focus,
// focus goes to what the press led to. That is, in the nearest part of the page that is
// still there:
//
//   1. the control marked `data-focus-next` (a quiz's *Weiter*), or
//   2. its heading, or
//   3. that part itself.
//
// It never moves focus that is somewhere, so a view that places its own (a typed
// answer's field, a guess in a film) wins without knowing about this.

/** Parts of the page worth landing in, nearest first. */
const SCOPE = '[data-focus-scope], [role=dialog], main';

interface Pressed { el: HTMLElement; scopes: HTMLElement[] }

const usable = (el: Element) => !el.closest('[inert], [aria-hidden=true]') && el.getClientRects().length > 0;

/** Where focus should land once `scopes` have settled; exported for the test. */
export function landing(scopes: readonly HTMLElement[], ok: (el: Element) => boolean = usable): HTMLElement | null {
  const scope = scopes.find((s) => s.isConnected && ok(s));
  if (!scope) return null;
  const pick = (sel: string) => [...scope.querySelectorAll<HTMLElement>(sel)].find(ok);
  return pick('[data-focus-next]:not(:disabled)') ?? (scope.hasAttribute('data-focus-scope') ? scope : pick('h1, h2')) ?? scope;
}

export function keepFocus(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const settle = (p: Pressed) => {
    const now = document.activeElement;
    if (now && now !== document.body) return;
    if (p.el.isConnected && !(p.el as HTMLButtonElement).disabled && usable(p.el)) return;
    const to = landing(p.scopes);
    if (!to) return;
    if (to.tabIndex < 0 && !to.hasAttribute('tabindex')) to.tabIndex = -1;
    // The view decides where it scrolls; this only says where the reader is.
    to.focus({ preventScroll: true });
  };
  const watch = (el: HTMLElement | null) => {
    if (!el) return;
    const scopes: HTMLElement[] = [];
    for (let s = el.closest<HTMLElement>(SCOPE); s; s = s.parentElement?.closest<HTMLElement>(SCOPE) ?? null) scopes.push(s);
    if (!scopes.length) return;
    clearTimeout(timer);
    // After React has committed. A timer and not a frame: a hidden tab has none.
    timer = setTimeout(() => settle({ el, scopes }), 60);
  };
  const onClick = (e: MouseEvent) => watch((e.target as Element | null)?.closest?.<HTMLElement>('button, a, [role=button]') ?? null);
  // A key can answer too: Enter in a typed drill's field, 1 to 4 in a quiz, → on a card.
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Tab' || e.altKey || e.metaKey || e.ctrlKey) return;
    const el = document.activeElement;
    if (el instanceof HTMLElement && el !== document.body) watch(el);
  };
  document.addEventListener('click', onClick, true);
  document.addEventListener('keydown', onKey, true);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('keydown', onKey, true);
  };
}

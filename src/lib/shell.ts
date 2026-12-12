// The web's half of the Mac app's door *(2026-12-11)*.
//
// `mac/` wraps the web build in a window and defines `window.__lexiShell` before any
// page script runs (lib/platform.ts). This module answers what the shell asks — a
// backup to write to disk, whether there is anything worth keeping, a restore the
// learner chose — and turns what the shell sends — a menu command, a word looked up
// from another app, a text to scan — into the same navigation a tap makes.
//
// **It is a door, not a second app** (VISION, *The web is the product*). Nothing here
// grades, schedules or writes a card: a word looked up from Safari opens the search
// sheet, a text sent from Mail opens the scanner, and from there the learner does
// what they would do on the web. Every command is checked against a closed list
// before it touches anything, because the shell is not the only thing that can
// reach a page's globals.
//
// The desktop widgets are fed from here too: the shell asks for a deck (`lib/widget.ts`)
// when the page connects and whenever the page says the learner's state moved.
//
// Loaded only inside the Mac app (`App.tsx` imports it lazily), so the web's entry
// does not carry it.
import {
  exportBackup, flushProgress, hasLearnerWork, importData, isHydrated, reminderTime, reviewedToday, subscribe,
} from '../store.ts';
import { macShell } from './platform.ts';
import { BODY, TITLE } from './reminder.ts';
import { currentWidgetDeck, type WidgetDeck, type WidgetHour } from './widget.ts';
import { WORDS } from '../data/index.ts';

/** Where a menu command may send the learner: the doors and the pages one tap
 *  from them. Anything else is not a place a menu names. */
export const SHELL_VIEWS = [
  'feed', 'session', 'kurs', 'words', 'exam', 'progress', 'profile', 'settings', 'text',
] as const;
export type ShellView = typeof SHELL_VIEWS[number];

/** A lookup is a word or a phrase. A selection longer than this is a text, and
 *  belongs in the scanner. */
export const LOOKUP_MAX = 80;
/** The scanner reads a text, not a book: past this a pasted selection is cut. */
export const SCAN_MAX = 20_000;

export type ShellCommand =
  | { kind: 'go'; view: ShellView }
  | { kind: 'search'; text: string }
  | { kind: 'scan'; text: string }
  | { kind: 'export' }
  | { kind: 'status' }
  | { kind: 'flush' }
  | { kind: 'restore'; json: string }
  | { kind: 'deck'; keep: WidgetHour[] }
  | { kind: 'reminder' }
  | { kind: 'cards' };

/** The hours a deck may carry back. More is not a deck the shell wrote. */
const KEEP_MAX = 200;

/** One line of text, the way a lookup wants it: whitespace folded, quotes and
 *  trailing punctuation a selection drags along dropped. */
export function lookupText(raw: string): string {
  const one = raw.replace(/\s+/g, ' ').trim()
    .replace(/^[„“"'‚‘«»([]+/u, '')
    .replace(/[“”"'‘’«»)\].,;:!?…]+$/u, '')
    .trim();
  return one.length > LOOKUP_MAX ? one.slice(0, LOOKUP_MAX).trimEnd() : one;
}

/** Check a command against the closed list. Pure, for the test: anything that is
 *  not exactly one of these shapes is refused, never guessed at. */
export function parseCommand(x: unknown): ShellCommand | null {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  const c = x as Record<string, unknown>;
  switch (c.kind) {
    case 'go':
      return typeof c.view === 'string' && (SHELL_VIEWS as readonly string[]).includes(c.view)
        ? { kind: 'go', view: c.view as ShellView } : null;
    case 'search':
      // An empty search is the sheet with nothing typed yet: ⌘F.
      if (c.text === undefined) return { kind: 'search', text: '' };
      return typeof c.text === 'string' ? { kind: 'search', text: lookupText(c.text) } : null;
    case 'scan': {
      if (typeof c.text !== 'string') return null;
      const text = c.text.trim().slice(0, SCAN_MAX);
      return text ? { kind: 'scan', text } : null;
    }
    case 'export': case 'status': case 'flush': case 'reminder': case 'cards':
      return { kind: c.kind };
    case 'restore':
      return typeof c.json === 'string' && c.json.length > 0 ? { kind: 'restore', json: c.json } : null;
    case 'deck': {
      // The hours the widget already shows. A hint, not an instruction: a row that is
      // not an hour and a card id is dropped rather than refusing the deck.
      if (c.keep !== undefined && !Array.isArray(c.keep)) return null;
      const keep = ((c.keep as unknown[] | undefined) ?? []).slice(0, KEEP_MAX).filter((k): k is WidgetHour => {
        const r = k as Record<string, unknown> | null;
        return !!r && typeof r.at === 'number' && Number.isFinite(r.at) && typeof r.id === 'string' && r.id.length > 0 && r.id.length <= 200;
      }).map((k) => ({ at: k.at, id: k.id }));
      return { kind: 'deck', keep };
    }
    default:
      return null;
  }
}

/** What the page does with the commands that move the learner. App.tsx supplies it. */
export interface ShellUi {
  go(view: ShellView): void;
  search(text: string): void;
  scan(text: string): void;
}

/** The learner's reminder, for the Mac to schedule (mac/Sources/Reminders.swift). */
export interface ShellReminder { time: string | null; reviewedToday: boolean; title: string; body: string }

/** A card for Spotlight: id, term, gloss, level (mac/Sources/Spotlight.swift). */
export type SpotlightRow = [string, string, string, string];

export type ShellReply =
  | {
    ok: true; json?: string; empty?: boolean; hydrated?: boolean; deck?: WidgetDeck;
    reminder?: ShellReminder; cards?: SpotlightRow[];
  }
  | { ok: false; error: string };

/** Answer one command. Exported for the test; `connectShell` is the live caller. */
export async function answer(cmd: ShellCommand, ui: ShellUi, reload: () => void = () => location.reload()): Promise<ShellReply> {
  switch (cmd.kind) {
    case 'go': ui.go(cmd.view); return { ok: true };
    case 'search': ui.search(cmd.text); return { ok: true };
    case 'scan': ui.scan(cmd.text); return { ok: true };
    case 'status': return { ok: true, hydrated: isHydrated(), empty: !hasLearnerWork() };
    case 'flush': flushProgress(); return { ok: true };
    case 'deck': return { ok: true, deck: currentWidgetDeck(cmd.keep) };
    case 'reminder':
      return { ok: true, reminder: { time: reminderTime(), reviewedToday: reviewedToday(), title: TITLE, body: BODY } };
    case 'cards':
      // The corpus, never the learner: nothing about what is saved, due or known.
      return { ok: true, cards: WORDS.filter((w) => w.kind === 'word').map((w) => [w.id, w.term, w.en, w.level]) };
    case 'export':
      // The grade made a moment ago is in memory, not yet on disk: write it first, so
      // the backup and the store agree about the last thing the learner did.
      flushProgress();
      try {
        return { ok: true, json: await exportBackup(), empty: !hasLearnerWork() };
      } catch (err) {
        return { ok: false, error: (err as Error).message };
      }
    case 'restore':
      try {
        await importData(cmd.json);
      } catch (err) {
        return { ok: false, error: (err as Error).message };
      }
      // As Settings does: re-hydrate from what was just written. Deferred so the
      // reply reaches the shell before the page goes.
      setTimeout(reload, 50);
      return { ok: true };
  }
}

/** Install the page's answers, and tell the shell the page is ready for commands.
 *  Returns a disconnect for React's cleanup. A no-op outside the Mac app. */
export function connectShell(ui: ShellUi): () => void {
  const shell = macShell();
  if (!shell) return () => {};
  let live = true;
  shell.register(async (raw) => {
    const cmd = parseCommand(raw);
    if (!cmd) return { ok: false, error: 'unknown command' } satisfies ShellReply;
    if (!live) return { ok: false, error: 'not ready' } satisfies ShellReply;
    return answer(cmd, ui);
  });
  void shell.post({ kind: 'ready' }).catch(() => {});
  // The widgets follow the learner: a save, a grade or a level change reaches the
  // desktop once things settle, not on every keystroke of a session.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const unsubscribe = subscribe(() => {
    clearTimeout(timer);
    timer = setTimeout(() => { void shell.post({ kind: 'changed' }).catch(() => {}); }, CHANGED_SETTLE_MS);
  });
  return () => { live = false; clearTimeout(timer); unsubscribe(); };
}

/** How long the store must be quiet before the shell is told it moved. */
export const CHANGED_SETTLE_MS = 5_000;

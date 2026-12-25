// A person saying a word, when the learner presses for it *(2026-12-22)*.
//
// The recordings are volunteers' own, made for Wiktionary and kept on Wikimedia Commons
// (VISION, *A human voice for single words*; ATTRIBUTIONS 3c). Lexi ships trimmed and
// levelled copies: one small MP3 a word, and one file a level that names who said each
// word and under which licence (`scripts/corpus/voice/`). The level's file is fetched the
// first time a word of that level is on screen, and a clip when it is pressed. Nothing is
// fetched ahead, nothing plays by itself, and no model speaks here.
//
// Played through Web Audio, in the context the two tones use. So the
// Content-Security-Policy keeps `media-src 'none'`, the worker needs no range requests, and
// one second of sound does not put a player on the lock screen.
//
// **A play is not evidence.** This file imports no store: hearing a word is not recalling
// it, and a press writes no schedule, no exposure and no bookmark.
import { audioContext, audioSession, dropAudioContext } from './sound.ts';

/** The levels with recordings. `voice-clips.test.ts` holds this to what is in `public/data/voice`. */
export const VOICE_LEVELS: readonly string[] = ['A1', 'A2'];

export interface Recording {
  clip: string;
  /** Who is speaking, as they asked to be credited. */
  by: string;
  licence: string;
  /** Empty for the public domain. */
  licenceUrl: string;
  /** The original on Commons. */
  page: string;
}
/** `public/data/voice/<level>.json`: each clip is its file name, its speaker and its
 *  licence as places in the two lists, and the original's title. */
export interface VoiceFile { speakers: string[]; licences: [string, string][]; clips: Record<string, [string, number, number, string]> }

export const commonsPage = (file: string): string => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;

export type Hearing = 'loading' | 'playing' | 'offline' | 'failed';

const known = new Map<string, Recording>();
const levels = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
const root = () => `${import.meta.env.BASE_URL || '/'}data/voice/`;
const levelOf = (id: string) => /^voc:([A-C][12]):/.exec(id)?.[1] ?? '';

export const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const changed = () => listeners.forEach((fn) => fn());

/** Learn which words of this card's level can be heard. Asked by every word on screen and
 *  fetched once. A failed fetch is forgotten, so the next word tries again. */
export function loadVoice(id: string): Promise<void> {
  const level = levelOf(id);
  if (!VOICE_LEVELS.includes(level)) return Promise.resolve();
  const asked = levels.get(level);
  if (asked) return asked;
  const p = fetch(`${root()}${level}.json`).then((r) => (r.ok ? r.json() : null)).then((f: VoiceFile | null) => {
    if (!f?.clips) return;
    for (const [card, [name, who, under, file]] of Object.entries(f.clips)) {
      known.set(card, {
        clip: `${root()}${level}/${name}.mp3`, by: f.speakers[who], licence: f.licences[under][0], licenceUrl: f.licences[under][1],
        page: commonsPage(file),
      });
    }
    changed();
  }).catch(() => { levels.delete(level); });
  levels.set(level, p);
  return p;
}

export const recordingOf = (id: string): Recording | null => known.get(id) ?? null;

/** Every clip's address, for the offline download (`offline.ts`). */
export async function clipUrls(): Promise<string[]> {
  await Promise.all(VOICE_LEVELS.map((l) => loadVoice(`voc:${l}:`)));
  return [...new Set([...known.values()].map((r) => r.clip))];
}

// ── Playing ──────────────────────────────────────────────────────────────────────

let now: { id: string; state: Hearing } | null = null;
let turn = 0;
let source: AudioBufferSourceNode | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

/** What is happening to this word's recording, or null. */
export const hearing = (id: string): Hearing | null => (now?.id === id ? now.state : null);
const set = (id: string, state: Hearing | null) => { now = state && { id, state }; changed(); };

/** The last few words, decoded, so a second press answers at once. */
const KEEP = 12;
const decoded = new Map<string, Promise<AudioBuffer>>();

async function load(c: AudioContext, url: string): Promise<AudioBuffer> {
  const stop = new AbortController();
  const slow = setTimeout(() => stop.abort(), 10_000);
  try {
    const r = await fetch(url, { signal: stop.signal });
    if (!r.ok) throw new Error(`${r.status}`);
    const bytes = await r.arrayBuffer();
    // Older Safari answers through the callbacks and returns nothing.
    return await new Promise<AudioBuffer>((ok, no) => { c.decodeAudioData(bytes, ok, no)?.catch?.(no); });
  } finally { clearTimeout(slow); }
}
function buffer(c: AudioContext, url: string): Promise<AudioBuffer> {
  const had = decoded.get(url);
  decoded.delete(url);
  const p = had ?? load(c, url);
  decoded.set(url, p);
  p.catch(() => decoded.delete(url));
  if (decoded.size > KEEP) decoded.delete(decoded.keys().next().value!);
  return p;
}

function silence(): void {
  clearTimeout(timer);
  if (!source) return;
  source.onended = null;
  try { source.stop(); } catch { /* never started */ }
  source = null;
}

const onScreen = (el: Element) => {
  const b = el.getBoundingClientRect();
  return el.isConnected && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth;
};

/** Say this word. Call it in the handler of the press: iOS starts sound nowhere else. A
 *  second press starts over, and a press on another word stops this one. `button` is what
 *  was pressed: if it has gone by the time a slow clip arrives, the word is not said over
 *  whatever the learner is looking at now. */
export async function say(id: string, button?: Element): Promise<void> {
  const r = known.get(id);
  if (!r) return;
  silence();
  const mine = ++turn;
  const c = audioContext();
  audioSession('playback');
  // Resumed here, in the press. By the time the clip has arrived, the press is over.
  const awake = c && c.state !== 'running' ? c.resume().catch(() => {}) : Promise.resolve();
  // Most clips arrive before a spinner could be read, so only a slow one shows it.
  set(id, null);
  timer = setTimeout(() => { if (mine === turn) set(id, 'loading'); }, 250);
  const stop = (state: 'offline' | 'failed' | null) => {
    if (mine !== turn) return;
    silence();
    audioSession('ambient');
    set(id, state);
    if (state) timer = setTimeout(() => { if (mine === turn) set(id, null); }, 5000);
  };
  if (!c) { stop('failed'); return; }
  let clip: AudioBuffer;
  try { clip = await buffer(c, r.clip); } catch { stop(navigator.onLine === false ? 'offline' : 'failed'); return; }
  await Promise.race([awake, new Promise((ok) => setTimeout(ok, 1000))]);
  if (mine !== turn) return;
  if (button && !onScreen(button)) { stop(null); return; }
  // A context that will not wake after a call or a night in the background is replaced.
  if (c.state !== 'running') { dropAudioContext(); stop('failed'); return; }
  clearTimeout(timer);
  source = c.createBufferSource();
  source.buffer = clip;
  source.connect(c.destination);
  const done = () => {
    if (mine !== turn) return;
    silence();
    set(id, null);
    // The end of the word has left the speaker before the phone is told it is quiet.
    timer = setTimeout(() => { if (mine === turn) audioSession('ambient'); }, 300);
  };
  source.onended = done;
  source.start();
  set(id, 'playing');
  // Safari has kept 'ended' to itself after an interruption, and the button must come back.
  timer = setTimeout(done, clip.duration * 1000 + 1500);
}

/** For the tests: forget everything, as a fresh page would. */
export function resetForTest(): void {
  silence();
  known.clear(); levels.clear(); decoded.clear(); now = null; turn++;
}

// Two tones, and nothing else *(2026-11-30)*.
//
// These are not a voice (VISION, *A closed voice*). They are synthesized here from
// oscillators, at the moment an answer is checked: a nib's tick and a small bell when it
// is right, two soft falling notes when it is not. Nothing here is fetched or decoded, and
// no AudioContext exists until the first card is turned, answer checked or word heard
// (`voice.ts`, which plays a person's recording through the same context). iOS allows one
// only inside a gesture, and a page that makes no sound should never hold one.
//
// The owner asked for them on 2026-11-30 (VISION, *Two tones*). They follow the
// learner's switch (`chimeOn`, Settings → Sounds) and, on an iPhone, the silent
// switch: the audio session is 'ambient', which also mixes with the learner's
// music rather than pausing it.
//
// Only an answer chimes. Since 2026-12-27 a flashcard is one: *Knew it* rings the same
// bell, and *Got it* on a card seen for the first time makes only the tick, because nothing
// was recalled. *Didn't know* is silent: an honest miss is not an error. A save, a page turn
// and a film's beat that asks nothing stay as quiet as they were.

import { chimeOn } from '../store.ts';

export type Tone = 'right' | 'wrong' | 'met';

/** A sine (or a triangle) at `f` from `at`: up to `peak` in `attack`, then down
 *  to silence over `decay`, exponentially, the way a struck thing fades. */
function partial(c: BaseAudioContext, out: AudioNode, f: number, at: number, peak: number, decay: number,
  type: OscillatorType = 'sine', attack = 0.004) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, at);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(peak, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  o.connect(g);
  g.connect(out);
  o.start(at);
  o.stop(at + attack + decay + 0.03);
}

/** A nib on paper: 20 ms of noise through a narrow band near 3 kHz. */
function nib(c: BaseAudioContext, out: AudioNode, at: number, peak: number) {
  const n = Math.ceil(c.sampleRate * 0.02);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const d = buf.getChannelData(0);
  // A fixed sequence, not Math.random: the tick sounds the same every time.
  let s = 0x2f6b;
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    d[i] = ((s / 0x3fffffff) - 1) * (1 - i / n) ** 2;
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  const band = c.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 3000;
  band.Q.value = 1.2;
  const g = c.createGain();
  g.gain.value = peak;
  src.connect(band);
  band.connect(g);
  g.connect(out);
  src.start(at);
}

/** The score of a tone, onto any context: the live one, or an offline one that
 *  renders it to measure (`sound.test.ts`) or to listen to. G5 then E6, a major
 *  sixth up, for right; E4 then C♯4, a minor third down and through a soft
 *  low-pass, for wrong. `met` is the tick of `right` without its bell. Returns how long it lasts, in seconds. */
export function score(c: BaseAudioContext, out: AudioNode, tone: Tone, t: number): number {
  if (tone !== 'wrong') {
    nib(c, out, t, 0.9);
    partial(c, out, 783.99, t + 0.004, 0.36, 0.1);            // the tick's note, G5
    partial(c, out, 1567.98, t + 0.004, 0.06, 0.06);          // and its octave
    if (tone === 'met') return 0.004 + 0.1 + 0.04;
    const b = t + 0.085;                                      // the bell, E6
    partial(c, out, 1318.51, b, 0.42, 1.1);
    partial(c, out, 1318.51 * 2.76, b, 0.07, 0.28);           // a bell's partials are
    partial(c, out, 1318.51 * 5.4, b, 0.025, 0.14);           // not whole multiples
    return 0.085 + 1.1 + 0.04;
  }
  const soft = c.createBiquadFilter();
  soft.type = 'lowpass';
  soft.frequency.value = 1400;
  soft.Q.value = 0.5;
  soft.connect(out);
  partial(c, soft, 329.63, t, 0.5, 0.14, 'triangle', 0.008);   // E4
  partial(c, soft, 277.18, t + 0.13, 0.5, 0.24, 'triangle', 0.008); // C♯4
  return 0.13 + 0.24 + 0.05;
}

let ctx: AudioContext | null = null;

/** Who the phone thinks is speaking (Safari 17+). 'ambient' mixes with other audio and lets
 *  the silent switch mute it, which is right for a tone nobody asked for. 'playback' is
 *  heard with the switch on, which is right for a word somebody just pressed. */
export function audioSession(type: 'ambient' | 'playback'): void {
  try {
    const session = (globalThis.navigator as (Navigator & { audioSession?: { type: string } }) | undefined)?.audioSession;
    if (session && session.type !== type) session.type = type;
  } catch { /* not settable here */ }
}

/** The app's one AudioContext. Ask for it inside a gesture. */
export function audioContext(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor = globalThis.AudioContext
    ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  audioSession('ambient');
  try { ctx = new Ctor({ latencyHint: 'interactive' }); } catch { return null; }
  return ctx;
}

/** Let go of a context that has stopped answering, so the next press makes a new one. */
export function dropAudioContext(): void {
  const dead = ctx;
  ctx = null;
  try { void dead?.close?.().catch(() => {}); } catch { /* already closed */ }
}

/** How late a tone may be and still belong to its answer, and how long a context gets to
 *  wake before it is replaced. */
const LATE_MS = 600;
const WAKE_MS = 1000;

/** Get a context running, or let go of it. Safari's `resume()` can stay pending after a call
 *  or a trip to the home screen, so it is never waited on alone. */
async function wake(c: AudioContext): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  await Promise.race([
    c.resume().catch(() => {}),
    new Promise<void>((ok) => { timer = setTimeout(ok, WAKE_MS); }),
  ]);
  clearTimeout(timer);
  if (c.state === 'running') return true;
  if (ctx === c) dropAudioContext();
  return false;
}

/** Have the sound ready before it is wanted. Call it in a gesture that leads up to an answer
 *  (a card turned, a card let go of): a swipe grades on a timer, after its gesture is over,
 *  and iOS starts a context in a gesture only. */
export function wakeSound(): void {
  if (!chimeOn()) return;
  try {
    const c = audioContext();
    if (c && c.state !== 'running') void wake(c);
  } catch { /* a tone is never worth an error */ }
}

let asked = 0;

/** Play a tone, if the learner has the sounds on. Call it in the handler of the tap or key
 *  that answered, or after `wakeSound` in one. `force` plays it with the sounds off (the
 *  preview in Settings). */
export function playTone(tone: Tone, opts: { force?: boolean } = {}): void {
  if (!opts.force && !chimeOn()) return;
  const hidden = () => typeof document !== 'undefined' && document.hidden;
  if (hidden()) return;
  try {
    const c = audioContext();
    if (!c) return;
    const mine = ++asked;
    if (c.state === 'running') { score(c, c.destination, tone, c.currentTime + 0.01); return; }
    // Asleep: 'suspended' before the first gesture, or Safari's 'interrupted'. Its clock
    // stands still, so a tone scheduled now would wait there and sound with every later one
    // at once. Wake it first, then play only the newest tone, and only if it is not late.
    const at = performance.now();
    void wake(c).then((awake) => {
      if (!awake || mine !== asked || hidden() || performance.now() - at > LATE_MS) return;
      score(c, c.destination, tone, c.currentTime + 0.02);
    }).catch(() => {});
  } catch { /* a tone is never worth an error */ }
}

/** The tone for a checked answer. */
export function chime(ok: boolean, opts: { force?: boolean } = {}): void {
  playTone(ok ? 'right' : 'wrong', opts);
}

/** For the tests: forget the context, as a fresh page would. */
export function resetForTest(): void { ctx = null; asked = 0; }

// The seam for models that run on the learner's own machine (2026-11-27).
//
// No model speaks in Lexi (VISION, refusal *A closed voice*). It waits on open ones good
// enough at German to run on a phone or a laptop. They are arriving: Whisper and
// Parakeet hear German in a browser tab, Thorsten Müller's voices speak it. When one
// is good enough, adding it should be an implementation, not a rewrite. These
// contracts are that implementation's shape.
//
// Two jobs, named for what they do for a learner:
//
//   voice  — say a German word or sentence  (text → audio)
//   ears   — hear what the learner said     (audio → text)
//
// There were three until 2026-12-12: a tutor (text → text) went with the hosted
// tutor it would have replaced, at the owner's direction (VISION, *Die Welt heute*).
// Bringing one back is the owner's decision, not an engine to add.
//
// What an engine may never do is written into the contracts rather than left to
// review: neither takes a card, a schedule or a grade, so neither can write one.
// Ears produce a transcript, and scoring a transcript is the drill's job, through
// the same grading as a typed answer.

export type EngineKind = 'voice' | 'ears';

/** Where the model runs. There is deliberately no `'cloud'`: a model somebody else
 *  hosts cannot be expressed as an engine at all. */
export type Where =
  /** In this browser tab, downloaded once and cached. */
  | 'device'
  /** A server the learner runs on their own machine (Ollama, LM Studio, a
   *  whisper.cpp server). Lexi ships none of it and never starts it. */
  | 'local-server'
  /** Run by a maintainer at build time; only its output ships (audio clips). */
  | 'build-time';

/** How the engine's code reaches the learner. GPL code may run on a maintainer's
 *  machine, but it may not travel inside Lexi's MIT bundle or its downloads. */
export type Ships = 'bundle' | 'download' | 'external' | 'build-time';

/** SPDX identifiers where one exists. `weights` is the model, or the voice data. */
export interface Licence { code: string; weights: string }

/** What a device needs for an engine to run. Detected, never asked for: probing
 *  never raises a permission prompt (see `probe.ts`). */
export type Need = 'webgpu' | 'wasm' | 'wasm-threads' | 'storage-1gb' | 'microphone' | 'local-server';

export interface EngineSpec {
  id: string;
  kind: EngineKind;
  /** The model's own name, for the credits. Never a door, button or tab label. */
  name: string;
  by: string;
  where: Where;
  ships: Ships;
  licence: Licence;
  needs: Need[];
  /** What is known about its German, in a sentence, with the source in `source`. */
  german: string;
  source: string;
  /** `candidate` is admissible and worth building; `watch` is admissible but not
   *  yet good or small enough; `refused` stays in the registry so the reason for
   *  refusing it is kept where the next person will look. */
  status: 'candidate' | 'watch' | 'refused';
}

export interface Voice {
  spec: EngineSpec;
  /** Audio for German text. `slow` is the learner's request to hear it again,
   *  slower, and never a property of the card. */
  speak(text: string, o?: { slow?: boolean; signal?: AbortSignal }): Promise<Blob>;
}

export interface Ears {
  spec: EngineSpec;
  /** A transcript, nothing more. `expect` biases recognition toward the word the
   *  drill asked for. It is a hint, and the drill still grades the transcript. */
  transcribe(audio: Blob, o?: { expect?: string; signal?: AbortSignal }): Promise<{ text: string }>;
}

export type Engine = Voice | Ears;

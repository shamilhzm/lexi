# Local AI: open models on the learner's machine

*Written 2026-11-27. Status: the seam is built and tested, and nothing is switched on.
Two decisions below are the owner's; the third closed on 2026-12-12, when the tutor went
(VISION, *Die Welt heute*).*

Lexi went silent on 2026-11-26 (VISION, refusal *A closed voice*), and on 2026-12-12 its
hosted tutor went with the news stories it served. Both wait on the same thing: open
models that are good enough at German to run on a phone or a laptop. Those models are arriving. Whisper and Parakeet transcribe German in a
browser tab, Thorsten Müller's voices speak it, and small instruction models answer in
it. WebGPU is on by default in Safari 26 and current Chrome. When one of these is good
enough, adding it should be an implementation, not a rewrite. This document and
`src/lib/engines/` are that implementation's shape.

## Contents

- [The seam](#the-seam)
- [The policy](#the-policy)
- [What was looked at (2026-11-27)](#what-was-looked-at-2026-11-27)
- [The owner's decisions](#the-owners-decisions)
- [What an engine must never do](#what-an-engine-must-never-do)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

## The seam

| File | What it holds |
|---|---|
| `lib/engines/types.ts` | Two contracts: `Voice` (text → audio) and `Ears` (audio → transcript). Neither takes a card, a schedule or a grade, so neither can write one. (A third, `Tutor`, went on 2026-12-12 with the tutor.) |
| `lib/engines/policy.ts` | `admissible(spec)`: the licence rules below, as a function. |
| `lib/engines/registry.ts` | Every engine looked at, with its licence, where it runs and a verdict: `candidate`, `watch` or `refused`. Refusals stay listed, with their reasons. |
| `lib/engines/probe.ts` | What this device could run (WebGPU, WebAssembly, free storage, whether a microphone exists). Feature detection only: no permission prompt, no download, no request. |
| `components/OnThisDevice.tsx` | The readout in Settings: what the learner's device is ready for, and that nothing is installed. |
| `lib/engines/engines.test.ts` | Holds every registry verdict to the policy, keeps `installed()` empty, and keeps `speechSynthesis` and `SpeechRecognition` out of `src/`. |

## The policy

1. **Open weights or nothing.** Weights that forbid commercial use or derivatives, or
   that carry use restrictions, are refused. An MIT app cannot pass non-commercial
   weights on to a fork that sells lessons. This is the closed-voice ruling, applied
   to every model.
2. **Open code.** The runtime that executes in the browser has a permissive licence.
   The exception is a server the learner runs themselves, which Lexi neither ships
   nor starts.
3. **No GPL in the bundle or its downloads.** Lexi's code is MIT. A GPL program may
   run on a maintainer's machine to render clips, and the clips may ship.
4. **Nothing in the cloud.** `Where` has no cloud value. (The hosted tutor that stood
   apart from this rule was removed on 2026-12-12.)

The device's own speech synthesis and recognition are closed models. They are refused
by having no spec at all, and the test keeps them out of the code.

## What was looked at (2026-11-27)

*Corrected 2026-12-22. Both Piper rows gave the voice's weights as CC0. That is the licence
of Thorsten's recordings; the model was fine-tuned from Piper's Lessac voice, whose data is
licensed for research and never for a commercial purpose (LESSONS, *A voice's licence is also
its base voice's*). The two Thorsten-Voice rows are new.*

| Engine | Job | Licence (code · weights) | Verdict | What would change it |
|---|---|---|---|---|
| Piper + Thorsten, clips rendered at build time | voice | GPL-3.0 · Lessac, research only | refused | A Thorsten voice trained without the Lessac base |
| Piper + Thorsten, in the browser | voice | GPL-3.0 · Lessac, research only | refused | The same, and it would ship GPL code (Piper and espeak-ng) inside the app |
| Thorsten-Voice VITS (Coqui), clips | voice | MPL-2.0 · Apache-2.0 | watch | Render one level, have a German speaker listen, then decision 1 |
| Thorsten-Voice Kokoro, clips | voice | Apache-2.0, espeak-ng GPL-3.0 · Apache-2.0 | watch | The same, and a ruling: its base model learned partly from closed voices |
| piper-plus | voice | MIT · CC0-1.0 | watch | Verify the claim that it drops espeak-ng, and its German phonemes |
| Voxtral 4B TTS | voice | Apache-2.0 · CC-BY-NC-4.0 | refused | Only a licence change |
| Whisper via Transformers.js | ears | Apache-2.0 · MIT | candidate | The owner's decision 2 |
| Parakeet TDT 0.6B v3 | ears | MIT · CC-BY-4.0 | watch | NVIDIA's pages disagree on its licence; wait for them to agree |
| ~~The learner's own model server (Ollama, LM Studio, llama.cpp)~~ | tutor | the learner's | *closed 2026-12-12* | The tutor went; a new job for a model would be a new ruling |
| ~~Qwen2.5 1.5B via WebLLM~~ | tutor | Apache-2.0 · Apache-2.0 | *closed 2026-12-12* | As above |
| ~~Llama via WebLLM~~ | tutor | Apache-2.0 · Llama Community | *closed 2026-12-12* | As above |

Sources are in `registry.ts`. Piper moved from MIT (`rhasspy/piper`, archived in 2025)
to GPL (`OHF-Voice/piper1-gpl`), which is why the in-browser route is refused and the
clip route is not.

## The owner's decisions

Each one is a Reserved matter: it reopens a VISION refusal, changes a security header,
or changes what leaves the device.

### 1. Give Lexi a voice for sentences, through clips

*Rewritten 2026-12-22. It named Piper with the Thorsten voice, which cannot ship (above).
Single words no longer wait on this decision: a person says them (VISION, *A human voice for
single words*).*

No open collection of human recordings covers Lexi's sentences, so they need a model. A
maintainer would render the example sentences, and later the chapters and the papers'
listening parts, on their own machine, and Lexi would ship the audio, never the model. The
cleanest candidate is Thorsten-Voice VITS: its weights are Apache-2.0 and it was trained only
on Thorsten's CC0 recordings. VISION would record that the condition for silence has been met
for sentences too.

- **Cost.** Clips are data, fetched when they are played, as the word recordings are. Measure
  one level before deciding.
- **Security.** None: a clip is fetched from Lexi's own host and played through Web Audio, so
  the CSP keeps `media-src 'none'`.
- **What comes back.** Hören in the exam papers (`SILENT` in `lib/exam.ts`) and listening
  drills, graded as before.
- **Acceptance.** A German speaker listens to a sample of every level before it ships.

### 2. Let Lexi hear the learner (Whisper, on the device)

An opt-in download, a few hundred MB depending on the model, that runs in the tab.
The microphone permission is asked for when the learner first chooses to speak, never
before. A spoken answer becomes a transcript, and the transcript is graded through the
same path as a typed answer, so *Sag es* can return without a closed recogniser.

- **Acceptance.** Transcribe the corpus's own example sentences, read aloud, and
  measure the word error rate per level before shipping. A1 has to work.

### 3. ~~Let a learner use their own local model as the tutor~~ — closed 2026-12-12

The tutor went with the news stories (VISION, *Die Welt heute*), so there is nothing for
a local model to stand in for. The proposal as it stood, for the record: the tutor's two
jobs (explain, correct) through an OpenAI-compatible server on the
learner's machine. Their text never leaves the device.

- **Work.** Move the prompts out of `api/tutor.ts` into a module both the server and
  the browser import, so the two can never drift. Add a "local server" transport
  beside the access code in Settings.
- **Security.** Add `connect-src` entries for the default local ports only, e.g.
  `http://localhost:11434` (Ollama) and `http://127.0.0.1:1234` (LM Studio). Never a
  wildcard. The learner must also allow Lexi's origin on their server (Ollama's
  `OLLAMA_ORIGINS`), and Chrome asks them before a public page may reach a local
  address. That is two separate yeses, both the learner's.
- **Honesty.** The tutor's answers are still advice, never a card fact, and a small
  model is told so on screen.

## What an engine must never do

- **Write FSRS.** Ears produce a transcript, a drill grades it, and the drill alone
  writes the schedule. A voice writes nothing.
- **Run before the learner asks.** No model downloads on boot, and no microphone
  opens without a tap.
- **Send audio anywhere.** Rule 4 above. A model that needs a server is the learner's
  server, or it is not an engine.
- **Reach a host nobody has named.** A model download is a new network destination.
  Before an engine is switched on, name its host in the CSP's `connect-src` and on
  `public/legal.html`, and take `huggingface.co` out of `LINK_ONLY` in
  `lib/legal-page.test.ts`. It is listed there today only because the registry cites
  model cards.

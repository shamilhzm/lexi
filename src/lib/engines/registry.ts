// The engines Lexi has looked at, as data: what each is, where it would run, its
// licence, and the verdict. Nothing here is downloaded, imported or switched on.
// An entry is a decision record with a shape the policy can check.
//
// Checked 2026-11-27, and the German voices again on 2026-12-21. Licences move (Piper's
// did in 2025), so `engines.test.ts` holds every verdict to `policy.ts`, and
// docs/LOCAL-AI.md says what would promote a `watch` to a `candidate`.
//
// `weights` is the strictest licence in a model's training line, its base voice
// included (LESSONS, *A voice's licence is also its base voice's*).
import type { EngineKind, EngineSpec } from './types.ts';

export const ENGINES: readonly EngineSpec[] = [
  // ---- voice -------------------------------------------------------------------
  {
    id: 'piper-thorsten-clips', kind: 'voice', name: 'Piper with the Thorsten voice', by: 'Open Home Foundation; Thorsten Müller',
    where: 'build-time', ships: 'build-time',
    licence: { code: 'GPL-3.0-or-later', weights: 'LicenseRef-Lessac-Research' },
    needs: [],
    german: 'A clear German voice. Its recordings are CC0, but the model was fine-tuned from Piper’s Lessac voice, whose data is licensed for research only.',
    source: 'https://huggingface.co/rhasspy/piper-voices',
    status: 'refused',
  },
  {
    id: 'piper-thorsten-browser', kind: 'voice', name: 'Piper with the Thorsten voice, in the browser', by: 'Open Home Foundation',
    where: 'device', ships: 'download',
    licence: { code: 'GPL-3.0-or-later', weights: 'LicenseRef-Lessac-Research' },
    needs: ['wasm'],
    german: 'The same voice, live. It would also ship espeak-ng and Piper, both GPL, inside an MIT app.',
    source: 'https://github.com/OHF-Voice/piper1-gpl',
    status: 'refused',
  },
  {
    id: 'thorsten-coqui-clips', kind: 'voice', name: 'Thorsten-Voice VITS', by: 'Thorsten Müller',
    where: 'build-time', ships: 'build-time',
    licence: { code: 'MPL-2.0', weights: 'Apache-2.0' },
    needs: [],
    german: 'Trained on Thorsten’s own CC0 recordings and nothing else. Not yet rendered or listened to.',
    source: 'https://huggingface.co/Thorsten-Voice/Coqui',
    status: 'watch',
  },
  {
    id: 'thorsten-kokoro-clips', kind: 'voice', name: 'Thorsten-Voice Kokoro', by: 'Thorsten Müller',
    where: 'build-time', ships: 'build-time',
    licence: { code: 'GPL-3.0-or-later', weights: 'Apache-2.0' },
    needs: [],
    german: 'The newest Thorsten voice. Its base model learned partly from the output of closed voices, which *A closed voice* has not ruled on. Not yet rendered or listened to.',
    source: 'https://huggingface.co/Thorsten-Voice/Kokoro',
    status: 'watch',
  },
  {
    id: 'piper-plus', kind: 'voice', name: 'piper-plus', by: 'ayutaz',
    where: 'device', ships: 'download',
    licence: { code: 'MIT', weights: 'CC0-1.0' },
    needs: ['wasm'],
    german: 'An MIT fork that says it drops espeak-ng. The claim and its German phonemes are unverified.',
    source: 'https://github.com/ayutaz/piper-plus',
    status: 'watch',
  },
  {
    id: 'voxtral-tts', kind: 'voice', name: 'Voxtral 4B TTS', by: 'Mistral AI',
    where: 'device', ships: 'download',
    licence: { code: 'Apache-2.0', weights: 'CC-BY-NC-4.0' },
    needs: ['webgpu', 'storage-1gb'],
    german: 'Speaks German well, under weights that forbid commercial use.',
    source: 'https://huggingface.co/mistralai/Voxtral-4B-TTS-2603',
    status: 'refused',
  },

  // ---- ears --------------------------------------------------------------------
  {
    id: 'whisper-web', kind: 'ears', name: 'Whisper, through Transformers.js', by: 'OpenAI; Hugging Face',
    where: 'device', ships: 'download',
    licence: { code: 'Apache-2.0', weights: 'MIT' },
    needs: ['wasm'],
    german: 'Multilingual, German among its stronger languages. The small models trade accuracy for size, and WebGPU makes them fast.',
    source: 'https://huggingface.co/docs/transformers.js',
    status: 'candidate',
  },
  {
    id: 'parakeet-v3', kind: 'ears', name: 'Parakeet TDT 0.6B v3', by: 'NVIDIA',
    where: 'device', ships: 'download',
    licence: { code: 'MIT', weights: 'CC-BY-4.0' },
    needs: ['webgpu', 'storage-1gb'],
    german: '25 European languages including German. Its model card says CC-BY-4.0 and one NVIDIA page names another licence, so it waits for that to agree.',
    source: 'https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3',
    status: 'watch',
  },
];

export const enginesFor = (kind: EngineKind) => ENGINES.filter((e) => e.kind === kind);

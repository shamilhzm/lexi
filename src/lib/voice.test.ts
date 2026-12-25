// Pressing play (2026-12-22): one word, once, on a press, and nothing written down.
//
// Run against a fake context and a fake network. What ships, and its credits, are
// voice-clips.test.ts.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { VoiceFile } from './voice.ts';

const LEVEL: VoiceFile = {
  speakers: ['Somebody'], licences: [['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']],
  clips: { 'voc:A1:der Weg': ['der-weg', 0, 0, 'De-Weg.ogg'], 'voc:A1:weg': ['weg', 0, 0, 'De-weg.ogg'] },
};
let log: string[] = [];
let online = true;
let wakes = true;
let hold: Promise<void> | null = null;
const sources: { onended: (() => void) | null }[] = [];

class FakeContext {
  state = 'suspended';
  destination = {};
  resume() { log.push('resume'); if (wakes) this.state = 'running'; return Promise.resolve(); }
  close() { log.push('close'); return Promise.resolve(); }
  decodeAudioData(b: ArrayBuffer, ok: (x: unknown) => void) { log.push('decode'); ok({ duration: 0.8, bytes: b }); return undefined; }
  createBufferSource() {
    const s = { onended: null as (() => void) | null, buffer: null, connect() {}, start: () => { log.push('start'); }, stop: () => { log.push('stop'); } };
    sources.push(s);
    return s;
  }
}
const asked = () => log.filter((l) => l.startsWith('GET')).map((l) => l.slice(4));

describe('pressing play', () => {
  let voice: typeof import('./voice.ts');
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();
    log = []; online = true; wakes = true; hold = null; sources.length = 0;
    localStorage.clear();
    vi.stubGlobal('AudioContext', FakeContext);
    vi.stubGlobal('innerHeight', 800); vi.stubGlobal('innerWidth', 390);
    vi.stubGlobal('navigator', { get onLine() { return online; }, audioSession: { type: 'auto' } });
    vi.stubGlobal('fetch', async (url: string) => {
      log.push(`GET ${url}`);
      if (hold) await hold;
      if (!online) throw new TypeError('offline');
      if (url.endsWith('/A1.json')) return { ok: true, json: async () => LEVEL };
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(8) };
    });
    voice = await import('./voice.ts');
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
  const settle = () => vi.advanceTimersByTimeAsync(0);

  it('asks for a level once, however many of its words are on screen, and for no clip', async () => {
    await Promise.all([voice.loadVoice('voc:A1:der Weg'), voice.loadVoice('voc:A1:weg'), voice.loadVoice('voc:B1:die Grenze')]);
    expect(asked()).toEqual(['/data/voice/A1.json']);
    expect(voice.recordingOf('voc:A1:der Weg')?.by).toBe('Somebody');
    expect(voice.recordingOf('voc:B1:die Grenze')).toBeNull();
    expect(sources).toHaveLength(0);
  });

  it('tries a level again after a failed connection', async () => {
    online = false;
    await voice.loadVoice('voc:A1:weg');
    expect(voice.recordingOf('voc:A1:weg')).toBeNull();
    online = true;
    await voice.loadVoice('voc:A1:weg');
    expect(voice.recordingOf('voc:A1:weg')).not.toBeNull();
  });

  it('wakes the sound inside the press, before anything is awaited', async () => {
    await voice.loadVoice('voc:A1:weg');
    void voice.say('voc:A1:weg');
    // Nothing has been awaited yet, so this is still the learner's gesture.
    expect(log).toContain('resume');
    expect((navigator as unknown as { audioSession: { type: string } }).audioSession.type).toBe('playback');
  });

  it('plays the word, says so, and is quiet again when it ends', async () => {
    await voice.loadVoice('voc:A1:weg');
    void voice.say('voc:A1:weg');
    await settle();
    expect(asked().at(-1)).toBe('/data/voice/A1/weg.mp3');
    expect(voice.hearing('voc:A1:weg')).toBe('playing');
    expect(voice.hearing('voc:A1:der Weg')).toBeNull();
    sources[0].onended!();
    expect(voice.hearing('voc:A1:weg')).toBeNull();
    await vi.advanceTimersByTimeAsync(400);
    expect((navigator as unknown as { audioSession: { type: string } }).audioSession.type).toBe('ambient');
  });

  it('comes back when the browser never says that the clip ended', async () => {
    await voice.loadVoice('voc:A1:weg');
    void voice.say('voc:A1:weg');
    await settle();
    await vi.advanceTimersByTimeAsync(3000);
    expect(voice.hearing('voc:A1:weg')).toBeNull();
  });

  it('starts over on a second press, stops for another word, and fetches a clip once', async () => {
    await voice.loadVoice('voc:A1:weg');
    void voice.say('voc:A1:weg'); await settle();
    void voice.say('voc:A1:weg'); await settle();
    expect(log.filter((l) => l === 'start')).toHaveLength(2);
    expect(log.filter((l) => l === 'stop')).toHaveLength(1);
    void voice.say('voc:A1:der Weg'); await settle();
    expect(log.filter((l) => l === 'stop')).toHaveLength(2);
    expect(voice.hearing('voc:A1:weg')).toBeNull();
    expect(voice.hearing('voc:A1:der Weg')).toBe('playing');
    expect(asked()).toEqual(['/data/voice/A1.json', '/data/voice/A1/weg.mp3', '/data/voice/A1/der-weg.mp3']);
  });

  it('says which it is when it cannot play, and then lets the learner try again', async () => {
    await voice.loadVoice('voc:A1:weg');
    online = false;
    void voice.say('voc:A1:weg'); await settle();
    expect(voice.hearing('voc:A1:weg')).toBe('offline');
    await vi.advanceTimersByTimeAsync(6000);
    expect(voice.hearing('voc:A1:weg')).toBeNull();
    online = true;
    void voice.say('voc:A1:weg'); await settle();
    expect(voice.hearing('voc:A1:weg')).toBe('playing');
  });

  it('replaces a context that will not wake, so the next press is heard', async () => {
    await voice.loadVoice('voc:A1:weg');
    wakes = false;
    void voice.say('voc:A1:weg'); await vi.advanceTimersByTimeAsync(1100);
    expect(voice.hearing('voc:A1:weg')).toBe('failed');
    expect(log).toContain('close');
    wakes = true;
    void voice.say('voc:A1:weg'); await settle();
    expect(voice.hearing('voc:A1:weg')).toBe('playing');
  });

  it('shows that it is waiting only when it is, and does not speak over the next word', async () => {
    await voice.loadVoice('voc:A1:weg');
    let arrive = () => {};
    hold = new Promise((ok) => { arrive = ok; });
    let top = 300;
    const button = { isConnected: true, getBoundingClientRect: () => ({ top, bottom: top + 20, left: 100, right: 200 }) } as unknown as Element;
    void voice.say('voc:A1:weg', button);
    await vi.advanceTimersByTimeAsync(100);
    expect(voice.hearing('voc:A1:weg')).toBeNull();
    await vi.advanceTimersByTimeAsync(300);
    expect(voice.hearing('voc:A1:weg')).toBe('loading');
    top = -500;                          // the learner has scrolled on
    arrive(); await settle();
    expect(log).not.toContain('start');
    expect(voice.hearing('voc:A1:weg')).toBeNull();
  });

  it('records nothing: a play is not evidence', async () => {
    await voice.loadVoice('voc:A1:weg');
    void voice.say('voc:A1:weg'); await settle();
    expect(localStorage.length).toBe(0);
    const src = readFileSync(join(import.meta.dirname, 'voice.ts'), 'utf8');
    // Every way a file can pull another in: named, bare and on demand.
    expect([...src.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*['"`]([^'"`]+)['"`]/g)].map((m) => m[1])).toEqual(['./sound.ts']);
  });
});

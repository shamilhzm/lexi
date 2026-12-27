// The two tones (2026-11-30): synthesized, never fetched, never a voice, and
// nothing at all until an answer is checked with the sounds on.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

vi.mock('./idb.ts', () => ({
  idbGet: async () => undefined,
  idbSet: async () => undefined,
  idbUpdate: async () => undefined,
  idbSetMany: async () => undefined,
  idbReady: async () => true,
}));

/** Just enough of an AudioContext to count what a tone builds. */
class FakeContext {
  static made = 0;
  oscillators: string[] = [];
  state = 'running';
  currentTime = 0;
  sampleRate = 48000;
  destination = {};
  constructor() { FakeContext.made++; }
  private param() { return { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }; }
  private node() { return { connect: (n: unknown) => n }; }
  createOscillator() {
    const o = { ...this.node(), type: 'sine', frequency: this.param(), start: () => { this.oscillators.push(o.type); }, stop() {} };
    return o;
  }
  createGain() { return { ...this.node(), gain: this.param() }; }
  createBiquadFilter() { return { ...this.node(), type: '', frequency: this.param(), Q: this.param() }; }
  createBuffer(_ch: number, n: number) { const d = new Float32Array(n); return { getChannelData: () => d }; }
  createBufferSource() { return { ...this.node(), buffer: null, start() {} }; }
  wakes = true;
  resume() { if (!this.wakes) return new Promise<void>(() => {}); this.state = 'running'; return Promise.resolve(); }
  close() { return Promise.resolve(); }
}

let last: FakeContext | null = null;
const track = (c: FakeContext) => { last = c; };
beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
  FakeContext.made = 0;
  last = null;
  vi.stubGlobal('AudioContext', class extends FakeContext { constructor() { super(); track(this); } });
});

describe('chime', () => {
  it('makes no AudioContext when it is imported', async () => {
    await import('./sound.ts');
    expect(FakeContext.made).toBe(0);
  });

  it('plays nothing, and makes nothing, with the sounds off', async () => {
    localStorage.setItem('lexi.chime.v1', '0');
    const { chime } = await import('./sound.ts');
    chime(true);
    chime(false);
    expect(FakeContext.made).toBe(0);
  });

  it('plays a bell for right and two soft notes for wrong, from one context', async () => {
    const { chime } = await import('./sound.ts');
    chime(true);
    expect(last?.oscillators).toEqual(['sine', 'sine', 'sine', 'sine', 'sine']);
    chime(false);
    expect(last?.oscillators.slice(5)).toEqual(['triangle', 'triangle']);
    expect(FakeContext.made).toBe(1);
  });

  it('lets Settings preview a tone with the sounds off', async () => {
    localStorage.setItem('lexi.chime.v1', '0');
    const { chime } = await import('./sound.ts');
    chime(true, { force: true });
    expect(FakeContext.made).toBe(1);
  });

  it('ticks without the bell for a card met for the first time', async () => {
    const { playTone } = await import('./sound.ts');
    playTone('met');
    expect(last?.oscillators).toEqual(['sine', 'sine']);
  });

  it('saves up nothing while the context is stuck, and replaces it', async () => {
    vi.useFakeTimers();
    try {
      const { chime, audioContext } = await import('./sound.ts');
      audioContext();
      const stuck = last!;
      stuck.state = 'interrupted'; stuck.wakes = false;
      chime(true); chime(true); chime(true);
      await vi.advanceTimersByTimeAsync(1100);
      expect(stuck.oscillators).toEqual([]);
      chime(true);
      expect(FakeContext.made).toBe(2);
      expect(last?.oscillators).toHaveLength(5);
    } finally { vi.useRealTimers(); }
  });

  it('plays once a sleeping context wakes, and only the newest tone', async () => {
    const { chime, audioContext } = await import('./sound.ts');
    audioContext();
    last!.state = 'suspended';
    chime(true);
    last!.state = 'suspended';
    chime(false);
    await new Promise((ok) => setTimeout(ok, 0));
    expect(last?.oscillators).toEqual(['triangle', 'triangle']);
  });

  it('wakes nothing with the sounds off', async () => {
    localStorage.setItem('lexi.chime.v1', '0');
    const { wakeSound } = await import('./sound.ts');
    wakeSound();
    expect(FakeContext.made).toBe(0);
  });

  it('is synthesized: it fetches, decodes and loads nothing', () => {
    const src = readFileSync(join(import.meta.dirname, 'sound.ts'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    expect(src).not.toMatch(/fetch\(|new\s+Audio\(|decodeAudioData|\.(mp3|wav|ogg|m4a|aac)\b|speechSynthesis/);
  });
});

import { describe, it, expect } from 'vitest';
import { siteBase } from './base.ts';

describe('where a build lives', () => {
  it('keeps the two paths it always had', () => {
    expect(siteBase({})).toBe('/lexi/');
    expect(siteBase({ VERCEL: '1' })).toBe('/');
    expect(siteBase({ LEXI_BASE: ' ' })).toBe('/lexi/');
  });
  it('takes a self-hosted path, with or without its slashes', () => {
    for (const p of ['/german/', 'german', '/german']) expect(siteBase({ LEXI_BASE: p, VERCEL: '1' })).toBe('/german/');
    expect(siteBase({ LEXI_BASE: '/a/b' })).toBe('/a/b/');
    expect(siteBase({ LEXI_BASE: '/' })).toBe('/');
  });
  it('refuses an address or a path that would break the links', () => {
    for (const p of ['https://x.example/', '/a b/', '/a//b/']) expect(() => siteBase({ LEXI_BASE: p })).toThrow(/LEXI_BASE/);
  });
});

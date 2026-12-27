// The about page's contract (scripts/pages/about.ts). Every German word on it is a
// card, an example or a dictionary entry that ships today; it carries no inline
// script (the CSP forbids one); and every word link lands on a word page.
import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadFacts, renderAbout } from './about.ts';
import { loadCards, groupPages } from './build.ts';

const facts = loadFacts();
const html = renderAbout(facts, { origin: 'https://example.test' });
const pages = groupPages(loadCards());

describe('the about page', () => {
  it('says nothing the data does not (loadFacts throws on the first lie)', () => {
    expect(facts.words).toBeGreaterThan(0);
    expect(facts.dictionary).toBeGreaterThan(facts.words);
  });
  it('carries no inline script: its one script is a file', () => {
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    expect(scripts.length).toBe(1);
    for (const [, attrs, body] of scripts) {
      expect(attrs).toMatch(/\bsrc="about\.js"/);
      expect(body.trim()).toBe('');
    }
    expect(html).not.toMatch(/\son[a-z]+="/);
  });
  it('links every word to a page that exists', () => {
    const slugs = [...html.matchAll(/href="wort\/([^"]+)"/g)].map((m) => decodeURIComponent(m[1]));
    expect(slugs.length).toBeGreaterThan(0);
    expect(slugs.filter((s) => !pages.has(s))).toEqual([]);
  });
  it('marks a real span in every sound-shift pair it shows', () => {
    for (const [key, rule] of Object.entries(facts.transfer.rules)) {
      if (!html.includes(`data-rule="${key}"`)) continue;
      const [de, en] = rule.mark;
      for (const [d, e] of rule.ex) {
        expect(new RegExp(de, 'i').test(d), `${key}: ${de} in ${d}`).toBe(true);
        expect(new RegExp(en).test(e), `${key}: ${en} in ${e}`).toBe(true);
      }
    }
  });
  it('shows the app before it tells the story, in pictures that ship', () => {
    expect(html.indexOf('id="how"')).toBeGreaterThan(0);
    expect(html.indexOf('id="how"')).toBeLessThan(html.indexOf('id="meet"'));
    const shots = [...html.matchAll(/<img class="shot" src="([^"]+)"[^>]*alt="([^"]*)"/g)];
    expect(shots.length).toBe(3);
    for (const [, src, alt] of shots) {
      expect(existsSync(join('public', src)), src).toBe(true);
      expect(alt.length).toBeGreaterThan(20);
    }
  });
  it('says which part of a card a model wrote, beside the claim that its facts are looked up', () => {
    expect(html).toMatch(/come from Wiktionary\. Many of the English meanings and example sentences were written with an AI model/);
  });
  it('unfurls: an absolute image that ships, and its own address', () => {
    expect(html).toContain('property="og:url" content="https://example.test/about"');
    const img = /property="og:image" content="https:\/\/example\.test\/([^"]+)"/.exec(html)?.[1] ?? '';
    expect(existsSync(join('public', img)), img).toBe(true);
  });
  it('is one page: relative links only, so it serves under any base', () => {
    expect([...html.matchAll(/(?:href|src)="\/(?!\/)/g)]).toEqual([]);
  });
});

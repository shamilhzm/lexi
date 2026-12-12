// The world brief, driven with Wikipedia replaced (2026-12-12). The fixtures are
// written for this test in the feed's shape; no Wikipedia text is copied in.
import { describe, it, expect, vi, beforeEach } from 'vitest';

const db = new Map<string, unknown>();
vi.mock('../idb.ts', () => ({
  idbGet: async (k: string) => db.get(k),
  idbSet: async (k: string, v: unknown) => { db.set(k, structuredClone(v)); },
  idbDel: async (k: string) => { db.delete(k); },
}));
vi.mock('../../store.ts', () => ({
  localDayKey: () => '2026-12-12',
  notifyLexiconChanged: () => {},
}));

const store = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, v); },
  removeItem: (k: string) => { store.delete(k); },
});

import {
  parseFeatured, parseLabels, parseSummary, clip, articleUrl, briefParagraphs, uniqueTopics, germanDate, LIMITS,
} from './parse.ts';
import { loadBrief, briefSetting, setBriefSetting, englishLead, featuredUrl, keptDays, cachedBrief, BRIEF_HOSTS } from './brief.ts';

const link = (title: string, extract: string, extra: Record<string, unknown> = {}) => ({
  type: 'standard', title: title.replace(/ /g, '_'), normalizedtitle: title, wikibase_item: 'Q42',
  description: 'eine Beschreibung', extract, ...extra,
});
const FEED = {
  news: [
    {
      story: 'In <a href="./Musterstadt">Muster<span typeof="mw:Entity">­</span>stadt</a> ist ein neuer Bürgermeister gewählt worden.',
      links: [
        link('Musterstadt', 'Musterstadt ist eine Stadt am Fluss.', { wikibase_item: 'Q1' }),
        link('Bürgermeister', 'Ein Bürgermeister leitet die Verwaltung einer Gemeinde.', { wikibase_item: 'Q2' }),
      ],
    },
    { story: 'Ein Gericht hat ein Urteil<span typeof="mw:Entity">&nbsp;</span>gesprochen.', links: [link('Musterstadt', 'Doppelt.', { wikibase_item: 'Q1' })] },
  ],
};

beforeEach(() => { db.clear(); store.clear(); vi.restoreAllMocks(); });

describe('parseFeatured', () => {
  it('reads each story as plain German and keeps the articles it links', () => {
    const b = parseFeatured(FEED, '2026-12-12', 1)!;
    expect(b.stories.map((s) => s.text)).toEqual([
      'In Musterstadt ist ein neuer Bürgermeister gewählt worden.',
      'Ein Gericht hat ein Urteil gesprochen.',
    ]);
    expect(b.stories[0].topics.map((t) => [t.title, t.qid])).toEqual([['Musterstadt', 'Q1'], ['Bürgermeister', 'Q2']]);
    expect(uniqueTopics(b).map((t) => t.title)).toEqual(['Musterstadt', 'Bürgermeister']);
    expect(briefParagraphs(b)).toHaveLength(4);
  });

  it('returns null for a feed with no news, so an empty day is never kept', () => {
    expect(parseFeatured({ mostread: {} }, '2026-12-01')).toBeNull();
    expect(parseFeatured({ news: [] }, '2026-12-01')).toBeNull();
    expect(parseFeatured('<html>', '2026-12-01')).toBeNull();
    expect(parseFeatured(null, '2026-12-01')).toBeNull();
  });

  it('survives hostile and malformed items', () => {
    const b = parseFeatured({
      news: [
        null, 7, { story: 42 }, { story: '<b></b>' },
        { story: 'Echte Meldung &#99999999; heute.', links: [null, { type: 'disambiguation', title: 'X', extract: 'y' },
          link('Ohne Auszug', ''), link('Gut', 'Ein Satz.', { wikibase_item: 'Q1; DROP' })] },
      ],
    }, '2026-12-12')!;
    expect(b.stories).toHaveLength(1);
    expect(b.stories[0].text).toBe('Echte Meldung heute.');
    expect(b.stories[0].topics.map((t) => t.title)).toEqual(['Gut']);
    expect(b.stories[0].topics[0].qid).toBeNull();
  });

  it('caps what a vandalised answer could put on screen', () => {
    const long = 'Wort '.repeat(2000);
    const b = parseFeatured({ news: Array.from({ length: 20 }, () => ({ story: long, links: Array.from({ length: 20 }, (_, i) => link(`T${i}`, long)) })) }, 'd')!;
    expect(b.stories).toHaveLength(LIMITS.stories);
    expect(b.stories[0].topics).toHaveLength(LIMITS.topics);
    expect(b.stories[0].text.length).toBeLessThanOrEqual(LIMITS.story + 2);
    expect(b.stories[0].topics[0].extract.length).toBeLessThanOrEqual(LIMITS.extract + 2);
  });

  it('never treats a plain extract as markup', () => {
    expect(clip('Für alle x < y und y > z gilt x < z.', 100)).toBe('Für alle x < y und y > z gilt x < z.');
  });
});

describe('Wikidata and English Wikipedia', () => {
  it('reads English labels and the English article title, and nothing that is not an item', () => {
    const m = parseLabels({ entities: {
      Q1: { labels: { en: { value: 'Sampletown' } }, descriptions: { en: { value: 'town by a river' } }, sitelinks: { enwiki: { title: 'Sampletown' } } },
      Q2: { labels: {}, descriptions: {} },
      'P31': { labels: { en: { value: 'instance of' } } },
      Q3: { labels: { en: { value: 'mayor' } } },
    } });
    expect([...m.keys()]).toEqual(['Q1', 'Q3']);
    expect(m.get('Q1')).toEqual({ label: 'Sampletown', description: 'town by a river', title: 'Sampletown' });
    expect(m.get('Q3')).toEqual({ label: 'mayor', description: null, title: null });
    expect(parseLabels('nope').size).toBe(0);
  });

  it('reads a summary’s lead, and not a disambiguation page', () => {
    expect(parseSummary({ type: 'standard', extract: 'A mayor leads a town.' })).toBe('A mayor leads a town.');
    expect(parseSummary({ type: 'disambiguation', extract: 'May refer to:' })).toBeNull();
    expect(parseSummary({})).toBeNull();
  });

  it('builds every link from a title', () => {
    expect(articleUrl('Ministerpräsident von Israel')).toBe('https://de.wikipedia.org/wiki/Ministerpr%C3%A4sident_von_Israel');
    expect(articleUrl('A/B?c', 'en')).toBe('https://en.wikipedia.org/wiki/A%2FB%3Fc');
  });

  it('names the day in German', () => {
    expect(germanDate('2026-12-12')).toBe('Samstag, 12. Dezember 2026');
  });
});

describe('loadBrief', () => {
  const answer = (url: string) => {
    if (url.startsWith('https://de.wikipedia.org/api/rest_v1/feed/featured/')) return FEED;
    if (url.startsWith('https://www.wikidata.org/')) return { entities: { Q1: { labels: { en: { value: 'Sampletown' } }, sitelinks: { enwiki: { title: 'Sampletown' } } } } };
    if (url.startsWith('https://en.wikipedia.org/api/rest_v1/page/summary/')) return { type: 'standard', extract: 'Sampletown is a town.' };
    throw new Error(`unexpected ${url}`);
  };
  const fetched: string[] = [];
  beforeEach(() => {
    fetched.length = 0;
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      fetched.push(url);
      expect(init.credentials).toBe('omit');
      return { ok: true, json: async () => answer(url) } as Response;
    }));
  });

  it('asks nothing of the network until the learner opens a brief', async () => {
    expect(briefSetting()).toBeNull();
    expect(await loadBrief()).toBeNull();
    setBriefSetting('off');
    expect(await loadBrief()).toBeNull();
    expect(fetched).toEqual([]);
  });

  it('fetches on the press that opens it, labels it in English, and keeps it for the day', async () => {
    const b = (await loadBrief({ ask: true }))!;
    expect(fetched[0]).toBe(featuredUrl('2026-12-12'));
    expect(fetched[0]).toBe('https://de.wikipedia.org/api/rest_v1/feed/featured/2026/12/12');
    expect(fetched[1]).toContain('ids=Q1%7CQ2');
    expect(b.stories[0].topics[0].en?.label).toBe('Sampletown');
    expect(b.stories[0].topics[1].en).toBeNull();
    expect(await keptDays()).toEqual(['2026-12-12']);
    fetched.length = 0;
    setBriefSetting('on');
    expect((await loadBrief())?.stories).toHaveLength(2);
    expect(fetched).toEqual([]);
  });

  it('keeps the English lead with the edition once asked for', async () => {
    const b = (await loadBrief({ ask: true }))!;
    expect(await englishLead(b, 'Musterstadt')).toBe('Sampletown is a town.');
    expect(await englishLead(b, 'Bürgermeister')).toBeNull();
    const kept = (await cachedBrief('2026-12-12'))!;
    expect(kept.stories[0].topics[0].enExtract).toBe('Sampletown is a town.');
  });

  it('reaches only the hosts the CSP names', async () => {
    const b = (await loadBrief({ ask: true }))!;
    await englishLead(b, 'Musterstadt');
    expect(fetched).toHaveLength(3);
    for (const u of fetched) expect(BRIEF_HOSTS.some((h) => u.startsWith(`${h}/`))).toBe(true);
  });

  it('keeps fourteen days and drops the oldest', async () => {
    for (let d = 1; d <= 16; d++) await loadBrief({ ask: true, date: `2026-11-${String(d).padStart(2, '0')}` });
    const days = await keptDays();
    expect(days).toHaveLength(14);
    expect(days[0]).toBe('2026-11-16');
    expect(await cachedBrief('2026-11-01')).toBeNull();
  });

  it('shows nothing rather than fail when Wikipedia cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503, json: async () => ({}) }) as Response));
    await expect(loadBrief({ ask: true })).rejects.toThrow();
    expect(await keptDays()).toEqual([]);
  });
});

// Die Welt heute — reading what Wikipedia sends (2026-12-12).
//
// Three answers are read here, each as `unknown` and checked field by field,
// because all three come from a wiki anyone may edit:
//
//   the featured feed  — German Wikipedia's *In den Nachrichten*: a sentence per
//                        story, and the lead of every article the sentence links
//   Wikidata           — each linked article's English label and description, and
//                        the title of its English Wikipedia article
//   a page summary     — the English article's lead, when the learner asks for it
//
// Nothing here builds markup: the output is plain text that React escapes, and
// every link the brief shows is built from a title, never taken from the answer.
import { textOf } from '../reader/html.ts';

/** One article a story links to: the background the brief teaches from. */
export interface BriefTopic {
  /** The German article's title, spaces not underscores. */
  title: string;
  /** Wikidata's short German description ("Staat in Vorderasien"), if any. */
  description: string | null;
  /** The article's lead, as plain text. */
  extract: string;
  /** The Wikidata item, which is how the English side is found. */
  qid: string | null;
  /** Filled from Wikidata after the feed: English label, description, and the
   *  English Wikipedia article's title. `null` when Wikidata has none. */
  en?: EnglishLabel | null;
  /** The English article's lead, fetched only when the learner asks. */
  enExtract?: string | null;
}

export interface BriefStory {
  /** What happened, in one or two German sentences, as Wikipedia's editors wrote it. */
  text: string;
  topics: BriefTopic[];
}

export interface Brief {
  /** The learner's local day this edition belongs to, YYYY-MM-DD. */
  date: string;
  /** When it was fetched, ms. */
  at: number;
  stories: BriefStory[];
}

export interface EnglishLabel { label: string; description: string | null; title: string | null }

/** Caps, so that a vandalised or malformed answer cannot fill a screen or a cache. */
export const LIMITS = { stories: 6, topics: 6, story: 700, extract: 1600, en: 1600 } as const;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v : null);

/** Text that is already plain (a summary's `extract`, a label): soft hyphens out,
 *  no-break spaces read as spaces. Not `textOf`, whose tag rule would eat
 *  everything between a "<" and a ">" in prose about mathematics. */
export const plain = (s: string): string =>
  s.replace(/\u00ad/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();

/** Trimmed to a whole sentence or word inside `max` characters. `html` says the
 *  input is markup (a story) rather than plain text (everything else). */
export function clip(s: string, max: number, html = false): string {
  const t = html ? textOf(s) : plain(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return end > max * 0.5 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' ')).trimEnd()} …`;
}

const QID = /^Q[1-9]\d{0,9}$/;

function topicOf(link: unknown): BriefTopic | null {
  if (!isObj(link)) return null;
  // A disambiguation page or a missing one teaches nothing.
  if (link.type !== undefined && link.type !== 'standard') return null;
  const titles = isObj(link.titles) ? link.titles : {};
  const raw = str(link.normalizedtitle) ?? str(titles.normalized) ?? str(link.title);
  const extract = str(link.extract);
  if (!raw || !extract) return null;
  const title = plain(raw.replace(/_/g, ' '));
  if (!title || title.length > 200) return null;
  const qid = str(link.wikibase_item);
  const description = str(link.description);
  return {
    title,
    description: description ? clip(description, 160) : null,
    extract: clip(extract, LIMITS.extract),
    qid: qid && QID.test(qid) ? qid : null,
  };
}

/** German Wikipedia's featured feed → the day's brief. `null` when it carries no
 *  news (the feed for a past day has none), so a caller never caches an empty
 *  edition as if it were one. */
export function parseFeatured(json: unknown, date: string, at = Date.now()): Brief | null {
  if (!isObj(json) || !Array.isArray(json.news)) return null;
  const stories: BriefStory[] = [];
  for (const item of json.news) {
    if (stories.length >= LIMITS.stories) break;
    if (!isObj(item)) continue;
    const html = str(item.story);
    if (!html) continue;
    const text = clip(html, LIMITS.story, true);
    if (!/\p{L}{2}/u.test(text)) continue;
    const seen = new Set<string>();
    const topics: BriefTopic[] = [];
    for (const link of Array.isArray(item.links) ? item.links : []) {
      if (topics.length >= LIMITS.topics) break;
      const t = topicOf(link);
      if (t && !seen.has(t.title)) { seen.add(t.title); topics.push(t); }
    }
    stories.push({ text, topics });
  }
  return stories.length ? { date, at, stories } : null;
}

/** Wikidata's `wbgetentities` answer → English label, description and enwiki title
 *  per item. Items without an English label are left out. */
export function parseLabels(json: unknown): Map<string, EnglishLabel> {
  const out = new Map<string, EnglishLabel>();
  const entities = isObj(json) && isObj(json.entities) ? json.entities : {};
  for (const [qid, e] of Object.entries(entities)) {
    if (!QID.test(qid) || !isObj(e)) continue;
    const label = isObj(e.labels) && isObj(e.labels.en) ? str(e.labels.en.value) : null;
    if (!label) continue;
    const description = isObj(e.descriptions) && isObj(e.descriptions.en) ? str(e.descriptions.en.value) : null;
    const title = isObj(e.sitelinks) && isObj(e.sitelinks.enwiki) ? str(e.sitelinks.enwiki.title) : null;
    out.set(qid, {
      label: clip(label, 160),
      description: description ? clip(description, 240) : null,
      title: title ? plain(title).slice(0, 200) : null,
    });
  }
  return out;
}

/** A Wikipedia page summary → its lead, or null. */
export function parseSummary(json: unknown): string | null {
  if (!isObj(json)) return null;
  if (json.type !== undefined && json.type !== 'standard') return null;
  const extract = str(json.extract);
  return extract ? clip(extract, LIMITS.en) : null;
}

/** The article on Wikipedia, built from its title — never a URL from the answer. */
export function articleUrl(title: string, lang: 'de' | 'en' = 'de'): string {
  return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
}

/** Everything the brief shows in German, one string per paragraph: the stories
 *  and the leads of the articles they link. What the coverage meter and the
 *  words of the day are computed over. */
export function briefParagraphs(b: Brief): string[] {
  return [...b.stories.map((s) => s.text), ...uniqueTopics(b).map((t) => t.extract)];
}

/** Each linked article once, in the order the stories link them. */
export function uniqueTopics(b: Brief): BriefTopic[] {
  const seen = new Set<string>();
  const out: BriefTopic[] = [];
  for (const s of b.stories) for (const t of s.topics) if (!seen.has(t.title)) { seen.add(t.title); out.push(t); }
  return out;
}

/** "Samstag, 12. Dezember 2026", from a YYYY-MM-DD key read as a local day. */
export function germanDate(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

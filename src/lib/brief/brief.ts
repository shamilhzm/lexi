// Die Welt heute — fetching, keeping and switching the world brief (2026-12-12).
//
// ## Where it comes from, and why there
//
// German Wikipedia's *In den Nachrichten*, through its featured feed: the stories
// its editors chose, each a sentence or two, with the lead of every article the
// sentence links. It is open (CC BY-SA 4.0, credited on screen), its editors cite
// their sources, and it is written in German by people who write German, so
// nothing is machine-translated. Wikidata (CC0) adds each article's English label,
// and English Wikipedia the English lead, only when the learner asks for it.
//
// ## What leaves the device
//
// Requests and nothing else: a date, and the titles or item ids of articles that
// Wikipedia itself named. No learner data, no key, no cookie. Nothing is fetched
// until the learner first opens a brief (`briefSetting()` is `null` until then),
// and *off* in Settings stops it.
//
// ## What stays
//
// One edition per local day, in IndexedDB on this device, the last `KEEP` days.
// The edition does not change under the learner during the day, so a word saved
// from it this morning is still in it tonight. The cache is not in a backup: it is
// Wikipedia's text, and it can be fetched again.
import { idbGet, idbSet, idbDel } from '../idb.ts';
import { localDayKey, notifyLexiconChanged } from '../../store.ts';
import { parseFeatured, parseLabels, parseSummary, uniqueTopics, type Brief, type BriefTopic } from './parse.ts';

export const BRIEF_HOSTS = ['https://de.wikipedia.org', 'https://www.wikidata.org', 'https://en.wikipedia.org'] as const;

/** The learner's choice: `'on'` once they have opened a brief, `'off'` from
 *  Settings, `null` before either. In the backup (SETTING_KEYS in store.ts). */
export const BRIEF_KEY = 'lexi.brief.v1';
export type BriefSetting = 'on' | 'off' | null;

export function briefSetting(): BriefSetting {
  try {
    const v = localStorage.getItem(BRIEF_KEY);
    return v === 'on' || v === 'off' ? v : null;
  } catch { return null; }
}
export function setBriefSetting(v: 'on' | 'off'): void {
  try { localStorage.setItem(BRIEF_KEY, v); } catch { /* quota */ }
  notifyLexiconChanged();
}

const KEEP = 14;
const INDEX_KEY = 'brief:days';
const dayKey = (date: string) => `brief:${date}`;
const FETCH_TIMEOUT_MS = 8000;

async function getJson(url: string): Promise<unknown> {
  const signal = typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(FETCH_TIMEOUT_MS) : undefined;
  const res = await fetch(url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

/** The feed for a local day. Wikipedia's feed answers any date with today's news
 *  box, so the learner's own date is the edition's name and nothing more. */
export const featuredUrl = (date: string) => {
  const [y, m, d] = date.split('-');
  return `https://de.wikipedia.org/api/rest_v1/feed/featured/${y}/${m}/${d}`;
};
export const labelsUrl = (qids: string[]) =>
  `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${qids.map(encodeURIComponent).join('%7C')}`
  + '&props=labels%7Cdescriptions%7Csitelinks&languages=en&sitefilter=enwiki&format=json&origin=*';
export const summaryUrl = (enTitle: string) =>
  `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(enTitle.replace(/ /g, '_'))}`;

/** An edition already on this device, or null. Never touches the network. */
export async function cachedBrief(date = localDayKey()): Promise<Brief | null> {
  try { return (await idbGet<Brief>(dayKey(date))) ?? null; } catch { return null; }
}

/** The editions on this device, newest first. */
export async function keptDays(): Promise<string[]> {
  try {
    const v = await idbGet<string[]>(INDEX_KEY);
    return Array.isArray(v) ? v.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)) : [];
  } catch { return []; }
}

async function keep(b: Brief): Promise<void> {
  try {
    await idbSet(dayKey(b.date), b);
    const days = [b.date, ...(await keptDays()).filter((d) => d !== b.date)].sort().reverse();
    for (const old of days.slice(KEEP)) await idbDel(dayKey(old));
    await idbSet(INDEX_KEY, days.slice(0, KEEP));
  } catch { /* quota: the brief still shows, it just is not kept */ }
}

/** Fill in each article's English label from Wikidata — one request for the day.
 *  A failure leaves the brief as it is: the German is the point. */
async function withLabels(b: Brief): Promise<Brief> {
  const qids = [...new Set(uniqueTopics(b).map((t) => t.qid).filter((q): q is string => !!q))].slice(0, 50);
  if (!qids.length) return b;
  try {
    const labels = parseLabels(await getJson(labelsUrl(qids)));
    const fill = (t: BriefTopic): BriefTopic => ({ ...t, en: t.qid ? labels.get(t.qid) ?? null : null });
    return { ...b, stories: b.stories.map((s) => ({ ...s, topics: s.topics.map(fill) })) };
  } catch { return b; }
}

/** Today's edition: from this device if it is here, otherwise from Wikipedia —
 *  and only once the learner has opened a brief, or `ask` says this call is the
 *  press that opens one. `null` when there is none to show (offline, off, or a
 *  feed with no news in it). */
export async function loadBrief({ ask = false, date = localDayKey() }: { ask?: boolean; date?: string } = {}): Promise<Brief | null> {
  const kept = await cachedBrief(date);
  if (kept) return kept;
  const setting = briefSetting();
  if (setting === 'off' && !ask) return null;
  if (setting === null && !ask) return null;
  const fresh = parseFeatured(await getJson(featuredUrl(date)), date);
  if (!fresh) return null;
  const b = await withLabels(fresh);
  await keep(b);
  return b;
}

/** The latest edition on this device, for a day the network cannot be reached. */
export async function latestKept(): Promise<Brief | null> {
  for (const d of await keptDays()) {
    const b = await cachedBrief(d);
    if (b) return b;
  }
  return null;
}

/** What the feed's slot shows: today's edition, else the last one kept. A day
 *  whose feed carries no news yet answers `null` rather than failing, and is as
 *  much a day without an edition as an offline one. The slot prints the date. */
export async function slotBrief(): Promise<Brief | null> {
  try { return (await loadBrief()) ?? (await latestKept()); } catch { return latestKept(); }
}

/** The English article's lead for one of the brief's articles, fetched when the
 *  learner presses for it and kept with the edition. */
export async function englishLead(b: Brief, title: string): Promise<string | null> {
  const t = uniqueTopics(b).find((x) => x.title === title);
  if (!t) return null;
  if (t.enExtract !== undefined) return t.enExtract;
  const en = t.en?.title;
  if (!en) return null;
  const lead = parseSummary(await getJson(summaryUrl(en)));
  // Re-read before writing: two leads fetched one after the other must not each
  // write over the other's.
  const current = (await cachedBrief(b.date)) ?? b;
  await keep({
    ...current,
    stories: current.stories.map((s) => ({ ...s, topics: s.topics.map((x) => (x.title === title ? { ...x, enExtract: lead } : x)) })),
  });
  return lead;
}

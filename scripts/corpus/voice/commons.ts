// What Commons says about a file: its author, its licence, its bytes. Read-only.
//
// Fifty titles a request, one request at a time, with a pause: at four in parallel
// Commons answered about ten and then refused the rest (2026-12-21). Every answer is
// kept in a git-ignored cache, so a re-run asks only for what it has never seen.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { CONTACT, USER_AGENT, VOICE, flag, type CommonsFile } from './lib.ts';

const API = 'https://commons.wikimedia.org/w/api.php';
/** Under the ten a minute allowed to a client that names no contact (fetch.ts). */
export const PAUSE_MS = CONTACT ? 1_000 : 6_700;

interface Info {
  url: string; descriptionurl: string; sha1: string; size: number; duration?: number; mime: string; user?: string; timestamp?: string;
  extmetadata?: Record<string, { value?: string }>;
}

/** The text of a metadata field, which Commons serves as HTML. */
export const plain = (html: string | undefined): string => (html ?? '')
  .replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
  .replace(/\s+/g, ' ').trim();

/** Commons capitalises the first letter and treats `_` as a space. Names pasted from its
 *  own pages carry invisible direction marks, which are no part of the title. */
export const titleKey = (t: string) => {
  const s = t.replace(/[\u200e\u200f\u202a-\u202e]/g, '').replace(/^File:/i, '').replace(/_/g, ' ').normalize('NFC').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** The file's own name. A page can link a redirect (`De-Tür.OGG` for `De-Tür.ogg`), and the
 *  address Commons answers with is always the real one. */
export const trueTitle = (f: Pick<CommonsFile, 'url'>) => decodeURIComponent(new URL(f.url).pathname.split('/').at(-1)!).replace(/_/g, ' ').normalize('NFC');

export function cached(): Map<string, CommonsFile> {
  if (!existsSync(VOICE.meta)) return new Map();
  return new Map(Object.entries(JSON.parse(readFileSync(VOICE.meta, 'utf8')) as Record<string, CommonsFile>));
}

/** `--fresh` asks again about every file named, because a speaker can replace a recording. */
export async function lookup(files: string[], log: (s: string) => void = () => {}): Promise<Map<string, CommonsFile>> {
  const known = cached();
  if (flag('fresh')) for (const f of files) known.delete(titleKey(f));
  const todo = [...new Set(files.map(titleKey))].filter((t) => !known.has(t));
  mkdirSync(dirname(VOICE.meta), { recursive: true });
  for (let i = 0; i < todo.length; i += 50) {
    const batch = todo.slice(i, i + 50);
    const body = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', maxlag: '5', prop: 'imageinfo',
      iiprop: 'size|mime|user|url|sha1|timestamp|extmetadata',
      iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|Attribution|Credit|UsageTerms',
      titles: batch.map((t) => `File:${t}`).join('|'),
    });
    let pages: { title: string; missing?: boolean; imageinfo?: Info[] }[] | null = null;
    for (let tries = 0; tries < 6 && !pages; tries++) {
      const r = await fetch(API, { method: 'POST', body, headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(30_000) }).catch(() => null);
      const text = r ? await r.text() : '';
      const j = text.startsWith('{') ? JSON.parse(text) as { error?: { code: string }; query?: { pages: typeof pages } } : null;
      if (j?.query?.pages) pages = j.query.pages;
      else {
        const wait = Number(r?.headers.get('retry-after')) * 1000 || 20_000 * (tries + 1);
        log(`  refused (${j?.error?.code ?? r?.status ?? 'no answer'}), waiting ${wait / 1000} s`);
        await sleep(wait);
      }
    }
    if (!pages) throw new Error(`Commons did not answer for ${batch[0]} … ${batch.at(-1)}`);
    for (const p of pages) {
      const f = p.imageinfo?.[0];
      const x = f?.extmetadata ?? {};
      known.set(titleKey(p.title), {
        title: titleKey(p.title), exists: !!f,
        url: f?.url ?? '', page: f?.descriptionurl ?? '', sha1: f?.sha1 ?? '', bytes: f?.size ?? 0, seconds: f?.duration ?? 0, mime: f?.mime ?? '',
        uploader: f?.user ?? '', uploaded: f?.timestamp ?? '',
        artist: plain(x.Artist?.value), attribution: plain(x.Attribution?.value),
        licence: plain(x.LicenseShortName?.value), licenceUrl: x.LicenseUrl?.value?.trim() ?? '',
      });
    }
    writeFileSync(VOICE.meta, JSON.stringify(Object.fromEntries(known), null, 1));
    log(`  ${Math.min(i + 50, todo.length)} of ${todo.length}`);
    if (i + 50 < todo.length) await sleep(PAUSE_MS);
  }
  return known;
}

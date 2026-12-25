// Which pronunciation does each recording give? German Wiktionary says.
//
// One speaker often recorded a word twice, once per pronunciation: *billig* with [ɪç] and
// with [ɪk], *Kaffee* stressed on either syllable. The file names only number them, so a
// number is not a second take. de.wiktionary lists the pronunciations on one line and the
// recordings on the next, in the same order, and where that would mislead it writes the
// pronunciation beside the recording. This reads those two lines.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { MISSING, cacheFile } from '../../authoring/verify.ts';
import { PAUSE_MS, titleKey } from './commons.ts';
import { USER_AGENT } from './lib.ts';

const API = 'https://de.wiktionary.org/w/api.php';

/** The wikitext of many pages, fifty a request, kept in the authoring gate's own cache. */
export async function pages(titles: string[], log: (s: string) => void = () => {}): Promise<Map<string, string>> {
  const all = [...new Set(titles)];
  const todo = all.filter((t) => !existsSync(cacheFile(t)));
  if (todo.length) mkdirSync(dirname(cacheFile('x')), { recursive: true });
  for (let i = 0; i < todo.length; i += 50) {
    const batch = todo.slice(i, i + 50);
    const body = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', maxlag: '5', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: batch.join('|') });
    let got: { title: string; missing?: boolean; revisions?: { slots: { main: { content: string } } }[] }[] | null = null;
    for (let tries = 0; tries < 6 && !got; tries++) {
      const r = await fetch(API, { method: 'POST', body, headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(30_000) }).catch(() => null);
      const text = r ? await r.text() : '';
      const j = text.startsWith('{') ? JSON.parse(text) as { query?: { pages: typeof got } } : null;
      if (j?.query?.pages) got = j.query.pages;
      else { const wait = Number(r?.headers.get('retry-after')) * 1000 || 20_000 * (tries + 1); log(`  refused (${r?.status ?? 'no answer'}), waiting ${wait / 1000} s`); await sleep(wait); }
    }
    if (!got) throw new Error(`de.wiktionary did not answer for ${batch[0]} … ${batch.at(-1)}`);
    for (const p of got) if (p.revisions || p.missing) writeFileSync(cacheFile(p.title), p.revisions?.[0].slots.main.content ?? MISSING);
    log(`  ${Math.min(i + 50, todo.length)} of ${todo.length} pages`);
    if (i + 50 < todo.length) await sleep(PAUSE_MS);
  }
  return new Map(all.flatMap((t) => { const s = existsSync(cacheFile(t)) ? readFileSync(cacheFile(t), 'utf8') : MISSING; return s === MISSING ? [] : [[t, s] as const]; }));
}

export interface Said { ipa: string; label: string }
export interface Take {
  file: string; ipa: string | null; label: string; region: boolean;
  /** The page says a child is speaking: `{{Audio|De-Schule.ogg|Schule (kindliche Stimme)}}`. */
  child?: boolean;
}
export interface Section {
  pos: string[]; gender: string[]; heading: string; ipas: Said[]; takes: Take[];
  /** Recordings on other lines than the one read here: a second pronunciation with its own
   *  (*Teddybär*), a child's line (*spielen*). `pick.ts` reports them. */
  unread: string[];
}

/** The templates on a line, with the text that stands before each. Braces nest. */
function templates(line: string): { before: string; body: string }[] {
  const out: { before: string; body: string }[] = [];
  let text = '';
  for (let i = 0; i < line.length;) {
    if (!line.startsWith('{{', i)) { text += line[i++]; continue; }
    let depth = 0; let j = i;
    for (; j < line.length; j++) {
      if (line.startsWith('{{', j)) { depth++; j++; } else if (line.startsWith('}}', j)) { depth--; j++; if (!depth) break; }
    }
    out.push({ before: text, body: line.slice(i + 2, j - 1) });
    text = ''; i = j + 1;
  }
  return out;
}
const unref = (s: string) => s.replace(/<ref[^>]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '');
const labelOf = (before: string) => before.replace(/''/g, '').replace(/^[\s,;:]+|[\s,;:]+$/g, '').trim();
const inner = (s: string) => /\{\{Lautschrift\|([^}|]*)/.exec(s)?.[1] ?? (/[ˈˌːəɐɪʊɛɔʏœçʃʁŋɡʔ]/u.test(s) ? s : null);

/** The German sections of a page, each with its pronunciations and its recordings. */
export function sections(wt: string): Section[] {
  const out: Section[] = [];
  for (const lang of wt.split(/^(?===[^=].*\(\{\{Sprache\|)/m)) {
    if (!/^==[^=].*\(\{\{Sprache\|Deutsch\}\}/.test(lang)) continue;
    for (const sec of lang.split(/^(?====[^=])/m)) {
      const heading = /^===\s*(.*?)\s*===\s*$/m.exec(sec)?.[1];
      if (!heading) continue;
      // A regional way of saying it can stand on a line of its own underneath (*China*).
      const line = (name: string) => unref(new RegExp(`^:\\s*\\{\\{${name}\\}\\}(.*(?:\\n::.*)*)`, 'm').exec(sec)?.[1] ?? '').replace(/\n::\s*/g, '; ');
      const ipas = templates(line('IPA')).filter((t) => /^Lautschrift\|/.test(t.body))
        .map((t) => ({ ipa: t.body.split('|')[1].trim(), label: labelOf(t.before) })).filter((t) => t.ipa);
      let label = '';
      const takes = templates(line('Hörbeispiele')).flatMap((t): Take[] => {
        // A label holds for what follows it until the next one.
        const l = labelOf(t.before); if (l) label = l; else if (/;/.test(t.before)) label = '';
        if (!/^Audio\|/.test(t.body)) return [];
        const [, file, ...rest] = t.body.split(/\|(?![^{]*\}\})/);
        if (!file?.trim()) return [];
        const said = rest.filter((r) => !/^spr=/.test(r)).map(inner).find(Boolean) ?? null;
        const title = titleKey(file); const child = /kindlich|kinderstimme/i.test(`${label} ${rest.join(' ')}`);
        return [{ file: title, ipa: said, label, region: rest.some((r) => /^spr=(?:at|ch|by|bar|als)/.test(r)) || /^(?:De-(?:at|ch)-|BY-|Bar-)/i.test(title), ...(child ? { child } : {}) }];
      });
      const listed = [...sec.matchAll(/\{\{Audio\|([^|{}\n]*\.\w+)/g)].map((m) => titleKey(m[1]));
      out.push({
        heading, ipas, takes, unread: [...new Set(listed)].filter((f) => !takes.some((t) => t.file === f)),
        pos: [...heading.matchAll(/\{\{Wortart\|([^|}]+)\|Deutsch\}\}/g)].map((m) => m[1].trim()),
        gender: [...(/\{\{([mfn]{1,3})\.?\}\}/g)[Symbol.matchAll](heading)].flatMap((m) => [...m[1]]),
      });
    }
  }
  return out;
}

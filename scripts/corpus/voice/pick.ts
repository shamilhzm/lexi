// Choose one recording for every card of a level that has one, and commit the choice.
//
//   node scripts/corpus/voice/pick.ts --level=A1           # report
//   node scripts/corpus/voice/pick.ts --level=A1 --write   # rows/<level>.json
//   … --fresh                                              # when fetch.ts says a recording was replaced
//   … --only=<card id>,<card id>                           # these cards, and no other row changes
//
// Asks de.wiktionary which recordings say the word and how (pages.ts), and Commons who made
// each one and under which licence (commons.ts). Read-only on both, and cached. Nothing is
// downloaded here: that is fetch.ts, and only for the files this chose.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATHS } from '../config.ts';
import { loadCorpus, readJSON, writeText } from '../lib.ts';
import { choose, credit, fileWord, type Choice } from './choose.ts';
import { lookup, titleKey, trueTitle } from './commons.ts';
import { VOICE, flag, licenceAllowed, opt, spokenForm, wordCards, type VoiceRow } from './lib.ts';
import { pages, sections } from './pages.ts';

export function rulings(tsv: string): Map<string, { file: string | null; why: string }> {
  return new Map(tsv.split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => {
    const [id, file, why] = l.split('\t');
    if (!why) throw new Error(`voice/rulings.tsv: ${id} gives no reason`);
    return [id, { file: file === '-' ? null : titleKey(file), why }] as const;
  }));
}

if (process.argv[1] === import.meta.filename) {
  const level = opt('level') ?? 'A1'; const only = opt('only')?.split(',');
  const cards = wordCards(loadCorpus(PATHS.vocab), level).filter((c) => !only || only.includes(c.id)).flatMap((c) => { const s = spokenForm(c.term); return s ? [{ c, s }] : []; });
  const ofWord = (f: string, s: string) => fileWord(f).toLocaleLowerCase('de') === s.toLocaleLowerCase('de');
  // *Guten Morgen* is filed as *guten Morgen*.
  const lower = (t: string) => t.charAt(0).toLocaleLowerCase('de') + t.slice(1);
  const first = await pages(cards.map((x) => x.s), console.log);
  const second = await pages(cards.filter((x) => !first.has(x.s) && lower(x.s) !== x.s).map((x) => lower(x.s)), console.log);
  const parsed = cards.map((x) => ({ ...x, page: sections(first.get(x.s) ?? second.get(lower(x.s)) ?? '') }));

  const tsv = join(PATHS.corpusDir, 'voice', 'rulings.tsv');
  const ruled = existsSync(tsv) ? rulings(readFileSync(tsv, 'utf8')) : new Map<string, { file: string | null; why: string }>();
  // Austrian and Swiss recordings are asked about only where there is nothing else.
  const meta = await lookup([...ruled.values()].flatMap((r) => (r.file ? [r.file] : [])).concat(parsed.flatMap(({ s, page }) => {
    const t = page.flatMap((p) => p.takes).filter((k) => ofWord(k.file, s));
    const std = t.filter((k) => !k.region);
    return (std.length ? std : t).map((k) => k.file);
  })), console.log);
  const usable = (f: string) => { const m = meta.get(f); return m?.exists && licenceAllowed(m.licence) ? credit(m) : null; };

  const rows: Record<string, VoiceRow> = {};
  const left: string[] = []; const look: string[] = []; const byHand: string[] = [];
  for (const { c, page } of parsed) {
    const r = ruled.get(c.id);
    const ch: Choice = r ? { take: r.file ? { file: r.file, ipa: null, label: '', region: false } : null, sounds: [], at: 0, rivals: [], doubt: '' } : choose(c, page, usable);
    if (r) byHand.push(`${c.term} → ${r.file ?? 'none'}: ${r.why}`);
    if (!ch.take) { if (!r && ch.doubt !== 'no recording') left.push(`${c.term} [${c.ipa}]: ${ch.doubt}`); continue; }
    const m = meta.get(ch.take.file);
    if (!m || !usable(ch.take.file)) throw new Error(`${c.id}: ${ch.take.file} cannot be used (${m?.licence ?? 'not on Commons'})`);
    if (ch.doubt) look.push(`${c.term} [${c.ipa}] → ${m.title} (${credit(m)})  ${ch.doubt}${ch.sounds.length > 1 ? `: ${ch.sounds.join(', ')}` : ''}`);
    const rivals = ch.rivals.map((t) => meta.get(t.file)!).filter((x) => x.sha1 !== m.sha1).map((x) => ({ file: trueTitle(x), sha1: x.sha1, bytes: x.bytes }));
    rows[c.id] = {
      file: trueTitle(m), by: credit(m), licence: m.licence, sha1: m.sha1, bytes: m.bytes,
      ...(ch.sounds.length > 1 ? { others: ch.sounds.filter((_, i) => i !== ch.at) } : {}), ...(rivals.length ? { rivals } : {}),
    };
  }
  const unread = parsed.flatMap(({ c, s, page }) => [...new Set(page.flatMap((p) => p.unread))].filter((f) => ofWord(f, s)).map((f) => `${c.term} [${c.ipa}]: ${f}`));
  // The main speaker recorded some words that no page lists. Asked for by name, and only
  // reported: `rulings.tsv` takes one on, once somebody has compared it with the card.
  const silent = parsed.filter(({ c }) => !rows[c.id] && !ruled.has(c.id));
  const names = (s: string) => [...new Set([s, lower(s)])].flatMap((w) => ['', '2'].map((n) => `De-${w}${n}.ogg`));
  const more = await lookup(silent.flatMap(({ s }) => names(s)), console.log);
  const listed = new Set(parsed.flatMap(({ page }) => page.flatMap((p) => [...p.unread, ...p.takes.map((t) => t.file)])));
  const unlisted = silent.flatMap(({ c, s }) => names(s).filter((f) => !listed.has(f)).map((f) => more.get(f)).filter((m) => m?.exists).map((m) => `${c.term} [${c.ipa}]: ${trueTitle(m!)} (${credit(m!)}, ${m!.licence})`));

  for (const id of ruled.keys()) if (!only && !cards.some((x) => x.c.id === id) && id.startsWith(`voc:${level}:`)) throw new Error(`voice/rulings.tsv: no card ${id}`);

  const all = Object.values(rows);
  const tally = (k: (r: VoiceRow) => string) => Object.entries(all.reduce<Record<string, number>>((a, r) => ({ ...a, [k(r)]: (a[k(r)] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).map(([n, v]) => `${n} ${v}`).join(' · ');
  console.log(`\n${level}: ${wordCards(loadCorpus(PATHS.vocab), level).length} word cards, ${all.length} with a recording`);
  console.log(`licences: ${tally((r) => r.licence)}`);
  console.log(`speakers: ${tally((r) => r.by)}`);
  const files = new Map(all.flatMap((r) => [r, ...(r.rivals ?? [])]).map((r) => [r.sha1, r.bytes]));
  console.log(`download: ${files.size} files, ${([...files.values()].reduce((t, b) => t + b, 0) / 1e6).toFixed(1)} MB, ${all.reduce((n, r) => n + (r.rivals?.length ?? 0), 0)} of them only to compare`);
  const list = (name: string, xs: string[]) => { if (xs.length) console.log(`\n${name}: ${xs.length}\n  ${xs.join('\n  ')}`); };
  list('left out', left); list('ruled', byHand); list('look at', look); list('on the page, on a line this does not read', unread); list('on Commons under the word, and on no page', unlisted);
  // With --only the other rows stay as they were committed, and in their places.
  const before = only ? readJSON<Record<string, VoiceRow>>(VOICE.rows(level)) : {};
  const kept = only ? Object.fromEntries(wordCards(loadCorpus(PATHS.vocab), level).flatMap(({ id }) => { const r = only.includes(id) ? rows[id] : before[id]; return r ? [[id, r]] : []; })) : rows;
  if (flag('write')) { writeText(VOICE.rows(level), `{\n${Object.entries(kept).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); console.log(`\nwrote ${VOICE.rows(level)}`); } else console.log('\nreport only; --write commits the choice');
}

// Transcribe a compound from its parts, rather than writing one out.
//
// Six cards carry no IPA and no de.wiktionary entry, because they are compounds
// and dictionaries do not list every compound a language can form. The obvious
// shortcut is to type the transcription myself — I can, and CLAUDE.md forbids it:
// facts are never generated. So this derives one instead, from parts that *are*
// attested, by a rule the corpus can be checked against.
//
// The rule, read off Lexi's own data rather than off a phonology textbook:
//   ˈkʁaŋkn̩ˌhaʊ̯s · ˈfluːkˌhaːfn̩ · ˈʁaʊ̯sˌkɔmən · ˈʊnˌklaːɐ̯
// primary stress on the first constituent, secondary on the next, and any stress
// *inside* a constituent demoted away. `Einbau` is ˈaɪ̯nˌbaʊ̯ alone and contributes
// ˈaɪ̯nbaʊ̯ to `Einbauschrank` — a compound has one primary stress, not two.
//
// Two guards, because a segmentation is a claim about a word:
//   · the parts, concatenated, must spell the headword exactly — a wrong split
//     cannot survive it (`Ski`+`Jacke` yes, `Skij`+`acke` no)
//   · every part must have an attested transcription; one miss refuses the card
//
// Nothing here is written by hand except the split, and the split is checked
// against the spelling it claims to describe.
//
//   node scripts/authoring/compose-ipa.ts [--out batch.json] [--recompose]
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { PATHS } from '../corpus/config.ts';
import { loadCorpus, lookupLemma } from '../corpus/lib.ts';
import { wikitext, parseFacts } from './verify.ts';
import type { Word } from '../../src/types.ts';

/** card id → the constituents it is built from, as de.wiktionary lemmas. */
const SEGMENTS: Record<string, string[]> = {
  'voc:B2:der Einbauschrank':   ['Einbau', 'Schrank'],
  'voc:A2:die Skijacke':        ['Ski', 'Jacke'],
  'voc:A2:das Snowboardfahren': ['Snowboard', 'fahren'],
  'voc:A2:reinkommen':          ['rein', 'kommen'],
  'voc:A2:reingehen':           ['rein', 'gehen'],
  'voc:A2:unpraktisch':         ['un-', 'praktisch'],
  // 2026-09-26, found when `corpus:validate --strict` was brought back to zero for CI.
  // (`der Vorfahre` cannot be composed — no part spelling "-fahre" has a transcription —
  // so it is a ruled absence in scripts/corpus/ipa-absent.tsv, not a guess.)
  'voc:C1:die Höchstgrenze':     ['höchst', 'Grenze'],
  // 2026-10-12, the careers article: Wikidata attests their gender, no dictionary
  // has a page, so no transcription — but every part has one.
  'voc:B2:der Wiedereinstieg':   ['wieder', 'Einstieg'],
  'voc:C1:der Personalvermittler': ['Personal', 'Vermittler'],
  'voc:C1:der Auswahlprozess':   ['Auswahl', 'Prozess'],
  'voc:C1:der Wiedereinsteiger': ['wieder', 'Einsteiger'],
  // 2026-10-16, the owner's list: Wikidata L829711 attests the adjective, no
  // dictionary transcribes it, and both parts are transcribed.
  'voc:C1:gleichgesinnt':        ['gleich', 'gesinnt'],
  'voc:C1:der/die Personalverantwortliche': ['Personal', 'Verantwortliche'],
  // 2026-10-16, the families build-out: Wikidata attests the class, de.wiktionary
  // has no page, and both parts are transcribed. (*Einstufung*, *unersetzlich*,
  // *verräterisch* and *traurigerweise* have a part without one — ipa-absent.tsv.)
  'voc:B2:unverzeihlich':        ['un-', 'verzeihlich'],
  'voc:B2:schmerzlos':           ['Schmerz', 'los'],
  'voc:C1:ruhelos':              ['Ruhe', 'los'],
  'voc:C1:schuldlos':            ['Schuld', 'los'],
  'voc:C1:ungehörig':            ['un-', 'gehörig'],
  'voc:C1:blödsinnig':           ['blöd', 'sinnig'],
  'voc:C1:die Sicherstellung':   ['sicher', 'Stellung'],
  'voc:C1:die Aussetzung':       ['aus', 'Setzung'],
  'voc:C1:die Einbindung':       ['ein', 'Bindung'],
  'voc:C1:die Absenkung':        ['ab', 'Senkung'],
  // 2026-10-17, families tranche 4.
  'voc:C1:ungerechtfertigt':     ['un-', 'gerechtfertigt'],
  'voc:C1:glücklos':             ['Glück', 'los'],
  'voc:B2:die Vorbestellung':    ['vor', 'Bestellung'],
  // 2026-11-27, the modern-world batch: Wikidata attests their gender, no dictionary
  // has a page.
  'voc:B2:der Sprachassistent':  ['Sprach-', 'Assistent'],
  'voc:B2:die Hassrede':         ['Hass', 'Rede'],
  'voc:B1:der Videoanruf':       ['Video', 'Anruf'],
  'voc:B1:der Stromanbieter':    ['Strom', 'Anbieter'],
  'voc:C1:die Klimaanpassung':   ['Klima', 'Anpassung'],
  'voc:B1:das Lastenrad':        ['Lasten', 'Rad'],
  'voc:C1:der Pflegenotstand':   ['Pflege', 'Notstand'],
  // 2026-11-30, the teaching batch: Wikidata L1434660 attests the gender, no
  // dictionary has a page. `Melde` is read for the sound of the spelled part (the
  // stem of *melden* with its linking e); its page is the plant, ˈmɛldə.
  'voc:B1:die Meldebescheinigung': ['Melde', 'Bescheinigung'],
  // 2026-11-30, the backlog batch: DWDS attests the gender (verify-rulings.tsv), no
  // dictionary has a page, and both parts are transcribed.
  'voc:A2:die Paketstation':      ['Paket', 'Station'],
  // 2026-12-12, Switzerland's named days: Wikidata L932503 attests the noun and has no
  // pronunciation; de.wiktionary transcribes *Bundes* (the genitive of *Bund*) and
  // *Feiertag*.
  'voc:B1:der Bundesfeiertag':   ['Bundes', 'Feiertag'],
  // 2026-12-25, three cards that carried another word's IPA: de.wiktionary has no page
  // for any of them, and transcribes every part.
  'voc:A2:mintgrün':             ['mint', 'grün'],
  'voc:B1:das Kulturerbe':       ['Kultur', 'Erbe'],
  'voc:B2:die Selbstfürsorge':   ['Selbst', 'Fürsorge'],
};

const arg = (n: string): string | undefined => {
  const i = process.argv.indexOf(n);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const OUT = arg('--out') ?? 'scripts/authoring/batches/ipa-composed-01.json';
const RECOMPOSE = process.argv.includes('--recompose');

/** A transcription that opens on a vowel, once its stress mark is set aside. */
const VOWEL_START = /^[ˈˌ]?[aeiouyøœɛɪɔʊʏəɐæɑɒ]/u;

/** One primary stress, on the first constituent; secondary on the rest.
 *
 *  **And a vowel-initial constituent after the first opens with a glottal stop**
 *  *(2026-11-30)*. A dictionary writes no ʔ at the start of a word, so *Anruf* is
 *  ˈanˌʁuːf on its own page — but inside a compound the onset is no longer the
 *  word's start, and German closes it: de.wiktionary writes *Mülleimer* ˈmʏlˌʔaɪ̯mɐ,
 *  *Lieblingsessen* ˈliːplɪŋsˌʔɛsn̩, *Mittagessen* ˈmɪtaːkˌʔɛsn̩. Joining without it
 *  gave *Videoanruf* ˈviːdeoˌanʁuːf, a sound no German speaker makes. The first
 *  constituent takes none, as the dictionary's own word-initial vowels take none. */
export function compose(parts: string[]): string {
  return parts.map((raw, i) => {
    const s = raw.replace(/ˌ/g, '');
    if (i === 0) return /ˈ/.test(s) ? s : `ˈ${s}`;
    const demoted = s.replace(/ˈ/g, 'ˌ');
    const marked = /ˌ/.test(demoted) ? demoted : `ˌ${demoted}`;
    return VOWEL_START.test(marked) ? marked.replace(/^ˌ/, 'ˌʔ') : marked;
  }).join('');
}

/** A prefix is written with its hyphen (`un-`); the spelling check drops it. */
const spell = (p: string) => p.replace(/-$/, '');

// Importing this file must not fetch anything or write anything: the unit test
// imports `compose`, and on the first run it pulled six wiktionary pages and
// overwrote the batch as a side effect of `vitest`. A module that does its work
// at import time has no safe consumer.
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();

async function main() {
const corpus = loadCorpus(PATHS.vocab) as Word[];
const byId = new Map(corpus.map((w) => [w.id, w]));
const rows: { id: string; expect: { ipa: string | null }; ipa: string; src: string }[] = [];
const refused: string[] = [];

for (const [id, parts] of Object.entries(SEGMENTS)) {
  const w = byId.get(id);
  if (!w) { refused.push(`${id} — no such card`); continue; }
  // `--recompose` re-derives a transcription this file wrote under an older rule
  // (the glottal stop, 2026-11-30). The row expects the value it replaces, so
  // fix-authored refuses it if anyone has changed the card since.
  const current = (w.ipa ?? '').trim();
  if (current && !RECOMPOSE) { refused.push(`${id} — already has an ipa`); continue; }

  const joined = parts.map(spell).join('').toLowerCase();
  const head = lookupLemma(w.term).replace(/\s+/g, '').toLowerCase();
  if (joined !== head) { refused.push(`${id} — ${parts.join('+')} spells "${joined}", not "${head}"`); continue; }

  const got: string[] = [];
  let missing = '';
  for (const p of parts) {
    let wt: string | null = null;
    try { wt = await wikitext(p); } catch { missing = `${p} (unreachable)`; break; }
    const ipa = wt ? parseFacts(wt).ipa : null;
    if (!ipa) { missing = p; break; }
    got.push(ipa);
  }
  if (missing) { refused.push(`${id} — no attested transcription for "${missing}"`); continue; }

  const ipa = compose(got);
  if (current === ipa) { refused.push(`${id} — already ${ipa}`); continue; }
  rows.push({
    id, expect: { ipa: current || null }, ipa,
    src: parts.map((p, i) => `${p} /${got[i]}/`).join(' + '),
  });
}

writeFileSync(OUT, JSON.stringify(rows, null, 2) + '\n');
console.log(`composed ${rows.length} · refused ${refused.length}`);
for (const r of rows) console.log(`   ${r.id.padEnd(30)} ${r.ipa.padEnd(22)} ← ${r.src}`);
for (const r of refused) console.log(`   ✗ ${r}`);
console.log(`\n✓ wrote ${OUT}`);
}

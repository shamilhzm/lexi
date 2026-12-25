// The machine gate: a card that cannot be verified is not written.
//
// Corpus growth used to be human-gated — "needs a network- and LLM-enabled
// maintainer machine plus human spot-checks of gender/plural/level, not an
// autonomous bulk commit". That rule was protecting something real. A generated
// card is a plausible-looking sentence with a **gender** attached, and a wrong
// gender is worse than a missing card: it is taught, drilled, and remembered.
//
// Removing the gate therefore means replacing it, not deleting it. The insight
// that makes that possible is that authoring a vocabulary card is two different
// jobs wearing one name:
//
//   **Facts** — gender, plural, part of speech, IPA. These are not opinions and
//   must never be generated. They are looked up in de.wiktionary and copied. A
//   disagreement between the candidate and the dictionary is a hard reject.
//
//   **Prose** — the English gloss and the example sentence. These are written,
//   and then *checked mechanically*: the example must contain a real inflection
//   of the headword, which the app's own matcher can prove, and the gloss must
//   pass sanity rules. This is the check that would have caught the ~71 shipped
//   cards whose example does not contain the word at all.
//
// What is left un-machine-checkable is whether a sentence is *good* German. That
// is a real residue and it is not pretended away: the sentences here are short,
// declarative and modelled on the level's own register, and `--report` prints
// every one for reading. But nothing ships on the strength of my say-so about a
// gender, which is what the human gate actually existed to catch.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildMatcher, government } from '../../src/lib/matcher.ts';
import { conjugate } from '../../src/lib/conjugate.ts';
import { headwordEvidence } from '../corpus/lib.ts';
import type { CEFR, Word } from '../../src/types.ts';

const CACHE = join('scripts', 'corpus', 'data', 'wiktionary');

export interface Candidate {
  term: string;
  en: string;
  pos: string;
  level: CEFR;
  field: string;
  def?: string | null;
  ex: { de: string; en: string }[];
  /** Optional — the verifier fills these from the dictionary, and rejects a
   *  disagreement rather than trusting either side silently. */
  gender?: 'der' | 'die' | 'das' | null;
  plural?: string | null;
  ipa?: string | null;
  syn?: string[];
  ant?: string[];
  /** The English gloss is genuinely the same word — *Euro*, *Ticket*, *Taxi*,
   *  *Hotel*. Must be stated, because the failure mode it otherwise hides is a
   *  gloss field left as a copy of the term, which is indistinguishable without
   *  someone saying which one this is. */
  sameAsGerman?: boolean;
}

export interface Verdict {
  term: string;
  ok: boolean;
  card?: Word;
  /** Hard failures. Non-empty means nothing is written. */
  reasons: string[];
  /** Facts the dictionary supplied or confirmed, for the report. */
  notes: string[];
  /** Facts supplied by `verify-rulings.tsv` because the dictionary was silent.
   *  Kept apart from `notes` so `--report` can never let a ruled fact read as a
   *  machine-verified one — the distinction is the entire safeguard. */
  ruled?: string[];
}

// ---- rulings ---------------------------------------------------------------

/** A fact the dictionary does not have, recorded by hand with a citation.
 *
 *  Deliberately narrow: a ruling fills a **silence** — no page, or a page that
 *  states no gender — and can never overturn something the dictionary actually
 *  says. See the header of `verify-rulings.tsv` for why that boundary is where
 *  it is, and for what counts as evidence. */
export interface Ruling {
  term: string;
  field: 'gender' | 'plural' | 'pos' | 'ipa';
  value: string;
  evidence: string;
  date: string;
}

const RULINGS_TSV = join('scripts', 'authoring', 'verify-rulings.tsv');
const RULING_FIELDS = new Set(['gender', 'plural', 'pos', 'ipa']);

/** Parse the rulings file. A malformed row is a hard error, not a skip: a ruling
 *  silently dropped is a card silently rejected, which is the failure this whole
 *  file exists to stop being invisible. */
export function parseRulings(tsv: string): Ruling[] {
  const out: Ruling[] = [];
  for (const [i, line] of tsv.split('\n').entries()) {
    if (!line.trim() || line.startsWith('#')) continue;
    const cols = line.split('\t');
    if (cols[0] === 'term' && cols[1] === 'field') continue; // header
    if (cols.length < 5) throw new Error(`verify-rulings.tsv line ${i + 1}: expected 5 tab-separated columns, got ${cols.length}`);
    const [term, field, value, evidence, date] = cols.map((c) => c.trim());
    if (!RULING_FIELDS.has(field)) throw new Error(`verify-rulings.tsv line ${i + 1}: unknown field "${field}"`);
    if (!value) throw new Error(`verify-rulings.tsv line ${i + 1}: empty value`);
    // `der/die` is the adjectival noun's honest gender (*der/die Vorgesetzte*), and
    // the only two-valued ruling there is.
    if (field === 'gender' && !['der', 'die', 'das', 'der/die'].includes(value)) {
      throw new Error(`verify-rulings.tsv line ${i + 1}: gender must be der/die/das or der/die, got "${value}"`);
    }
    if (field === 'plural' && !/^die\s/.test(value)) {
      throw new Error(`verify-rulings.tsv line ${i + 1}: plural must carry its article, e.g. "die Häuser"`);
    }
    if (!evidence) throw new Error(`verify-rulings.tsv line ${i + 1}: a ruling needs a citation, not a blank`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`verify-rulings.tsv line ${i + 1}: date must be YYYY-MM-DD`);
    out.push({ term, field: field as Ruling['field'], value, evidence, date });
  }
  return out;
}

export function loadRulings(path = RULINGS_TSV): Ruling[] {
  if (!existsSync(path)) return [];
  return parseRulings(readFileSync(path, 'utf8'));
}

/** The rulings that apply to one term, by field. */
export function rulingsFor(all: Ruling[], term: string): Map<Ruling['field'], Ruling> {
  const m = new Map<Ruling['field'], Ruling>();
  for (const r of all) if (r.term.toLowerCase() === term.toLowerCase()) m.set(r.field, r);
  return m;
}

// `der/die` first: an adjectival noun (*der/die Vorgesetzte*) carries both articles,
// and stripping only `der` left "/die Vorgesetzte" to be looked up.
const stripArticle = (t: string) => t.replace(/^(der\/die|der|die|das)\s+/i, '').trim();

/** The page the dictionary actually has, which is not always the term.
 *
 *  The corpus deliberately writes more than a lemma into a headword. Government
 *  notation — `warten auf + A`, `sich verlieben in + A`, `gehören zu + D` — is
 *  there because the preposition *and its case* are the thing being taught, and a
 *  learner who has met `warten` alone has not met the pattern. Reflexive `sich` is
 *  in the term for the same reason.
 *
 *  de.wiktionary has no page under either string. Looking the term up verbatim
 *  therefore rejected two whole card classes on the first character of a
 *  preposition: 38 `verb + prep + case` cards and 90 `sich` cards are already
 *  shipped, and this gate could not have admitted a single one of them. That is
 *  not the dictionary disagreeing — it is the lookup asking the wrong question,
 *  which is the failure this file is least entitled to make.
 *
 *  Facts are still checked against the lemma's own page; only the *lookup key* is
 *  normalised. The term keeps its notation, and the gloss and example checks below
 *  keep comparing against the term, not this. */
const lemmaOf = (t: string) => stripArticle(t)
  .replace(/\s+\S+\s*\+\s*[ADGN]$/i, '')
  .replace(/^sich\s+/i, '')
  .trim();

const GENUS: Record<string, 'der' | 'die' | 'das'> = { m: 'der', f: 'die', n: 'das' };

/** The word's own transcription: the first `{{Lautschrift}}` on the `{{IPA}}` line, and
 *  only on a page without one, the first anywhere. A page can quote a sound before its
 *  pronunciation: *Lithium*'s `{{Anmerkung}}` on its short `{{Lautschrift|i}}` stands
 *  above the `{{IPA}}` line, and the first template gave the card /i/ (2026-12-12). */
function ownIpa(text: string): string | null {
  const m = text.match(/\{\{IPA\}\}[^\n]*?\{\{Lautschrift\|([^}|]+)\}\}/)
    ?? text.match(/\{\{Lautschrift\|([^}|]+)\}\}/);
  return m?.[1]?.trim() || null;
}

/** The distinct IPA of each verb section on a page — more than one means the page
 *  holds a separable and an inseparable verb with different stress. */
function sectionIpas(wt: string): string[] {
  const out = new Set<string>();
  for (const sec of wt.split(/^=== \{\{Wortart\|Verb\|Deutsch\}\}/m).slice(1)) {
    const ipa = ownIpa(sec);
    if (ipa) out.add(ipa);
  }
  return [...out];
}

// ---- the authority ---------------------------------------------------------

/** de.wiktionary wikitext for a page, cached on disk. The cache lives under the
 *  gitignored `scripts/corpus/data/`, the same place every other fetched source
 *  goes — this repo redistributes derived facts, never dumps. */
export async function wikitext(page: string): Promise<string | null> {
  mkdirSync(join(CACHE, 'v2'), { recursive: true });
  const file = cacheFile(page);
  if (existsSync(file)) {
    const s = readFileSync(file, 'utf8');
    return s === MISSING ? null : s;
  }
  // The pre-2026-09-25 cache named files by the bare title, and macOS's filesystem
  // is case-insensitive: `Elend.txt` and `elend.txt` were one file, so the noun was
  // checked against whichever of the two pages was fetched first. That is where the
  // "homograph clashes" came from (*Kollektiv/kollektiv*, *Schrecken/schrecken*,
  // *Elend* reported as an adjective) — not from Wiktionary. A legacy file is
  // reused only when its own heading proves it is this page; anything else,
  // including a cached miss, is fetched again.
  const legacy = join(CACHE, `${encodeURIComponent(page)}.txt`);
  if (existsSync(legacy)) {
    const s = readFileSync(legacy, 'utf8');
    const heading = s.match(/^==\s*(.+?)\s*\(\{\{Sprache\|/m)?.[1];
    if (s !== MISSING && heading === page) { writeFileSync(file, s); return s; }
  }

  // Two failures look identical to a caller and must not be treated alike. The
  // API saying *this page does not exist* is a durable fact and is cached. A
  // network error, a rate limit or a malformed response is transient, and caching
  // it turns a hiccup into a permanent "no de.wiktionary entry for Fahrer" —
  // which is exactly what happened on the first run of this file, rejecting 40
  // perfectly good candidates for words that plainly exist.
  const url = 'https://de.wiktionary.org/w/api.php?action=parse&prop=wikitext&format=json'
    + `&formatversion=2&page=${encodeURIComponent(page)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'lexi-corpus/1.0 (+https://github.com/shamilhzm/lexi)' },
      });
      if (res.status === 429 || res.status >= 500) { await sleep(600 * (attempt + 1)); continue; }
      const json = await res.json() as { parse?: { wikitext?: string }; error?: { code?: string } };
      if (json.parse?.wikitext) {
        writeFileSync(file, json.parse.wikitext);
        return json.parse.wikitext;
      }
      // `missingtitle` is the API telling us the page really is not there.
      if (json.error?.code === 'missingtitle') { writeFileSync(file, MISSING); return null; }
      await sleep(400 * (attempt + 1));
    } catch { await sleep(600 * (attempt + 1)); }
  }
  // Out of attempts, and we still do not know. Say so; do not cache.
  throw new Error(`could not reach de.wiktionary for "${page}"`);
}

/** What the cache holds for a page the dictionary says it does not have. */
export const MISSING = '\0MISSING';

/** A cache path that survives a case-insensitive filesystem: every capital is
 *  marked, so `Noch` and `noch` can never share a file. */
export function cacheFile(page: string): string {
  return join(CACHE, 'v2', `${encodeURIComponent(page.replace(/\p{Lu}/gu, (m) => `^${m}`))}.txt`);
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface Facts {
  /** *All* genders the page attests, not the first one found.
   *
   *  German has real gender pairs — `das Schild` (a sign) beside `der Schild`
   *  (a shield), `das Alter` (age) beside `der Alter` (colloquial old man),
   *  `der Teil` (a portion) beside `das Teil` (a component). Reading only the
   *  first `Genus=` on the page rejected all three of those as contradicting the
   *  dictionary when they do nothing of the kind. A candidate is contradicted
   *  only when its gender is attested nowhere. */
  genders: Set<'der' | 'die' | 'das'>;
  plurals: string[];
  ipa: string | null;
  /** Which German parts of speech the page attests. */
  pos: Set<string>;
}

/** Pull the facts out of the German section's structured templates. Deliberately
 *  narrow: only the fields that are unambiguous in the markup are read, because a
 *  half-parsed dictionary is worse than no dictionary. */
export function parseFacts(wt: string): Facts {
  // Only the German section. Other languages use the same templates and would
  // otherwise donate an English noun's gender to a German card.
  const de = wt.split(/^==\s*[^=]+\s*\(\{\{Sprache\|/m)
    .find((s) => s.startsWith('Deutsch}}')) ?? wt;

  const genders = new Set<'der' | 'die' | 'das'>();
  for (const m of de.matchAll(/\|\s*Genus(?:\s*\d*)?\s*=\s*([mfn])\b/g)) genders.add(GENUS[m[1]]);

  const plurals: string[] = [];
  for (const m of de.matchAll(/\|\s*Nominativ Plural(?:\s*\d+)?\s*=\s*([^\n|}]+)/g)) {
    const pl = m[1].trim();
    if (pl && pl !== '—' && pl !== '-' && !plurals.includes(pl)) plurals.push(pl);
  }

  const ipa = ownIpa(de);

  const pos = new Set<string>();
  for (const m of de.matchAll(/\{\{Wortart\|([^|}]+)\|Deutsch\}\}/g)) pos.add(m[1].trim());

  return { genders, plurals, ipa, pos };
}

// ---- the plurals a learner is taught ---------------------------------------
//
// `parseFacts().plurals` is every Nominativ Plural on the page, and that is the
// right set for *contradiction* — a candidate's plural is wrong only if the
// dictionary attests it nowhere. It is the wrong set for *teaching*, and the gap
// was costing the corpus exactly the plurals worth teaching: whenever the page
// listed two, the gate left the field empty, so *die Pizza*, *der Fachmann*, *das
// Lexikon*, *das Komma*, *der Atlas* and *der Zins* reached the app with no plural
// and the plural drill never saw them (299 nouns on 2026-09-25, `corpus:validate`).
//
// Storing every attested form would be worse. The page for *Star* is three
// homographs (the bird, *die Stare*; the celebrity, *die Stars*); *Sau* binds
// *Säue* and *Sauen* to different senses; *Bogen* lists *Bögen* only as a regional
// variant, *Scheck* lists *Schecke* in the table and not in the headline, and
// *Dorn*'s Anmerkung says its third plural "gilt für die technische Bedeutung".
// So this reads the page the way a learner's dictionary prints the entry:
//
//   - one Substantiv section, of the card's gender. Two sections that disagree
//     are homographs, and which one the card means is a ruling, not a guess.
//   - only the forms the Worttrennung line gives *unqualified* — `{{Pl.2}}
//     ''(süddeutsch …)'' Bö·gen` is a variant, not something to teach.
//   - minus any plural an Anmerkung restricts ("Der Plural 2 wird selten
//     verwendet").
//   - and nothing at all when a sense line binds a plural to a meaning
//     (`[1] {{K|Plural 1}} …`) — the card's sense decides, so a human does.
//
// What survives is stored whole, `die Pizzas / die Pizzen`, and every consumer
// reads it through `pluralForms` in `src/lib/matcher.ts`.

export interface TaughtPlurals {
  /** Forms without their article, in teaching order. */
  forms: string[];
  /** Set when the page cannot be read without a ruling — say why. */
  unsure: string | null;
}

/** The collective *-leute* plural is the usual one for *-mann* compounds — Duden
 *  gives «Fachleute, seltener Fachmänner» — while de.wiktionary lists *-männer*
 *  first. Order only: both forms stay accepted. */
const LEUTE_FIRST = (forms: string[]): string[] =>
  [...forms].sort((a, b) => Number(/leute$/.test(b)) - Number(/leute$/.test(a)));

export function taughtPlurals(wt: string, gender: 'der' | 'die' | 'das' | null): TaughtPlurals {
  const de = wt.split(/^==\s*[^=]+\s*\(\{\{Sprache\|/m).find((s) => s.startsWith('Deutsch}}')) ?? wt;
  const sections = de.split(/^(?====\s*\{\{Wortart\|)/m)
    .filter((s) => /^===\s*\{\{Wortart\|Substantiv\|Deutsch\}\}/.test(s));

  const readings: string[][] = [];
  for (const s of sections) {
    const table = s.match(/\{\{Deutsch Substantiv Übersicht[\s\S]*?\n\}\}/)?.[0] ?? '';
    // Genus by its number ('' when unnumbered), so a table that holds two genders
    // — *die Vokabel* beside the Austrian *das Vokabel* — pairs Plural N with Genus N.
    const genus = new Map<string, 'der' | 'die' | 'das'>();
    for (const m of table.matchAll(/\|\s*Genus(?:\s*(\d+))?\s*=\s*([mfn])\b/g)) genus.set(m[1] ?? '', GENUS[m[2]]);
    if (gender && genus.size && ![...genus.values()].includes(gender)) continue;
    const paired = genus.size > 1 && !genus.has('');

    const pls: { n: string; form: string }[] = [];
    for (const m of table.matchAll(/\|\s*Nominativ Plural(?:\s*(\d+))?\s*=\s*([^\n|}]*)/g)) {
      const form = m[2].trim();
      if (!/^\p{L}/u.test(form) || pls.some((p) => p.form === form)) continue;
      if (paired && gender && genus.get(m[1] ?? '') !== gender) continue;
      pls.push({ n: m[1] ?? '', form });
    }
    if (!pls.length) continue;

    // A sense line that names a plural binds it to that meaning.
    if (/^:\[[^\]]+\][^\n]*Plural\s*\d/m.test(s)) {
      return { forms: [], unsure: 'the page binds its plurals to different senses' };
    }
    const restricted = new Set([...s.matchAll(/^:(?!\[)[^\n]*?Der Plural (\d)/gm)].map((m) => m[1]));
    const line = s.match(/\{\{Worttrennung\}\}\s*\n:([^\n]*)/)?.[1] ?? '';
    const headline = new Set<string>();
    for (const m of line.matchAll(/\{\{Pl\.\d*\}\}\s*(''\([^)]*\)''\s*)?([^,{]+)/g)) {
      if (!m[1]) headline.add(m[2].replace(/[·']/g, '').trim());
    }
    const forms = pls
      .filter((p) => !restricted.has(p.n))
      .filter((p) => !headline.size || headline.has(p.form))
      .map((p) => p.form);
    if (forms.length) readings.push(forms);
  }

  if (!readings.length) return { forms: [], unsure: null };
  const key = (f: string[]) => [...f].sort().join('|');
  if (readings.some((r) => key(r) !== key(readings[0]))) {
    return { forms: [], unsure: `homographs on one page disagree (${readings.map((r) => r.join('/')).join(' vs ')})` };
  }
  return { forms: LEUTE_FIRST(readings[0]), unsure: null };
}

/** Does the page itself say the noun of this gender has no plural?
 *
 *  A page that lists no plural is silent, and silence is not a fact. The statement is a
 *  dash in the table's `Nominativ Plural` field (*Anonymität*, *Knochenmark*), and it
 *  has to be made by every Substantiv section of the card's gender: a homograph with a
 *  plural, a variant field (`Nominativ Plural*`) or a `{{Pl.}}` in the Worttrennung
 *  line withholds it. An adjectival table has no such field and states nothing. */
export function statesNoPlural(wt: string, gender: 'der' | 'die' | 'das' | null): boolean {
  const de = wt.split(/^==\s*[^=]+\s*\(\{\{Sprache\|/m).find((s) => s.startsWith('Deutsch}}')) ?? wt;
  let stated = false;
  for (const s of de.split(/^(?====\s*\{\{Wortart\|)/m)) {
    if (!/^===\s*\{\{Wortart\|Substantiv\|Deutsch\}\}/.test(s)) continue;
    const table = s.match(/\{\{Deutsch Substantiv Übersicht[\s\S]*?\n\}\}/)?.[0] ?? '';
    const genus = new Map<string, 'der' | 'die' | 'das'>();
    for (const m of table.matchAll(/\|\s*Genus(?:\s*(\d+))?\s*=\s*([mfn])\b/g)) genus.set(m[1] ?? '', GENUS[m[2]]);
    if (gender && genus.size && ![...genus.values()].includes(gender)) continue;
    const paired = genus.size > 1 && !genus.has('');
    const values: string[] = [];
    for (const m of table.matchAll(/\|\s*Nominativ Plural(?:\s*(\d+))?\**\s*=\s*([^\n|}]*)/g)) {
      if (paired && gender && genus.get(m[1] ?? '') !== gender) continue;
      values.push(m[2].trim());
    }
    const line = s.match(/\{\{Worttrennung\}\}\s*\n:([^\n]*)/)?.[1] ?? '';
    if (!values.length || values.some((v) => !/^[–—―-]+$/.test(v)) || /\{\{Pl\.\d*\}\}/.test(line)) return false;
    stated = true;
  }
  return stated;
}

/** de.wiktionary's part-of-speech names → the corpus vocabulary. */
const POS_MAP: Record<string, string> = {
  Substantiv: 'noun', Verb: 'verb', Adjektiv: 'adjective', Adverb: 'adverb',
  Pronomen: 'pronoun', Präposition: 'preposition', Konjunktion: 'conjunction',
  // de.wiktionary's category is *Numerale*; the corpus has always written `number`
  // (17 cards, `null` through `zwölf`). The map said 'numeral', which matches no
  // card and no `ALLOWED_POS` entry, so the gate could not author a single
  // numeral — caught trying to add `tausend`, which the corpus is missing.
  Numerale: 'number', Zahlwort: 'number', Interjektion: 'interjection', Partikel: 'particle',
  Subjunktion: 'conjunction', Artikel: 'article',
};

// ---- the checks ------------------------------------------------------------

/** Does this example actually contain the word it is teaching?
 *
 *  Uses the app's own matcher, so "contains" means what it means everywhere else
 *  in Lexi: a real inflection resolves to this card. A substring test would pass
 *  *"Meine Tochter möchte gern reiten lernen"* for `das Pferd` — which is exactly
 *  how ~71 such cards shipped. */
export function exampleTeachesWord(card: Word, de: string, corpus: Word[] = [],
                                   attested: Record<string, string[]> | null = null): boolean {
  // Built over the **shipped corpus plus the draft**, not over the draft alone.
  //
  // A lexicon of one gives the conjugator less knowledge than the app has, and it
  // shows up on separable verbs: `einteilen` only splits to *teilen … ein* when
  // `teilen` is a verb it has heard of, and with a single card it never is. The
  // effect was a false reject — "example does not contain einteilen" for a
  // sentence that reads *Wir teilen den Kurs in vier Abschnitte ein* — which is
  // the worst kind of gate failure, because it rejects the correct example and
  // invites the author to write a worse one.
  //
  // The identity check stays on `card.id`, so a sentence that merely contains
  // some *other* corpus word still fails: the draft has to be what lights up.
  //
  // "Contains" also means *correctly cased*. A German noun is always capitalised,
  // so a lowercase token that happens to spell it is the homograph and not the
  // word: this gate passed «Er braut Bier» for `die Braut` and «Wer schritt ein?»
  // for `der Schritt`, and both shipped. `headwordEvidence` is the shared rule,
  // used by `corpus:validate` and by `fix-authored` for the same reason.
  // Word cards only — the app filters `kind: 'grammar'` at load, so a matcher that
  // keeps them answers a question the app never asks: *perfekt* resolved to the
  // hidden tense card *Perfekt* and every example for the adjective was refused.
  //
  // `attested` *(2026-12-12)* is what the app's matcher is built with too: the forms
  // Wiktionary attests, the shipped cards' from `inflections.json` and the draft's
  // read for this batch (`new-cards.ts`, `attested.ts`). Without it a form the rules
  // cannot generate (*gekniffen*, *errang*) refused a correct sentence.
  const m = buildMatcher([...corpus.filter((w) => w.kind !== 'grammar'), card], attested);
  return headwordEvidence(m, card, de).ok;
}

/** `sich` + verb, with or without its preposition — what `corpus:validate` calls a
 *  reflexive verb, and refuses to see filed as a phrase. */
const REFLEXIVE_VERB = /^sich\s+(\p{Ll}+)(?:\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)(?:\s*\+\s*[ADG])?)?$/u;

/** The pronoun each person takes, in `conjugate`'s order. */
const REFLEXIVE_PRONOUNS = [['mich', 'mir'], ['dich', 'dir'], ['sich'], ['uns'], ['euch'], ['sich']];
const AUXILIARY = /^(habe|hast|hat|haben|habt|hatte|hattest|hatten|hattet|bin|bist|ist|sind|seid|war|warst|waren|wart)$/;

/** Is a reflexive verb used as one here? The matcher says the verb is in the sentence
 *  but not that the pronoun is, so *Er verbündet die Parteien* would pass. The pronoun
 *  has to stand in the verb's own clause and agree with it where the form says who the
 *  subject is. A form that does not say (infinitive, participle beside an auxiliary,
 *  opening imperative, a form only the dictionary table has) takes any of them. */
function reflexiveIn(card: Word, de: string, lemma: string, corpus: Word[],
                     attested: Record<string, string[]> | null): boolean {
  const m = buildMatcher([...corpus.filter((w) => w.kind !== 'grammar'), card], attested);
  const found = headwordEvidence(m, card, de);
  if (!found.ok || !found.token) return false;
  const token = found.token.toLowerCase();
  const word = new RegExp(`(?<!\\p{L})${escapeRe(found.token)}(?!\\p{L})`, 'u');
  const clause = de.split(/[,;:.!?()„“”"»«–—]/).find((s) => word.test(s)) ?? '';
  const words = clause.toLowerCase().match(/\p{L}+/gu) ?? [];

  let persons: number[] = [];
  let participle = false;
  try {
    const c = conjugate(lemma);
    for (const tense of [c.praesens, c.praeteritum]) {
      tense.forEach((f, i) => { if (f.toLowerCase().split(' ')[0] === token) persons.push(i); });
    }
    participle = c.partizip.toLowerCase() === token;
  } catch { /* no forms to read a person from */ }
  const open = token === lemma.toLowerCase()
    || (participle && words.some((w) => AUXILIARY.test(w)))
    || words[0] === token;
  if (open || !persons.length) persons = [0, 1, 2, 3, 4, 5];
  const fits = new Set(persons.flatMap((n) => REFLEXIVE_PRONOUNS[n]));
  return words.some((w) => fits.has(w));
}

const GLOSS_MAX = 80;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A fixed phrase — *Wie spät ist es?*, *Gern geschehen.*, *Stimmt so.*
 *
 *  The noun/verb path cannot verify one: it looks the whole phrase up as a single
 *  de.wiktionary headword, finds nothing, and refuses. That kept every A1 survival
 *  chunk out of the corpus (2026-09-25 panel: "A1/A2 needs about 100 fixed phrases,
 *  not more cards"). The facts a phrase has are fewer, and each is still checked
 *  rather than written:
 *
 *    · every word in it has a de.wiktionary page — so no token is invented;
 *    · its IPA is the words' own transcriptions, joined — attested, never typed;
 *    · each example contains the phrase **verbatim**, case and all. For one word a
 *      substring test is the weak check the matcher replaced; for a fixed multi-word
 *      chunk, verbatim is the strong one — the chunk *is* the surface form.
 *
 *  A phrase carries no gender and no plural, and the grammar it hides (hätte,
 *  einen) is the point of carding it whole. */
async function verifyPhrase(c: Candidate, reasons: string[], notes: string[], ruled: string[]): Promise<Verdict> {
  const core = c.term.replace(/[.!?]+$/, '').trim();
  const words = core.split(/[\s,]+/).filter(Boolean);
  const ipas: string[] = [];
  for (const w of words) {
    // A sentence-initial capital is the sentence's, not the word's: *Was* opens
    // "Was ist los?" but the page with the pronunciation is *was*. Both spellings
    // are tried, and the first page that attests a transcription is the one used.
    const variants = [...new Set([w, w[0].toLowerCase() + w.slice(1)])];
    let found = false;
    let ipa: string | null = null;
    try {
      for (const v of variants) {
        const wt = await wikitext(v);
        if (!wt) continue;
        found = true;
        ipa = parseFacts(wt).ipa;
        if (ipa) break;
      }
    } catch (e) { reasons.push((e as Error).message); continue; }
    if (!found) reasons.push(`no de.wiktionary entry for "${w}"`);
    else if (ipa) ipas.push(ipa);
    else reasons.push(`no IPA attested for "${w}"`);
  }
  const ipa = ipas.length === words.length ? ipas.join(' ') : null;
  if (ipa) notes.push('IPA joined from each word\'s own transcription');

  const gloss = (c.en || '').trim();
  if (!gloss) reasons.push('no English gloss');
  else if (gloss.length > GLOSS_MAX) reasons.push(`gloss over ${GLOSS_MAX} chars`);
  if (/[äöüß]/i.test(gloss.replace(/\b[A-ZÄÖÜ][\wäöüß-]*/g, ''))) reasons.push('gloss looks like German, not English');
  if (c.gender) reasons.push('a phrase carries no gender');
  if (REFLEXIVE_VERB.test(c.term.trim())) reasons.push('a reflexive verb is not a phrase — set pos "verb"');
  if ((c.ex ?? []).length < 2) reasons.push('needs at least two examples (corpus floor)');

  const verbatim = new RegExp(`(?<!\\p{L})${escapeRe(core)}(?!\\p{L})`, 'u');
  for (const [i, e] of (c.ex ?? []).entries()) {
    if (!e.de?.trim() || !e.en?.trim()) { reasons.push(`example ${i + 1} is incomplete`); continue; }
    if (!/[.!?]$/.test(e.de.trim())) reasons.push(`example ${i + 1} has no sentence-final punctuation`);
    if (!verbatim.test(e.de)) reasons.push(`example ${i + 1} does not contain "${core}" verbatim — "${e.de}"`);
    if (/[äöüß]/i.test(e.en.replace(/\b[A-ZÄÖÜ][\wäöüß-]*/g, ''))) reasons.push(`example ${i + 1}'s translation looks like German`);
  }

  const card: Word = {
    id: `voc:${c.level}:${c.term}`, term: c.term, en: gloss, pos: 'phrase', level: c.level,
    gender: null, plural: null, ipa, def: c.def ?? null, syn: c.syn ?? [], ant: c.ant ?? [],
    ex: (c.ex ?? []).map((e) => ({ de: e.de.trim(), en: e.en.trim(), lvl: c.level })), field: c.field, kind: 'word',
  };
  return { term: c.term, ok: reasons.length === 0, card: reasons.length ? undefined : card, reasons, notes, ruled };
}

/** Verify one candidate against the dictionary and the matcher. */
export async function verify(c: Candidate, existing: Set<string>, corpus: Word[] = [],
                             rulings: Ruling[] = [], inflected: Record<string, string[]> | null = null): Promise<Verdict> {
  const reasons: string[] = [];
  const notes: string[] = [];
  // Facts taken from `verify-rulings.tsv`. Collected separately from `notes` and
  // surfaced separately by `--report`: the whole point of a ruling is that the
  // reader can see it *was* one.
  const ruled: string[] = [];
  const rules = rulingsFor(rulings, c.term);
  /** Apply a ruling only into a gap. Every call site checks the dictionary was
   *  silent first, which is what makes it structurally impossible for this file
   *  to overturn something de.wiktionary actually says. */
  const fill = (field: Ruling['field'], apply: (r: Ruling) => void): void => {
    const r = rules.get(field);
    if (!r) return;
    apply(r);
    ruled.push(`${field} "${r.value}" — ruled ${r.date}: ${r.evidence}`);
  };
  const head = stripArticle(c.term);
  const lemma = lemmaOf(c.term);

  if (existing.has(c.term.toLowerCase())) {
    return { term: c.term, ok: false, reasons: ['already in the corpus'], notes, ruled };
  }
  if (c.pos === 'phrase') return verifyPhrase(c, reasons, notes, ruled);

  let wt: string | null;
  try { wt = await wikitext(lemma); }
  catch (e) {
    // Unreachable is not the same as unattested, and must not silently reject —
    // and a ruling must not rescue it either. Not knowing is not silence, and a
    // file that let a network blip become a permanent bypass would be the exact
    // hole the machine gate was built to close.
    return { term: c.term, ok: false, reasons: [(e as Error).message], notes, ruled };
  }
  if (!wt && !rules.size) {
    return {
      term: c.term, ok: false, notes, ruled,
      reasons: [`no de.wiktionary entry for "${lemma}" — if the word is real and the dictionary`
        + ` simply has no page, record the facts with their evidence in`
        + ` scripts/authoring/verify-rulings.tsv`],
    };
  }
  if (!wt) notes.push(`no de.wiktionary page for "${lemma}" — proceeding on rulings alone`);
  if (lemma !== head) notes.push(`facts checked against lemma "${lemma}"`);
  const facts: Facts = wt
    ? parseFacts(wt)
    : { genders: new Set(), plurals: [], ipa: null, pos: new Set() };

  // **An adjectival noun has two pages** *(2026-10-16)*. de.wiktionary files *die
  // Verdächtige* under "Verdächtige" (Genus f) and *der Verdächtige* under
  // "Verdächtiger" — the strong masculine nominative. Asking only the first made
  // every `der/die` card fail "needs both genders". The masculine page is read for
  // its gender alone; the plural and IPA stay the base page's.
  //
  // Where the base page is a stub that states no gender (*Anwesende* is filed only
  // as a declined form), the feminine half is silence, and a ruling may fill it.
  const dualBaseSilent = /^der\/die\s/i.test(c.term) && !facts.genders.size;
  if (/^der\/die\s/i.test(c.term)) {
    try {
      const masc = await wikitext(`${lemma}r`);
      if (masc) for (const g of parseFacts(masc).genders) facts.genders.add(g);
    } catch (e) { reasons.push((e as Error).message); }
  }

  // Rulings fill gaps, in that order, and only gaps. Each `if` is the proof that
  // the dictionary said nothing here.
  // Tracked, because the confirmation note below would otherwise say "the page
  // also attests das" about a page that does not exist — a ruled fact reading as
  // a machine-verified one, in the one place the distinction has to hold.
  let genderRuled = false;
  if (!facts.genders.size || dualBaseSilent) fill('gender', (r) => {
    for (const g of r.value.split('/')) facts.genders.add(g as 'der' | 'die' | 'das');
    genderRuled = true;
  });
  let pluralRuled = false;
  let ipaRuled = false;
  // A dash is the page speaking, so a ruling may not fill over it.
  const oneGender = c.gender ?? (facts.genders.size === 1 ? [...facts.genders][0] : null);
  if (!facts.plurals.length && !(wt && statesNoPlural(wt, oneGender))) fill('plural', (r) => { facts.plurals.push(stripArticle(r.value)); pluralRuled = true; });
  if (!facts.ipa) fill('ipa', (r) => { facts.ipa = r.value; ipaRuled = true; });
  /** Where a fact the card takes came from: the two must never read alike. */
  const from = (byRuling: boolean) => (byRuling ? 'from the ruling' : 'from dictionary');

  // --- part of speech ---
  const attested = new Set([...facts.pos].map((p) => POS_MAP[p]).filter(Boolean));
  // Merged after the map, not before: a ruling names a *corpus* part of speech,
  // not one of de.wiktionary's German category names.
  if (!attested.size) fill('pos', (r) => attested.add(r.value));
  if (attested.size && !attested.has(c.pos)) {
    reasons.push(`pos "${c.pos}" not attested (dictionary has ${[...attested].join(', ') || 'none mapped'})`);
  }

  // --- gender: the field the human gate existed for ---
  let gender = c.gender ?? null;
  // An adjectival noun names a person of either gender with one stem — *der/die
  // Vorgesetzte*. Both genders must be attested, and the card stores `der`, which
  // is what the ten shipped before this gate learned the shape store.
  const dual = /^der\/die\s/i.test(c.term);
  if (c.pos === 'noun' && dual) {
    if (!(facts.genders.has('der') && facts.genders.has('die'))) {
      reasons.push(`a der/die noun needs both genders attested (have ${[...facts.genders].join('/') || 'none'})`);
    } else {
      gender = 'der';
      notes.push(genderRuled ? 'der/die matches the ruling; the dictionary states none' : 'der/die confirmed by dictionary');
    }
  } else if (c.pos === 'noun') {
    if (!facts.genders.size) reasons.push('dictionary states no gender');
    else if (gender && !facts.genders.has(gender)) {
      reasons.push(`gender ${gender} contradicted — dictionary attests ${[...facts.genders].join('/')}`);
    } else if (!gender) {
      if (facts.genders.size > 1) {
        // Ambiguous, and guessing is the one thing this file exists to prevent.
        reasons.push(`dictionary attests ${[...facts.genders].join('/')} — state the gender explicitly`);
      } else {
        gender = [...facts.genders][0];
        notes.push(`gender ${gender} ${from(genderRuled)}`);
      }
    } else if (genderRuled) notes.push(`gender ${gender} matches the ruling; the dictionary states none`);
    else notes.push(`gender ${gender} confirmed (page also attests ${[...facts.genders].join('/')})`);
    if (gender && !new RegExp(`^${gender}\\s`, 'i').test(c.term)) {
      reasons.push(`term "${c.term}" does not carry its article "${gender}"`);
    }
  } else if (gender) {
    reasons.push('non-noun carries a gender');
  }

  // --- plural ---
  let plural = c.plural ?? null;
  if (c.pos === 'noun' && wt && !dual && statesNoPlural(wt, gender)) {
    // The corpus writes this as words, not as null, which `corpus:validate --strict`
    // counts as a missing plural. `fetch-plurals` writes the same.
    if (/^die\s/i.test(plural ?? '')) {
      reasons.push(`plural "${plural}" contradicted — the page says there is none`);
    } else if (!plural) {
      plural = 'nur Singular';
      notes.push('plural "nur Singular": the page says there is none');
    }
  } else if (c.pos === 'noun' && facts.plurals.length) {
    const attestedPl = facts.plurals.map((p) => p.toLowerCase());
    // A candidate may state one form or several (`die Pizzas / die Pizzen`); every
    // one of them has to be attested.
    const stated = (plural ?? '').split(/\s+\/\s+/).map((p) => stripArticle(p).toLowerCase()).filter(Boolean);
    const taught = wt && !pluralRuled ? taughtPlurals(wt, gender) : { forms: facts.plurals, unsure: null };
    const whole = taught.forms.map((f) => `die ${f}`).join(' / ');
    if (stated.some((p) => !attestedPl.includes(p))) {
      reasons.push(`plural "${plural}" contradicted — dictionary has ${facts.plurals.join(' / ')}`);
    } else if (!plural && taught.unsure) {
      notes.push(`plurals attested (${facts.plurals.join(' / ')}), but ${taught.unsure} — left unset`);
    } else if (!plural && taught.forms.length) {
      plural = whole;
      notes.push(`plural "${plural}" ${from(pluralRuled)}`);
    } else if (!plural) {
      notes.push(`plurals attested (${facts.plurals.join(' / ')}), none of them unqualified — left unset`);
    } else if (!taught.unsure && taught.forms.length > stated.length
      && stated.every((p) => taught.forms.some((f) => f.toLowerCase() === p))) {
      // The candidate named one of several standard forms. Store all of them, or
      // the drill would teach one and the learner who knows the other is wrong.
      plural = whole;
      notes.push(`plural widened to every headline form: "${plural}"`);
    }
  }

  // --- ipa ---
  // **Two verbs on one page carry two stresses** *(2026-10-12)*. *übertreten* is
  // /ˈyːbɐˌtʁeːtn̩/ when it means "step over" (tritt über) and /yːbɐˈtʁeːtn̩/ when it
  // means "violate" (übertritt), and the page lists the separable one first. Taking
  // the first transcription put the wrong stress on four cards in one batch — the
  // *Händel* failure again: a fact copied correctly from the right page, answering
  // a sense the card does not teach. So on such a page the IPA is withheld unless
  // the candidate states it, and a stated one must be one of the page's own.
  const verbIpas = c.pos === 'verb' && wt ? sectionIpas(wt) : [];
  let ipa = c.ipa ?? null;
  if (ipa && verbIpas.length > 1 && !verbIpas.includes(ipa)) {
    reasons.push(`ipa "${ipa}" is none of the page's transcriptions (${verbIpas.join(' · ')})`);
  } else if (ipa && verbIpas.length > 1) {
    notes.push('IPA chosen from the page\'s two verb sections');
  } else if (!ipa && verbIpas.length > 1) {
    notes.push(`two verbs on this page (${verbIpas.join(' · ')}) — IPA withheld; state the one this card teaches`);
  } else if (!ipa && facts.ipa) { ipa = facts.ipa; notes.push(`IPA ${from(ipaRuled)}`); }

  // --- gloss sanity ---
  const gloss = (c.en || '').trim();
  if (!gloss) reasons.push('no English gloss');
  else if (gloss.length > GLOSS_MAX) reasons.push(`gloss over ${GLOSS_MAX} chars`);
  else if (gloss.toLowerCase() === head.toLowerCase() && !c.sameAsGerman) {
    reasons.push('gloss repeats the German term (set sameAsGerman if that is correct)');
  } else if (c.sameAsGerman && gloss.toLowerCase() !== head.toLowerCase()) {
    reasons.push('sameAsGerman is set but the gloss differs from the term');
  }
  else if (!/[a-z]/i.test(gloss)) reasons.push('gloss has no letters');
  if (/[äöüß]/i.test(gloss.replace(/\b[A-ZÄÖÜ][\wäöüß-]*/g, ''))) {
    reasons.push('gloss looks like German, not English');
  }

  // --- examples ---
  if (!c.ex?.length) reasons.push('no example sentences');
  if (c.ex.length < 2) reasons.push('needs at least two examples (corpus floor)');

  const draft: Word = {
    id: `voc:${c.level}:${c.term}`,
    term: c.term, en: gloss, pos: c.pos, level: c.level,
    gender, plural, ipa, def: c.def ?? null,
    syn: c.syn ?? [], ant: c.ant ?? [], ex: [], field: c.field, kind: 'word',
  };

  // **A head of several words is held verbatim, as a phrase is** *(2026-11-30)*.
  // The matcher resolves one token at a time, so *als ob* lights up `als` and `ob`
  // and never itself; the shipped `je nachdem` fails it the same way, which makes
  // it the gate's blind spot and not the cards' fault. The chunk is the surface
  // form (*Tag der Deutschen Einheit*, *ohne dass*), so containing it, case and
  // all, is the strong check here, exactly as `verifyPhrase` argues.
  // A reflexive verb has two words and is still a verb: it inflects, and `sich`
  // changes with the subject, so it is read by the matcher as well as verbatim.
  const reflexive = c.pos === 'verb' ? c.term.trim().match(REFLEXIVE_VERB) : null;
  // A governed verb (*warten auf + A*) inflects too, and its headword is notation no
  // sentence holds. The matcher reads it only beside its preposition, which is the check.
  const governed = c.pos === 'verb' && !reflexive && government(c.term) !== null;
  const multi = /\s/.test(head.trim()) && !governed;
  const chunk = new RegExp(`(?<!\\p{L})${escapeRe(head.trim())}(?!\\p{L})`, 'u');
  for (const [i, e] of (c.ex ?? []).entries()) {
    if (!e.de?.trim() || !e.en?.trim()) { reasons.push(`example ${i + 1} is incomplete`); continue; }
    if (!/[.!?]$/.test(e.de.trim())) reasons.push(`example ${i + 1} has no sentence-final punctuation`);
    if (reflexive) {
      if (!chunk.test(e.de) && !reflexiveIn(draft, e.de, reflexive[1], corpus, inflected)) {
        reasons.push(`example ${i + 1} does not use "${head}" with its pronoun — "${e.de}"`);
      }
    } else if (multi ? !chunk.test(e.de) : !exampleTeachesWord(draft, e.de, corpus, inflected)) {
      reasons.push(`example ${i + 1} does not contain "${head}"${multi ? ' verbatim' : ''} — "${e.de}"`);
    }
    // Umlauts inside a capitalised word are a name — "Mr Müller", "Köln" — and a
    // perfectly ordinary thing to find in an English sentence.
    const enWithoutNames = e.en.replace(/\b[A-ZÄÖÜ][\wäöüß-]*/g, '');
    if (/[äöüß]/i.test(enWithoutNames)) reasons.push(`example ${i + 1}'s translation looks like German`);
  }

  draft.ex = (c.ex ?? []).map((e) => ({ de: e.de.trim(), en: e.en.trim(), lvl: c.level }));

  return { term: c.term, ok: reasons.length === 0, card: reasons.length ? undefined : draft, reasons, notes, ruled };
}

/** Verify a batch, sequentially and with a pause between uncached lookups so a
 *  hundred-card batch does not read as a scraper to Wikimedia. */
export async function verifyAll(cands: Candidate[], existing: Set<string>,
                                corpus: Word[] = [], rulings = loadRulings(),
                                inflected: Record<string, string[]> | null = null): Promise<Verdict[]> {
  // The sectors that actually exist. A card filed under a name nobody uses is not
  // a linguistic error, so none of the dictionary checks below can see it — and on
  // 2026-08-15 a batch invented three ("Restaurant & Ordering", "Feelings &
  // Emotions", "Time & Dates") and passed every one of them. `corpus:validate`
  // catches it afterwards, but this file's promise is that it *refuses to write a
  // card it cannot verify*, and a sector is part of the card.
  const sectors = new Set(corpus.map((w) => w.field).filter(Boolean));
  const out: Verdict[] = [];
  for (const c of cands) {
    const cached = existsSync(cacheFile(stripArticle(c.term)));
    const v = await verify(c, existing, corpus, rulings, inflected);
    if (sectors.size && !sectors.has(c.field)) {
      const near = [...sectors].filter((s2) => s2.toLowerCase().includes(c.field.split(/[&,]/)[0].trim().toLowerCase()));
      v.ok = false;
      v.reasons.push(`no sector named "${c.field}"${near.length ? ` — did you mean ${near.slice(0, 3).map((n) => `"${n}"`).join(', ')}?` : ''}`);
    }
    out.push(v);
    if (!cached) await sleep(150);
  }
  return out;
}

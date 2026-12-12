// The attested inflections of a set of cards, read from the Wiktionary download.
//
// Shared by `corpus:inflections`, which writes them for every card, and by the
// authoring gate *(2026-12-12)*, which reads them for a draft. Before this the gate
// built its matcher from the rules alone, so a form only Wiktionary attests was a
// false reject: thirteen in one batch (*gekniffen*, *errang*, *aufgehängt*), each a
// correct sentence the author was invited to make worse (BACKLOG, the frequency-gap
// list, item 2). The rules below are the ones `inflections.ts` has always applied;
// they moved here unchanged, and that file's output is byte-identical.
import './shim.ts';
import { PATHS } from './config.ts';
import { lookupLemma } from './lib.ts';
import { government } from '../../src/lib/matcher.ts';
import { createReadStream, existsSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import type { Word } from '../../src/types.ts';

export const KAIKKI = join(PATHS.raw, 'kaikki-de.jsonl');

const stripArticle = (t: string) => t.replace(/^(der|die|das)\s+/i, '').trim();

/** Corpus part of speech → the Wiktionary tag(s) that mean the same thing.
 *  A card is only matched against an entry of its own class: *Weite* the noun
 *  and *weite* the inflected adjective are different words with different
 *  tables, and merging them is how a matcher starts claiming the wrong lemma. */
const POS_MATCH: Record<string, string[]> = {
  noun: ['noun', 'name'],
  verb: ['verb'],
  adjective: ['adj'],
  adverb: ['adv'],
};

// **Open class only, and the closed class is excluded on purpose.**
//
// Wiktionary's tables for function words are not inflection tables, they are
// paradigm tables. `er`'s lists *du, es, euch, dein* — the whole personal
// pronoun system, not forms of *er*. `in`'s lists *darin*; `bei`'s lists
// *dabei, wobei, hierbei* — pronominal adverbs, which are separate lemmas with
// separate meanings.
//
// Taking them produced 566 forms that are another card's headword, which is the
// exact failure this file exists to reduce: a wrong lemma is invisible where a
// miss is not. And there is nothing to gain — `matcher.ts` already carries
// hand-written `EXTRA_CLOSED_FORMS` and `SUPPLETIVE` tables for precisely these
// words, curated rather than scraped, and they are right.
//
// So the rule: generate what is regular, attest what is irregular, and hand-write
// the closed class. Three sources, each doing the thing it is good at.

/** Form tags that mean "this is not the word, it is a related word". A
 *  diminutive is its own lemma with its own meaning — *Häuschen* is not a form
 *  of *Haus* the way *Häuser* is — and indexing it would let a token claim a
 *  card it is not an inflection of. */
const DROP_TAGS = new Set([
  'diminutive', 'augmentative', 'archaic', 'obsolete', 'dialectal', 'rare',
  'table-tags', 'inflection-template', 'class', 'error-unknown-tag',
  // Wiktionary records these as "forms" of a German verb and they are neither
  // German nor forms.
  'romanization', 'transliteration',
  // **The auxiliary row is not a form of the verb.** `können`'s table lists
  // *haben* under `["auxiliary"]`, and indexing it would make every "haben" in
  // a text resolve to *können* — a wrong lemma, which this file exists to
  // reduce, not create.
  'auxiliary',
]);

/** What makes a noun row a declension rather than a derivation. */
const CASE_TAGS = new Set(['nominative', 'genitive', 'dative', 'accusative', 'plural', 'singular']);

export interface Attested {
  /** card id → its attested forms, lowercased, the lemma excluded. */
  forms: Map<string, Set<string>>;
  entries: number;
  matchedCards: number;
  entriesSetAside: number;
}

/** Read `src` once and return the attested forms of `corpus`'s cards — of every card,
 *  or of the ids in `only`. The whole corpus is still read, because whether a card
 *  gets a lemma's forms depends on its neighbours (a pattern card beside a plain one
 *  gets none). Resolves to nothing when the download is absent: the forms are then
 *  the rules' alone, as they were before. */
export async function attestedForms(corpus: Word[], only?: Set<string>, src = KAIKKI): Promise<Attested> {
  const none: Attested = { forms: new Map(), entries: 0, matchedCards: 0, entriesSetAside: 0 };
  if (!existsSync(src)) return none;
  /** headword (lowercased, article-stripped) → the cards claiming it. */
  const byHead = new Map<string, Word[]>();
  for (const w of corpus) {
    // The *lemma*, not the term: `sich erweisen` and `hinweisen auf + A` are flashcard
    // shapes no Wiktionary headword matches, and keying on them left every reflexive
    // and governed verb with no attested forms (LESSONS, *A headword is not a lemma*).
    const k = (government(w.term)?.lemma ?? lookupLemma(w.term)).toLowerCase();
    const list = byHead.get(k) ?? [];
    list.push(w);
    byHead.set(k, list);
  }
  // **A pattern card only gets the forms when it is the only card for its lemma.**
  // Where a plain card exists — *bitten* beside *bitten um + A*, *leiden* beside
  // *leiden (unter)* — the plain card owns *bat* and *gelitten*, and the pattern card
  // claims a token through the matcher's own preposition and pronoun checks, never
  // through this table. Keying on the lemma without this rule moved 287 tokens from
  // plain verbs to their pattern siblings on its first run.
  // And where two pattern cards share a lemma with no plain card (*sich sorgen* and
  // *sorgen für + A*), neither gets them: the table cannot say which one a bare
  // *sorgt* is, and the generated forms already decide it as they always have.
  for (const [k, list] of byHead) {
    // Plain means the term *is* the lemma — no sense note, no `sich`, no government.
    // `lookupLemma` strips all three, which is why it cannot be the test here.
    const isPlain = (w: Word) => w.term.replace(/^(der\/die|der|die|das)\s+/i, '').toLowerCase() === k;
    const plain = list.filter(isPlain);
    if (plain.length && plain.length < list.length) byHead.set(k, plain);
    else if (!plain.length && list.length > 1) byHead.delete(k);
  }

  const out = new Map<string, Set<string>>();
  let entries = 0, matchedCards = 0, entriesSetAside = 0;
  /** Each entry's forms for a card, with the genders its head line names. */
  const contrib = new Map<string, { genders: Set<string>; forms: Set<string> }[]>();

  const rl = createInterface({ input: createReadStream(src) });
  for await (const line of rl) {
    let j: {
      word?: string; pos?: string;
      senses?: { form_of?: { word?: string }[] }[];
      forms?: { form?: string; tags?: string[] }[];
      head_templates?: { expansion?: string }[];
    };
    try { j = JSON.parse(line); } catch { continue; }
    if (!j.word || !j.pos || !j.forms?.length) continue;
    // An inflected-form entry has no table of its own worth reading.
    if (j.senses?.every((s) => s.form_of?.[0]?.word)) continue;
    entries++;

    const cards = byHead.get(j.word.toLowerCase());
    if (!cards) continue;
    // The genders the head line names — «Schild n (strong, …)», «Band f», «Joghurt
    // m or n». Read here, applied below once every entry for the card is in.
    const headGenders = new Set(
      [...((j.head_templates?.[0]?.expansion ?? '').match(/^\S+((?:\s+(?:[mfn]|or|pl))*)\b/)?.[1] ?? '').matchAll(/\b([mfn])\b/g)]
        .map((m) => ({ m: 'der', f: 'die', n: 'das' } as Record<string, string>)[m[1]]));
    for (const card of cards) {
      if (!(POS_MATCH[card.pos] ?? []).includes(j.pos)) continue;
      const set = new Set<string>();
      for (const f of j.forms) {
        let form = f.form?.trim();
        if (!form || form === '-' || form.length < 2 || form.length > 32) continue;
        if (/[^A-Za-zÄÖÜäöüß\s-]/.test(form)) continue;      // no templates, no punctuation
        const tags = f.tags ?? [];
        if (tags.some((t) => DROP_TAGS.has(t))) continue;

        // **Adjectives: degree stems only.** Their tables are ~58 rows of which
        // ~56 are the positive declension — *guter, gute, gutes, gutem, guten* —
        // and that is the one part of German inflection that is completely
        // regular and that `matcher.ts` already strips by suffix. Shipping it
        // would be 55,072 forms to teach the matcher what it knows, and it was
        // 44% of this file. What the table does add is the irregular part:
        // *gut → besser, am besten*, which no suffix rule reaches.
        if (card.pos === 'adjective' && !tags.every((t) => t === 'comparative' || t === 'superlative')) continue;

        // **Nouns: a form must be a case or a number, not a gender.** Wiktionary
        // files the feminine *derivation* in the same table as the declension —
        // *Arzt* lists *Ärztin* under `["feminine"]`, *Neffe* lists *Nichte* — and
        // those are separate lemmas with separate cards, not forms of the
        // masculine. Requiring a case or plural tag keeps every real declension
        // (*Hauses*, *Häuser*, *Häusern*, dative *Hause*) and drops the derivations.
        //
        // It does *not* drop the homographs, and should not: *Besuchen* really is
        // the dative plural of *der Besuch* and really does collide with the verb
        // *besuchen*. The matcher's index is first-wins with lemmas added first, so
        // the verb keeps the token and the noun form is simply never reached.
        if (card.pos === 'noun' && !tags.some((t) => CASE_TAGS.has(t))) continue;
        // Superlatives are listed as *am besten*; index the word, not the phrase.
        form = form.replace(/^am\s+/i, '');

        const lc = form.toLowerCase();
        if (lc === (government(card.term)?.lemma ?? lookupLemma(card.term)).toLowerCase()) continue;   // the lemma is not a form
        if (lc.includes(' ')) continue;   // multi-word rows are phrases, not forms
        set.add(lc);
      }
      (contrib.get(card.id) ?? contrib.set(card.id, []).get(card.id)!).push({ genders: headGenders, forms: set });
    }
  }

  // **A noun's table is its own gender's** *(2026-12-01)*. Wiktionary gives *das
  // Schild* (sign) and *der Schild* (shield) an entry each, and both tables went to
  // both cards: *der Schild* took *Schilder*, *die Band* took *Bände*, *das Erbe* took
  // the heirs' *Erben*. Where a card has several entries and some of them agree with
  // its gender, it takes only those, and any entry whose head names no gender. Where
  // none agrees it takes them all: *Schneebrett* has one entry, which says *m* where
  // de.wiktionary and the card say *das*, and *die Möbel*'s *die* is a plural's.
  const cardById = new Map(corpus.map((w) => [w.id, w]));
    // Only the cards asked for: the gate wants a draft's forms, not the corpus's.
  for (const [id, list] of contrib) {
    if (only && !only.has(id)) continue;
    const card = cardById.get(id)!;
    const own = card.pos === 'noun' && card.gender
      ? new Set(/^der\/die\s/i.test(card.term) ? ['der', 'die'] : [card.gender]) : null;
    const agrees = (e: { genders: Set<string> }) => !!own && [...e.genders].some((g) => own.has(g));
    const use = own && list.some(agrees) ? list.filter((e) => !e.genders.size || agrees(e)) : list;
    entriesSetAside += list.length - use.length;
    const set = new Set<string>();
    for (const e of use) for (const f of e.forms) set.add(f);
    out.set(id, set);
    matchedCards++;
  }

  return { forms: out, entries, matchedCards, entriesSetAside };
}

// PATH-50K — how much of the dictionary is card-worthy, how often German uses it,
// and which domain it belongs to. Every number in docs/PATH-50K.md §4 and §3 comes
// from one run of this file.
//
//   node scripts/corpus/path50k.ts            → the funnel, the bands, the domains
//   node scripts/corpus/path50k.ts --tsv      → also data/out/path50k-pool.tsv (one row an entry)
//
// It reads, and writes nothing a learner loads:
//   public/data/lex/       the 93,046 dictionary entries Lexi answers (the candidate pool)
//   public/data/vocab.json the cards, and the app's own matcher built over them
//   data/raw/kaikki-de.jsonl  Wiktionary's sense tags and topical categories ("de:Law")
//   data/raw/leipzig-words.txt, opensubtitles-de.txt   how often German uses each form
//
// The question for each entry is the reader's: would the app light this word up as a
// card it teaches, as a compound of two it teaches, or not at all? Then, of the words
// it would not: is it the kind of word a trainer teaches (open class, standard, current),
// and how often is it met?
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import { buildMatcher, isFunctionWord } from '../../src/lib/matcher.ts';
import type { Word } from '../../src/types.ts';

const RAW = join('scripts', 'corpus', 'data', 'raw');
const OUT = join('scripts', 'corpus', 'data', 'out');
const TSV = process.argv.includes('--tsv');

// ---- the cards, and the matcher the reader runs -----------------------------------
const corpus = (JSON.parse(readFileSync('public/data/vocab.json', 'utf8')) as Word[]).filter((w) => w.kind !== 'grammar');
const attested = existsSync('public/data/inflections.json')
  ? JSON.parse(readFileSync('public/data/inflections.json', 'utf8')) as Record<string, string[]> : null;
const matcher = buildMatcher(corpus, attested);
const bare = (term: string) => term.replace(/^(der\/die|der|die|das)\s+/i, '').replace(/^sich\s+/, '')
  .replace(/\s+\S+\s*\+\s*[ADGN]$/i, '').trim();
const heads = new Set(corpus.map((w) => bare(w.term).toLowerCase()));

/** gap-candidates.ts's question, unchanged: does the reader light this lemma up as a card? */
function carded(lemma: string): boolean {
  const l = lemma.toLowerCase();
  if (heads.has(l)) return true;
  if (/^[A-ZÄÖÜ]/.test(lemma) && l.endsWith('er') && heads.has(l.slice(0, -1))) return true;
  if (/^[A-ZÄÖÜ]/.test(lemma) && ['e', 'n', 'en', 'se', 's', 'nen', 'er'].some((x) => heads.has(l + x))) return true;
  const seg = matcher.annotate(lemma).find((s) => s.isWord);
  return !!seg?.word && !seg.viaCompound;
}
function viaCompound(lemma: string): string | null {
  const seg = matcher.annotate(lemma).find((s) => s.isWord);
  return seg?.word && seg.viaCompound ? seg.word.term : null;
}

// ---- frequency: Leipzig news 2023 (1M sentences) and OpenSubtitles' top 50,000 -----
const leipzig = new Map<string, number>();
let leipzigTokens = 0;
for (const line of readFileSync(join(RAW, 'leipzig-words.txt'), 'utf8').split('\n')) {
  const [, form, n] = line.split('\t');
  if (!form) continue;
  const c = Number(n) || 0;
  leipzigTokens += c;
  leipzig.set(form, (leipzig.get(form) ?? 0) + c);
}
const subs = new Map<string, number>();
for (const line of readFileSync(join(RAW, 'opensubtitles-de.txt'), 'utf8').split('\n')) {
  const [form, n] = line.split(' ');
  if (form) subs.set(form, (subs.get(form) ?? 0) + (Number(n) || 0));
}

// ---- Wiktionary: sense tags, topical categories and forms, per headword + pos -----
const KPOS: Record<string, string> = {
  noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', name: 'name', pron: 'pronoun', prep: 'preposition',
  conj: 'conjunction', num: 'number', intj: 'interjection', particle: 'particle', article: 'article', phrase: 'phrase',
  proverb: 'phrase', prefix: 'prefix', suffix: 'suffix', character: 'character', abbrev: 'abbreviation', contraction: 'contraction',
};
/** A sense with any of these is not the form a learner should be taught. */
const OFF = new Set(['archaic', 'obsolete', 'dated', 'dialectal', 'rare', 'nonstandard', 'misspelling', 'pre-1996', 'pre-reform',
  'abbreviation', 'initialism', 'acronym', 'historical', 'proscribed', 'eye-dialect', 'slang', 'vulgar']);
interface Wk { off: boolean; topics: Set<string>; forms: Set<string>; austria: boolean; swiss: boolean }
const wk = new Map<string, Wk>();
{
  const rl = createInterface({ input: createReadStream(join(RAW, 'kaikki-de.jsonl')) });
  for await (const line of rl) {
    let j: any; try { j = JSON.parse(line); } catch { continue; }
    if (!j.word || !j.pos) continue;
    const glossed = (j.senses ?? []).filter((s: any) => s.glosses?.length && !s.form_of?.[0]?.word && !s.alt_of?.[0]?.word);
    if (!glossed.length) continue;
    const key = `${j.word}|${KPOS[j.pos] ?? j.pos}`;
    let w = wk.get(key);
    if (!w) { w = { off: true, topics: new Set(), forms: new Set(), austria: true, swiss: true }; wk.set(key, w); }
    for (const s of glossed) {
      const tags: string[] = s.tags ?? [];
      if (!tags.some((t) => OFF.has(t))) w.off = false;
      if (!tags.includes('Austria')) w.austria = false;
      if (!tags.includes('Switzerland')) w.swiss = false;
      for (const c of s.categories ?? []) if (c?.orig?.startsWith('de:')) w.topics.add(c.name);
    }
    for (const c of j.categories ?? []) if (c?.orig?.startsWith('de:')) w.topics.add(c.name);
    for (const f of j.forms ?? []) {
      // A verb's table lists its auxiliary (*haben*, *sein*) as a "form": counting it
      // credited every verb with *haben*'s frequency (caught on the first run, 2026-12-11:
      // *haten*, *aufblitzen* and *lenzen* at ~3,900 per million).
      if (!f.form || /\s/.test(f.form) || (f.tags ?? []).some((t: string) => ['table-tags', 'inflection-template', 'class', 'diminutive', 'feminine', 'masculine', 'auxiliary'].includes(t))) continue;
      w.forms.add(f.form);
    }
  }
}

// ---- domains: Wiktionary's topical categories, folded into the plan's map ----------
// Order matters: the first domain whose pattern matches a category takes it. A lemma
// may sit in several domains (*Kläger* is law; *Zins* is finance), and is counted in each.
export const DOMAINS: [string, RegExp][] = [
  ['Law & justice', /^(law|.* law|legal|crime|criminal|criminology|law enforcement|courts?|prisons?|police|jurisprudence)$/i],
  ['Medicine & care', /^(medicine|pathology|anatomy|diseases|medical|pharmacology|pharmacy|surgery|dentistry|nursing|healthcare occupations|physiology|neurology|psychiatry|oncology|cardiology|ophthalmology|gynaecology|obstetrics|immunology|virology|epidemiology|veterinary medicine|medical signs and symptoms|drugs|pharmaceutical drugs|bone|organs|disability|death)$/i],
  ['Finance & economy', /^(finance|economics|business|banking|accounting|money|currency|taxation|trade|marketing|insurance|stock market|investment|commerce|management|bookkeeping|financial|real estate)$/i],
  ['Computing & digital', /^(computing|internet|software|programming|computer science|computer hardware|telecommunications|networking|cryptography|video games|social media|artificial intelligence|databases)$/i],
  ['Engineering & technology', /^(engineering|electronics|electrical engineering|mechanical engineering|electricity|technology|machines|automotive|automotive parts|tools|mechanics|energy|nuclear|metallurgy|metalworking|materials science|optics|textiles|printing|typography|mining|oil industry)$/i],
  ['Natural sciences & maths', /^(chemistry|physics|biology|mathematics|geometry|algebra|statistics|astronomy|geology|mineralogy|minerals|botany|zoology|biochemistry|genetics|ecology|meteorology|inorganic compounds|organic compounds|inorganic chemistry|organic chemistry|chemical elements|sciences|microbiology|ornithology|entomology|ichthyology|paleontology|crystallography|thermodynamics|quantum mechanics|cytology|taxonomy|units of measure)$/i],
  ['Humanities & academia', /^(linguistics|grammar|phonetics|philosophy|psychology|sociology|history|education|logic|rhetoric|semantics|anthropology|archaeology|ethics|epistemology|lexicography|parts of speech|academia|science|research|historiography|pedagogy|literary theory)$/i],
  ['State, politics & administration', /^(politics|government|german politics|diplomacy|elections|international relations|bureaucracy|public administration|political science|political subdivisions|nazism|communism|socialism|fascism|monarchy|international law|european union)$/i],
  ['Military & security', /^(military|weapons|war|firearms|military ranks|army|navy|air force|ammunition|artillery|fortifications|espionage|security|terrorism)$/i],
  ['Trades & building', /^(construction|carpentry|architecture|buildings|building materials|masonry|plumbing|crafts|joinery|woodworking|smithing|roofing|surveying|tools|rooms|furniture)$/i],
  ['Farming, land & nature', /^(agriculture|horticulture|gardening|forestry|hunting|fishing|beekeeping|viticulture|animal husbandry|livestock|trees|flowers|plants|fruits|vegetables|weeds|mushrooms|birds|mammals|fish|insects|reptiles|dogs|cats|horses|cattle|animal body parts|weather|landforms|mountains|islands|rivers|seasons|soil science|water|ecology|nature)$/i],
  ['Transport & logistics', /^(nautical|aviation|rail transportation|vehicles|roads|transport|shipping|logistics|traffic|cycling|watercraft|aircraft|space|spaceflight|navigation)$/i],
  ['Arts, media & culture', /^(music|art|literature|theater|theatre|film|photography|musical instruments|dance|painting|sculpture|poetry|journalism|media|publishing|television|radio|heraldry|music genres|opera|comics|design|fashion)$/i],
  ['Religion & belief', /^(religion|christianity|roman catholicism|protestantism|islam|judaism|bible|biblical characters|theology|mythology|buddhism|hinduism|occult|religious occupations)$/i],
  ['Sport & games', /^(sports|football \(soccer\)|card games|chess|games|board games|athletes|tennis|skiing|ball games|martial arts|gymnastics|swimming|athletics|equestrianism|golf|handball|ice hockey|motor racing|olympics|mountaineering|toys|gambling)$/i],
  ['Home, food & daily life', /^(cooking|foods|beverages|meats|sweets|cakes and pastries|breads|dairy products|spices|herbs|cutlery|containers|bags|clothing|headwear|footwear|jewelry|cosmetics|hygiene|household|housing|kitchenware|time|clocks|colors|shapes|money)$/i],
  ['People, family & feelings', /^(family|family members|kinship|people|female people|male people|occupations|emotions|personality|love|marriage|sex|children|age|appearance|social sciences|friendship|female|male)$/i],
];
function domainsOf(topics: Iterable<string>): string[] {
  const out = new Set<string>();
  for (const t of topics) {
    if (/^(places|towns|cities|villages|municipalities|districts|rivers in|countries|national capitals|demonyms|nationalities|ethnonyms|languages|individuals|biblical characters|surnames|given names)/i.test(t)) continue;
    const hit = DOMAINS.find(([, re]) => re.test(t));
    if (hit) out.add(hit[0]);
  }
  return [...out];
}

// ---- the pool --------------------------------------------------------------------
interface Entry { w: string; p: string; g: string[]; x?: string; f?: string[] }
const entries: Entry[] = [];
for (const f of readdirSync(join('public', 'data', 'lex'))) {
  if (!/^\d+\.json$/.test(f)) continue;
  for (const e of (JSON.parse(readFileSync(join('public', 'data', 'lex', f), 'utf8')) as { e: Entry[] }).e) entries.push(e);
}

const OPEN = new Set(['noun', 'verb', 'adjective', 'adverb']);
const PHRASE = new Set(['phrase', 'prep_phrase']);
const NOT_WORD = new Set(['name', 'prefix', 'suffix', 'infix', 'interfix', 'circumfix', 'character', 'symbol', 'punct', 'abbreviation']);
const NOT_A_CARD = /\b(abbreviation|initialism|acronym|surname|given name|placename|place name|misspelling|alternative (form|spelling)|obsolete|archaic|dated|nonstandard|dialectal|colloquial spelling|eye dialect|pre-1996|pre-reform|superseded|clipping of)\b/i;

type Bucket = 'not a word (name, affix, symbol)' | 'closed class' | 'phrase' | 'already a card' | 'shape (digits, initialism, case)' |
  'variant, dated, regional or slang' | 'compound of two cards' | 'new open-class lemma';
const funnel = new Map<Bucket, number>();
const bump = <K>(m: Map<K, number>, k: K, n = 1) => m.set(k, (m.get(k) ?? 0) + n);

/** Occurrences per million running words in the Leipzig corpus, over every form.
 *
 *  **Conservative on purpose.** A form is credited to this lemma only when it is the
 *  headword itself, or when nothing else claims it: not another dictionary headword,
 *  not a name, and not a token the reader already resolves to a card or a function
 *  word. Summing every form credited *fasten* with *fast*, *garen* with *gar* and
 *  *trotzen* with *trotz* (the third run, 2026-12-11); gap-candidates.ts learned the
 *  same thing from *schonen* and *sägen*. A lemma whose forms all collide is undercounted,
 *  which errs toward calling a word rare. */
const otherHeads = new Map<string, number>();     // lowercased headword → entries carrying it
const names = new Set<string>();
for (const e of entries) {
  // A name takes a common noun's frequency only when it is a person or a place
  // (*Müller*, *Kiel*). *Die Bürgschaft* is also Schiller's poem, and zeroing it on
  // that filed *Bürgschaft* as never met (caught by hand in the 2026-12-11 sample).
  if (e.p === 'name' && e.g.some((g) => /surname|given name|male name|female name|place|town|city|village|river|municipality|region|state|country|island|mountain|lake|district|company|brand|club|team/i.test(g))) names.add(e.w);
  else if (e.p === 'name') { /* a work, an event: the common noun keeps its count */ }
  else otherHeads.set(e.w.toLowerCase(), (otherHeads.get(e.w.toLowerCase()) ?? 0) + 1);
}

const tokenCovered = new Map<string, boolean>();
function coveredToken(t: string): boolean {
  let v = tokenCovered.get(t);
  if (v === undefined) {
    const seg = matcher.annotate(t).find((x) => x.isWord);
    v = (!!seg?.word && !seg.viaCompound) || isFunctionWord(t);
    tokenCovered.set(t, v);
  }
  return v;
}
function perMillion(e: Entry, w?: Wk): { L: number; S: number; name: boolean } {
  const name = names.has(e.w);
  const forms = new Set<string>([e.w, ...(w?.forms ?? [])]);
  if (e.p !== 'noun') for (const f of [...forms]) forms.add(f[0].toUpperCase() + f.slice(1));
  let L = 0, S = 0;
  for (const f of forms) {
    // Only real words: Wiktionary writes "-" for a missing comparative, and the dash
    // is the 13th commonest token in the Leipzig list (caught on the second run).
    if (!/^\p{L}[\p{L}-]*$/u.test(f)) continue;
    const l = leipzig.get(f) ?? 0, sb = subs.get(f.toLowerCase()) ?? 0;
    if (!l && !sb) continue;
    const own = f === e.w || f.toLowerCase() === e.w.toLowerCase();
    if (name) continue;                                         // the frequency is the person's or the place's
    if (!own && ((otherHeads.get(f.toLowerCase()) ?? 0) > 0 || names.has(f) || coveredToken(f))) continue;
    if (own && coveredToken(f) && !carded(e.w)) continue;       // the token is another card's form
    L += l; S += sb;
  }
  return { L: (L / leipzigTokens) * 1e6, S, name };
}
const BANDS: [string, (pm: number, S: number) => boolean][] = [
  ['≥ 10 per million', (pm) => pm >= 10],
  ['1–10 per million', (pm) => pm >= 1],
  ['0.1–1 per million', (pm) => pm >= 0.1],
  ['met at least once (< 0.1 per million)', (pm) => pm > 0],
  ['subtitles only', (_pm, S) => S > 0],
  ['not met in either list', () => true],
];
const bandOf = (pm: number, S: number) => BANDS.find(([, t]) => t(pm, S))![0];

const rows: string[] = ['bucket\tlemma\tpos\tarticle\tper_million\tsubs\tband\tdomains\tcompound_head\tgloss'];
const byBand = new Map<string, Map<string, number>>();       // bucket → band → n
const byDomain = new Map<string, { cards: number; neu: Map<string, number>; comp: number }>();
const dom = (d: string) => { let x = byDomain.get(d); if (!x) { x = { cards: 0, neu: new Map(), comp: 0 }; byDomain.set(d, x); } return x; };
let austria = 0, swiss = 0;

const seenLemma = new Set<string>();
let duplicates = 0;
for (const e of entries) {
  // Wiktionary files one headword under several etymologies (*lenzen* four times);
  // the dictionary keeps each, and the plan counts the word once.
  const lk = `${e.w}|${e.p}`;
  if (seenLemma.has(lk)) { duplicates++; continue; }
  seenLemma.add(lk);
  const w = wk.get(lk);
  let b: Bucket;
  let head: string | null = null;
  if (NOT_WORD.has(e.p)) b = 'not a word (name, affix, symbol)';
  else if (PHRASE.has(e.p)) b = 'phrase';
  else if (!OPEN.has(e.p) || isFunctionWord(e.w)) b = 'closed class';
  else if (/[.\d*]/.test(e.w) || e.w.length < 3 || /^[A-ZÄÖÜ]{2,}$/.test(e.w)
    || (e.p === 'noun' && !/^[A-ZÄÖÜ]/.test(e.w)) || (e.p !== 'noun' && /^[A-ZÄÖÜ]/.test(e.w))) b = 'shape (digits, initialism, case)';
  else if (carded(e.w)) b = 'already a card';
  else if (e.g.every((g) => NOT_A_CARD.test(g)) || w?.off) b = 'variant, dated, regional or slang';
  else if (e.p === 'noun' && (head = viaCompound(e.w))) b = 'compound of two cards';
  else b = 'new open-class lemma';
  bump(funnel, b);
  const { L, S, name } = perMillion(e, w);
  if (name && b === 'new open-class lemma') bump(funnel, '  …of which also filed as a name' as Bucket);
  const band = bandOf(L, S);
  let m = byBand.get(b); if (!m) { m = new Map(); byBand.set(b, m); } bump(m, band);
  const ds = domainsOf(w?.topics ?? []);
  if (b === 'new open-class lemma') {
    for (const d of ds) bump(dom(d).neu, band);
    if (w?.austria) austria++;
    if (w?.swiss) swiss++;
  }
  if (b === 'compound of two cards') for (const d of ds) dom(d).comp++;
  if (TSV) rows.push([b, e.w, e.p, e.x ?? '', L.toFixed(3), S, band, ds.join(';'), head ?? '', (e.g[0] ?? '').slice(0, 100)].join('\t'));
}

// The cards' own domains, by the same categories.
for (const c of corpus) {
  const w = wk.get(`${bare(c.term)}|${c.pos}`);
  for (const d of domainsOf(w?.topics ?? [])) dom(d).cards++;
}

// ---- report ------------------------------------------------------------------------
console.log(`cards ${corpus.length.toLocaleString('en')} · dictionary entries ${entries.length.toLocaleString('en')} · Leipzig tokens ${leipzigTokens.toLocaleString('en')}\n`);
console.log(`THE FUNNEL — ${seenLemma.size.toLocaleString('en')} distinct headword + part of speech (${duplicates.toLocaleString('en')} entries repeat one), each once`);
for (const [k, v] of [...funnel].sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(6)}  ${k}`);
console.log(`\n  of the new open-class lemmas, Austria-only ${austria} · Switzerland-only ${swiss}`);
console.log('\nBY FREQUENCY (Leipzig news per million running words; subtitles = OpenSubtitles top 50,000)');
const bandNames = BANDS.map(([n]) => n);
console.log('  ' + ['bucket'.padEnd(36), ...bandNames.map((n) => n.slice(0, 14).padStart(15))].join(''));
for (const b of ['new open-class lemma', 'compound of two cards', 'variant, dated, regional or slang', 'already a card'] as Bucket[]) {
  const m = byBand.get(b) ?? new Map();
  console.log('  ' + [b.padEnd(36), ...bandNames.map((n) => String(m.get(n) ?? 0).padStart(15))].join(''));
}
console.log('\nBY DOMAIN (Wiktionary topical categories; a word can sit in several)');
console.log('  ' + ['domain'.padEnd(34), 'cards'.padStart(6), 'new ≥0.1/M'.padStart(11), 'new met'.padStart(8), 'new all'.padStart(8), 'compounds'.padStart(10)].join(''));
for (const [d] of DOMAINS) {
  const x = byDomain.get(d); if (!x) continue;
  const hi = (x.neu.get(bandNames[0]) ?? 0) + (x.neu.get(bandNames[1]) ?? 0) + (x.neu.get(bandNames[2]) ?? 0);
  const met = hi + (x.neu.get(bandNames[3]) ?? 0) + (x.neu.get(bandNames[4]) ?? 0);
  const all = [...x.neu.values()].reduce((s, n) => s + n, 0);
  console.log('  ' + [d.padEnd(34), String(x.cards).padStart(6), String(hi).padStart(11), String(met).padStart(8), String(all).padStart(8), String(x.comp).padStart(10)].join(''));
}
if (TSV) {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'path50k-pool.tsv'), rows.join('\n') + '\n');
  console.log(`\n→ ${join(OUT, 'path50k-pool.tsv')}`);
}

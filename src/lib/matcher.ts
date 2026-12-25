// The corpus matcher. Tokenises German text and decides whether each word already
// "lights up" against a given corpus — plus the closed-class and proper-noun
// heuristics that keep un-learnable tokens out of a coverage denominator.
//
// It lived in `scripts/corpus/` from the July prune until 2026-08-04, because the
// pipeline needed it and the app's `lib/mining.ts` had just been deleted. That put
// it the wrong way round: this is app logic that the *pipeline* borrows, not build
// tooling the app happens to want. The comprehension meter needs it at runtime, and
// two copies of a matcher would mean the meter and `corpus:coverage` could disagree
// about what "known" means — which is the one number the feature exists to state
// honestly. One implementation, here; `scripts/corpus/lib.ts` imports it.
//
// Deliberately takes the corpus explicitly rather than reaching for the global
// `WORDS`, so the pipeline can point it at a candidate build and the app can point
// it at the shipped one.
import { conjugate, canConjugate, recognitionPraesens, setKnownVerbs } from './conjugate.ts';
import { OTHER_SPELLINGS } from './spellings.ts';
import type { Word } from '../types.ts';

// `der/die` first. An adjectival noun's term carries both articles (*der/die
// Vorgesetzte*), and stripping only `der` left "/die Vorgesetzte" as the key — so
// those cards matched their plural and nothing else (LESSONS, *A headword is not a
// lemma*).
const stripArticle = (term: string) => term.replace(/^(der\/die|der|die|das)\s+/i, '');

/** A term carrying government notation — `warten auf + A`, `sich verlieben in + A`,
 *  `gehören zu + D` — is a **pattern**, not a lemma, and the distinction is the
 *  whole content of the card: a learner who has met `warten` has not met
 *  `warten auf`. The corpus writes the preposition and its case into the headword
 *  for exactly that reason.
 *
 *  Everything downstream nonetheless read the term as a lemma. `conjugate` was
 *  handed the string *"verzichten auf + A"*, produced nothing, and **0 of 44 such
 *  cards resolved in their own example** against a 95.6% control — they did not
 *  highlight on their own card and were invisible to the reader.
 *
 *  Returns the lemma to conjugate and the preposition that must be present for the
 *  pattern to count. `null` for an ordinary term. Multiword lemmas
 *  (`Rücksicht nehmen auf + A`, `Heimweh haben nach + D`) are deliberately not
 *  claimed: which of the two words carries the inflection is not decidable from the
 *  string, and a wrong match is worse than a miss. */
export function government(term: string): { lemma: string; prep: string } | null {
  const m = /^(.*?)\s+(\S+)\s*\+\s*[ADGN]$/i.exec(stripArticle(term).trim());
  if (!m) return null;
  const lemma = m[1].replace(/^sich\s+/i, '').trim();
  if (!lemma || lemma.includes(' ')) return null;
  return { lemma, prep: m[2].toLowerCase() };
}

/** A card the matcher conjugates. Four reflexive verbs were filed as `phrase`
 *  (*sich abzeichnen*, *sich bewähren*, *sich niederschlagen*, *sich
 *  verselbstständigen*), so *«Ein Trend zeichnet sich ab»* read `zeichnen` and a
 *  stray *ab* *(2026-11-30)*. They were recarded as verbs on 2026-12-01 and
 *  `corpus:validate` now refuses the misfiling, so the live corpus no longer
 *  needs the `phrase` arm. It stays because the golden replay's frozen corpus
 *  (`golden/inputs.json.gz`) still files them as phrases. */
const isVerbCard = (w: Word) => w.pos === 'verb' || (w.pos === 'phrase' && /^sich\s+\S+$/i.test(w.term.trim()));

/** Preposition + article, written as one word. German does this constantly and a
 *  governed preposition is hit by it hard: *«Das hängt **vom** Anlass ab»* carries
 *  `von`, but no token in that sentence spells it. Looking for the bare preposition
 *  alone missed every contracted object. */
const CONTRACTED: Record<string, string> = {
  am: 'an', ans: 'an', aufs: 'auf', beim: 'bei', durchs: 'durch', fürs: 'für',
  im: 'in', ins: 'in', überm: 'über', übers: 'über', ums: 'um', unterm: 'unter',
  unters: 'unter', vom: 'von', vorm: 'vor', vors: 'vor', zum: 'zu', zur: 'zu',
};
/** The pronominal adverb that stands for `prep` + a thing: *davon*, *darauf*,
 *  *worüber*. A governed verb takes its object this way constantly — *«Bitte
 *  achten Sie darauf»*, *«dass einzelne Staaten davon profitieren»* — and a check
 *  for the bare preposition missed every one (2026-10-17). */
const pronominal = (t: string, prep: string) => {
  const r = /^[aeiouäöü]/.test(prep) ? 'r' : '';
  return t === `da${r}${prep}` || t === `wo${r}${prep}`;
};
/** Words a separable particle can stand directly before without closing its
 *  clause with punctuation: coordination, and the comparison that German
 *  extraposes past the particle. */
const CLAUSE_JOIN = new Set(['und', 'oder', 'aber', 'sondern', 'denn', 'als', 'wie', 'bis']);
/** Words that open a verb-final clause: a subject pronoun after one belongs to the
 *  verb at the clause's end (rule 4h). */
const SUBORDINATOR = new Set(['dass', 'weil', 'wenn', 'ob', 'als', 'bis', 'obwohl', 'damit', 'nachdem',
  'bevor', 'während', 'sodass', 'falls', 'seit', 'seitdem', 'sobald', 'solange', 'indem', 'da', 'wo',
  'wie', 'was', 'warum', 'wann', 'wer', 'wen', 'wem', 'ehe', 'sofern', 'soweit', 'zumal']);
/** The stems a separable verb leaves in second place, read off its attested table:
 *  *zurückwies* is *wies … zurück*. The table writes only the joined form, and the
 *  conjugator refuses a strong verb it has no root for, so *«Der Richter wies die
 *  Klage zurück»* read as nothing *(2026-12-25)*. The infixed *zu* is the proof that
 *  the verb splits: *zurückzuweisen*, but *zu übersetzen*. */
function splitStems(infinitive: string, forms: readonly string[]): { particle: string; stems: string[] } | null {
  const inf = infinitive.toLowerCase();
  let particle = '';
  for (const f of forms) {
    for (let i = f.indexOf('zu', 1); i > 0; i = f.indexOf('zu', i + 1)) {
      if (f.slice(0, i) + f.slice(i + 2) === inf) particle = f.slice(0, i);
    }
  }
  if (!particle) return null;
  // Not the participles, which never stand apart from their particle.
  const stems = forms.filter((f) => f !== inf && f.startsWith(particle)
    && !f.startsWith(`${particle}zu`) && !f.startsWith(`${particle}ge`) && !/end(?:e[nmrs]?)?$/.test(f))
    .map((f) => f.slice(particle.length)).filter((f) => f.length > 1);
  return { particle, stems };
}
const NO_SLOTS: ReadonlySet<string> = new Set();
/** A separable reading of a stem: the card, and the particle that must land. */
type SepEntry = { word: Word; particle: string };
/** Adjectives that become a noun without an ending: languages (*mein Deutsch*),
 *  colours (*das Rot*, *ein helles Mintgrün*) and the school grades (*ein
 *  Befriedigend*). The card is the right reading of these; of no other. */
const BARE_NOMINAL = /(?:deutsch|isch|rot|blau|grün|gelb|schwarz|weiß|braun|grau|rosa|lila|pink|beige|orange|türkis|violett|befriedigend|ausreichend|mangelhaft|ungenügend)$/;
/** …and the loan colours, which never decline: *das Marine* is the colour, *die
 *  Marine* is the navy. The article tells them apart (rule 4b′). */
const LOAN_COLOUR = /^(?:marine|beige|rosa|lila|pink|türkis)$/;
/** What stands before a surname. An adjective after one is a name: *Frau Klein*. */
const NAME_TITLE = new Set(['frau', 'herr', 'herrn', 'familie', 'dr', 'prof', 'professor', 'professorin']);
/** Accusative determiners with no other reading after an imperative (rule 4e). */
const OBJECT_DETERMINER = new Set(['den', 'einen', 'meinen', 'deinen', 'seinen', 'ihren', 'unseren', 'euren', 'diesen', 'jeden', 'das', 'die']);
/** Town and state names whose letters are also two cards: *Dortmund* is no *Mund*
 *  and *Salzburg* no castle. The ones `scripts/probe/place-names.ts` found; a
 *  landscape a reader can take apart (*Schwarzwald*, *Bodensee*) stays a compound. */
export const PLACE_NAMES: ReadonlySet<string> = new Set([
  'salzburg', 'regensburg', 'freiburg', 'wolfsburg', 'würzburg', 'offenburg', 'brandenburg',
  'königsberg', 'freiberg', 'rosenberg', 'lichtenberg', 'schöneberg', 'sonneberg',
  'darmstadt', 'halberstadt', 'freudenstadt', 'eisenstadt', 'rosenheim', 'mannheim', 'heidenheim',
  'hoffenheim', 'bergheim', 'neunkirchen', 'zweibrücken', 'greifswald', 'salzgitter', 'dortmund', 'offenbach',
  'traunstein', 'lichtenstein', 'schönefeld', 'sauerland',
]);
/** A feminine noun fronts a compound with a linking -s only where it ends like this
 *  (*Zeitungs-*, *Freiheits-*, *Arbeits-*). *Post* never does, so *Postsendung* is no
 *  *Endung*. */
const FEMININE_S = /(?:ung|heit|keit|schaft|ion|tät|ut|acht|icht|ucht|arbeit|liebe|hilfe|miete|fahrt|sicht|burt)$/;
/** Words that join two clauses without a comma, each with its own verb. */
const COORDINATOR = new Set(['und', 'oder', 'aber', 'sondern', 'denn']);
/** What stands between *von* and the word that closes a circumposition: *von
 *  Anfang an*, *von klein auf*, *von zu Hause aus*. The word after it is the
 *  second half of *von*, not a verb's particle. Fixed phrases only, because *von
 *  einem Erfolg aus* belongs to `ausgehen`. */
const CIRCUMPOSITION: Record<string, ReadonlySet<string>> = {
  an: new Set(['anfang', 'beginn', 'anbeginn', 'geburt', 'kindheit', 'jugend', 'klein', 'jetzt', 'nun', 'da',
    'heute', 'morgen']),
  auf: new Set(['klein', 'kind', 'grund', 'jugend']),
  aus: new Set(['haus', 'hause', 'natur', 'mir', 'dir', 'sich', 'uns', 'euch', 'hier', 'dort', 'da', 'oben',
    'unten', 'grund']),
};
/** Verbs that cannot take a phrase with *von* before their particle, so that one
 *  before *aus* is a circumposition: *Ich arbeite vom Laptop aus* is `arbeiten`. */
const NO_VON = new Set(['ausarbeiten']);
/** Marks a particle slot written with a capital: inside a sentence that is a noun. */
const CAP = '^';
/** A separable verb's particle closes this clause. A capital inside the sentence is a
 *  noun, and *«Wir halten unser Wissen auf dem neuesten Stand»* closes no
 *  *standhalten*, nor *«Er geht seinen Weg»* a *weggehen* *(2026-12-13)*: such a slot
 *  counts only for a card that writes its particle as that noun, *Rad fahren*. */
const landed = (slots: ReadonlySet<string>, particle: string, w: Word): boolean =>
  slots.has(particle) || (slots.has(CAP + particle)
    && w.term.split(/\s+/).some((t) => t[0] !== t[0].toLowerCase() && t.toLowerCase() === particle));
/** Does this clause contain `prep`, spelled plainly, contracted with an article,
 *  or as a pronominal adverb? */
const hasPrep = (toks: string[], prep: string) =>
  toks.some((t) => t === prep || CONTRACTED[t] === prep || pronominal(t, prep));

/** Closed-class words (articles, pronouns, prepositions, conjunctions,
 *  contractions) that aren't learnable vocab. */
export const FUNCTION_WORDS = new Set<string>([
  'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner', 'keines',
  'ich', 'du', 'er', 'es', 'wir', 'ihr', 'mich', 'dich', 'sich', 'uns', 'euch',
  'mir', 'dir', 'ihm', 'ihn', 'ihnen', 'mein', 'meine', 'dein', 'deine', 'seine', 'ihre', 'unser', 'euer',
  'in', 'an', 'auf', 'mit', 'von', 'bei', 'nach', 'aus', 'über', 'unter', 'vor', 'hinter', 'neben',
  'zwischen', 'um', 'durch', 'gegen', 'ohne', 'bis', 'seit', 'während', 'wegen', 'trotz', 'gegenüber',
  'und', 'oder', 'aber', 'denn', 'sondern', 'weil', 'dass', 'ob', 'als', 'wenn', 'damit', 'obwohl',
  'am', 'im', 'beim', 'vorm', 'zum', 'zur', 'ans', 'ins', 'vom', 'aufs',

  // ---- added 2026-08-11, measured against the telc B1 paper ----------------
  // These were 3.9% of the paper's content tokens and none of them is learnable
  // vocabulary; every one was being counted against the learner as an unknown
  // word. That is 3.9 points of a coverage figure whose entire claim is honesty,
  // and it is the largest single defect in the meter's denominator.
  //
  // Indefinite pronouns and quantifiers. Closed-class by definition: you cannot
  // add a new one to German the way you can add a noun.
  'etwas', 'alles', 'nichts', 'allem', 'aller', 'alle', 'allen',
  'jeder', 'jede', 'jedes', 'jeden', 'jedem', 'jemand', 'niemand',
  'andere', 'anderen', 'anderes', 'anderer', 'anderem', 'anders',
  'einige', 'einigen', 'einiges', 'manche', 'manchen', 'manches', 'solche', 'solchen', 'solches',
  'beide', 'beiden', 'beides', 'mehr', 'meisten', 'viele', 'vielen', 'vieles', 'wenige', 'wenigen',
  'man', 'selbst', 'welche', 'welcher', 'welches', 'welchen', 'welchem',
  'dieser', 'diese', 'dieses', 'diesen', 'diesem', 'jener', 'jene', 'jenes',
  // Possessive determiners beyond the bare stems already listed. `ihre` was here
  // and `ihren`/`ihrem`/`ihrer` were not, so the same word counted as known in
  // one case and unknown in three.
  'meinen', 'meinem', 'meiner', 'meines', 'deinen', 'deinem', 'deiner', 'deines',
  'seinen', 'seinem', 'seiner', 'seines', 'ihren', 'ihrem', 'ihrer', 'ihres',
  'unseren', 'unserem', 'unserer', 'unseres', 'unsere', 'euren', 'eurem', 'eurer', 'eures', 'eure',

  // ---- added 2026-09-24, measured against news, not an exam paper -----------
  // Pointing the meter at 25 Tagesschau articles and the Leipzig *news* list,
  // these were among the commonest unresolved tokens in both: relative and
  // demonstrative pronouns and the determiners news prose leans on. Closed-class
  // for the same reason as the block above. `mehrere` is not here because it is a
  // card (A2); excluding it would take it off a learner who has it.
  'denen', 'dessen', 'derer', 'dies',
  'derjenige', 'diejenige', 'dasjenige', 'diejenigen', 'denjenigen', 'demjenigen', 'desjenigen', 'derjenigen',
  'derselbe', 'dieselbe', 'dasselbe', 'dieselben', 'denselben', 'demselben', 'desselben', 'derselben',
  'sämtliche', 'sämtlichen', 'sämtlicher',
  'jenem', 'jenen', 'einiger', 'einigem', 'solcher', 'solchem', 'mancher', 'manchem',
]);
export const isFunctionWord = (tok: string) => FUNCTION_WORDS.has(tok.toLowerCase());

/** Ordinal stems (erste, zweiten, …) — like function words, not learnable vocab. */
const ORDINAL_STEMS = new Set<string>([
  'erst', 'zweit', 'dritt', 'viert', 'fünft', 'sechst', 'siebt', 'siebent', 'acht', 'neunt', 'zehnt',
  'elft', 'zwölft', 'dreizehnt', 'vierzehnt', 'fünfzehnt', 'sechzehnt', 'siebzehnt', 'achtzehnt',
  'neunzehnt', 'zwanzigst', 'dreißigst', 'vierzigst', 'fünfzigst', 'hundertst', 'tausendst',
]);
export const isOrdinal = (tok: string) =>
  ORDINAL_STEMS.has(tok.toLowerCase().replace(/(ens|en|es|em|er|e)$/, ''));

// Cardinal numbers, spelled out. German writes them as one word, so `fünfzehn`,
// `achtzig` and `zweihundertfünfzig` are single tokens that no corpus can list —
// the set is infinite. They are excluded for the same reason ordinals already
// were: knowing "eighty" is arithmetic, not vocabulary, and counting it as an
// unknown word makes a coverage figure worse than the learner's actual position.
const NUM_PARTS = [
  'null', 'eins', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun',
  'zehn', 'elf', 'zwölf', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig',
  'achtzig', 'neunzig', 'hundert', 'tausend', 'million', 'millionen', 'milliarde', 'milliarden',
  'und', 'zig',
];
// Longest-first so `sechzig` is consumed before `sechs`.
const NUM_RE = new RegExp(`^(?:${[...NUM_PARTS].sort((a, b) => b.length - a.length).join('|')})+$`);
/** A spelled-out cardinal ("fünfzehn", "einundzwanzig", "zweihundert"). */
export const isCardinal = (tok: string) => {
  const lc = tok.toLowerCase();
  // `und` and `ein` are in the parts list and are words in their own right, so a
  // bare part is only a number when it is unambiguously one.
  if (lc.length < 3 || lc === 'und' || lc === 'ein') return false;
  return NUM_RE.test(lc);
};

/** True for words the gap scan shouldn't count as missing vocab: function words,
 *  ordinals and spelled-out cardinals. */
export const isNeutralWord = (tok: string) => isFunctionWord(tok) || isOrdinal(tok) || isCardinal(tok);

/** Structurally obvious proper nouns/acronyms: two or more capital letters
 *  (ARD-Hauptstadtstudio, AfD-Abgeordneten, Sachsen-Anhalt). German common nouns
 *  carry a single leading capital, so this rarely misfires on real vocabulary. */
export const isLikelyEntity = (tok: string) => (tok.match(/[A-ZÄÖÜ]/g) ?? []).length >= 2;

const deUmlaut = (s: string) => s.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
/** Nouns whose lowercase `-s` form is an adverb of time: *montags*, *abends*,
 *  *nachmittags*. The only place the adverbial genitive is still productive. */
const TIME_NOUNS = new Set([
  'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonnabend', 'sonntag',
  'morgen', 'vormittag', 'mittag', 'nachmittag', 'abend', 'nacht', 'wochenende', 'werktag', 'feiertag',
]);

/** Umlaut the last plain back vowel — the change German makes when deriving
 *  `Ärztin` from `Arzt` or `Köchin` from `Koch`.
 *
 *  Case matters here and used to be missed: this matched `[aou]` only, so a noun
 *  whose only back vowel is its capitalised initial was returned unchanged —
 *  *Angst* stayed *Angst* and produced the plural *Angste*, and *Arzt* never
 *  reached *Ärztin*. German capitalises every noun, so that is not an edge case. */
const UMLAUT: Record<string, string> = { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' };
const umlautStem = (s: string) => s.replace(/([aouAOU])(?!.*[aouAOU])/, (m) => UMLAUT[m] ?? m);
// Adjective endings, longest first, so "schärfere" strips "ere" before "e". The
// superlative takes -est- after -t, -d, -s, -ß, -z *(2026-11-28)*: *die bekannteste*,
// *ihr ältester Sohn*, *die neueste Version* resolved to nothing.
const ADJ_SUFFIXES = ['esten', 'estem', 'ester', 'estes', 'eren', 'erem', 'erer', 'eres', 'sten', 'este', 'ere', 'ste', 'en', 'em', 'er', 'es', 'e'];

/** The plural **surface form** a card describes, or `null` when it describes none.
 *
 *  The corpus writes plurals six ways and this used to index only one of them. The
 *  rest were added to the index *verbatim*: a card reading `¨-e` contributed the
 *  literal key `"¨-e"`, and `Vorschläge` — the form a reader actually meets — was
 *  never indexed at all. Measured over the six exam papers, `Vorschläge`, `Höfe`,
 *  `Läden`, `Einwände` and `Patienten` all failed to resolve against cards the
 *  corpus already teaches, which is the worst direction for a coverage meter to be
 *  wrong in: it under-reports words the learner has studied.
 *
 *    die Namen   full form, already worked
 *    -en / -e    append:            Patient  + en  -> Patienten
 *    -wände      splice on overlap: Einwand  + wände -> Einwände
 *    ¨-e / ¨-    umlaut, then append: Vorschlag -> Vorschläge, Laden -> Läden
 *    -           unchanged:         Pullover -> Pullover
 *    nur Singular / nur Plural / —  no plural form to index
 *    die Pizzas / die Pizzen        several standard plurals: the first
 *
 *  Exported for the tests, which assert each notation against a real card. */
export function pluralForm(term: string, plural: string | null | undefined): string | null {
  return pluralForms(term, plural)[0] ?? null;
}

/** Every plural a card attests, in teaching order.
 *
 *  Since 2026-09-25 the authoring gate stores all of a noun's standard plurals —
 *  *die Pizzas / die Pizzen*, *die Fachleute / die Fachmänner* — because storing one
 *  made the plural drill mark the other wrong and left 105 nouns with none at all.
 *  An index must learn every form (a reader meets *Pizzen* as often as *Pizzas*),
 *  so the indexes read this and not `pluralForm`. */
export function pluralForms(term: string, plural: string | null | undefined): string[] {
  const parts = (plural ?? '').split(/\s+\/\s+/);
  const out: string[] = [];
  for (const part of parts) {
    const f = onePluralForm(term, part);
    if (f && !out.includes(f)) out.push(f);
  }
  return out;
}

function onePluralForm(term: string, plural: string): string | null {
  const singular = stripArticle(term).trim();
  const p = plural.trim();
  if (!p || /^nur\s/i.test(p) || p === '—') return null;
  if (!p.startsWith('-') && !p.startsWith('¨')) return stripArticle(p).trim() || null;
  if (p === '-') return singular;

  const umlaut = p.startsWith('¨');
  const suffix = p.replace(/^¨/, '').replace(/^-/, '');
  const base = umlaut ? umlautStem(singular) : singular;
  if (!suffix) return umlaut ? base : singular;
  // `-wände` on *Einwand* names the whole tail, not an ending to append. Splice at
  // the longest overlap the singular actually ends with, comparing without umlauts
  // so `wänd` still matches `wand`.
  for (let k = suffix.length; k > 0; k--) {
    const head = deUmlaut(suffix.slice(0, k).toLowerCase());
    if (base.length > k && deUmlaut(base.toLowerCase()).endsWith(head)) {
      return base.slice(0, base.length - k) + suffix;
    }
  }
  return base + suffix;
}

// High-frequency finite forms the conjugation generator doesn't produce (modal +
// haben/werden Konjunktiv II, sein's Konjunktiv I/II), keyed by infinitive.
// *schaffen* is the conjugator's weak *manage*; its strong *create* is here so
// «hat Arbeitsplätze geschaffen» resolves before the attested tables load. Not
// *schuft*, which is *der Schuft* far more often than *ihr schuft*.
const EXTRA_VERB_FORMS: Record<string, string[]> = {
  schaffen: ['schuf', 'schufst', 'schufen', 'geschaffen'],
  dürfen: ['dürfte', 'dürftest', 'dürften', 'dürftet'],
  können: ['könnte', 'könntest', 'könnten', 'könntet'],
  müssen: ['müsste', 'müsstest', 'müssten', 'müsstet'],
  mögen: ['möchte', 'möchtest', 'möchten', 'möchtet'],
  werden: ['würde', 'würdest', 'würden', 'würdet'],
  haben: ['hätte', 'hättest', 'hätten', 'hättet'],
  sein: ['wäre', 'wärest', 'wärst', 'wären', 'wäret', 'sei', 'seist', 'seiest', 'seien', 'seiet'],
};

/** Suppletive comparison — the handful of adjectives whose comparative and
 *  superlative are different words. `besser` and `besten` cannot be reached from
 *  `gut` by stripping an ending, so no amount of de-inflection finds them; they
 *  are irregular in the way *good/better/best* is, and there are only six. */
const SUPPLETIVE: Record<string, string[]> = {
  gut: ['besser', 'bessere', 'besseren', 'besserer', 'besseres', 'besserem',
    'best', 'beste', 'besten', 'bester', 'bestes', 'bestem'],
  viel: ['mehr', 'meist', 'meiste', 'meisten', 'meister', 'meistes', 'meistem'],
  gern: ['lieber', 'liebsten', 'am liebsten'],
  // *hoch* also drops its *c* whenever it takes an ending — *hohe Kosten*, *die
  // hohen Preise* — which no ending-stripper can undo. `hohen` and `hohe` were in
  // the top 100 unresolved forms of the Leipzig news list (2026-09-24).
  hoch: ['hohe', 'hohen', 'hoher', 'hohes', 'hohem',
    'höher', 'höhere', 'höheren', 'höherer', 'höheres', 'höherem',
    'höchst', 'höchste', 'höchsten', 'höchster', 'höchstes', 'höchstem'],
  nah: ['näher', 'nähere', 'näheren', 'näherer', 'näheres', 'näherem',
    'nächst', 'nächste', 'nächsten', 'nächster', 'nächstes', 'nächstem'],
  groß: ['größer', 'größere', 'größeren', 'größerer', 'größeres', 'größerem',
    'größt', 'größte', 'größten', 'größter', 'größtes', 'größtem'],
};

// Closed-class inflections neither the conjugator nor the adjective de-inflector
// produce: declined demonstratives, non-neutral possessive endings, passive "worden".
const EXTRA_CLOSED_FORMS: Record<string, string[]> = {
  dieser: ['diese', 'dieses', 'diesem', 'diesen'],
  mein: ['meiner', 'meinem', 'meines'],
  werden: ['worden'],
  // The interrogative's other cases (2026-10-16): *Wem gehören die Ressourcen?*
  // left `wem` dark on a discussion-question page whose every heading asks one.
  wer: ['wen', 'wem', 'wessen'],
  // The indefinite pronouns' cases (2026-11-30): *Ich habe jemanden gesehen* and
  // *Er hat niemandem geholfen* left both A1 cards dark in the serial.
  jemand: ['jemanden', 'jemandem', 'jemandes'],
  niemand: ['niemanden', 'niemandem', 'niemandes'],
  // *mehrere* is carded as a pronoun, so no adjective ending reaches it, and
  // *mehreren Leuten* read as nothing (2026-12-22).
  mehrere: ['mehreren', 'mehrerer', 'mehrerem', 'mehreres'],
};

// Loanwords keep their diacritics in German — Café, Büro's fine but Café, Résumé,
// Portemonnaie — and a class limited to the umlauts split *Café* into `Caf` and a
// stray `é`, which then failed to resolve and was reported as a missing word.
// `\p{L}` is the actual rule: a letter is a letter.
const WORD_RE = /\p{L}[\p{L}-]*/gu;

/** What a paste carries that is not text (2026-11-20). A Mac or a PDF gives
 *  decomposed umlauts (`a` + U+0308), which `\p{L}` splits into `Ma` + `dchen`;
 *  typeset text carries soft hyphens and zero-width spaces inside words; a PDF
 *  breaks a word across lines with a hyphen. Each left the scanner reporting
 *  fragments as missing words and offering to note them. An Ergänzungsstrich
 *  at a line end (`Vor-` / `und Nachteile`) is not a broken word and stays. */
export function cleanPaste(text: string): string {
  return text.normalize('NFC')
    .replace(/[\u00AD\u200B\u200C\u2060\uFEFF]/g, '')
    .replace(/(\p{L})-[ \t]*\r?\n[ \t]*(?!(?:und|oder|bis|sowie)(?!\p{L}))(\p{Ll})/gu, '$1$2');
}

/** A run of text: a word token (with its corpus match, if any) or a separator. */
export interface Segment {
  text: string;
  word: Word | null;
  isWord: boolean;
  /** True when `word` is not this token's lemma but the **head of a compound** it
   *  was decomposed into — *Gruppenticket* resolving to *das Ticket*.
   *
   *  ## Why callers have to know the difference
   *
   *  The compound rule below assumes a compound means the sum of its parts, and
   *  for the productive ones it does: *Deutschkurs*, *Fahrradanhänger*,
   *  *Besprechungsraum*. For the lexicalised ones it flatly does not.
   *  **Schadenfreude is not a kind of joy**, *Handschuh* is not a kind of shoe,
   *  and *Löwenzahn* has nothing to do with teeth. Handing back the head as if it
   *  were the lemma turns those into confident wrong answers, and a wrong answer
   *  is worse than a miss because a miss is visible.
   *
   *  So the resolution is kept — it is genuinely useful, and a reader who knows
   *  both parts *can* get through most compounds — and the claim is weakened: the
   *  matcher says "I can decompose this", not "this word means that". Callers that
   *  score comprehension must not count it as known; callers that show a gloss
   *  must not show the head's. */
  viaCompound?: boolean;
  /** True when this token is the particle a separable verb left at the clause end
   *  *(2026-11-30)*: *dar* in *Sie stellt das Problem dar* is `darstellen`, as its
   *  stem is. It reads as the verb, and is the same occurrence of it, not a second. */
  particle?: boolean;
}

/** Nominative personal pronouns. A finite verb follows one of these in German's
 *  verb-second order, which is what disambiguates a token that is both an
 *  adjective lemma and a verb form. */
const SUBJECT_PRONOUN = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man']);

export interface Matcher {
  /** Positional annotation: each word token matched to a corpus Word where possible. */
  annotate(text: string): Segment[];
  isNeutralWord(tok: string): boolean;
  isLikelyEntity(tok: string): boolean;
}

/** Build a matcher over the given corpus. Primes the conjugation engine and an
 *  index of surface forms (terms, article-stripped terms, plurals, and every
 *  conjugated verb form) so inflections resolve to their lemma card.
 *
 *  `attested` is the optional Wiktionary table — cardId → forms, from
 *  `scripts/corpus/inflections.ts`. **Three sources, each doing what it is good
 *  at:** the rules below generate what is regular, the table attests what is
 *  irregular, and `EXTRA_CLOSED_FORMS` / `SUPPLETIVE` hand-write the closed
 *  class. Omitting it is fully supported — the matcher is then exactly what it
 *  was before the table existed, which is why the rules are not deleted. */
export function buildMatcher(corpus: Word[], attested?: Record<string, string[]> | null): Matcher {
  // A governed verb's root is its lemma, not its term. Priming the conjugator with
  // "verzichten auf + A" taught it a root that appears in no German sentence.
  setKnownVerbs(corpus.filter((w) => isVerbCard(w))
    .map((w) => government(w.term)?.lemma ?? w.term));

  const index = new Map<string, Word>();
  const adjIndex = new Map<string, Word>(); // adjective lemma -> Word, for de-inflection
  const add = (k: string, w: Word) => { if (k && !index.has(k)) index.set(k, w); };

  // A verb form's own index, consulted when the primary index's only claim on a
  // token is a noun plural. `die Rufe` and `ich rufe` collide, and first-wins gave
  // the noun every time — so "Ich rufe dich an" resolved to *der Ruf*.
  const verbIndex = new Map<string, Word>();
  const addVerb = (k: string, w: Word) => { if (k && !verbIndex.has(k)) verbIndex.set(k, w); };
  /** Keys whose only reason to be in `index` is a noun's plural form. */
  const pluralOnly = new Set<string>();
  /** A noun's own inflected forms (plurals, adjectival declension, attested
   *  declension), kept apart so rule 4b can hand a capitalised token back to the
   *  noun when a verb won the shared spelling — *die Verdächtigen* / *verdächtigen*. */
  const nounIndex = new Map<string, Word>();
  const addNoun = (k: string, w: Word) => { if (k && w.pos === 'noun' && !nounIndex.has(k)) nounIndex.set(k, w); };
  /** Every card's own headword, split by class *(2026-11-28)*: a noun's, and any
   *  other word's. `index` is first-wins across classes, so *gerade* went to
   *  *die Gerade* and *Link* to the adjective *link*; rules 4b and 4c ask these
   *  when the capital says which class the token is. */
  const nounHead = new Map<string, Word>();
  const plainHead = new Map<string, Word>();

  // Separable verbs, keyed by the *stem* token with the particle recorded beside it.
  // `conjugate('anrufen')` yields "rufe an" — a two-token string that single-token
  // lookup could never reach, which is why every separable verb missed entirely.
  const sepIndex = new Map<string, SepEntry[]>();
  /** Every particle a separable verb was indexed with — *los*, *teil*, *fest* —
   *  seeded with the noun-spelled ones whose verbs reach the corpus only as
   *  pattern cards (*teilnehmen an + D*), which `addSep` never sees. */
  const particles = new Set<string>(['teil', 'statt', 'preis', 'heim', 'los', 'fest', 'weg']);
  const addSep = (stem: string, particle: string, w: Word) => {
    if (!stem || !particle) return;
    particles.add(particle);
    const list = sepIndex.get(stem) ?? [];
    if (!list.some((e) => e.word.id === w.id)) list.push({ word: w, particle });
    sepIndex.set(stem, list);
  };

  // Governed verbs (`warten auf + A`), keyed by an inflected form of the lemma with
  // the required preposition recorded beside it — the same shape as `sepIndex`, and
  // for the same reason: the evidence for the card is two tokens, not one.
  //
  // Deliberately kept out of `index` and `verbIndex`. `warten` and `denken` are
  // already A1 cards in their own right, and letting a bare *«Ich warte»* resolve to
  // `warten auf + A` would credit a learner with a pattern they have not met and
  // inflate the comprehension meter — the one number the app exists to state honestly.
  //
  // A *reflexive* governed pattern carries two more things, because the
  // preposition alone is not enough evidence for one. `sich erinnern an + A` was
  // claiming «Das Lied erinnert mich an meine Kindheit» — a transitive sentence
  // with no reflexive in it — because *erinnert* is a form of the lemma and *an*
  // is in the clause. That credits a learner with a reflexive pattern card on a
  // sentence that does not contain it, which is the same inflation the comment
  // above exists to prevent, and it also made the plain `erinnern` card
  // unillustratable: every example written for it resolved to the reflexive.
  //
  // The decidable test is **person agreement**, not "is there a pronoun": *mich*
  // is reflexive after *ich erinnere* and an ordinary object after *das Lied
  // erinnert*. So each indexed form remembers which persons it can be, and a
  // reflexive pattern requires the matching pronoun.
  const patIndex = new Map<string, { word: Word; prep: string; refl: boolean; persons: Set<number> | null; participle: boolean; particle?: string }[]>();
  /** The bare infinitive of each governed verb. A word list writes `teilnehmen`
   *  on a line of its own, and when the pattern card is the only card that verb
   *  has, the learner is asking for it (see the end of `matchWord`). */
  const patLemma = new Map<string, Word>();
  const addPat = (form: string, prep: string, w: Word, refl: boolean, persons: Set<number> | null, participle = false, particle?: string) => {
    if (!form || !prep) return;
    const list = patIndex.get(form) ?? [];
    if (list.some((e) => e.word.id === w.id)) return;
    list.push({ word: w, prep, refl, persons: persons ? new Set(persons) : null, participle, particle });
    patIndex.set(form, list);
  };

  /** Finite forms of haben and sein — the tell that a participle reading is live. */
  const HABEN = new Set(['hab', 'habe', 'hast', 'hat', 'haben', 'habt', 'hatte', 'hattest', 'hatten', 'hattet',
    'hätte', 'hättest', 'hätten', 'hättet']);
  const AUX = new Set(['habe', 'hast', 'hat', 'haben', 'habt', 'hatte', 'hattest', 'hatten', 'hattet',
    'bin', 'bist', 'ist', 'sind', 'seid', 'war', 'warst', 'waren', 'wart', 'wird', 'werde', 'werden', 'wirst', 'werdet']);

  /** The reflexive pronoun each person takes. Index matches `conjugate()`'s. */
  const REFL_PRONOUN: string[][] = [
    ['mich', 'mir'], ['dich', 'dir'], ['sich'], ['uns'], ['euch'], ['sich'],
  ];
  const ALL_REFL = new Set(REFL_PRONOUN.flat());

  // Base forms first, so a lemma always wins over another word's inflection.
  //
  // **Across cards, not only within one** *(2026-11-14)*. This loop adds a card's
  // headword and its plurals together, so the sentence above held only inside one
  // card: *das Zeug* (plural *die Zeuge*) sits before *der Zeuge* in corpus order
  // and took the token *Zeuge* — a headword losing to an inflection. A plural now
  // stands aside for any spelling that is another card's headword.
  //
  // Verb headwords are left out on purpose. *die Frage* → *Fragen* against
  // *fragen*, *die Regel* → *Regeln* against *regeln*: that pair has rules of its
  // own below (4, 4b, 4c), written against the order this loop always had, and
  // measured over every example the wider change sent *Fragen*, *Steuern* and
  // five compounds (*Sicherheitsregeln*) to the verb or to nothing.
  //
  // Nor a nominalised infinitive beside its verb. *das Reisen* is a headword and
  // *Reisen* is also the plural of *die Reise* — and in running text the plural
  // is at least as common (*von ihren Reisen*, *auf langen Reisen*). Handing all
  // of them to *das Reisen* fixed four sentences and broke six.
  const verbHeads = new Set(corpus.filter((w) => isVerbCard(w)).map((w) => w.term.toLowerCase()));
  const headwordOf = new Map<string, Word>();
  for (const w of corpus) {
    if (isVerbCard(w)) continue;
    const k = stripArticle(w.term).toLowerCase();
    if (w.gender === 'das' && verbHeads.has(k)) continue;
    if (!headwordOf.has(k)) headwordOf.set(k, w);
  }
  // A preposition card written with its case heads the bare preposition when no
  // card is headed by it *(2026-11-28)*. *wegen + G* has no plain *wegen* card, so
  // every *wegen der Inflation* went to the dative plural of *der Weg*. Where a
  // plain card exists (*während*, *statt*, *dank*) it keeps the token.
  const caseHead = (w: Word) => w.pos === 'preposition'
    ? stripArticle(w.term).toLowerCase().match(/^(\S+) \+ [gda](?:\/[gda])?$/)?.[1] : undefined;
  for (const w of corpus) {
    const h = caseHead(w);
    if (h && !headwordOf.has(h) && !verbHeads.has(h)) headwordOf.set(h, w);
  }
  /** Each noun's plural as its card declares it, for the attested pass below. */
  const declaredPlural = new Map<string, Word>();
  for (const w of corpus) {
    add(w.term.toLowerCase(), w);
    add(stripArticle(w.term).toLowerCase(), w);
    { const h = caseHead(w); if (h && headwordOf.get(h) === w) add(h, w); }
    {
      const head = stripArticle(w.term).trim().toLowerCase();
      const into = w.pos === 'noun' ? nounHead : plainHead;
      if (head && !head.includes(' ') && !into.has(head)) into.set(head, w);
    }
    for (const pl of pluralForms(w.term, w.plural)) {
      const k = pl.toLowerCase();
      if (w.pos === 'noun' && !declaredPlural.has(k)) declaredPlural.set(k, w);
      const theirs = headwordOf.get(k);
      if (theirs && theirs !== w) { addNoun(k, w); continue; }
      if (!index.has(k)) pluralOnly.add(k);
      add(k, w);
      addNoun(k, w);
    }
    if (w.pos === 'adjective') { const k = w.term.toLowerCase(); if (!adjIndex.has(k)) adjIndex.set(k, w); }
    // An adjectival noun declines like the adjective it is: *der Vorgesetzte, ein
    // Vorgesetzter, dem Vorgesetzten, mit Vorgesetztem*. Declension forms, so they
    // yield to a verb reading the way a plural does.
    if (w.pos === 'noun' && /^der\/die\s/i.test(w.term)) {
      const stem = stripArticle(w.term).trim().toLowerCase();
      if (stem.endsWith('e')) {
        for (const f of [`${stem}r`, `${stem}n`, `${stem}m`]) {
          if (!index.has(f)) pluralOnly.add(f);
          add(f, w);
          addNoun(f, w);
        }
      }
    }
  }
  // A card's other accepted spelling. The 2026-12-25 merges left *Klub* and
  // *selbständig* with no card of their own, and every text that has them read as if
  // Lexi taught no such word.
  for (const w of corpus) {
    for (const spelling of OTHER_SPELLINGS[w.term] ?? []) {
      add(spelling, w);
      addNoun(spelling, w);
      if (w.pos === 'adjective' && !adjIndex.has(spelling)) adjIndex.set(spelling, w);
    }
  }
  // Attested inflections, before anything generated.
  //
  // Placed here on purpose: after the lemmas, so a real headword always outranks
  // another word's inflection, and before the generated forms, so a fact beats a
  // guess wherever the two disagree.
  //
  // Nouns mark `pluralOnly` exactly as the base loop does for a generated plural.
  // These are declension forms — genitives, datives, plurals — and they lose the
  // same argument to a verb reading that a plural does: without it, *besuchen*
  // (dative plural of *der Besuch*, and a real German word twice over) would
  // take the token from the verb.
  if (attested) {
    // Degree stems first, so the guard below can ask the adjective path. The main
    // loop sets the same entries under the same `!has` rule, so this changes no
    // adjective's resolution — only when it becomes known.
    for (const w of corpus) {
      if (w.pos !== 'adjective') continue;
      for (const f of attested[w.id] ?? []) if (!adjIndex.has(f)) adjIndex.set(f, w);
    }
    /** Would adjective de-inflection claim this form? *bessere* → *besser* → gut. */
    const adjClaims = (f: string) => ADJ_SUFFIXES.some((suf) => {
      if (f.length - suf.length < 3 || !f.endsWith(suf)) return false;
      const stem = f.slice(0, -suf.length);
      return adjIndex.has(stem) || adjIndex.has(deUmlaut(stem));
    });
    for (const w of corpus) {
      const forms = attested[w.id];
      if (!forms) continue;
      // A reflexive verb's table holds *ich bessere mich* — and *bessere* is far
      // more often *eine bessere Lösung*. A literal index hit always beats the
      // adjective path, so the form would take the comparative from *gut*. Where
      // the adjective path claims a form, the reflexive card does not get it.
      const reflexive = isVerbCard(w) && /^sich\s/i.test(w.term);
      for (const f of forms) {
        if (reflexive && adjClaims(f)) continue;
        // A form another noun declares as its own plural, or as that plural's
        // dative, is that noun's: *das Schild*'s table lists the rare plural
        // *Schilde, Schilden*, and *mit ihren Schilden* went to the sign, not the
        // shields *(2026-12-01)*.
        if (w.pos === 'noun') {
          const o = declaredPlural.get(f) ?? (f.endsWith('n') ? declaredPlural.get(f.slice(0, -1)) : undefined);
          if (o && o !== w) continue;
        }
        if (w.pos === 'noun' && !index.has(f)) pluralOnly.add(f);
        addNoun(f, w);
        add(f, w);
        if (isVerbCard(w)) addVerb(f, w);
        // *gut → besser, besten*. Into `adjIndex` rather than only `index`, so
        // suffix-stripping reaches the declined comparatives too: `bessere`
        // strips to `besser`, which is now a stem it knows. That is the whole
        // reason the extractor keeps degree stems and drops the 56 rows of
        // regular positive declension.
        if (w.pos === 'adjective' && !adjIndex.has(f)) adjIndex.set(f, w);
      }
    }
  }

  // Closed-class inflections → their lemma card.
  for (const w of corpus) {
    const forms = EXTRA_CLOSED_FORMS[stripArticle(w.term).toLowerCase()];
    if (forms) for (const f of forms) add(f, w);
    const sup = SUPPLETIVE[stripArticle(w.term).toLowerCase()];
    if (sup) for (const f of sup) add(f, w);
  }
  // Verb inflections (präsens, präteritum, Partizip II) + extra subjunctive forms → infinitive.
  for (const w of corpus) {
    if (!isVerbCard(w)) continue;
    const inf = stripArticle(w.term);
    const extra = EXTRA_VERB_FORMS[inf.toLowerCase()];
    if (extra) for (const f of extra) { add(f, w); addVerb(f, w); }
    if (!canConjugate(inf)) continue;
    try {
      const c = conjugate(inf);
      for (const f of [...c.praesens, ...c.praeteritum, c.partizip]) {
        const lc = f.toLowerCase();
        // A separable form arrives as "rufe an": index the stem alone, remembering
        // the particle, so `annotate` can confirm the particle really is in the
        // clause before claiming the token for the separable verb.
        const space = lc.indexOf(' ');
        if (space > 0) {
          // A separable verb is written as ONE word whenever the clause pushes the
          // finite verb to the end — every Nebensatz, every relative clause:
          // *"…, wer mitkommt"*, *"…, wenn der Zug ankommt"*. `sepIndex` only ever
          // held the split form, so those forms — which are most of the subordinate
          // clauses in any real text — resolved to nothing at all.
          const joined = lc.slice(space + 1) + lc.slice(0, space);
          add(joined, w);
          addVerb(joined, w);
          const stem = lc.slice(0, space);
          // Deliberately NOT added to `verbIndex`: a separable stem must be
          // reachable only through `sepIndex`, which requires the particle. Adding
          // it here let *anrufen* outrank the simplex *rufen* in "Ich rufe laut",
          // where there is no particle and the simplex is the right answer.
          addSep(stem, lc.slice(space + 1), w);
        } else {
          add(lc, w);
          addVerb(lc, w);
        }
      }
      // Imperatives. The conjugator does not emit them and they are extremely
      // common in example sentences ("Gib mir das Buch", "Ruf mich an") — every
      // one of them missed. Derived from the du-form rather than re-deriving the
      // stem: `gibst`→`gib`, `machst`→`mach`, and `liest`→`lies`, which is why
      // both the -st and -t strips are indexed. Over-generating here is cheap
      // (`lie` is not a word, so it can never be wrongly claimed); under-
      // generating is a silent miss. Strong verbs drop the a→ä umlaut in the
      // imperative (`fährst` → *fahr*), so the de-umlauted form goes in too.
      // The zu-infinitive of a separable verb is one word with the `zu` infixed:
      // an + zu + rufen = "anzurufen". It is the ordinary way to write "trying to
      // call someone", and nothing else in the index could ever reach it.
      if (c.separable) {
        const rest = inf.toLowerCase().slice(c.separable.length);
        add(`${c.separable}zu${rest}`, w);
        addVerb(`${c.separable}zu${rest}`, w);
      }
      // The Partizip II, declined as an attributive adjective. German does this
      // constantly and Lexi could not read any of it: *sehr geehrte Damen*, *die
      // gestrichene Strecke*, *ein eingeteilter Kurs*. `geehrt` was indexed and
      // `geehrte` was not, which made the commonest salutation in the language an
      // unknown word in all five papers. The bare participle is already indexed
      // above; these are the five endings it takes in front of a noun.
      // …unless the participle is itself an adjective card. *geeignet*, *bekannt*
      // and *gelernt* are lemmas in their own right, and pre-indexing `geeignete`
      // here would beat the adjective de-inflection path — which resolves at
      // lookup and so always loses to a literal index hit — and gloss the word as
      // a verb the learner did not meet. Caught by the reader probe: adjectives
      // went 0.955 to 0.945 the first time this shipped without the guard.
      if (!c.partizip.includes(' ') && !adjIndex.has(c.partizip.toLowerCase())) {
        for (const end of ['e', 'en', 'em', 'er', 'es']) {
          add((c.partizip + end).toLowerCase(), w);
        }
      }
      const du = c.praesens[1];
      if (du && !du.includes(' ')) {
        // The imperative is the du-form less its *-st* (*machst → mach*, *lautest →
        // laute*), or less its *-t* where the stem's s has swallowed the ending's
        // (*liest → lies*, *heißt → heiß*, *sitzt → sitz*). Cutting the *-t* from
        // any other verb made a form German does not have, *machs*, *arbeites*,
        // *lautes*, and the last of those took *lautes Getöse* from the adjective
        // the day the verb `lauten` shipped *(2026-11-30)*.
        const sMerge = /[sßzx]$/.test(c.infinitive.replace(/e?n$/, ''));
        const cands = [du.replace(/st$/, ''), ...(sMerge ? [du.replace(/t$/, '')] : [])];
        for (const cand of cands) {
          if (cand.length < 2) continue;
          for (const form of [cand, deUmlaut(cand)]) { add(form.toLowerCase(), w); addVerb(form.toLowerCase(), w); }
        }
      } else if (du) {
        // Separable: "rufst an" → imperative "ruf an", stem indexed with its particle.
        // The same cut as above, and never to a subject pronoun: *wirst los* gave
        // `wir`, so «Wir müssen los» read *loswerden* *(2026-11-30)*.
        const [stem, particle] = du.split(/\s+/);
        const sMerge = /[sßzx]$/.test(c.infinitive.replace(/e?n$/, ''));
        for (const cand of [stem.replace(/st$/, ''), ...(sMerge ? [stem.replace(/t$/, '')] : [])]) {
          if (cand.length < 2 || SUBJECT_PRONOUN.has(cand.toLowerCase())) continue;
          for (const form of [cand, deUmlaut(cand)]) addSep(form.toLowerCase(), particle, w);
        }
      }
    } catch { /* skip unconjugable */ }
  }

  // Governed terms: conjugate the lemma, key every form by the preposition it needs.
  //
  // A few cards name the preposition without its case (`zurückführen auf`,
  // `beitragen zu`, `grenzen an`) and have no plain card beside them, so nothing
  // read *«ist darauf zurückzuführen»* or *«trägt dazu bei»* at all *(2026-11-30)*.
  // They are read as governed too. One whose lemma is a card of its own keeps the
  // plain reading (*kommen aus* leaves *kommen* alone).
  //
  // A lemma that is its own participle is no verb to conjugate, but a phrase card
  // of that shape is a fixed pattern: *Abgesehen von dem Regen*, *Davon abgesehen*.
  // It went to the participle of *absehen*, to foresee *(2026-12-01)*. Indexed as
  // written, it needs its preposition in the sentence like any other pattern.
  const plainTerms = new Set(corpus.map((x) => stripArticle(x.term).toLowerCase()));
  const bareGoverned = (w: Word): { lemma: string; prep: string; fixed?: true } | null => {
    if (w.pos !== 'verb' && w.pos !== 'phrase') return null;
    const m = /^(.*?)\s+(an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)$/i.exec(stripArticle(w.term).trim());
    if (!m) return null;
    const lemma = m[1].replace(/^sich\s+/i, '').trim();
    const lc = lemma.toLowerCase();
    if (!lemma || lemma.includes(' ') || plainTerms.has(lc) || plainTerms.has(`sich ${lc}`) || !canConjugate(lemma)) return null;
    try {
      if (conjugate(lemma).partizip.toLowerCase() === lc) {
        return w.pos === 'phrase' ? { lemma, prep: m[2].toLowerCase(), fixed: true } : null;
      }
    } catch { return null; }
    return { lemma, prep: m[2].toLowerCase() };
  };
  for (const w of corpus) {
    const g: { lemma: string; prep: string; fixed?: true } | null = government(w.term) ?? bareGoverned(w);
    if (!g) continue;
    const forms = new Set<string>([g.lemma.toLowerCase()]);
    /** form → the persons it can be, or null once a form is reachable by a
     *  person the conjugator does not label (the Partizip II, the imperative). */
    const formPersons = new Map<string, Set<number> | null>();
    const participles = new Set<string>();
    /** A stem reached only by splitting off a particle (*denkst* from *denkst
     *  nach*) is that verb only when the particle lands — the rule `sepIndex`
     *  already keeps. Without it *«Was denkst du darüber?»* was `nachdenken über`. */
    const splitParticle = new Map<string, string>();
    const unsplit = new Set<string>();
    const addForm = (f: string, person: number | null) => {
      if (!f) return;
      forms.add(f);
      // The Partizip II is not a person, and for every weak verb it is spelled
      // exactly like the 3rd singular — *erinnert*, *gefragt*, *bedankt*. Merging
      // it into the person set as "unknown" threw away the agreement information
      // for precisely the commonest form, so it is tracked on its own.
      if (person == null) { participles.add(f); return; }
      const cur = formPersons.get(f);
      if (cur) cur.add(person);
      else formPersons.set(f, new Set([person]));
    };
    // `arbeiten als + N` and `gelten als + N` are tagged `phrase`, not `verb`, and
    // gating on pos alone left them with an uninflected lemma — so the card missed
    // its own «Sie *arbeitet* als Krankenschwester». The lemma either conjugates or
    // it does not; that is the better question to ask. Adjectives (`abhängig von`)
    // and the genitive prepositions keep the bare form, as they should.
    if ((w.pos === 'verb' || w.pos === 'phrase') && !g.fixed && canConjugate(g.lemma)) {
      try {
        const c = conjugate(g.lemma);
        const withPerson: [string, number | null][] = [
          ...c.praesens.map((f, i) => [f, i] as [string, number]),
          ...c.praeteritum.map((f, i) => [f, i] as [string, number]),
          [c.partizip, null] as [string, null],
        ];
        for (const [f, person] of withPerson) {
          const lcf = f.toLowerCase();
          const space = lcf.indexOf(' ');
          if (space < 0) { addForm(lcf, person); unsplit.add(lcf); continue; }
          // Governed *and* separable — `abhängen von + D`, `sich einsetzen für + A`.
          // The conjugator hands back "hängt ab"; the text has the stem here and the
          // particle at the clause end. Key the stem, as `sepIndex` does, and the
          // joined form a Nebensatz produces ("…, weil das vom Wetter abhängt").
          addForm(lcf.slice(0, space), person);
          splitParticle.set(lcf.slice(0, space), lcf.slice(space + 1));
          addForm(lcf.slice(space + 1) + lcf.slice(0, space), person);
          unsplit.add(lcf.slice(space + 1) + lcf.slice(0, space));
        }
        const du = c.praesens[1];
        if (du && !du.includes(' ')) { const imp = du.replace(/st$/, '').toLowerCase(); addForm(imp, 1); unsplit.add(imp); }
        // The zu-infinitive, one word in a separable verb, as the plain verbs above
        // have it: *«ist auf den Klimawandel zurückzuführen»* found nothing, because
        // only `zurückführen auf + A` is a card *(2026-11-30)*. No person, and not a
        // participle; with no preposition in the clause it falls back like the lemma.
        if (c.separable) {
          const zu = `${c.separable}zu${g.lemma.toLowerCase().slice(c.separable.length)}`;
          forms.add(zu); unsplit.add(zu);
          if (!patLemma.has(zu)) patLemma.set(zu, w);
        }
      } catch { /* fall back to the lemma alone */ }
    }
    const refl = /^sich\s/i.test(w.term);
    if (!patLemma.has(g.lemma.toLowerCase())) patLemma.set(g.lemma.toLowerCase(), w);
    for (const f of forms) {
      const particle = unsplit.has(f) || f === g.lemma.toLowerCase() ? undefined : splitParticle.get(f);
      addPat(f, g.prep, w, refl, formPersons.get(f) ?? null, participles.has(f), particle);
    }
  }

  // After the conjugator's forms, because a generated stem knows its person and has to
  // stay the one in the list.
  for (const w of corpus) {
    const forms = attested?.[w.id];
    if (!forms || !isVerbCard(w)) continue;
    const g = government(w.term) ?? bareGoverned(w);
    const split = splitStems(g?.lemma ?? w.term.replace(/^sich\s+/i, '').trim(), forms);
    if (!split) continue;
    for (const stem of split.stems) {
      if (g) addPat(stem, g.prep, w, /^sich\s/i.test(w.term), null, false, split.particle);
      else addSep(stem, split.particle, w);
    }
  }

  // Present tense of the verbs the conjugator refuses to drill.
  //
  // `canConjugate` is a gate on *teaching*, and the loop above used it as a gate
  // on *reading* too, which is a category error: a strong verb outside the
  // irregular table produced no indexed forms at all, so `hängt`, `klingt`,
  // `gilt` and `schafft` were unresolvable while `hängen`, `klingen`, `gelten`
  // and `schaffen` sat in the lexicon. The present tense is where a verb spends
  // most of its life in running text, and it was the part that was missing.
  //
  // Also **after** the reliable pass, and for the same reason as the feminines:
  // `add` is first-wins, so anything a properly conjugated verb already claimed
  // stays claimed. See `recognitionPraesens` for why the past tense is not here.
  for (const w of corpus) {
    if (!isVerbCard(w)) continue;
    const inf = stripArticle(w.term);
    if (canConjugate(inf)) continue;
    for (const f of recognitionPraesens(inf)) {
      const lc = f.toLowerCase();
      const space = lc.indexOf(' ');
      if (space > 0) {
        const [stem, particle] = lc.split(/\s+/);
        addSep(stem, particle, w);
        add(lc.slice(space + 1) + lc.slice(0, space), w);     // "…, wenn er mitkommt"
        addVerb(lc.slice(space + 1) + lc.slice(0, space), w);
      } else {
        add(lc, w);
        addVerb(lc, w);
      }
    }
  }

  // Two-word phrase cards whose second word is a verb *(2026-12-01)*: *recht
  // haben*, *weh tun*, *spazieren gehen*, *bar bezahlen*. A token is one word, so
  // nothing read them, and *Du hast recht* was `haben` beside the adjective
  // `recht` (quite). `annotate` pairs the first word with a form of the verb: right
  // after it (*recht haben*, *dass du recht hast*, *spazieren gegangen*), or as the
  // word that closes a clause whose finite verb is the card's (*Du hast recht*,
  // *Das tut weh*). Only where the first word is written lowercase, as the card
  // writes it, so *Er hat das Recht* stays the noun; and never a function word or
  // *zu*, so an infinitive with *zu* is not the sign *zu vermieten*.
  const pairsByCompanion = new Map<string, { word: Word; forms: Set<string>; finite: Set<string> }[]>();
  for (const w of corpus) {
    if (w.kind !== 'word' || w.pos !== 'phrase') continue;
    const m = /^(\p{Ll}+)\s+(\p{Ll}+)$/u.exec(w.term.trim());
    // A verb card that writes the two as one word already reads them as its own
    // separable particle: *wehtun* owns *tut … weh*.
    if (!m || isFunctionWord(m[1]) || m[1] === 'zu' || !verbHeads.has(m[2]) || verbHeads.has(m[1] + m[2])) continue;
    let c: ReturnType<typeof conjugate>;
    try { c = conjugate(m[2]); } catch { continue; }
    const one = (f: string) => !!f && !f.includes(' ');
    const finite = new Set([...c.praesens, ...c.praeteritum].filter(one).map((f) => f.toLowerCase()));
    const forms = new Set([...finite, m[2], c.partizip.toLowerCase()].filter(one));
    const list = pairsByCompanion.get(m[1]) ?? [];
    list.push({ word: w, forms, finite });
    pairsByCompanion.set(m[1], list);
  }

  // Nouns spelled alike and told apart by gender: *der Schild* (shield) and *das
  // Schild* (sign), *der See* and *die See*. Keyed by the singular headword; rule
  // 4i asks the determiner.
  const nounTwins = new Map<string, Word[]>();
  {
    const byHead = new Map<string, Word[]>();
    for (const w of corpus) {
      if (w.pos !== 'noun' || (w.gender !== 'der' && w.gender !== 'die' && w.gender !== 'das')) continue;
      const k = stripArticle(w.term).trim().toLowerCase();
      if (k.includes(' ')) continue;
      (byHead.get(k) ?? byHead.set(k, []).get(k)!).push(w);
    }
    for (const [k, ws] of byHead) if (new Set(ws.map((x) => x.gender)).size > 1) nounTwins.set(k, ws);
  }

  // Feminine derivation — and deliberately the **last** pass over the corpus.
  //
  // Exam texts use paired and Binnen-I forms constantly ("acht Schülerinnen und
  // fünf Schüler"), and Sprecherin, Muttersprachlerin, Besucherin, Teilnehmerin
  // and Kundin are all absent as cards, so every one counted against the learner.
  // A derivation rather than several hundred new cards, because that is what it
  // is: -in is productive, and someone who knows *der Lehrer* is not missing a
  // separate item when they meet *die Lehrerin*.
  //
  // **Last, because `add` is first-wins and 111 of these forms are real cards.**
  // Run inside the base-form loop it stole `die Freundin`, `die Ärztin` and
  // `die Kollegin` from themselves whenever the masculine happened to come first
  // in corpus order — and, worse, took `Freundinnen` off `die Freundin`'s plural,
  // which is how it showed up: `corpus:validate`'s reader probe went 168/200 to
  // 165/200 on plurals. Deriving after every real form is indexed means a real
  // card always wins and only the genuinely missing feminines are invented.
  for (const w of corpus) {
    if (w.pos !== 'noun' || w.gender !== 'der') continue;
    const base = stripArticle(w.term).toLowerCase();
    // `der Kunde` → `die Kundin`, so the schwa is dropped as well as kept, and
    // the umlauted stem goes in too: Arzt → Ärztin, Koch → Köchin.
    const stems = new Set([base, base.replace(/e$/, '')]);
    for (const s of [...stems]) stems.add(umlautStem(s));
    for (const s of stems) {
      if (s.length < 3) continue;
      add(`${s}in`, w);
      add(`${s}innen`, w);
    }
  }

  /** Articles and contractions that cannot stand before a plural noun (rule 4b). */
  const SINGULAR_ARTICLE = new Set(['das', 'dem', 'vom', 'zum', 'beim', 'vorm', 'im', 'ins', 'am', 'ans', 'aufs',
    'einem', 'keinem', 'meinem', 'deinem', 'seinem', 'ihrem', 'unserem', 'eurem', 'diesem', 'jedem', 'dieses', 'jedes']);
  /** Prepositions without an article in them: a determiner never reaches across one. */
  const PREP_STOP = new Set(['in', 'an', 'auf', 'aus', 'bei', 'mit', 'nach', 'von', 'zu', 'für', 'über', 'unter', 'vor',
    'hinter', 'neben', 'zwischen', 'durch', 'gegen', 'ohne', 'um', 'seit', 'bis', 'wegen', 'trotz', 'während', 'statt']);
  /** …and the ones that can, which cancel the singular reading when both are near. */
  const PLURAL_CAPABLE = new Set(['die', 'den', 'der', 'keine', 'meine', 'deine', 'seine', 'ihre', 'unsere', 'eure', 'diese', 'alle', 'viele', 'zwei', 'drei']);
  /** The genders a determiner leaves open before a **singular** noun (rule 4i):
   *  *seinen* is masculine accusative and nothing else, *dem* masculine or neuter,
   *  *der* masculine nominative or feminine dative. Contractions carry their
   *  article: *im* is *in dem*, *zur* *zu der*, *ins* *in das*. */
  const DET_GENDER = new Map<string, string>();
  {
    const put = (forms: string[], g: string) => { for (const f of forms) DET_GENDER.set(f, g); };
    put(['der'], 'mf'); put(['den'], 'm'); put(['dem', 'des'], 'mn'); put(['die'], 'f'); put(['das'], 'n');
    put(['im', 'am', 'vom', 'zum', 'beim', 'vorm'], 'mn'); put(['zur'], 'f'); put(['ins', 'ans', 'aufs', 'übers', 'ums', 'durchs', 'fürs'], 'n');
    for (const p of ['ein', 'kein', 'mein', 'dein', 'sein', 'ihr', 'unser', 'euer']) {
      // *unser* and *euer* end in -er already: their -er form is *unserer*, *eurer*.
      const stem = p === 'euer' ? 'eur' : p;
      put([p], 'mn'); put([`${stem}en`, ...(p === 'unser' ? ['unsren'] : [])], 'm');
      put([`${stem}em`, `${stem}es`], 'mn'); put([`${stem}e`, `${stem}er`], 'f');
    }
    for (const p of ['dies', 'jed', 'jen', 'welch', 'manch', 'solch']) {
      put([`${p}er`], 'mf'); put([`${p}en`], 'm'); put([`${p}em`, `${p}es`], 'mn'); put([`${p}e`], 'f');
    }
  }
  const GENDER_OF: Record<string, 'der' | 'die' | 'das'> = { m: 'der', f: 'die', n: 'das' };
  /** The nearest determiner before the token, over any inflected adjectives
   *  between them (*seinen alten Schild*), as the genders it allows. */
  const determinerGenders = (before: string[]): { genders: Set<string>; det: string } | null => {
    for (let k = before.length - 1; k >= Math.max(0, before.length - 4); k--) {
      const t = before[k];
      const g = DET_GENDER.get(t);
      if (g) return { genders: new Set([...g].map((x) => GENDER_OF[x])), det: t };
      if (!(t.length > 3 && /(?:e|en|em|er|es)$/.test(t) && deinflectAdjective(t))) return null;
    }
    return null;
  };
  /** What stands directly after a sentence-opening imperative (rule 4e): a
   *  softener, an object pronoun, or the polite *Sie*. Matched on the raw token,
   *  so *Sie* is the capitalised pronoun and never *sie*. */
  const IMPERATIVE_COMPANY = new Set(['bitte', 'mal', 'doch', 'dich', 'dir', 'mich', 'mir', 'euch', 'uns', 'Sie']);
  /** What can stand directly before an attributive adjective (rule 4f): an article
   *  or determiner in any case, or a preposition — but not *zu*, which also marks
   *  an infinitive. */
  const ATTRIBUTIVE_LEFT = new Set([...SINGULAR_ARTICLE, ...PLURAL_CAPABLE, 'des', 'zur',
    'ein', 'eine', 'einen', 'einer', 'eines', 'kein', 'keinen', 'keiner', 'keines',
    ...['mein', 'dein', 'sein', 'ihr', 'unser', 'euer'].flatMap((p) => [`${p}en`, `${p}er`, `${p}es`]),
    'diesen', 'dieser', 'jeden', 'jeder', 'jene', 'jenen', 'jener', 'welche', 'welchen', 'manche', 'einige', 'mehrere',
    ...[...PREP_STOP].filter((p) => p !== 'zu')]);

  /** @param after tokens following this one in the same sentence, lowercased —
   *  used only to confirm a separable verb's particle actually landed.
   *  @param prev the immediately preceding token, lowercased.
   *  @param pos 0-based position of this token within its own sentence. */
  /** An adjective lemma for an inflected form (`letzten` → letzte), or null. */
  const deinflectAdjective = (lc: string): Word | null => {
    if (lc.length < 4) return null;
    for (const suf of ADJ_SUFFIXES) {
      if (lc.length - suf.length < 3 || !lc.endsWith(suf)) continue;
      const stem = lc.slice(0, -suf.length);
      const w = adjIndex.get(stem) ?? adjIndex.get(deUmlaut(stem)) ?? adjIndex.get(`${stem}e`)
        // An adjective in -er or -el drops that e before an ending *(2026-11-28)*:
        // *teuer → teure*, *dunkel → dunkle*, *flexibel → flexible*.
        ?? (/[lr]$/.test(stem) ? adjIndex.get(`${stem.slice(0, -1)}e${stem.slice(-1)}`) : undefined);
      if (w) return w;
    }
    return null;
  };

  const matchWord = (tok: string, after: string[] = [], prev = '', pos = -1, before: string[] = [],
    /** Filled in when the match came from compound decomposition rather than from
     *  the token's own lemma. An out-parameter rather than a wider return type
     *  because every one of the twenty-odd rules below returns a bare `Word`, and
     *  widening it would touch all of them to record something one rule knows. */
    out?: { viaCompound: boolean; particle?: string },
    /** The next token as written — case kept, because a capital is what marks the
     *  noun an attributive adjective stands before. */
    next = '',
    /** Where a split-off particle can land in this token's clause, lowercased:
     *  the clause's last token (to the next comma or sentence end), and any token
     *  directly before a conjunction or comparison — *«stehen früh auf und
     *  sehen»*, *«sah aus wie ein Schlachtfeld»*, *«fiel kleiner aus als geplant»*. */
    slots: ReadonlySet<string> = NO_SLOTS,
    /** The token closes a clause that has a form of *haben* in it, or stands just
     *  before one that closes it (*«…, weil er sich verletzt hat»*): the slot a
     *  Partizip II fills in the Perfekt. */
    perfekt = false,
    /** Punctuation stands between the token and `next` (a comma, colon, dash): the
     *  token ends its clause, so `next` is not the noun it determines (rule 4h). */
    nextBound = false,
    /** True for a separable reading whose particle this clause has already given
     *  away, or cannot give (rule 2). */
    barred: (e: SepEntry) => boolean = () => false): Word | null => {
    const lc = tok.toLowerCase();

    // 1. A governed verb, when the preposition the card teaches is really in the
    //    clause. *«Sie wartet auf ihr Visum»* is the pattern; *«Sie wartet»* is the
    //    plain A1 `warten` and falls through to it below.
    //
    //    **Ranked above the separable check, which is not obvious and was measured.**
    //    `abhängen von + D` and plain `abhängen` both claim *hängt* in
    //    *«Das hängt vom Anlass ab»*; with `sepIndex` first the plain card won every
    //    time on the particle alone, and the pattern card — the more specific of the
    //    two, and the one carrying the teaching — could never be reached. A hit here
    //    requires the preposition, so it is strictly the stronger evidence.
    // Not a capital inside the sentence: that is a noun, and *an der Grenze* is not
    // `grenzen an` *(2026-11-30)*.
    const pat = pos > 0 && tok[0] !== tok[0].toLowerCase() ? undefined : patIndex.get(lc);
    if (pat) {
      const clause = before.concat(after);
      const hit = pat.find((e) => {
        if (e.particle && !landed(slots, e.particle, e.word)) return false;
        if (!hasPrep(clause, e.prep)) return false;
        if (!e.refl) return true;
        // A reflexive pattern needs its pronoun, agreeing with the person of the
        // form that was matched. Where the person is unknown (Partizip II,
        // imperative) any reflexive pronoun will do — a participle in a clause
        // with the right preposition and *some* reflexive is evidence enough.
        const lower = clause.map((t) => t.toLowerCase());
        // As a participle the form carries no person, so any reflexive pronoun is
        // evidence — but only where an auxiliary makes that reading available.
        // Without the auxiliary guard, «Das Lied erinnert mich …» matched on the
        // participle branch and the transitive verb lost its own sentence.
        if (e.participle && lower.some((t) => AUX.has(t))) {
          return lower.some((t) => ALL_REFL.has(t));
        }
        const persons = e.persons ? [...e.persons] : [0, 1, 2, 3, 4, 5];
        const want = new Set(persons.flatMap((n) => REFL_PRONOUN[n] ?? []));
        return lower.some((t) => want.has(t));
      });
      if (hit) { if (out && hit.particle) out.particle = hit.particle; return hit.word; }
    }

    // 2. A separable verb, but only when the particle is genuinely present later in
    //    the clause. German puts it at the end ("Ich *rufe* dich später *an*"), so
    //    requiring it *after* the verb both matches the grammar and stops a
    //    preposition earlier in the sentence from being read as a particle.
    // A capital inside the sentence is a noun here too: *den Schrank ein* is not
    // `einschränken`, nor *eine Stelle … frei* `freistellen` *(2026-11-30)*.
    const sep = pos > 0 && tok[0] !== tok[0].toLowerCase() ? undefined : sepIndex.get(lc);
    if (sep) {
      // At the **end of the clause**, not merely later in it: *«Er geht mit dem
      // Hund spazieren»* has a `mit` after `geht` and no *mitgehen* — the
      // preposition opens a phrase, the particle closes the clause (2026-10-17).
      const hit = sep.find((e) => landed(slots, e.particle, e.word) && !barred(e));
      if (hit) { if (out) out.particle = hit.particle; return hit.word; }
    }

    const direct = index.get(lc);
    // 3. A token that is both a lemma of some other class and a finite verb form —
    //    *weiß* is the colour and it is `wissen`'s 1st/3rd singular.
    //
    //    German is verb-**second**, and that word "second" is load-bearing. A first
    //    version of this rule asked only whether the previous token was a subject
    //    pronoun, and it broke *"Hier ist es sicher"*: the pronoun is third, the
    //    adjective fourth, and `sicher` was handed to the verb `sichern`. Requiring
    //    the token to sit in second position with the pronoun first is the actual
    //    rule — "Ich weiß es nicht" qualifies, "Hier ist es sicher" does not.
    //
    //    Only fires when a verb reading already exists, so it cannot invent one.
    if (direct && !isVerbCard(direct) && pos === 1 && SUBJECT_PRONOUN.has(prev)) {
      const verb = verbIndex.get(lc);
      if (verb) return verb;
    }
    // 4. `die Rufe` (noun plural) and `ich rufe` (verb) collide. German capitalises
    //    nouns, so a *lowercase* token whose only claim in the primary index is a
    //    noun's plural is far likelier to be the verb. Sentence-initial words are
    //    capitalised regardless of class, which is why the test is on the token
    //    being lowercase rather than on it being capitalised.
    if (direct && pluralOnly.has(lc) && tok[0] === tok[0].toLowerCase()) {
      // …unless an inflected adjective stands before its noun, the tell rule 4c
      // uses *(2026-11-30)*: *die laute Musik* is `laut`, not *ich laute* — the
      // noun plural *Laute* had sent it here, and the verb won.
      const nounNext = !!next && next[0] !== next[0].toLowerCase();
      const adj = nounNext ? deinflectAdjective(lc) : null;
      if (adj) return adj;
      const verb = verbIndex.get(lc);
      if (verb) return verb;
    }
    // 4b. The mirror *(2026-10-16)*. A **capitalised** token that does not open its
    //    sentence is a noun — German has no other reason to capitalise it — so when
    //    a verb or adjective won the shared spelling and a noun has this as one of
    //    its own forms, the noun is the reading. *Man hat die Verdächtigen befragt*
    //    was resolving to the verb *verdächtigen*. Position 0 is excluded for the
    //    same reason rule 4 tests lowercase: sentence-initial capitals prove nothing.
    //
    //    One exception, measured over all 24,409 example sentences: a nominalised
    //    infinitive. *vom langen Sitzen*, *nach dem Spielen*, *beim Arbeiten* are the
    //    verbs, capitalised — not the plurals *Sitze*, *Spiele*, *Arbeiten* — and the
    //    tell is a singular article before them, which a plural cannot take. So a
    //    noun reached only through a *plural* form yields to the verb after a
    //    singular article. A noun whose headword *is* the token (*am Morgen*, *das
    //    Essen*) keeps it: that is the singular itself.
    if (direct && direct.pos !== 'noun' && pos > 0 && tok[0] !== tok[0].toLowerCase()) {
      // A noun's own headword counts too: *den Link* is `der Link` and not the
      // adjective `link` that won the spelling (2026-11-28).
      const noun = nounIndex.get(lc) ?? nounHead.get(lc)
        // …and a dative plural, *auf allen Wegen*, now that *wegen* is a preposition's.
        ?? (/[^n]en$/.test(lc) ? nounIndex.get(lc.slice(0, -1)) : undefined);
      if (noun) {
        const isHeadword = stripArticle(noun.term).trim().toLowerCase() === lc;
        // The *nearest* determiner decides (*den Kindern das Bremsen*: `das`, not
        // `den`). An adjective in `-es` directly before is a neuter singular too —
        // *Langes Sitzen*, *Ständiges Nachfragen* — but not `des`, the genitive
        // article, which *des Abends* needs to keep.
        let singular = false;
        const last = before[before.length - 1] ?? '';
        if (last.length > 3 && last.endsWith('es') && !PLURAL_CAPABLE.has(last)) singular = true;
        for (let k = before.length - 1; k >= Math.max(0, before.length - 3) && !singular; k--) {
          // A preposition closes the search *(2026-11-28)*: in *das Jahr in Zahlen*
          // the `das` is the article of *Jahr*, and *Zahlen* went to the verb.
          if (PREP_STOP.has(before[k])) break;
          if (PLURAL_CAPABLE.has(before[k])) break;
          if (SINGULAR_ARTICLE.has(before[k])) singular = true;
        }
        if (isHeadword || !singular) return noun;
      }
    }
    // 4b′. A capitalised adjective with no ending, after a determiner, is not the
    //    adjective *(2026-12-22)*: a nominalised one declines (*der Alte*, *das
    //    Neue*), so *das Elend*, *das Reich*, *ein hohes Gut* are nouns of their
    //    own, and with no card for them they read as nothing. A noun straight
    //    after makes it part of a name (*die Smart City*).
    if (direct && direct.pos === 'adjective' && pos > 0 && tok[0] !== tok[0].toLowerCase()
      && NAME_TITLE.has(prev) && !(next && !nextBound && next[0] !== next[0].toLowerCase())) return null;
    if (direct && direct.pos === 'adjective' && pos > 0 && tok[0] !== tok[0].toLowerCase()
      && LOAN_COLOUR.test(lc) && determinerGenders(before)?.genders.has('das') === false) return null;
    if (direct && direct.pos === 'adjective' && pos > 0 && tok[0] !== tok[0].toLowerCase()
      && lc === stripArticle(direct.term).toLowerCase() && !lc.endsWith('e') && !BARE_NOMINAL.test(lc)
      && !(next && !nextBound && next[0] !== next[0].toLowerCase())) {
      const isAdjective = (t: string) => index.get(t)?.pos === 'adjective' || !!deinflectAdjective(t);
      // *unsagbares Elend* needs no article; otherwise walk back over the
      // adjectives to a determiner (*ein hohes Gut*).
      const last = before[before.length - 1] ?? '';
      let k = before.length - 1;
      while (k >= 0 && k >= before.length - 3 && !DET_GENDER.has(before[k]) && isAdjective(before[k])) k--;
      if ((last.endsWith('es') && isAdjective(last)) || DET_GENDER.has(before[k] ?? '')) return null;
    }
    // 4c. And the lowercase half *(2026-10-16)*: a lowercase token is never a noun.
    //    Adjectival nouns index their own stem — *der/die Jugendliche* owns
    //    `jugendliche` — so *jugendliche Täter* and *eine verdächtige Person* were
    //    handed to the noun. Where an adjective reading exists, it wins.
    //
    //    And a verb reading wins too: *er macht*, *sie sucht*, *kann nicht schaden*
    //    were *die Macht*, *die Sucht*, *der Schaden*. Where the spelling is both a
    //    verb and an inflected adjective (*reifen* — `reif` + -en; *bekannte*), the
    //    next word decides: an inflected adjective stands before its noun, so *die
    //    reifen Bananen* is the adjective and *die Bananen reifen nach* the verb.
    //    A separable particle (*viel los*, *nehmen teil*) is neither, and keeps the
    //    reading it had.
    if (direct && direct.pos === 'noun' && tok[0] !== tok[0].toUpperCase()) {
      const adj = adjIndex.get(lc) ?? deinflectAdjective(lc);
      const verb = particles.has(lc) ? undefined : verbIndex.get(lc);
      const nounNext = !!next && next[0] !== next[0].toLowerCase();
      if (adj && (!verb || nounNext)) return adj;
      if (verb) return verb;
      // Nor only an adjective or a verb *(2026-11-28)*: an adverb, particle or
      // preposition spelled like a noun. *Ich war gerade beim Arzt* is the adverb,
      // not *die Gerade*; *Was ist los?* is not *das Los*; *dank seiner Hilfe* is
      // not *der Dank*.
      const plain = plainHead.get(lc);
      if (plain) return plain;
    }
    // 4d. The sentence-initial half of 4c *(2026-10-16)*. Position 0 is capitalised
    //    whatever the class, so *Moderne Geräte*, *Leere Flaschen*, *Schwangere
    //    Frauen* opened on the quality nouns *die Moderne*, *die Leere*, *die
    //    Schwangere*. An inflected adjective stands before its noun, so a capital
    //    next is the tell — the same one 4c uses — and a noun opening a sentence is
    //    almost never followed directly by another.
    //    A verb card that shares the spelling stands the same way: *Kühle Getränke*
    //    is `kühl`, not `kühlen` (2026-12-22). The polite *Sie* is no noun.
    if (direct && (direct.pos === 'noun' || isVerbCard(direct)) && pos === 0 && next
      && next[0] !== next[0].toLowerCase() && !/^(Sie|Ihnen|Ihr\p{L}*)$/u.test(next)) {
      const adj = adjIndex.get(lc) ?? deinflectAdjective(lc);
      if (adj) return adj;
    }
    // 4e. The imperative that opens a sentence *(2026-11-10)*. *Klick bitte auf den
    //    Link*, *Halte dich an die Regeln* went to *der Klick* and *der Halt* the
    //    moment those cards shipped: position 0 is capitalised whatever the class.
    //    The tell is what follows — a softener or an object pronoun directly after
    //    the first word is an imperative's company, not a noun's.
    if (direct && direct.pos === 'noun' && pos === 0 && next && IMPERATIVE_COMPANY.has(next)) {
      const verb = verbIndex.get(lc);
      if (verb) return verb;
    }
    //    An object says it as plainly: *Leere den Eimer!*. A noun never has *den*
    //    directly after it at a sentence's start, and *die* or *das* only behind a
    //    comma. An adjective needs the softener (*Leer mal den Eimer*), because
    //    *Sicher das Beste* opens on one *(2026-12-25)*.
    if (direct && pos === 0 && next && !nextBound && ((direct.pos === 'noun' && OBJECT_DETERMINER.has(next))
      || (direct.pos === 'adjective' && (next === 'mal' || next === 'bitte')))) {
      const verb = verbIndex.get(lc);
      if (verb) return verb;
    }
    // 4f. The attributive slot *(2026-11-30)*. Between a determiner or a preposition
    //    and a noun stands an adjective, never a finite verb. So where a verb card
    //    owns a spelling that is also an inflected adjective, *bei dem lauten
    //    Konzert* is `laut` and *an heißen Tagen* is `heiß`, not `lauten` and
    //    `heißen`. Rule 4c makes this call where a noun won the spelling; this is
    //    the verb's half. *zu* is left out: *zu* + infinitive is the verb's own slot.
    //    A finite verb before it opens the same slot when no article does: *Das
    //    Publikum spendet lauten Beifall*, *Er trinkt heißen Tee*. A pronoun does
    //    not: *Sie heißen Anna* is the verb. Nor is the polite *Sie* a noun
    //    (*Bitte schicken Sie …*).
    if (direct && isVerbCard(direct) && tok[0] === tok[0].toLowerCase()
      && next && next[0] !== next[0].toLowerCase() && !/^(Sie|Ihnen|Ihr\p{L}*)$/u.test(next)
      && (ATTRIBUTIVE_LEFT.has(prev) || (verbIndex.has(prev) && !SUBJECT_PRONOUN.has(prev)))) {
      const adj = deinflectAdjective(lc);
      if (adj) return adj;
    }
    // 4g. The Perfekt's participle *(2026-11-30)*. A participle that is also an
    //    adjective card (*bewährt*, *verletzt*, *überzeugt*) is the verb where it
    //    closes a clause with *haben* in it: *«hat sich über Jahre bewährt»*, *«Das
    //    hat mich überzeugt»*. After *sein* the adjective stays, as it usually is
    //    (*Die Stelle ist besetzt*, *Ich bin überzeugt*), and a participle that does
    //    not close the clause stays too (*hat bekannt gegeben*).
    if (perfekt && direct && direct.pos === 'adjective' && tok[0] === tok[0].toLowerCase()) {
      const verb = verbIndex.get(lc);
      if (verb) return verb;
    }
    // 4h. The possessive *(2026-11-30)*. *meine* and *meinen* are spellings of the
    //    verb too, and first-wins gave them to `meinen`: *Meine Mutter kocht* and
    //    *besucht meinen Bruder* were "to mean". A determiner stands before its noun
    //    phrase, so a capital next, or an inflected adjective next (*meinen alten
    //    Freund*), is the possessive. A subject pronoun beside it is the verb
    //    (*ich meine*, *meinen Sie*, *Ich meine Berlin*), unless the pronoun is the
    //    subject of another verb: one before it (*Heute besuche ich meine Oma*), or
    //    one at the end of the clause a subordinator opens (*dass ich meine Arbeit
    //    interessant finde*). A comma after it ends the clause, so the next word is
    //    not its noun: *Kritiker meinen, dass …*, *Andere meinen, Leerverkäufe …*.
    //    `meiner`, `meinem`, `meines` are mein's alone already.
    if ((lc === 'meine' || lc === 'meinen') && direct && isVerbCard(direct)) {
      const subject = lc === 'meine' ? ['ich'] : ['wir', 'sie'];
      const n = next.toLowerCase();
      const nounNext = next !== '' && !nextBound && next[0] !== n[0] && !/^(Sie|Ihnen|Ihr\p{L}*)$/u.test(next);
      const adjNext = next !== '' && !nextBound && next[0] === n[0] && /(?:e|en|em|er|es)$/.test(n)
        && (!!deinflectAdjective(n) || index.get(n)?.pos === 'adjective');
      const b2 = before.length >= 2 ? before[before.length - 2] : '';
      const elsewhere = b2 !== '' && (verbIndex.has(b2) || AUX.has(b2) || SUBORDINATOR.has(b2));
      const subjectHere = (subject.includes(prev) && !elsewhere) || subject.includes(n);
      const own = index.get('mein');
      if (own && !subjectHere && (nounNext || adjNext)) return own;
    }
    // 4i. Two nouns spelled alike, told apart by gender *(2026-12-01)*. First-wins
    //    gave every *Schild* to *das Schild* (sign), though *seinen Schild* can only
    //    be *der Schild* (shield). The nearest determiner decides where its case
    //    leaves one of the two; where it leaves both (*dem Schild*, *ein Schild*),
    //    first-wins stands. A twin whose plural is spelled like the headword (*die
    //    Leiter*, ladder or leaders) is not decided by a determiner a plural can take.
    if (direct && direct.pos === 'noun' && tok[0] !== tok[0].toLowerCase()) {
      const twins = nounTwins.get(lc);
      const d = twins ? determinerGenders(before) : null;
      if (twins && d) {
        const pluralToo = twins.some((t) => pluralForms(t.term, t.plural).some((p) => p.toLowerCase() === lc));
        const one = twins.filter((t) => d.genders.has(t.gender!));
        if (one.length === 1 && !(pluralToo && PLURAL_CAPABLE.has(d.det))) return one[0];
        // *der* leaves two, except where it opens the sentence: *Der Leiter spricht*
        // is the subject, and a feminine there would be a dative put first (2026-12-25).
        const he = twins.filter((t) => t.gender === 'der');
        if (d.det === 'der' && before[0] === 'der' && he.length === 1) return he[0];
      }
      //  The same question where the claim is a plural: *Reisen* went to *die
      //  Reise* even in *das Reisen* and *beim Reisen*, which are singular and so
      //  are the noun spelled that way (2026-12-25). With no such noun it is the verb
      //  used as one: *vorm Fliegen* is not *die Fliege*.
      const spelled = twins ? undefined : nounHead.get(lc) ?? (verbHeads.has(lc) ? verbIndex.get(lc) : undefined);
      if (spelled && spelled !== direct && stripArticle(direct.term).toLowerCase() !== lc) {
        const s = determinerGenders(before);
        if (s && !PLURAL_CAPABLE.has(s.det) && !s.det.endsWith('en') && s.genders.has(spelled.gender ?? 'das')) return spelled;
      }
    }
    if (direct) return direct;
    // 5. A verb form that lost the first-wins race to an unrelated lemma.
    const verb = verbIndex.get(lc);
    if (verb) return verb;
    // Dative plural adds -n (Wählern → Wähler). Accept only a noun match — and
    // not for a lowercase token an adjective can claim: *einer armen Familie* is
    // `arm`, not the dative plural of *der Arm* (rule 4c's principle, reached here
    // because *armen* is no form the index holds directly).
    if (lc.length >= 5 && lc.endsWith('n')
      && !(tok[0] === tok[0].toLowerCase() && tok[0] !== tok[0].toUpperCase() && deinflectAdjective(lc))) {
      const w = index.get(lc.slice(0, -1));
      if (w && w.pos === 'noun') return w;
    }
    // Adjective de-inflection (strip an ending, match an adjective lemma; umlaut fallback).
    //
    // The `stem + 'e'` fallback exists because a handful of adjective cards are
    // stored in their *weak* form rather than their stem — `letzte`, not `letzt`.
    // That is the right thing to print on a card (nobody writes "letzt"), and it
    // meant `letzten`, `letztes` and `letzter` all resolved to nothing while
    // `letzte` resolved fine. Only consulted after the bare stem misses, so it
    // cannot take a word away from an adjective stored the ordinary way.
    const adj = deinflectAdjective(lc);
    if (adj) return adj;
    // Genitive singular, and the adverbial -s that looks exactly like it.
    //
    // `des Kurses`, `des Vaters`, `des Hauses`, `des Romans` — and `montags`,
    // `samstags`, `abends`, `nachmittags`, which are the same suffix doing a
    // different job and are extremely common in listening texts. Both fall out of
    // one rule. Restricted to a noun result for the same reason the dative-plural
    // rule above is: `liest` and `heißt` must not be stripped into nouns.
    //
    // **Deliberately after the adjective block, and gated on capitalisation.**
    // Adjective endings and the genitive are spelled identically: `festes` is the
    // adjective `fest` in "ein festes Programm", and an ungated rule handed it to
    // the noun `das Fest`. Ordering alone did not fix that, because the corpus has
    // no `fest` adjective card for the earlier rule to find — so the wrong answer
    // survived, which is the failure mode this file already warns about for verb
    // homographs: a miss is visible, a wrong lemma is not.
    //
    // German capitalises nouns, so `Kurses`/`Vaters`/`Hauses` are capitalised and
    // an inflected adjective is not. That is the actual distinguishing signal, and
    // rule 3 above already leans on it. Sentence-initial words are capitalised
    // regardless, which costs an occasional miss and never causes a wrong claim.
    const capitalised = tok[0] === tok[0].toUpperCase() && tok[0] !== tok[0].toLowerCase();
    if (capitalised && lc.length >= 5 && lc.endsWith('s')) {
      const w = index.get(lc.slice(0, -1)) ?? (lc.endsWith('es') ? index.get(lc.slice(0, -2)) : undefined);
      if (w && w.pos === 'noun') return w;
    }
    // The adverbial -s is the same suffix doing a different job — `montags`,
    // `samstags`, `abends`, `nachmittags` — and it is lowercase, so it needs its
    // own door. Scoped to time nouns because that is the only place the pattern is
    // productive; a general lowercase -s rule is what let `festes` through.
    if (!capitalised && lc.length >= 5 && lc.endsWith('s')) {
      const w = index.get(lc.slice(0, -1));
      if (w && w.pos === 'noun' && TIME_NOUNS.has(stripArticle(w.term).toLowerCase())) return w;
    }
    // Dative -e, the form that survives in fixed phrases: "zu Hause", "im Jahre".
    if (capitalised && lc.length >= 5 && lc.endsWith('e')) {
      const w = index.get(lc.slice(0, -1));
      if (w && w.pos === 'noun') return w;
    }

    // Compounds, last of all.
    //
    // German builds nouns by concatenation and the set is genuinely infinite —
    // *Deutschkurs*, *Gruppenticket*, *Besprechungsraum*, *Fahrradanhänger*. No
    // corpus can list them, and listing them would be the wrong answer anyway: a
    // learner who knows *Deutsch* and *Kurs* can read *Deutschkurs*, and teaching
    // it as a separate item spends a review on something they already have.
    //
    // So a compound resolves to its **head** — the last element, which carries the
    // gender and the core meaning — but only when every element is itself known.
    // That constraint is what keeps this honest: an unknown stem plus a known head
    // stays unresolved, because *Bohrmaschine* is not readable from *Maschine*.
    //
    // Runs last so it can never outrank a real lemma, and is capped at two splits
    // because three-element compounds that are not already covered are rare enough
    // to be worth leaving visible.
    //
    // Partizip I first, declined as an adjective: *steigende Preise*, *im folgenden
    // Jahr*, *die führenden Institute* — the infinitive plus *-d* plus an ending,
    // and news prose is full of it. Before this existed the compound rule below
    // claimed these as nouns: *führenden* was `führ` + *das Ende* (2026-09-24,
    // found by diffing the matcher on 25 Tagesschau articles). Resolved only to a
    // verb card.
    const p1 = /^(\p{L}{2,}?(?:en|ern|eln))d(?:e|en|em|er|es)?$/u.exec(lc);
    if (p1) {
      const v = verbIndex.get(p1[1]) ?? index.get(p1[1]);
      if (v && isVerbCard(v)) return v;
    }
    // And a noun compound is a noun, which German always capitalises — so a
    // lowercase token is never one. Ungated, *zugreifen* split into *Zug* +
    // *Reifen* and *zugrunde* into *zu* + *Runde*.
    const compound = capitalised ? splitCompound(lc, 0) : null;
    if (compound) { if (out) out.viaCompound = true; return compound; }
    // The infinitive of a verb Lexi teaches only with its preposition — a word
    // list's `teilnehmen`, a modal's *möchte teilnehmen*. Rule 1 wants the
    // preposition, and with no plain card the token read as a missing word.
    const governed = patLemma.get(lc);
    if (governed) return governed;
    // Swiss orthography has no ß — *gross*, *Strasse*, *schliesslich* — and SRF,
    // one of the few broadcasters whose articles a browser may fetch directly,
    // writes it that way. Reached only after every ordinary route has missed, so it
    // cannot take a real *ss* word (*Wasser*, *müssen*) away from itself.
    if (lc.includes('ss')) {
      for (const alt of [tok.replace(/ss/g, 'ß'), tok.replace('ss', 'ß'), tok.replace(/ss(?!.*ss)/, 'ß')]) {
        if (alt === tok) continue;
        const hit = matchWord(alt, after, prev, pos, before, out, next, slots, perfekt, nextBound, barred);
        if (hit) return hit;
      }
    }
    return null;
  };

  /** Linking elements German inserts between compound elements. */
  const FUGEN = ['s', 'es', 'n', 'en', 'er', 'e', ''];
  const MIN_ELEMENT = 4;
  /** Three-letter nouns that head (or open) compounds constantly — *Wahltag*,
   *  *Katzenart*, *Stadtrat*, *Finanzamt*, *Wohnungsbau*, *Radweg*. The four-letter
   *  floor exists because short strings match by accident, so this is a list of
   *  nouns, not a lower floor: `man` and `ort` in *Altman* or *Sport* must still
   *  not split. Each is used only when the corpus has it. It also fixes a wrong
   *  answer: *Bundesamt* used to split as *Bundes* + *Samt*. */
  const SHORT_ELEMENTS = new Set(['tag', 'art', 'rat', 'amt', 'bau', 'weg', 'zug', 'rad', 'bad', 'see',
    'arm', 'bus', 'eis', 'uhr', 'hof', 'typ', 'zoo', 'gas', 'tor']);
  const elementOk = (x: string) => x.length >= MIN_ELEMENT || SHORT_ELEMENTS.has(x);

  /** Nouns whose plural ends in -er, by singular. */
  const erPlural = new Set(corpus
    .filter((w) => w.pos === 'noun' && pluralForms(w.term, w.plural).some((p) => /er$/.test(p)))
    .map((w) => stripArticle(w.term).toLowerCase()));

  /** Resolve `lc` as a compound whose every element is known. Returns the head. */
  function splitCompound(lc: string, depth: number): Word | null {
    if (depth > 1 || lc.length < 6) return null;
    if (depth === 0 && (PLACE_NAMES.has(lc) || PLACE_NAMES.has(lc.replace(/s$/, '')))) return null;
    // Shortest known head first — German puts the head last, and *Bundes|amt* is
    // right where *Bunde|samt* is not. But where the word before the short head is
    // no noun card (*Jagdflug*), a longer head after one that is beats it
    // *(2026-12-22)*: *Jagd|flugzeug* is a plane,
    // not *Jagdflug|zeug*, and *Grund|nahrungsmittel* is food. Only a head that
    // reaches into the shorter split's first word counts, so a linking letter is
    // never read as the head's own (*Versuchs|tier*, not *Versuch|stier*).
    let first: { head: Word; stemLength: number } | null = null;
    for (let cut = lc.length - 3; cut >= 3; cut--) {
      const tail = lc.slice(cut);
      if (!elementOk(tail)) continue;
      const head = index.get(tail);
      // Only a noun head, and only a noun compound. Verb and adjective compounds
      // change meaning far more freely (`umfahren` is two opposite verbs).
      if (!head || head.pos !== 'noun') continue;
      const front = lc.slice(0, cut);
      for (const fuge of FUGEN) {
        if (fuge && !front.endsWith(fuge)) continue;
        const stem = fuge ? front.slice(0, -fuge.length) : front;
        if (!elementOk(stem)) continue;
        // A word ending in a full vowel joins bare *(2026-11-30)*: *Radiosender*,
        // *Autobahn*, *Kinokarte*. It takes no linking -s, and its -s plural never
        // fronts a compound, so *Radios|endung* is a wrong cut and the scan goes on to
        // *Radio|sendung*. A schwa does take the -s (*Liebe|s|brief*), so only
        // a, i, o, u and y close the door.
        if ((fuge === 's' || fuge === 'es') && /[aiouy]$/.test(stem)) continue;
        // The linking -er is a plural ending: *Kind|er|zimmer*. After a stem with no
        // such plural, where `er` also opens a longer noun, it belongs to that
        // noun: *Schaden|ersatz* headed *der Satz*, past *der Ersatz* (2026-12-22).
        if (fuge === 'er' && !erPlural.has(stem) && index.get(`er${tail}`)?.pos === 'noun') continue;
        // The same for a linking -s after a feminine noun that takes none.
        if (fuge === 's' && nounHead.get(stem)?.gender === 'die' && !FEMININE_S.test(stem)
          && index.get(`s${tail}`)?.pos === 'noun') continue;
        if (!fuge && pluralOnly.has(stem) && /[aiouy]s$/.test(stem)) continue;
        if (first) {
          if (cut < first.stemLength && (nounHead.has(stem) || adjIndex.has(stem))) return head;
        } else if (index.get(stem) || adjIndex.get(stem) || splitCompound(stem, depth + 1)) {
          // A first word that is a card of its own settles it: *Wandel|stern*.
          if (depth > 0 || nounHead.has(stem)) return head;
          first = { head, stemLength: stem.length };
          break;
        }
      }
    }
    return first?.head ?? null;
  }

  /** Is `lc` also spelled like a word that is no verb: *gleich*, *besser*, *leere*?
   *  A noun does not count, because a lowercase token is never one. */
  const alsoNoVerb = (lc: string): boolean => {
    const head = plainHead.get(lc) ?? index.get(lc);
    return (!!head && head.pos !== 'noun' && !isVerbCard(head)) || !!deinflectAdjective(lc);
  };
  const annotate = (raw: string): Segment[] => {
    const text = cleanPaste(raw);
    // Two passes, because a separable verb cannot be resolved from its own token:
    // "rufe" is only *anrufen* if an "an" follows it. Tokenise first, then match
    // each token knowing what comes after it in the same sentence.
    const toks: { text: string; start: number }[] = [];
    WORD_RE.lastIndex = 0;
    for (let m = WORD_RE.exec(text); m; m = WORD_RE.exec(text)) toks.push({ text: m[0], start: m.index });
    const n = toks.length;
    const gapBefore = (j: number) => text.slice(toks[j - 1].start + toks[j - 1].text.length, toks[j].start);
    // Sentence and clause boundaries, worked out **once** (2026-11-20). They used
    // to be found by walking from every token to the next `[.!?;]`, so a text
    // without one (a word list, one lemma a line) was a single sentence that
    // every token walked end to end: 3.3 s for 40 KB, and the shelf re-ran it on
    // every tap. Worse, `denken / Katze / an` read as *denken an*.
    //
    // A line break ends a sentence when the line it ends is short (three words
    // or fewer): that is a list row or a heading. A long line that wraps is
    // prose, and *Ich rufe dich morgen / an.* must still find its particle.
    const lineWords: number[] = new Array(n).fill(0); // words on the line token j sits on, so far
    const sentB: boolean[] = new Array(n).fill(false);  // a sentence starts at token j
    const clauseB: boolean[] = new Array(n).fill(false);
    /** A colon before token j: what follows it is a sentence of its own for the
     *  rules that count position (*«Zum hundertsten Mal: Mach die Tür zu!»*). */
    const colonB: boolean[] = new Array(n).fill(false);
    for (let j = 1; j < n; j++) {
      // Punctuation *inside a number* is not a boundary: *um 10:30 Uhr*, *9.15 Uhr*,
      // *11,40 Euro*. Read as one, the colon closed the clause after *um*, and
      // «Er kommt um 10:30 Uhr in Berlin an» became *umkommen*, to die (2026-11-28).
      const gap = gapBefore(j).replace(/(\d)[.:,](?=\d)/g, '$1');
      const newline = /\n/.test(gap);
      const run = lineWords[j - 1] + 1;                 // words on the line that this gap ends
      sentB[j] = /[.!?;]/.test(gap) || (newline && run <= 3);
      clauseB[j] = sentB[j] || /[,.!?;:–—]/.test(gap);
      colonB[j] = /:/.test(gap);
      lineWords[j] = newline ? 0 : run;
    }
    const sEnd: number[] = new Array(n).fill(n);
    const cEnd: number[] = new Array(n).fill(n);
    for (let i = n - 2; i >= 0; i--) {
      sEnd[i] = sentB[i + 1] ? i + 1 : sEnd[i + 1];
      cEnd[i] = clauseB[i + 1] ? i + 1 : cEnd[i + 1];
    }
    const sStart: number[] = new Array(n).fill(0);
    for (let i = 1; i < n; i++) sStart[i] = sentB[i] ? i : sStart[i - 1];
    const cStart: number[] = new Array(n).fill(0);
    for (let i = 1; i < n; i++) cStart[i] = clauseB[i] ? i : cStart[i - 1];
    const lower = toks.map((t) => t.text.toLowerCase());
    /** The token closes its clause, or comes before a conjunction that joins two. */
    const closes = (j: number, ce: number) => j === ce - 1 || (j + 1 < ce && CLAUSE_JOIN.has(lower[j + 1]));
    // A run-on with no boundary at all (a pasted list with no line breaks)
    // still must not cost the square of its length. No separable particle or
    // governed preposition sits forty words from its verb.
    const REACH = 40;
    // Sentence boundaries bound the particle search: a particle in the next
    // sentence has nothing to do with this verb.
    const sentenceEnd = (i: number) => Math.min(sEnd[i], i + 1 + REACH);
    /** Mirror of `sentenceEnd`, walking back — bounds the governed-preposition
     *  search so a preposition in the previous sentence cannot be claimed. */
    const sentenceStart = (i: number) => Math.max(sStart[i], i - REACH);

    const out: Segment[] = [];
    let last = 0;
    let posInSentence = 0;
    /** Particles a separable verb earlier in the clause has claimed, by token. */
    const claimed = new Map<number, Word>();
    /** Verbs a two-word phrase card has claimed, by token (see `pairsByCompanion`):
     *  the verb is the reading, and the word it pairs with is its particle. */
    const heads = new Map<number, Word>();
    for (let j = 0; j < n; j++) {
      const list = pairsByCompanion.get(toks[j].text);
      if (!list || claimed.has(j) || heads.has(j)) continue;
      const ce = Math.min(cEnd[j], j + 1 + REACH);
      for (const e of list) {
        // Right after it: *recht haben*, *dass du recht hast*, *ist krachend
        // gescheitert*, where the pair closes the clause or one verb follows it.
        if (j + 1 < ce && e.forms.has(lower[j + 1]) && !heads.has(j + 1)
          && (closes(j + 1, ce) || (j + 2 < ce && closes(j + 2, ce)))) {
          claimed.set(j, e.word); heads.set(j + 1, e.word); break;
        }
        // Closing a clause whose finite verb is the card's: *Du hast recht*.
        if (closes(j, ce)) {
          let k = -1;
          for (let t = cStart[j]; t < j; t++) if (e.finite.has(lower[t]) && !heads.has(t)) { k = t; break; }
          if (k >= 0) { claimed.set(j, e.word); heads.set(k, e.word); break; }
        }
      }
    }
    for (let i = 0; i < toks.length; i++) {
      const { text: tok, start } = toks[i];
      if (start > last) out.push({ text: text.slice(last, start), word: null, isWord: false });
      const after = toks.slice(i + 1, sentenceEnd(i)).map((t) => t.text.toLowerCase());
      const prev = i > 0 ? toks[i - 1].text.toLowerCase() : '';
      // Tokens before this one, back to the last sentence boundary. A separable
      // particle only ever lands *after* its verb, but a governed preposition does
      // not: German puts the prepositional object in front of the closing bracket,
      // so *«hat sich in sie verliebt»* and *«mit Geld umgehen»* carry it before the
      // verb form. Looking only forward missed every Perfekt and every modal.
      const before = toks.slice(sentenceStart(i), i).map((t) => t.text.toLowerCase());
      const prov: { viaCompound: boolean; particle?: string } = { viaCompound: false };
      const next = i + 1 < sentenceEnd(i) ? toks[i + 1].text : '';
      const ce = Math.min(cEnd[i], i + 1 + REACH);
      const inCircumposition = (j: number): boolean => {
        const set = CIRCUMPOSITION[lower[j]];
        if (!set || j - 2 < cStart[i] || !set.has(lower[j - 1])) return false;
        return lower[j - 2] === 'von' || (lower[j - 2] === 'zu' && j - 3 >= cStart[i] && lower[j - 3] === 'von');
      };
      /** *von*, or *von zu*, directly before the phrase that `aus` closes. */
      const afterVon = (j: number): boolean => j - 2 >= cStart[i]
        && (lower[j - 2] === 'von' || lower[j - 2] === 'vom' || (j - 3 >= cStart[i] && lower[j - 3] === 'von' && lower[j - 2] === 'zu'));
      const slots = new Set<string>();
      for (let j = i + 1; j < ce; j++) {
        if (j !== ce - 1 && !CLAUSE_JOIN.has(toks[j + 1].text.toLowerCase())) continue;
        if (inCircumposition(j)) continue;
        const t = toks[j].text;
        slots.add(t[0] !== t[0].toLowerCase() ? CAP + t.toLowerCase() : t.toLowerCase());
      }
      // A particle has one verb. Where another word in the clause can take it and
      // can only be a verb, an adverb or adjective spelled like a stem leaves it
      // to that word: *fängt gleich an* is `anfangen`, and *gleich* is no form of
      // `angleichen` (2026-12-22). The other word must take the same particle, so
      // *komm, halt dich fest* keeps `festhalten` beside *komm*. The search stops
      // at a conjunction, whose other side has a verb of its own.
      const takenElsewhere = (particle: string): boolean => {
        for (const step of [-1, 1]) {
          for (let k = i + step; k >= cStart[i] && k < Math.min(cEnd[i], i + 1 + REACH); k += step) {
            if (COORDINATOR.has(lower[k])) break;
            if (k !== sStart[k] && toks[k].text[0] !== lower[k][0]) continue;
            if (!alsoNoVerb(lower[k]) && sepIndex.get(lower[k])?.some((e) => e.particle === particle)) return true;
          }
        }
        return false;
      };
      const barred = (e: SepEntry): boolean => {
        // *gutmachen* is to make amends, and apart it is *wieder gut*; *mach's
        // gut* and *macht die Soße richtig gut* are `machen` and `gut`.
        const clause = lower.slice(cStart[i], Math.min(cEnd[i], i + 1 + REACH));
        if (e.word.term === 'gutmachen' && !clause.includes('wieder')) return true;
        const last = Math.min(cEnd[i], i + 1 + REACH) - 1;
        if (NO_VON.has(e.word.term) && lower[last] === e.particle && afterVon(last)) return true;
        return alsoNoVerb(lower[i]) && takenElsewhere(e.particle);
      };
      const own = claimed.get(i);
      const head = heads.get(i);
      const perfekt = (closes(i, ce) && lower.slice(cStart[i], i).some((t) => HABEN.has(t)))
        || (i + 1 < ce && HABEN.has(lower[i + 1]) && closes(i + 1, ce));
      const w = head ?? own ?? (tok.length >= 2 ? matchWord(tok, after, prev, posInSentence, before, prov, next, slots, perfekt, i + 1 < toks.length && clauseB[i + 1], barred) : null);
      // The particle the verb was matched on is the verb's too: the slot it landed
      // in, the first one that spells it.
      if (w && prov.particle) {
        for (let j = i + 1; j < ce; j++) {
          if (toks[j].text.toLowerCase() === prov.particle && (j === ce - 1 || CLAUSE_JOIN.has(toks[j + 1].text.toLowerCase()))) { claimed.set(j, w); break; }
        }
      }
      out.push(own && !head ? { text: tok, word: own, isWord: true, particle: true } : { text: tok, word: w, isWord: true, viaCompound: prov.viaCompound });
      last = start + tok.length;
      // Reset at a sentence boundary so "second position" means second in *this*
      // clause, not the paragraph.
      posInSentence = i + 1 < n && (sentB[i + 1] || colonB[i + 1]) ? 0 : posInSentence + 1;
    }
    if (last < text.length) out.push({ text: text.slice(last), word: null, isWord: false });
    return out;
  };

  return { annotate, isNeutralWord, isLikelyEntity };
}

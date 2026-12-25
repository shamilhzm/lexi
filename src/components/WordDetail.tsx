// The word, in full — what the ⓘ on a feed card opens.
//
// The feed shows a word, its pronunciation and one line of meaning, and nothing
// else, because a feed that shows everything is a page you scroll rather than a
// word you meet. Everything the corpus knows lives one tap behind it, here.
//
// This is the old flip card's *back face*, extracted. It was the best surface in
// the app and it was reachable only by turning over a card you were being tested
// on; now it is reachable from any word, at any time, without being graded on it.
//
// A sheet rather than a route: you came from a specific word in a specific scroll
// position, and closing this has to put you back exactly there. A route would
// rebuild the feed.
import { useEffect, useState } from 'react';
import { Bookmark, GraduationCap } from 'lucide-react';
import Layer from './Layer.tsx';
import { loadDetailFor, detailLoadedFor } from '../data/detail.ts';
import { valencyOf, valencyLabel } from '../lib/valency.ts';
import { FOCUS } from '../lib/focus.ts';
import { familyOf } from '../lib/family.ts';
import { showsGermanDefs } from '../views/Review.tsx';
import { placementLevel, isSaved, toggleSaved } from '../store.ts';
import { haptic } from '../lib/ui.ts';
import { WORDS } from '../data/index.ts';
import { GenderTerm, RevealBlock, ExampleList, TermList, FalseFriendNote, TransferNote, CardSource } from './Reveal.tsx';
import Hear from './Hear.tsx';
import Heft from './Heft.tsx';
import Kicker from './ui/Kicker.tsx';
import ReportFlag from './ReportFlag.tsx';
import type { Word } from '../types.ts';

export default function WordDetail({ word, onClose, onPractise, beside }: {
  word: Word; onClose: () => void;
  /** The word is still on screen behind it (the feed): see `Layer`'s `beside`. */
  beside?: boolean;
  /** Set where the entry was reached without passing the word's own actions —
   *  search. The feed opens this sheet from a slot that already carries *save*
   *  and *practise*, so there it stays what it was: the entry and nothing else.
   *  From search it was a dead end: Lexi said it teaches the word and offered no
   *  way to be taught it (2026-11-13). */
  onPractise?: () => void;
}) {
  // **The entry sits to the *left* of the word on the strip.** You reach it by
  // dragging right, and you leave it by dragging left — see `Layer`. Escape,
  // focus and the × all come from there too, so this file is now only the entry
  // itself, which is all it should ever have been.
  return (
    <Layer side="left" label={`${word.term}, full entry`} onClose={onClose} arrowBack beside={beside}>
      <WordEntry word={word} onPractise={onPractise} />
    </Layer>
  );
}

/** The entry itself, for a page that shows it in place rather than as a sheet:
 *  the word map laid flat (`Wortkarte`, 2026-12-11). Key it by the word, so the
 *  bookmark's state is the word's own. */
export function WordEntry({ word, onPractise, stack = false }: {
  word: Word; onPractise?: () => void;
  /** The article above the noun (`GenderTerm`'s `stack`): for a column narrower
   *  than the sheet, where *die* beside a long compound broke the compound. */
  stack?: boolean;
}) {
  const [saved, setSaved] = useState(() => isSaved(word.id));
  // Search reaches every level, and detail ships one file per level — so the sheet
  // asks for the one this word is in. On the feed's ⓘ it is already there and this
  // costs nothing; from a C1 lookup by an A1 learner it is the only thing that puts
  // examples on the page. The re-render comes from `notifyLexiconChanged`, the same
  // way it did when detail was one file.
  useEffect(() => { void loadDetailFor([word]); }, [word]);
  const family = familyOf(word, WORDS);
  const valency = valencyOf(word);
  const germanDefs = showsGermanDefs(placementLevel());

  return (
    <div className="pb-16">

      {/* The headword at display size, exactly as the feed showed it — same
          face, same gender ink — so the sheet reads as the same object opened
          rather than as a different page about it. */}
      <div className="text-center">
        {/* The word's Heftskizze, where it has one (docs/PICTOGRAMS.md, Part II). The
            caption says what made it: a reader who stops here may wonder. 180px, and
            down to 120 on a short screen, so the entry's actions stay above the tab
            bar: on an iPhone SE in Safari (549px tall) the full size hid them. */}
        <Heft id={word.id} width="clamp(120px, calc((100dvh - 444px) * 1.2), 180px)" px={180} className="mb-2" caption="AI-drawn" />
        <GenderTerm term={word.term} gender={word.gender} swash fit stack={stack}
          className="headword hw-entry font-bold leading-tight" />
        {(word.ipa || !detailLoadedFor(word.level)) && (
          <p className="mt-3 flex items-center justify-center">
            <Hear id={word.id} term={word.term} ipa={word.ipa} pending />
          </p>
        )}
        <p className="mt-3.5 text-lg leading-snug">
          {!(word.pos === "noun" && word.gender) && <span className="text-dim">({word.pos}) </span>}{word.en}
        </p>
        <Kicker className="block mt-2">{word.level} · {word.field}</Kicker>

        {/* The feed's own two marks, for the same two acts: the bookmark is the
            instruction (*teach me this*), the cap is *test me on it now*. */}
        {onPractise && (
          <>
            <div className="mt-3 flex items-center justify-center gap-8">
              <button aria-pressed={saved}
                onClick={() => { setSaved(toggleSaved(word.id)); haptic('grade'); }}
                className={`tap-44 grid place-items-center w-[44px] h-[44px] rounded-full transition active:scale-90 ${saved ? 'text-accent' : 'text-txt hover:text-accent'}`}>
                <Bookmark size={24} strokeWidth={1.6} className={saved ? 'fill-current' : ''} />
                <span className="sr-only">{saved ? <>Stop learning <span lang="de" translate="no">{word.term}</span></>
                  : <>Learn <span lang="de" translate="no">{word.term}</span> in my next session</>}</span>
              </button>
              <button onClick={onPractise}
                className="tap-44 grid place-items-center w-[44px] h-[44px] rounded-full transition active:scale-90 text-txt hover:text-accent">
                <GraduationCap size={24} strokeWidth={1.6} />
                <span className="sr-only">Practise <span lang="de" translate="no">{word.term}</span> now, with every drill</span>
              </button>
            </div>
            {/* Its line is always there, so pressing the bookmark does not push
                the entry down by one row of text. */}
            <p aria-hidden className={`h-4 text-xs leading-4 text-dim transition-opacity ${saved ? 'opacity-100' : 'opacity-0'}`}>
              Saved. Üben teaches it next.
            </p>
          </>
        )}
      </div>

      <div className="mt-6 text-left">
        {word.plural && (
          <RevealBlock label="Plural">
            <p lang="de" translate="no" className="text-txt text-sm">{word.plural}</p>
          </RevealBlock>
        )}
        {word.def && (
          <RevealBlock label="Definition">
            <p className="text-txt text-sm leading-relaxed whitespace-pre-line">{word.def}</p>
          </RevealBlock>
        )}
        {/* The monolingual layer. Everything else here is de→en; at B2 the useful
            question stops being "what is this in English" and becomes "how would
            a German explain it". Gated on the *learner's* level, not the card's. */}
        {word.defDe && germanDefs && (
          <RevealBlock label="Auf Deutsch">
            <p lang="de" translate="no" className="text-txt text-sm leading-relaxed">{word.defDe}</p>
          </RevealBlock>
        )}
        <FalseFriendNote term={word.term} />
        <TransferNote term={word.term} />
        {/* Government, where the card carries it. A learner who knows *warten*
            and not *warten auf + Akkusativ* cannot build the sentence. Never
            shows a case it had to guess — see lib/valency.ts. */}
        {valency && (
          <RevealBlock label="Takes">
            {/* Which preposition is vocabulary; which case it governs is a rule,
                hidden while Lexi does one thing (lib/focus.ts). */}
            <p lang="de" translate="no" className="text-sm text-accent font-mono">{valencyLabel(valency, FOCUS.grammar)}</p>
          </RevealBlock>
        )}
        {word.ex.length > 0 && (
          <RevealBlock label="Examples"><ExampleList items={word.ex} max={4} /></RevealBlock>
        )}
        {(word.syn.length > 0 || word.ant.length > 0) && (
          <RevealBlock className="space-y-1.5">
            <TermList label="Syn" terms={word.syn} />
            <TermList label="Opp" terms={word.ant} tone="red" />
          </RevealBlock>
        )}
        {/* The word family. nehmen / annehmen / benehmen / unternehmen is one
            system told as separate cards; at this level the prefix is the lesson.
            Derived, verbs only — see lib/family.ts for why nouns are excluded. */}
        {family.length > 0 && (
          <RevealBlock className="space-y-1.5">
            <TermList label="Family" terms={family} />
          </RevealBlock>
        )}
        <CardSource id={word.id} />
        {/* The flag, where the card is read most carefully — and a way to say what
            is wrong that reaches the maintainer. See ReportFlag. */}
        <ReportFlag word={word} />
      </div>
    </div>
  );
}

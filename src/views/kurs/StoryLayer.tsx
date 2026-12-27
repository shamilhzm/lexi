// A chapter of the serial, read with Lexi beside you (2026-11-28).
//
// The course's input strand: a text written for the unit, at its level, in its
// situation, out of words the course teaches (stories.test.ts holds every chapter to
// that). It reads like the world brief and uses the same renderer, so a word's colour
// means one thing everywhere: tap any word for its card, or its dictionary entry.
//
// It never grades. Having read a chapter is recorded (`lexi.kurs.v1`) so the unit
// page can say so, and that is all. The English is there for a line you need it for,
// hidden by default, because reading German is the point.
import { useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence } from 'motion/react';
import { Check, GraduationCap, Languages, PenLine } from 'lucide-react';
import Layer from '../../components/Layer.tsx';
import WordSheet, { type Picked } from '../../components/reader/WordSheet.tsx';
import { renderTokens } from '../../components/reader/Tokens.tsx';
import { DeskAside, glossary, pickInText, useDesk } from '../../components/reader/Desk.tsx';
import WordDetail from '../../components/WordDetail.tsx';
import WordDrill from '../../components/WordDrill.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import { coverageOf, type Coverage } from '../../lib/coverage.ts';
import { stateOf } from '../../lib/learnerState.ts';
import { sentenceSpanAt } from '../../lib/reader/text.ts';
import { cleanPaste } from '../../lib/matcher.ts';
import { chapterRead, markChapterRead, useKurs } from '../../lib/kurs-store.ts';
import { logDay } from '../../lib/plan-store.ts';
import { useStore } from '../../useStore.ts';
import { fmt, haptic } from '../../lib/ui.ts';
import { WORDS } from '../../data/index.ts';
import { cardByTerm } from '../../data/course.ts';
import type { Story } from '../../data/stories/types.ts';
import { storyDeclared, storyNames, storyWords } from '../../data/stories/names.ts';
import type { Word } from '../../types.ts';
import '../paper.css';

const MESSAGE = new Set(['E-Mail', 'Brief', 'Nachricht', 'Anzeige', 'Aushang', 'Blog', 'Forum', 'Protokoll', 'Vertrag', 'Tagebuch']);

export default function StoryLayer({ story, n, back, onClose, onLesson, onWrite }: {
  story: Story;
  /** The chapter's number in the serial. */
  n: number;
  back: string;
  onClose: () => void;
  /** Study the chapter's words — the unit's first lesson. */
  onLesson?: () => void;
  onWrite?: () => void;
}) {
  const v = useStore();
  useKurs();
  const [english, setEnglish] = useState(false);
  const [picked, setPicked] = useState<(Picked & { key: string }) | null>(null);
  const [entry, setEntry] = useState<Word | null>(null);
  const [drill, setDrill] = useState<Word | null>(null);
  const desk = useDesk();
  const textEl = useRef<HTMLDivElement>(null);
  const read = chapterRead(story.unit);
  const names = useMemo(() => storyNames(story), [story]);
  const declared = useMemo(() => storyDeclared(story), [story]);

  // One flat list of lines, so a token's address is `line:token`, as the brief
  // brief's is `paragraph:token`.
  const lines = useMemo(() => story.parts.flatMap((p, pi) => p.lines.map((l, li) => ({ ...l, part: pi, first: li === 0 }))), [story]);
  const covs: Coverage[] = useMemo(
    () => lines.map((l) => coverageOf(l.de, { stateOf, names, declared })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lines, names, declared, v, WORDS.length],
  );
  const all = useMemo(
    () => coverageOf(lines.map((l) => l.de).join('\n'), { stateOf, names, declared }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lines, names, declared, v, WORDS.length],
  );
  const pct = all.counted ? Math.round((all.known / all.counted) * 100) : 0;
  const teaches = story.teaches.map((t) => cardByTerm(t)).filter((w): w is Word => !!w);
  // The chapter's words count as read once, for the plan's *Lesen* (lib/plan-store.ts).
  const finish = () => { if (!read) logDay('lesen', storyWords(story)); markChapterRead(story.unit); };
  const from = { title: `Lexi · ${story.title}`, url: `#/kurs/${story.level}/${story.unit}` };

  const pickEl = (el: HTMLElement) => {
    const li = Number(el.dataset.p), ti = Number(el.dataset.t);
    const tok = covs[li]?.tokens[ti];
    if (!tok) return;
    const text = cleanPaste(lines[li].de);
    const o = Number(el.dataset.o);
    const span = sentenceSpanAt(text, o);
    setPicked({ key: `${li}:${ti}`, surface: tok.text, word: tok.word, compound: tok.state === 'compound', sentence: span.text, at: o - span.start, paragraph: text });
  };
  const onWord = (e: MouseEvent<HTMLElement>) => {
    const el = (e.target as HTMLElement).closest('[data-t]') as HTMLElement | null;
    if (el) pickEl(el);
  };
  const gloss = useMemo(() => (desk ? glossary(covs) : []), [desk, covs]);
  const sheet = picked && (
    <WordSheet key={picked.key} picked={picked} article={from}
      onPractise={setDrill} onEntry={setEntry} onClose={() => setPicked(null)} />
  );
  const onKeys = (e: KeyboardEvent<HTMLElement>) => {
    const el = (e.target as HTMLElement).closest('[data-t]') as HTMLElement | null;
    if (!el) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickEl(el); return; }
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const els = [...(e.currentTarget.querySelectorAll('[data-t]') as NodeListOf<HTMLElement>)];
    const next = els[els.indexOf(el) + (e.key === 'ArrowRight' ? 1 : -1)];
    if (next) { el.tabIndex = -1; next.tabIndex = 0; next.focus(); }
  };

  return (
    <>
      <Layer side="right" label={story.title} back={back} onClose={onClose} wide={desk}>
        <div className={desk ? 'desk' : undefined}>
        <article className="pb-6 min-w-0">
          <Kicker className="block">Kapitel {n} · {story.level}</Kicker>
          <h2 lang="de" translate="no" className="display text-3xl sm:text-4xl leading-tight mt-1">{story.title}</h2>
          <p className="text-sm text-dim mt-1">{story.en}</p>
          <p className="text-sm italic text-dim mt-3 max-w-[60ch]">{story.setup}</p>

          <div className="mt-5 border-y border-line py-3 flex items-center gap-3 flex-wrap">
            <p className="flex-1 basis-[12rem] min-w-0 text-balance">
              <span className="font-mono text-2xl font-bold tabular-nums">{pct}%</span>
              <span className="text-sm"> of these words you know in Lexi</span>
              <span className="block text-2xs text-dim mt-0.5">
                {fmt(all.known)} of {fmt(all.counted)}
                {all.fresh > 0 && <> · <span className="text-accent">{all.fresh} the course teaches you</span></>}
                {' · '}{storyWords(story)} words
              </span>
            </p>
            <button onClick={() => setEnglish((x) => !x)} aria-pressed={english}
              className={`tap-44 inline-flex items-center gap-1.5 rounded-full px-3.5 h-10 text-sm font-semibold transition active:scale-95
                ${english ? 'bg-key text-key-ink' : 'glass'}`}>
              <Languages size={14} /> English
            </button>
          </div>

          {/* A delegation target, as in the world brief: the word spans are the
              interactive elements (role="button", roving tabindex). */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <div ref={textEl} lang="de" translate="no" role="group" aria-label="Chapter text" onClick={onWord} onKeyDown={onKeys}
            className="mt-6 flex flex-col">
            {story.parts.map((part, pi) => {
              const msg = MESSAGE.has(part.genre);
              return (
                <section key={pi} className={`mb-6 ${msg ? 'lined border-l-2 border-accent/40 pl-4 py-2' : ''}`}>
                  <p className="text-2xs font-semibold uppercase tracking-widest text-dim mb-2" translate="no">{part.genre}</p>
                  {part.head && <p className="headword text-lg font-bold mb-2 leading-snug">{part.head}</p>}
                  {/* A script's two columns, until the column is narrower than 18rem:
                      at an accessibility text size the name took two fifths of the
                      phone and the line wrapped one word at a time, so the name
                      goes above its line instead (2026-11-30). `rem`, so it is the
                      text size that decides, not the phone. */}
                  <div className="flex flex-col gap-3 @container">
                    {lines.map((l, li) => (l.part !== pi ? null : (
                      <div key={li} className={l.who ? 'grid grid-cols-[minmax(3.5rem,auto)_1fr] @max-[18rem]:grid-cols-1 gap-x-3' : ''}>
                        {l.who && <span className="text-2xs font-semibold uppercase tracking-wider text-dim pt-[0.45rem] @max-[18rem]:pt-0">{l.who}</span>}
                        <p className="text-lg leading-[1.75]">
                          {renderTokens(covs[li], li, picked?.key)}
                          {english && <span lang="en" className="block text-sm text-dim leading-snug mt-0.5">{l.en}</span>}
                        </p>
                      </div>
                    )))}
                  </div>
                </section>
              );
            })}
          </div>

          {sheet && !desk && (
            <div className="sticky z-10 mt-2" style={{ bottom: '0.5rem' }}>{sheet}</div>
          )}

          {teaches.length > 0 && (
            <section aria-labelledby="ch-words" className="mt-6 border-t border-line pt-5">
              <h3 id="ch-words" className="text-base font-bold">The chapter’s new words</h3>
              <p className="text-xs text-dim mt-0.5">They open this unit’s lessons.</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {teaches.map((w) => (
                  <li key={w.id} className="glass rounded-full px-3 py-1.5 text-sm">
                    <span lang="de" translate="no" className="font-semibold">{w.term}</span>
                    <span className="text-dim"> · {w.en}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-8 flex items-center gap-2 flex-wrap">
            <button disabled={read}
              onClick={() => { finish(); haptic('grade'); }}
              className="tap-44 inline-flex items-center gap-2 rounded-full glass px-4 h-11 text-sm font-semibold active:scale-95 transition disabled:opacity-70">
              {read ? <><Check size={14} className="text-green" /> Read</> : <>Done reading</>}
            </button>
            {onLesson && (
              <button onClick={() => { finish(); onLesson(); }}
                className="tap-44 inline-flex items-center gap-2 rounded-full key bg-key text-key-ink px-4 h-11 text-sm font-semibold active:scale-95 transition">
                <GraduationCap size={15} /> Learn these words
              </button>
            )}
            {onWrite && (
              <button onClick={onWrite}
                className="tap-44 inline-flex items-center gap-2 rounded-full glass px-4 h-11 text-sm font-semibold active:scale-95 transition">
                <PenLine size={14} className="text-accent" /> Write
              </button>
            )}
          </div>
          <p className="text-2xs text-dim mt-4 max-w-[60ch]">
            Written for Lexi. Reading never changes your schedule: only Üben grades.
          </p>
        </article>
        {desk && (
          <DeskAside sheet={sheet} sheetKey={picked?.key} rows={gloss} current={picked?.word?.id}
            onPick={(r) => pickInText(textEl.current, r, pickEl)} />
        )}
        </div>
      </Layer>
      <AnimatePresence>
        {entry && <WordDetail key="entry" word={entry} onClose={() => setEntry(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {drill && <WordDrill key="drill" word={drill} onClose={() => setDrill(null)} />}
      </AnimatePresence>
    </>
  );
}

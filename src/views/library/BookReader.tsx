// One book, one page at a time (2026-12-25).
//
// A page is about 300 words: two to four minutes at B2, short enough to finish on a bus
// and to finish *something*. It is drawn as a page, with the ones still to read at its
// fore-edge, and turned with a button at its foot. Never a swipe: the one horizontal
// axis belongs to the word (CLAUDE.md).
//
// Every word is tappable, by the same renderer and the same sheet as the course's
// chapters, so a word's colour means one thing everywhere. Turning the page is what
// counts it as read.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import type { ShelfBook } from '../../data/library-index.ts';
import { pageAdvice, useBook } from '../../lib/library.ts';
import { finishPage, openPage, placeIn, useLibrary } from '../../lib/library-store.ts';
import { coverageOf } from '../../lib/coverage.ts';
import { stateOf } from '../../lib/learnerState.ts';
import { cleanPaste } from '../../lib/matcher.ts';
import { sentenceSpanAt, wordCount } from '../../lib/reader/text.ts';
import WordSheet, { type Picked } from '../../components/reader/WordSheet.tsx';
import { renderTokens } from '../../components/reader/Tokens.tsx';
import { DeskAside, glossary, pickInText, useDesk } from '../../components/reader/Desk.tsx';
import WordDetail from '../../components/WordDetail.tsx';
import WordDrill from '../../components/WordDrill.tsx';
import { useStore } from '../../useStore.ts';
import { haptic } from '../../lib/ui.ts';
import { WORDS } from '../../data/index.ts';
import type { Word } from '../../types.ts';

export default function BookReader({ book, onBack }: { book: ShelfBook; onBack: () => void }) {
  const v = useStore();
  useLibrary();
  const { book: text, failed, retry } = useBook(book.id);
  const place = placeIn(book.id);
  const at = Math.min(place.at, book.pages - 1);
  const page = text?.pages[at];
  const finished = place.done.length >= book.pages;
  const [picked, setPicked] = useState<(Picked & { key: string }) | null>(null);
  const [entry, setEntry] = useState<Word | null>(null);
  const [drill, setDrill] = useState<Word | null>(null);
  const [end, setEnd] = useState(false);
  const desk = useDesk();
  const top = useRef<HTMLDivElement>(null);
  const textEl = useRef<HTMLDivElement>(null);

  // Opening a book is what makes it the one in hand.
  useEffect(() => { openPage(book.id, placeIn(book.id).at); }, [book.id]);

  const covs = useMemo(() => (page?.p ?? []).map((p) => coverageOf(p, { stateOf })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page, v, WORDS.length]);
  const counted = covs.reduce((n, c) => n + c.counted, 0);
  const known = covs.reduce((n, c) => n + c.known, 0);
  const share = counted ? known / counted : 1;
  const gloss = useMemo(() => glossary(covs), [covs]);
  const heads = useMemo(() => (text?.pages ?? []).flatMap((p, i) => (p.h ? [{ h: p.h, i }] : [])), [text]);

  const turn = (to: number) => {
    setPicked(null);
    setEnd(false);
    openPage(book.id, to);
    top.current?.scrollIntoView({ block: 'start' });
  };
  const done = () => {
    if (!page) return;
    finishPage(book.id, at, page.p.reduce((n, p) => n + wordCount(p), 0), book.pages);
    haptic('grade');
    setPicked(null);
    if (at === book.pages - 1) setEnd(true);
    top.current?.scrollIntoView({ block: 'start' });
  };

  const pickEl = (el: HTMLElement) => {
    const pi = Number(el.dataset.p), ti = Number(el.dataset.t), o = Number(el.dataset.o);
    const tok = covs[pi]?.tokens[ti];
    if (!tok || !page) return;
    const para = cleanPaste(page.p[pi]);
    const span = sentenceSpanAt(para, o);
    setPicked({ key: `${pi}:${ti}`, surface: tok.text, word: tok.word, compound: tok.state === 'compound', sentence: span.text, at: o - span.start, paragraph: para });
  };
  const onWord = (e: MouseEvent<HTMLElement>) => {
    const el = (e.target as HTMLElement).closest('[data-t]') as HTMLElement | null;
    if (el) pickEl(el);
  };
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

  const sheet = picked && (
    <WordSheet key={picked.key} picked={picked} article={{ title: book.title, url: `#/bibliothek/${book.id}` }}
      onPractise={setDrill} onEntry={setEntry} onClose={() => setPicked(null)} />
  );

  return (
    <div className={desk ? 'w-full max-w-[1120px] mx-auto' : 'w-full max-w-[720px] mx-auto'}>
      <div ref={top} className="scroll-mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 mt-[9px] mb-3">
        <button onClick={onBack} className="tap-44 inline-flex items-center gap-1.5 text-sm text-dim hover:text-txt">
          <ArrowLeft size={16} /> Bibliothek
        </button>
        {heads.length > 1 && (
          <select aria-label="Go to a chapter" value={heads.filter((x) => x.i <= at).pop()?.i ?? ''} onChange={(e) => turn(Number(e.target.value))}
            lang="de" translate="no"
            className="tap-44 ml-auto min-w-0 max-w-[min(100%,max(55%,11rem))] bg-panel2 border border-line rounded-md px-2.5 h-9 text-sm outline-none focus:border-accent">
            {heads[0].i > at && <option value="">Anfang</option>}
            {heads.map((x) => <option key={x.i} value={x.i}>{x.h}</option>)}
          </select>
        )}
      </div>

      <div className={desk ? 'desk' : undefined}>
        <div className="min-w-0">
          <h1 className="text-sm text-dim mb-2 text-center">
            <span lang="de" translate="no" className="font-semibold text-txt">{book.title}</span> · {book.author}
          </h1>
          {!page ? (
            <div role="status" className="buchseite grid place-items-center min-h-[320px] text-sm text-dim">
              {failed ? (
                <div className="text-center">
                  <p>This book needs a connection the first time it opens.</p>
                  <button onClick={retry} className="tap-44 mt-3 rounded-full glass px-4 h-10 font-semibold text-txt">Try again</button>
                </div>
              ) : <span className="inline-flex items-center gap-2"><Loader2 size={15} className="animate-spin" /> Fetching the book…</span>}
            </div>
          ) : end ? (
            <div className="buchseite text-center py-12">
              <span lang="de" translate="no" className="stamp stamp-in text-red text-3xl">{finished ? 'Gelesen' : 'Ende'}</span>
              <p className="mt-6 text-base max-w-[40ch] mx-auto text-pretty">
                {finished
                  ? `You read all ${book.pages} pages of ${book.title}, in German, as it was written.`
                  : `That is the last page. ${book.pages - place.done.length} earlier ones are still unread.`}
              </p>
              <button onClick={onBack} className="tap-44 mt-6 rounded-full key bg-key text-key-ink font-semibold px-6 h-12">Back to the shelf</button>
            </div>
          ) : (
            <article className="buchseite" style={{ '--rest': 1 - (at + 1) / book.pages } as React.CSSProperties}>
              {page.h && <h2 lang="de" translate="no" className="display text-xl sm:text-3xl text-center text-balance leading-tight mb-5 hyphens-auto">{page.h}</h2>}
              {/* A delegation target, as in the chapter reader. */}
              {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
              <div ref={textEl} lang="de" translate="no" role="group" aria-label={`Page ${at + 1}`} onClick={onWord} onKeyDown={onKeys}
                className="flex flex-col gap-4 text-lg leading-[1.75] hyphens-auto">
                {page.p.map((_, pi) => <p key={pi}>{renderTokens(covs[pi], pi, picked?.key)}</p>)}
              </div>
              <p className="mt-6 text-center font-mono text-2xs text-dim tabular-nums">{at + 1} / {book.pages}</p>
            </article>
          )}

          {sheet && !desk && <div className="sticky z-10 mt-2" style={{ bottom: '0.5rem' }}>{sheet}</div>}

          {page && !end && (
            <>
              <div className="mt-5 flex items-center gap-2.5">
                <button onClick={() => turn(at - 1)} disabled={at === 0} aria-label="Page before"
                  className="tap-44 grid place-items-center w-[48px] h-[48px] rounded-full glass disabled:opacity-40"><ArrowLeft size={18} /></button>
                <button onClick={done}
                  className="tap-44 flex-1 inline-flex items-center justify-center gap-2 rounded-full key bg-key text-key-ink font-semibold px-5 min-h-12 py-2 active:scale-[0.98] transition">
                  {at === book.pages - 1 ? <><Check size={16} /> Finish</> : <>Read. Turn the page <ArrowRight size={16} /></>}
                </button>
                <button onClick={() => turn(at + 1)} disabled={at >= book.pages - 1} aria-label="Skip to the next page without marking this one read"
                  className="tap-44 grid place-items-center w-[48px] h-[48px] rounded-full glass disabled:opacity-40"><ArrowRight size={18} /></button>
              </div>
              <p className="mt-4 text-sm max-w-[60ch] text-pretty">
                You know <span className="font-mono font-bold tabular-nums">{Math.round(share * 100)}%</span> of this page’s words in Lexi. {pageAdvice(share)}
              </p>
              {!desk && gloss.length > 0 && (
                <details className="mt-3 border-y border-line -mx-3 sm:-mx-5 px-3 sm:px-5 py-3">
                  <summary className="cursor-pointer text-sm font-semibold">New to you on this page · {gloss.length}</summary>
                  <ul className="mt-2 divide-y divide-line">
                    {gloss.map((r) => (
                      <li key={r.word.id}>
                        <button onClick={() => pickInText(textEl.current, r, pickEl)} className="w-full text-left py-2 text-sm">
                          <span lang="de" translate="no" className={`font-semibold ${r.learning ? 'text-accent' : ''}`}>{r.word.term}</span>
                          <span className="text-dim"> · {r.word.en}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </>
          )}
        </div>
        {desk && page && !end && (
          <DeskAside sheet={sheet} sheetKey={picked?.key} rows={gloss} current={picked?.word?.id}
            onPick={(r) => pickInText(textEl.current, r, pickEl)} />
        )}
      </div>

      <AnimatePresence>
        {entry && <WordDetail key="entry" word={entry} onClose={() => setEntry(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {drill && <WordDrill key="drill" word={drill} onClose={() => setDrill(null)} />}
      </AnimatePresence>
    </div>
  );
}

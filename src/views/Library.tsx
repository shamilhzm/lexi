// Die Bibliothek (2026-12-25; VISION, *The reading room returns as a library*).
//
// The course's 66 chapters come to about 17,000 words, which is an evening's reading for
// a German and not a year's for somebody becoming one. So past the course there are
// books: eighteen of them, by the authors a C1 class reads, in the public domain, whole
// or as named sections, a page at a time, with every word one tap from its card.
//
// Ordered by how much of each book Lexi teaches, easiest first, because the question at
// a shelf is *which one can I read*. Two boards: the nine to start with, and the rest.
//
// It never grades, and nothing is locked. A finished page is counted as words read
// (`lib/library-store.ts`), which is the one thing a year of reading needs counted.
import { useState } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronRight } from 'lucide-react';
import { SHELF, type ShelfBook } from '../data/library-index.ts';
import { openBook, places, useLibrary } from '../lib/library-store.ts';
import { logTotal, usePlan } from '../lib/plan-store.ts';
import { studyLevel } from '../store.ts';
import { useStore } from '../useStore.ts';
import { fmt } from '../lib/ui.ts';
import { ALL_LEVELS, type CEFR } from '../types.ts';
import BookReader from './library/BookReader.tsx';
import './library/library.css';

const CLOTH: Record<string, string> = {
  Märchen: 'cloth-maerchen', Erzählung: 'cloth-erzaehlung', Novelle: 'cloth-novelle', Roman: 'cloth-roman',
  Kinderbuch: 'cloth-kinderbuch', Essay: 'cloth-sach', Sachbuch: 'cloth-sach',
};
/** A spine as tall as its book is long, between a pamphlet and *Effi Briest*. */
const tall = (b: ShelfBook) => Math.round(140 + 46 * Math.min(1, Math.log2(b.pages / 8) / Math.log2(330 / 8)));

/** Two pamphlets whose titles are longer than they are; the card has them in full. */
const SPINE: Record<string, string> = { 'Über die Relativitätstheorie': 'Relativitäts\u00adtheorie', 'Eine Schwierigkeit der Psychoanalyse': 'Psychoanalyse' };
const onSpine = (b: ShelfBook) => SPINE[b.title] ?? b.title;

/** Who wrote it, as a library card files it. */
const filed = (author: string) => {
  if (author.includes(' und ')) return author;
  const parts = author.split(' ');
  return `${parts[parts.length - 1]}, ${parts.slice(0, -1).join(' ')}`;
};

export default function Library({ book, onBook, onBack }: {
  /** The book open, by id; an unknown id shows the shelf. */
  book?: string;
  onBook: (id: string | undefined) => void;
  onBack: () => void;
}) {
  useStore();
  useLibrary();
  usePlan();
  const level = studyLevel();
  const li = ALL_LEVELS.indexOf(level);
  const place = places();
  const current = openBook((id) => SHELF.find((b) => b.id === id)?.pages);
  const [picked, setPicked] = useState(current ?? SHELF[0].id);

  const open = book ? SHELF.find((b) => b.id === book) : undefined;
  if (open) return <BookReader key={open.id} book={open} onBack={() => onBook(undefined)} />;

  const read = logTotal('lesen');
  const sel = SHELF.find((b) => b.id === picked) ?? SHELF[0];
  const boards = [SHELF.slice(0, 9), SHELF.slice(9)];

  return (
    <div className="w-full max-w-[760px] mx-auto">
      <button onClick={onBack} className="tap-44 inline-flex items-center gap-1.5 text-sm text-dim hover:text-txt mt-[9px] mb-3">
        <ArrowLeft size={16} /> <span lang="de" translate="no">Kurs</span>
      </button>
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1">Bibliothek</h1>
      <p className="text-dim text-sm max-w-[60ch] text-pretty">
        Eighteen German books, a page at a time, every word one tap from its meaning.
        {li < 3 && ' Most readers start around B2.'}
        {' '}The number on a spine is how many of every hundred words somebody at {ALL_LEVELS[Math.max(li, 3)]} has met.
      </p>
      <div className="mt-5 flex flex-col gap-6">
        {boards.map((row, r) => (
          <div key={r} role="group" aria-label={r === 0 ? 'Start here' : 'Later'}>
            <div className="shelf" style={{ minHeight: 192 }}>
              {row.map((b) => {
                const done = place[b.id]?.done.length ?? 0;
                return (
                  <button key={b.id} aria-pressed={b.id === sel.id} onClick={() => setPicked(b.id)}
                    aria-label={`${b.title}, ${b.author}, ${done >= b.pages ? 'read' : `${b.reach[Math.max(li, 3)]} of every hundred words met`}`} className={`spine ${CLOTH[b.kind] ?? 'cloth-sach'}`}
                    style={{ height: tall(b), flexGrow: 1 + Math.min(1.2, b.pages / 220) }}>
                    <span lang="de" translate="no" className={`spine-title ${onSpine(b).length > 14 ? 'spine-long' : ''}`}>{onSpine(b)}</span>
                    {done > 0 && done < b.pages && <span aria-hidden className="ribbon" />}
                    <span aria-hidden className="spine-label">
                      {done >= b.pages ? '✓' : b.reach[Math.max(li, 3)]}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-2xs text-dim mt-1.5">{r === 0 ? 'Start here' : 'Harder, and worth it'}</p>
          </div>
        ))}
      </div>

      {read > 0 && (
        <p className="text-sm mt-4"><span className="font-mono font-bold tabular-nums">{fmt(read)}</span> words of German read so far.</p>
      )}

      <Leihkarte book={sel} level={level} done={place[sel.id]?.done.length ?? 0} at={place[sel.id]?.at ?? 0} onOpen={() => onBook(sel.id)} />

      <h2 className="text-lg font-bold mt-9 mb-1">All eighteen, easiest first</h2>
      <p className="text-xs text-dim mb-2 max-w-[60ch]">
        The number says how many of every 100 words in the book have a Lexi card up to {ALL_LEVELS[Math.max(li, 3)]}. Names don’t count.
      </p>
      <ul className="-mx-3 sm:-mx-5 border-y border-line divide-y divide-line">
        {SHELF.map((b) => {
          const done = place[b.id]?.done.length ?? 0;
          return (
            <li key={b.id}>
              <button onClick={() => onBook(b.id)}
                className="w-full px-3 sm:px-5 py-3 flex items-center gap-3 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
                <span className="font-mono text-lg font-bold tabular-nums w-[2.2ch] flex-shrink-0">{b.reach[Math.max(li, 3)]}</span>
                <span className="flex-1 min-w-0">
                  <span lang="de" translate="no" className="block font-semibold leading-snug">{b.title}</span>
                  <span className="block text-xs text-dim">
                    {b.author} · {b.pages} pages{done >= b.pages ? ' · read' : done > 0 ? ` · ${done} read` : ''}
                  </span>
                </span>
                {done >= b.pages && <Check size={16} className="text-green flex-shrink-0" />}
                <ChevronRight size={16} className="text-dim flex-shrink-0" />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="text-2xs text-dim mt-5 max-w-[60ch] text-pretty">
        All in the public domain, from Project Gutenberg’s transcriptions. The words are the authors’ own; only the old ß
        is spelled as it is today (daß → dass), so that what you read is what you will write. Reading never grades.
      </p>
    </div>
  );
}

function Leihkarte({ book, level, done, at, onOpen }: { book: ShelfBook; level: CEFR; done: number; at: number; onOpen: () => void }) {
  const li = ALL_LEVELS.indexOf(level);
  const finished = done >= book.pages;
  return (
    <section aria-live="polite" aria-label={book.title} className="leihkarte mt-7">
      <div className="leihkarte-head px-4 pt-3 pb-2.5 flex items-baseline gap-3">
        <span className="font-mono text-xs flex-1 min-w-0">{filed(book.author)}</span>
        <span className="font-mono text-xs text-dim">{book.kind} · {book.year}</span>
      </div>
      <div className="px-4 pt-3 pb-4 relative">
        {finished && <span lang="de" translate="no" className="stamp text-red text-sm absolute right-4 top-4" aria-hidden>gelesen</span>}
        <h2 lang="de" translate="no" className="display text-2xl sm:text-3xl leading-tight hyphens-auto pr-2">{book.title}</h2>
        <p className="text-sm text-dim">{book.en}</p>
        <p className="mt-3 text-base max-w-[56ch] text-pretty">{book.why}</p>
        <p className="mt-3 text-xs text-dim">
          {fmt(book.words)} words on {book.pages} pages · {book.reach[li]} of every 100 words are on Lexi cards up to {level}
        </p>
        {done > 0 && !finished && (
          <div className="h-1.5 rounded-full bg-panel2 mt-3 overflow-hidden" role="img" aria-label={`${done} of ${book.pages} pages read`}>
            <div className="h-full bg-green" style={{ width: `${(done / book.pages) * 100}%` }} />
          </div>
        )}
        <button onClick={onOpen}
          className="tap-44 mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full key bg-key text-key-ink font-semibold px-6 min-h-12 py-2 active:scale-[0.98] transition">
          <BookOpen size={16} /> {finished ? 'Read it again' : at > 0 || done > 0 ? `Go on at page ${at + 1}` : 'Open the book'}
        </button>
      </div>
    </section>
  );
}

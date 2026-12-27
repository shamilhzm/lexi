// Kurs — the course, A1 → C2.
//
// *(2026-11-28)* A course a learner can sit with for hours: 66 units, every card the
// corpus teaches in one of them, each unit a film, a chapter of the serial, its
// lessons, a writing task and a test (`views/kurs/UnitPage.tsx`). This page is the
// level's contents: where you are, how far it is, and the one unit to open next.
//
// It lives in Üben (`#/kurs/<level>`, a unit at `#/kurs/<level>/<unit>`), the half
// beside the day's session (2026-11-27). The argument that put it there is the
// learning cycle: the film explains, the lessons practise, the scheduler brings the
// words back as reviews. All three are study, and Üben is where study happens.
//
// Nothing is locked. The marked unit is a suggestion — the first one whose words
// are not yet mostly known — exactly the rule the old syllabus path kept.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronRight, GraduationCap, Play } from 'lucide-react';
import { unitsFor, unitCards, lessonsOf, nextUnit, nextLesson, UNIT_BY_ID, PRELUDES, type Unit } from '../data/course.ts';
import { CHAPTERS, FILM_INDEX } from '../data/course-index.ts';
import { loadFilms, useFilm } from '../films/load.ts';
import { loadChapters } from '../data/stories/load.ts';
import { loadSheets } from '../data/uebungen/load.ts';
import FilmPlayer from '../components/film/FilmPlayer.tsx';
import UnitPage, { STRAND_LABEL, hours, nextStep, unitMinutes } from './kurs/UnitPage.tsx';
import { statusOf, filmsSeen, studyLevel } from '../store.ts';
import { useStore } from '../useStore.ts';
import { useKurs } from '../lib/kurs-store.ts';
import Kicker from '../components/ui/Kicker.tsx';
import UebenSwitch from '../components/UebenSwitch.tsx';
import LibraryBand from './library/LibraryBand.tsx';
import { fmt } from '../lib/ui.ts';
import { ALL_LEVELS, type CEFR, type Target } from '../types.ts';

/** What each level is, as a course book would title it. */
const LEVEL_NAME: Record<CEFR, string> = {
  A1: 'Erste Schritte', A2: 'Im Alltag', B1: 'Selbstständig', B2: 'Fließend', C1: 'Beruf und Hochschule', C2: 'Nuance',
};
const LEVEL_LINE: Record<CEFR, string> = {
  A1: 'The words of everyday life, and the first ideas that hold German together: articles, plurals, the verb in second place.',
  A2: 'Doctors, flats, shops, travel, and the sentences that say why: weil, dass, the Perfekt.',
  B1: 'Work, the environment, feelings, the news, the offices. Word-building starts to pay: endings that tell you the article, long words made of short ones.',
  B2: 'The language of work, science, politics and opinion: nouns made from verbs, the passive, Konjunktiv II.',
  C1: 'Three routes in one line: the general C1 core, the German of work, and the German of university, always in turn.',
  C2: 'Idioms, register, word-building and specialist language.',
};

/** C1's three routes: what each is, and the exams that test that kind of German.
 *  Lexi is not affiliated with any of them, and the course never says a learner is
 *  ready for one. */
const ROUTES = [
  { strand: 'kern', de: 'Kern', en: 'General C1: argument, abstraction, the press, the language of ideas', exams: 'Goethe-Zertifikat C1' },
  { strand: 'beruf', de: 'Beruf', en: 'Meetings, correspondence, negotiation, projects, ethics, contracts', exams: 'telc Deutsch C1 Beruf' },
  { strand: 'hochschule', de: 'Hochschule', en: 'Lectures, papers, presentations, research, history and science', exams: 'telc C1 Hochschule, DSH, TestDaF' },
] as const;

const known = (x: Unit) => {
  const ws = unitCards(x);
  return ws.length ? ws.filter((w) => statusOf(w.id) === 'known').length / ws.length : 0;
};

export default function Kurs({ level, unit, onLevel, onUnit, onToday, onPlan, onLibrary, onStudy }: {
  level: CEFR;
  /** The unit open, by id; unknown ids show the level. */
  unit?: string;
  onLevel: (l: CEFR) => void;
  onUnit: (id: string | undefined) => void;
  /** The other parts of Üben: the day's session, and the plan. */
  onToday: () => void;
  onPlan: () => void;
  onLibrary: (book?: string) => void;
  onStudy: (t: Target) => void;
}) {
  useStore();
  useKurs();
  const [playing, setPlaying] = useState<string>();
  // The prelude's beats, fetched with the level page so the film is ready to play.
  const pres = PRELUDES[level] ?? [];
  const beats = useFilm(playing ?? pres[0]?.film);
  // Then every level's chapters, practice sheets and the films, once the page has drawn: the same
  // bytes the Kurs chunk carried before they were split out (2026-11-29), still
  // cached by the service worker, so the course reads offline once seen online.
  useEffect(() => {
    const t = setTimeout(() => {
      for (const l of ALL_LEVELS) { loadChapters(l).catch(() => {}); loadSheets(l).catch(() => {}); }
      loadFilms().catch(() => {});
    }, 2000);
    return () => clearTimeout(t);
  }, []);
  const open = unit ? UNIT_BY_ID.get(unit) : undefined;
  if (open) {
    return <UnitPage key={open.id} unit={open} onBack={() => onUnit(undefined)} onUnit={onUnit} onStudy={onStudy} />;
  }

  const main = unitsFor(level);
  const seen = filmsSeen();
  const suggested = nextUnit(main, known);
  const words = main.reduce((n, x) => n + unitCards(x).length, 0);
  const knownN = main.reduce((n, x) => n + unitCards(x).filter((w) => statusOf(w.id) === 'known').length, 0);
  const lessons = main.reduce((n, x) => n + lessonsOf(x).length, 0);
  const minutes = main.reduce((n, x) => n + unitMinutes(x), 0);
  const pct = words ? Math.round((knownN / words) * 100) : 0;

  return (
    <div className="w-full max-w-[760px] mx-auto">
      {/* No back arrow: the course is a half of a door, not a depth under one. */}
      <UebenSwitch at="kurs" onGo={(h) => { if (h === 'heute') onToday(); if (h === 'plan') onPlan(); }} className="mt-[9px] mb-4" />

      <Kicker className="block mb-0.5"><span lang="de" translate="no">Kurs</span> · {level}</Kicker>
      {/* `hyphens-auto`: at an accessibility text size *Selbstständig* is wider than
          the phone, and German hyphenates it where a German would (2026-11-30). */}
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1 hyphens-auto break-words">{LEVEL_NAME[level]}</h1>
      <p className="text-dim text-sm mb-3 max-w-[60ch] text-pretty">{LEVEL_LINE[level]}</p>

      {/* Levels as chips — taps, never a swipe: one horizontal axis per app. */}
      <div role="tablist" aria-label="Level" className="flex gap-[min(0.375rem,6px)] mb-3.5">
        {ALL_LEVELS.map((l) => (
          <button key={l} role="tab" aria-selected={l === level} onClick={() => onLevel(l)}
            className={`tap-44 relative flex-1 rounded-full h-10 font-mono text-[length:min(0.875rem,18px)] leading-[normal] font-bold transition-colors
              ${l === level ? 'text-key-ink' : 'glass text-dim hover:text-txt'}`}>
            {/* One highlighter mark that slides between the levels, as in the tab bar. It is
                inert: the button is the control, and it never moves (DESIGN §7). */}
            {l === level && <motion.span layoutId="kurs-level" aria-hidden className="absolute inset-0 rounded-full bg-key"
              transition={{ type: 'spring', stiffness: 480, damping: 34 }} />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>

      {/* The level at a glance: its size, and how far through it you are. */}
      <div className="-mx-3 sm:-mx-5 px-3 sm:px-5 border-y border-line py-3.5">
        <p className="flex items-baseline gap-2 flex-wrap">
          <span className="font-mono text-2xl font-bold tabular-nums">{pct}%</span>
          <span className="text-sm">of {level}’s {fmt(words)} words known</span>
        </p>
        <p className="text-2xs text-dim mt-0.5">
          {main.length} units · {fmt(lessons)} lessons · about {hours(minutes)} the first time through, then reviews in Heute
        </p>
        <div className="h-1.5 rounded-full bg-panel2 mt-2 overflow-hidden" aria-hidden>
          <div key={level} className="h-full bg-green fill-in" style={{ width: `${pct}%` }} />
        </div>
        {suggested && (
          <button onClick={() => onUnit(suggested.id)}
            className="tap-44 mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-full key bg-key gleam text-key-ink font-semibold px-5 min-h-12 py-2 active:scale-[0.98] transition">
            <GraduationCap size={16} className="shrink-0" />
            {/* Wraps rather than truncates: at an accessibility text size the unit's
                name was cut to *Weiter: Be…*, which is the half that says where. */}
            <span lang="de" translate="no" className="text-balance leading-tight">Weiter: {suggested.title}</span>
          </button>
        )}
      </div>

      {level === 'C1' && (
        <section aria-labelledby="routes" className="-mx-3 sm:-mx-5 px-3 sm:px-5 border-b border-line py-4">
          <h2 id="routes" className="text-base font-bold">Three routes, one line</h2>
          <p className="text-xs text-dim mt-0.5 max-w-[60ch]">
            Language schools split C1 into a general course, business German and university German. Lexi teaches all three in turn,
            so the words they share are learnt once. Bridge units practise one skill in both settings.
          </p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {ROUTES.map((r) => (
              <li key={r.strand} className="flex flex-wrap gap-x-3">
                <span className="text-xs font-bold w-[5.5rem] flex-shrink-0 pt-0.5">{r.de} · {main.filter((x) => x.strand === r.strand).length}</span>
                <span className="grow basis-[9rem] min-w-0 text-sm leading-snug">
                  {r.en}
                  <span className="block text-2xs text-dim">The German of {r.exams}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {pres.map((pre, k) => (
        <div key={pre.film} className={`-mx-3 sm:-mx-5 px-3 sm:px-5 flex gap-3.5 ${k ? 'pt-1' : 'pt-4'} ${k === pres.length - 1 ? 'pb-4 border-b border-line' : 'pb-3'}`}>
          <button onClick={() => { setPlaying(pre.film); if (!beats.film) beats.retry(); }}
            className="flex-1 min-w-0 flex gap-3.5 text-left">
            <span className="grid place-items-center w-[44px] h-[44px] flex-shrink-0 rounded-full border-[3px] border-line" aria-hidden>
              {seen.has(pre.film) ? <Check size={16} className="text-green" /> : <Play size={15} className="text-accent translate-x-[1px]" />}
            </span>
            <span className="flex-1 min-w-0">
              {k === 0 && <Kicker className="block">Before you start</Kicker>}
              <span lang="de" translate="no" className="block headword text-xl font-bold leading-tight hyphens-auto break-words">{pre.title}</span>
              <span className="block text-sm text-dim">{pre.en} · film, {FILM_INDEX[pre.film].minutes} min</span>
              {playing === pre.film && !beats.film && (
                <span role="status" className="block text-xs text-dim mt-2">
                  {beats.failed ? 'This film needs a connection the first time it opens.' : 'Fetching it…'}
                </span>
              )}
            </span>
            <ChevronRight size={16} className="text-dim self-center flex-shrink-0" aria-hidden />
          </button>
        </div>
      ))}

      <ol className="-mx-3 sm:-mx-5 border-b border-line divide-y divide-line">
        {main.map((x, k) => (
          <UnitRow key={x.id} n={k + 1} unit={x} next={x === suggested} onOpen={() => onUnit(x.id)} />
        ))}
      </ol>

      <LibraryBand onOpen={onLibrary} />

      <p className="text-2xs text-dim mt-5 max-w-[60ch]">
        Every unit is open. Films and chapters explain and never grade. Only Üben grades, and only the words you choose to learn.
      </p>

      <AnimatePresence>
        {playing && beats.film && (
          <FilmPlayer key={playing} film={beats.film} unitTitle={beats.film.title} wordCount={0}
            onStudy={() => setPlaying(undefined)} onClose={() => setPlaying(undefined)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function UnitRow({ n, unit, next, onOpen }: { n: number; unit: Unit; next: boolean; onOpen: () => void }) {
  const k = known(unit);
  const pct = Math.round(k * 100);
  const done = k >= 0.8;
  const story = CHAPTERS[unit.id];
  return (
    <li className={next ? 'bg-[color-mix(in_srgb,var(--color-accent)_7%,transparent)]' : ''}>
      <button onClick={onOpen} className="w-full px-3 sm:px-5 py-4 flex gap-3.5 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
        {/* The unit number in a ring that fills as its words become known. */}
        <span className={`relative grid place-items-center w-[44px] h-[44px] flex-shrink-0${next ? ' beckon' : ''}`} aria-hidden>
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            <circle cx="22" cy="22" r="19" fill="none" stroke="var(--color-line)" strokeWidth="3" />
            <circle className="ring-fill" cx="22" cy="22" r="19" fill="none" stroke="var(--color-green)" strokeWidth="3"
              strokeDasharray={`${(2 * Math.PI * 19 * k).toFixed(1)} 200`} strokeLinecap="round" />
          </svg>
          {done ? <Check size={16} className="text-green" /> : <span className="font-mono text-sm font-bold">{n}</span>}
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex items-baseline gap-2 flex-wrap">
            <span lang="de" translate="no" className="headword text-xl font-bold leading-tight hyphens-auto break-words">{unit.title}</span>
            {unit.strand && (
              <span className={`text-2xs font-semibold uppercase tracking-widest ${unit.bridge ? 'text-accent' : 'text-dim'}`}>
                {unit.bridge ? 'Brücke' : STRAND_LABEL[unit.strand]}
              </span>
            )}
            {next && <span className="text-2xs font-semibold uppercase tracking-widest text-accent">Next</span>}
          </span>
          <span className="block text-sm text-dim">{unit.en}</span>
          <span className="block text-xs mt-1">
            <span lang="de" translate="no" className="text-txt">{unit.focus}</span>
            <span className="text-dim"> · {lessonsOf(unit).length} lessons · {unitCards(unit).length} words · {pct}% known</span>
          </span>
          {story && <span lang="de" translate="no" className="block text-2xs text-dim mt-0.5 italic">Kapitel: {story.title}</span>}
        </span>
        <ChevronRight size={18} className="text-dim flex-shrink-0 self-center" />
      </button>
    </li>
  );
}

/** Where you are in your level's course, one tap from it. Üben shows it when the
 *  day's session is over or empty, which is the moment a learner has time and asks
 *  what next (2026-11-27). Since 2026-11-28 it names the next *step*: the film, the
 *  chapter or the lesson the unit page's yellow button would start.
 *
 *  `bleed` runs it edge to edge as a row of the page; without it, it sits between
 *  hairlines inside a centred column, as the recap's placement offer does. */
export function KursBand({ onOpen, bleed = true }: { onOpen: (l: CEFR, unit?: string) => void; bleed?: boolean }) {
  useStore();
  useKurs();
  const level = studyLevel();
  const main = unitsFor(level);
  const next = nextUnit(main, known);
  if (!next) return null;
  const n = main.indexOf(next) + 1;
  const step = nextStep(next);
  const lesson = step?.kind === 'lesson' ? step.lesson : nextLesson(level, (id) => statusOf(id) !== 'new');
  const film = step?.kind === 'film';
  const what = step?.kind === 'film' ? 'the film'
    : step?.kind === 'story' ? 'the chapter'
      : step?.kind === 'write' ? 'the writing task'
        : step?.kind === 'test' ? 'the unit test'
          : lesson ? `Lektion ${lesson.n} · ${lesson.title}` : 'its lessons';
  return (
    <button onClick={() => onOpen(level, next.id)} data-tour="kurs"
      className={`${bleed ? '-mx-3 sm:-mx-5 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2.5rem)] px-3 sm:px-5' : 'w-full px-1'}
        border-y border-line mb-5 flex items-center gap-[min(0.875rem,14px)] py-4 text-left hover:bg-panel2 active:bg-panel2 transition-colors`}>
      <span className="grid place-items-center w-[44px] h-[44px] rounded-full flex-shrink-0 bg-key text-key-ink border-[1.5px] border-lip">
        {film ? <Play size={18} className="translate-x-[1px]" /> : <GraduationCap size={19} />}
      </span>
      <span className="flex-1 min-w-0">
        <Kicker className="block">Next in your course · {level}</Kicker>
        <span lang="de" translate="no" className="block text-lg font-semibold leading-tight mt-0.5 hyphens-auto break-words">{next.title}</span>
        <span className="block text-xs text-dim mt-0.5">
          Unit {n} of {main.length} · <span lang="de" translate="no">{what}</span>
        </span>
        {/* One segment a unit: the path at a glance, the way a course book's
            contents page shows where the bookmark is. */}
        <span className="flex gap-1 mt-2" aria-hidden>
          {main.map((x) => (
            <span key={x.id} className={`h-1 flex-1 rounded-full ${known(x) >= 0.8 ? 'bg-green' : x === next ? 'bg-accent' : 'bg-panel2'}`} />
          ))}
        </span>
      </span>
      <ChevronRight size={18} className="text-dim flex-shrink-0" />
    </button>
  );
}

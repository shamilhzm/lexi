// One unit of the course, as a course book's double page (2026-11-28).
//
// Six parts, in the order a good lesson runs them, which is Paul Nation's four
// strands of a vocabulary course made into a sequence:
//
//   Film       language-focused: one idea about German, explained (never graded)
//   Übung      language-focused: the same idea, tried out on a sheet (never graded)
//   Kapitel    meaning-focused input: a chapter of the serial at this level
//   Lektionen  language-focused: every word of the unit, twelve at a time, in Üben
//   Schreiben  meaning-focused output: a task set in the unit's situation
//   Test       fluency and a check: fifteen quick questions on the unit's words
//
// The yellow button is always the next of those for this learner, so a learner who
// sits down for three hours can keep pressing it. Nothing is locked, every part can
// be opened in any order, and only the lessons grade, because only they are Üben.
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft, BookOpen, Check, ChevronDown, ChevronRight, ClipboardCheck, GraduationCap, ListChecks, PenLine, Play } from 'lucide-react';
import { lessonsOf, unitCards, unitsFor, type Lesson, type Unit } from '../../data/course.ts';
import { CHAPTERS, FILM_INDEX } from '../../data/course-index.ts';
import { useChapter } from '../../data/stories/load.ts';
import { useSheet } from '../../data/uebungen/load.ts';
import { useFilm } from '../../films/load.ts';
import FilmPlayer from '../../components/film/FilmPlayer.tsx';
import Quiz from '../exam/Quiz.tsx';
import StoryLayer from './StoryLayer.tsx';
import UebungLayer from './UebungLayer.tsx';
import WriteLayer from './WriteLayer.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import { buildQuiz, type QuizPreset } from '../../lib/quiz.ts';
import { quizResults } from '../../lib/exam-store.ts';
import { journal } from '../../lib/reader/library.ts';
import { chapterRead, sheetMark, testKey, useKurs, writingId } from '../../lib/kurs-store.ts';
import { estimateMinutes } from '../../session.ts';
import { READ_WPM } from '../../lib/plan.ts';
import { loadDetailFor } from '../../data/detail.ts';
import { filmsSeen, statusOf } from '../../store.ts';
import { useStore } from '../../useStore.ts';
import { WORDS } from '../../data/index.ts';
import type { Target, Word } from '../../types.ts';

export const STRAND_LABEL = { kern: 'Kern', beruf: 'Beruf', hochschule: 'Hochschule' } as const;

const WRITE_MIN = 15;
const SHEET_MIN = 5;
const TEST_N = 15;

const met = (w: Word) => statusOf(w.id) !== 'new';
const known = (ws: Word[]) => (ws.length ? ws.filter((w) => statusOf(w.id) === 'known').length / ws.length : 0);

/** A unit's minutes beside its lessons: the film, the chapter read at the level's pace,
 *  the writing and the test. */
export function otherMinutes(unit: Unit): number {
  const film = unit.film ? FILM_INDEX[unit.film]?.minutes ?? 0 : 0;
  const story = CHAPTERS[unit.id];
  const read = story ? Math.max(5, Math.round(story.words / READ_WPM[unit.level]) + 3) : 0;
  return film + SHEET_MIN + read + (story ? WRITE_MIN : 0) + 6;
}

/** About how long a unit takes the first time through, in minutes: those, and a first
 *  sitting of every lesson. Reviews come back in Heute afterwards and are not counted. */
export function unitMinutes(unit: Unit): number {
  return otherMinutes(unit) + lessonsOf(unit).reduce((n, l) => n + estimateMinutes(l.cards.length), 0);
}

export const hours = (min: number) => (min < 90 ? `${Math.max(5, Math.round(min / 5) * 5)} min` : `${Math.round(min / 60)} h`);

type LayerKind = 'film' | 'sheet' | 'story' | 'write';

type Step =
  | { kind: 'film' } | { kind: 'sheet' } | { kind: 'story' } | { kind: 'lesson'; lesson: Lesson }
  | { kind: 'write' } | { kind: 'test' } | { kind: 'next'; unit: Unit };

/** The next part of a unit for this learner — the page's one yellow button. */
export function nextStep(unit: Unit, seen = filmsSeen()): Step | null {
  const story = CHAPTERS[unit.id];
  if (unit.film && !seen.has(unit.film)) return { kind: 'film' };
  if (!sheetMark(unit.id)) return { kind: 'sheet' };
  if (story && !chapterRead(unit.id)) return { kind: 'story' };
  const lesson = lessonsOf(unit).find((l) => l.cards.some((w) => !met(w)));
  if (lesson) return { kind: 'lesson', lesson };
  if (story && !journal().some((e) => e.articleId === writingId(unit.id))) return { kind: 'write' };
  if (!quizResults()[`${testKey(unit.id)}:${unit.level}`]) return { kind: 'test' };
  const us = unitsFor(unit.level);
  const after = us[us.indexOf(unit) + 1];
  return after ? { kind: 'next', unit: after } : null;
}

export default function UnitPage({ unit, onBack, onUnit, onStudy }: {
  unit: Unit;
  onBack: () => void;
  onUnit: (id: string) => void;
  onStudy: (t: Target) => void;
}) {
  useStore();
  useKurs();
  const units = unitsFor(unit.level);
  const n = units.indexOf(unit) + 1;
  const lessons = lessonsOf(unit);
  const words = unitCards(unit);
  const story = CHAPTERS[unit.id];
  const chapter = story?.n ?? 0;
  // The chapter's text and its task's phrases, fetched with its level when the page
  // opens, so they are here by the time the learner reaches for them.
  const chapterText = useChapter(unit.id, unit.level);
  const text = chapterText.story;
  const film = unit.film ? FILM_INDEX[unit.film] : undefined;
  // The film's beats, fetched when the page opens, like the chapter.
  const filmBeats = useFilm(unit.film);
  const beats = filmBeats.film;
  const practice = useSheet(unit.id, unit.level);
  const mark = sheetMark(unit.id);
  const seen = filmsSeen();
  const read = chapterRead(unit.id);
  const wrote = journal().some((e) => e.articleId === writingId(unit.id));
  const best = quizResults()[`${testKey(unit.id)}:${unit.level}`];
  const metN = words.filter(met).length;
  const pct = Math.round(known(words) * 100);
  const step = nextStep(unit, seen);

  const [layer, setLayer] = useState<LayerKind | null>(null);
  // A layer whose content has not arrived opens when it does. If the fetch failed
  // (offline, before this level was ever cached), asking again is the tap's job.
  const src = (l: LayerKind) => (l === 'film' ? { has: !!beats, ...filmBeats } : l === 'sheet' ? { has: !!practice.sheet, ...practice } : { has: !!text, ...chapterText });
  const openLayer = (l: LayerKind) => {
    setLayer(l);
    if (!src(l).has) src(l).retry();
  };
  const waiting = layer && !src(layer).has;
  const waitFailed = layer && src(layer).failed;
  const [test, setTest] = useState<{ seed: number; run: number } | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  // A unit's examples live in its level's detail shard: fetch it for the lesson
  // previews, which show each word in one of its sentences.
  const [, bump] = useState(0);
  useEffect(() => { let live = true; loadDetailFor(words).then(() => { if (live) bump((x) => x + 1); }).catch(() => {}); return () => { live = false; }; }, [words]);

  const study = (l: Lesson) => onStudy({
    kind: 'custom', name: `${unit.title} · Lektion ${l.n}`, ids: l.cards.map((w) => w.id), course: unit.id,
  });
  const start = (s: Step) => {
    if (s.kind === 'film') openLayer('film');
    else if (s.kind === 'sheet') openLayer('sheet');
    else if (s.kind === 'story') openLayer('story');
    else if (s.kind === 'lesson') study(s.lesson);
    else if (s.kind === 'write') openLayer('write');
    else if (s.kind === 'test') setTest({ seed: Date.now() % 100000, run: 0 });
    else onUnit(s.unit.id);
  };

  // The test asks about the words this learner has studied here, once there are
  // enough of them; before that, about the unit's words, as a preview of the unit.
  const testIds = useMemo(() => {
    const m = words.filter(met);
    return (m.length >= 10 ? m : words).map((w) => w.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, test?.run]);
  const preset: QuizPreset = { key: testKey(unit.id), label: `Test · ${unit.title}`, blurb: unit.en, kinds: ['de-en', 'en-de', 'gender', 'cloze'], n: TEST_N, minutes: 6 };
  const items = useMemo(() => (test
    ? buildQuiz({ level: unit.level, n: TEST_N, kinds: preset.kinds, ids: testIds, seed: test.seed }, { words: WORDS })
    : []), [test, unit.level, testIds, preset.kinds]);

  if (test) {
    return (
      <div className="w-full max-w-[760px] mx-auto">
        <Quiz key={`${unit.id}-${test.seed}-${test.run}`} preset={preset} items={items} level={unit.level}
          onExit={() => setTest(null)}
          onRetry={() => setTest({ ...test, run: test.run + 1 })}
          onNew={() => setTest({ seed: Date.now() % 100000, run: test.run + 1 })}
          onPractise={(ids) => onStudy({ kind: 'custom', name: `Aus dem Test · ${unit.title}`, ids, course: unit.id })} />
      </div>
    );
  }

  const stepLabel = !step ? null
    : step.kind === 'film' ? `Film: ${film?.title ?? unit.focus}`
      : step.kind === 'sheet' ? `Übung: ${unit.focus}`
        : step.kind === 'story' ? `Read chapter ${chapter}`
        : step.kind === 'lesson' ? `Lektion ${step.lesson.n}: ${step.lesson.title}`
          : step.kind === 'write' ? 'Write'
            : step.kind === 'test' ? 'Take the unit test'
              : `Next unit: ${step.unit.title}`;
  const stepIcon = !step ? null
    : step.kind === 'film' ? <Play size={15} /> : step.kind === 'sheet' ? <ListChecks size={16} /> : step.kind === 'story' ? <BookOpen size={15} />
      : step.kind === 'lesson' ? <GraduationCap size={16} /> : step.kind === 'write' ? <PenLine size={15} />
        : step.kind === 'test' ? <ClipboardCheck size={15} /> : <ChevronRight size={16} />;

  return (
    <div className="w-full max-w-[760px] mx-auto">
      <button onClick={onBack} className="tap-44 inline-flex items-center gap-1.5 text-sm text-dim hover:text-txt mt-[9px] mb-3">
        <ArrowLeft size={16} /> <span lang="de" translate="no">Kurs</span> · {unit.level}
      </button>

      <Kicker className="block mb-0.5">
        {unit.level} · Einheit {n} of {units.length}
        {unit.strand && <> · <span className={unit.bridge ? 'text-accent' : ''}>{unit.bridge ? 'Brücke' : STRAND_LABEL[unit.strand]}</span></>}
      </Kicker>
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1">{unit.title}</h1>
      <p className="text-dim text-sm">{unit.en}</p>
      <p className="text-xs mt-2">
        <span className="text-dim">{lessons.length} lessons · {words.length} words · {pct}% known · about {hours(unitMinutes(unit))}</span>
      </p>
      <div className="h-1.5 rounded-full bg-panel2 mt-2 overflow-hidden" aria-hidden>
        <div className="h-full bg-green fill-in" style={{ width: `${pct}%` }} />
      </div>

      {step && (
        <button onClick={() => start(step)}
          className="tap-44 mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full key bg-key gleam text-key-ink font-semibold px-5 min-h-12 py-2 active:scale-[0.98] transition">
          {/* Wraps rather than truncates, as Kurs's *Weiter* does (2026-11-30). */}
          {stepIcon} <span lang="de" translate="no" className="text-balance leading-tight">{stepLabel}</span>
        </button>
      )}

      {/* The unit's six parts, as its contents. */}
      <ol className="-mx-3 sm:-mx-5 border-y border-line divide-y divide-line mt-6" aria-label="This unit">
        {film && (
          <Part icon={<Play size={15} className="translate-x-[1px]" />} done={seen.has(film.id)} label="Film"
            title={film.title} line={`${unit.focus} · ${film.minutes} min`} onClick={() => openLayer('film')} />
        )}
        <Part icon={<ListChecks size={16} />} done={!!mark} plain label="Übung" title={unit.focus}
          line={mark ? `Best: ${mark.best} of ${mark.of} at the first try` : `Try the idea out${practice.sheet ? `: ${practice.sheet.items.length} short questions` : ''}`}
          onClick={() => openLayer('sheet')} />
        {story && (
          <Part icon={<BookOpen size={15} />} done={read} label={`Kapitel ${chapter}`} title={story.title}
            line={`${story.en} · ${story.words} words`} onClick={() => openLayer('story')} />
        )}
        <Part icon={<GraduationCap size={16} />} done={metN === words.length} label="Lektionen"
          title={`${lessons.length} lessons, ${words.length} words`}
          line={`${metN} of ${words.length} studied`}
          onClick={() => document.getElementById('lessons')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />
        {story && (
          <Part icon={<PenLine size={15} />} done={wrote} label="Schreiben" title={story.task.de} line={story.task.en}
            onClick={() => openLayer('write')} />
        )}
        <Part icon={<ClipboardCheck size={15} />} done={!!best} label="Test"
          title={`${TEST_N} questions on this unit’s words`}
          line={best ? `Best: ${best.correct} of ${best.total}` : 'Meaning both ways, gender, words in context'}
          onClick={() => setTest({ seed: Date.now() % 100000, run: 0 })} />
      </ol>
      {waiting && (
        <p role="status" className="text-xs text-dim mt-2">
          {waitFailed
            ? `This ${layer === 'film' ? 'film' : layer === 'sheet' ? 'sheet' : layer === 'story' ? 'chapter' : 'writing task'} needs a connection the first time it opens.`
            : 'Fetching it…'}
        </p>
      )}

      <h2 id="lessons" className="text-lg font-bold mt-8 mb-2 scroll-mt-4">Lektionen</h2>
      <ol className="-mx-3 sm:-mx-5 border-y border-line divide-y divide-line">
        {lessons.map((l) => (
          <LessonRow key={l.id} lesson={l} open={open === l.id} next={step?.kind === 'lesson' && step.lesson.id === l.id}
            onToggle={() => setOpen((o) => (o === l.id ? null : l.id))} onStudy={() => study(l)} />
        ))}
      </ol>

      {n < units.length && (
        <button onClick={() => onUnit(units[n].id)}
          className="-mx-3 sm:-mx-5 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2.5rem)] px-3 sm:px-5 mt-6 border-y border-line py-4 flex items-center gap-3 text-left hover:bg-panel2 transition-colors">
          <span className="flex-1 min-w-0">
            <Kicker className="block">Einheit {n + 1}</Kicker>
            <span lang="de" translate="no" className="block text-lg font-semibold leading-tight">{units[n].title}</span>
            <span className="block text-xs text-dim">{units[n].en}</span>
          </span>
          <ChevronRight size={18} className="text-dim" />
        </button>
      )}

      <p className="text-2xs text-dim mt-5 max-w-[60ch]">
        Everything here is open, in any order. Films, practice, chapters and writing never grade. The lessons are Üben, and the test only reports.
      </p>

      <AnimatePresence>
        {layer === 'film' && beats && (
          <FilmPlayer key={beats.id} film={beats} unitTitle={unit.title} wordCount={lessons[0]?.cards.length ?? 0}
            onStudy={() => { setLayer(null); if (lessons[0]) study(lessons[0]); }}
            onClose={() => setLayer(null)} />
        )}
        {layer === 'sheet' && practice.sheet && (
          <UebungLayer key="sheet" sheet={practice.sheet} title={unit.focus} level={unit.level} back={unit.title}
            onLesson={lessons[0] ? () => { setLayer(null); study(lessons.find((l) => l.cards.some((w) => !met(w))) ?? lessons[0]); } : undefined}
            onClose={() => setLayer(null)} />
        )}
        {layer === 'story' && text && (
          <StoryLayer key="story" story={text} n={chapter} back={unit.title} onClose={() => setLayer(null)}
            onLesson={lessons[0] ? () => { setLayer(null); study(lessons[0]); } : undefined}
            onWrite={() => setLayer('write')} />
        )}
        {layer === 'write' && text && (
          <WriteLayer key="write" story={text} unitTitle={unit.title} back={unit.title}
            onClose={() => setLayer(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Part({ icon, done, label, title, line, onClick, plain }: {
  /** The title is English, or mixed. */
  plain?: boolean;
  icon: ReactNode; done: boolean; label: string; title: string; line: string; onClick: () => void;
}) {
  return (
    <li>
      <button onClick={onClick} className="w-full px-3 sm:px-5 py-3.5 flex items-center gap-3.5 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
        <span className={`grid place-items-center w-[40px] h-[40px] rounded-full flex-shrink-0 border-[1.5px] ${done ? 'border-green text-green' : 'border-line text-accent'}`} aria-hidden>
          {done ? <Check size={16} className="written" /> : icon}
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-2xs font-semibold uppercase tracking-widest text-dim">{label}</span>
          <span lang={plain ? undefined : 'de'} translate={plain ? undefined : 'no'} className="block font-semibold leading-snug">{title}</span>
          {/* Wraps: truncated, an accessibility text size kept *74 of 229 stu…*. */}
          <span className="block text-xs text-dim text-pretty">{line}</span>
        </span>
        <ChevronRight size={16} className="text-dim flex-shrink-0" />
      </button>
    </li>
  );
}

function LessonRow({ lesson, open, next, onToggle, onStudy }: {
  lesson: Lesson; open: boolean; next: boolean; onToggle: () => void; onStudy: () => void;
}) {
  const ws = lesson.cards;
  const k = known(ws);
  const fresh = ws.filter((w) => !met(w)).length;
  const done = fresh === 0;
  return (
    <li className={next ? 'bg-[color-mix(in_srgb,var(--color-accent)_7%,transparent)]' : ''}>
      <div className="px-3 sm:px-5 py-3 flex items-center gap-3">
        {/* The lesson's number in a ring that fills as its words become known. */}
        <span className={`relative grid place-items-center w-[40px] h-[40px] flex-shrink-0${next ? ' beckon' : ''}`} aria-hidden>
          <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
            <circle cx="20" cy="20" r="17" fill="none" stroke="var(--color-line)" strokeWidth="3" />
            <circle className="ring-fill" cx="20" cy="20" r="17" fill="none" stroke="var(--color-green)" strokeWidth="3"
              strokeDasharray={`${(2 * Math.PI * 17 * k).toFixed(1)} 200`} strokeLinecap="round" />
          </svg>
          {k >= 0.999 ? <Check size={14} className="text-green" /> : <span className="font-mono text-xs font-bold">{lesson.n}</span>}
        </span>
        <button onClick={onToggle} aria-expanded={open} className="flex-1 min-w-0 text-left">
          <span lang="de" translate="no" className="block font-semibold leading-snug">{lesson.title}</span>
          <span className="block text-xs text-dim">
            {ws.length} words{done ? ' · studied' : fresh < ws.length ? ` · ${fresh} new` : ''}
            {next && <span className="text-accent font-semibold"> · next</span>}
          </span>
        </button>
        <button onClick={onToggle} aria-label={open ? 'Hide the words' : 'Show the words'} className="tap-44 grid place-items-center w-[36px] h-[36px] text-dim">
          <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        <button onClick={onStudy}
          className={`tap-44 inline-flex items-center gap-1.5 rounded-full font-semibold text-sm px-3.5 h-9 active:scale-95 transition
            ${next ? 'key bg-key text-key-ink' : 'glass'}`}>
          <GraduationCap size={14} className={next ? '' : 'text-accent'} /> {done ? 'Again' : 'Learn'}
        </button>
      </div>
      {open && (
        <ul className="px-3 sm:px-5 pb-3 pl-[4.25rem] sm:pl-[4.75rem] flex flex-col gap-2">
          {ws.map((w) => (
            <li key={w.id} className="text-sm leading-snug">
              <span lang="de" translate="no" className="font-semibold">{w.term}</span>
              <span className="text-dim"> · {w.en}</span>
              {w.ex?.[0] && <span lang="de" translate="no" className="block text-xs text-dim italic">{w.ex[0].de}</span>}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

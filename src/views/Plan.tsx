// Der Stundenplan (2026-12-25; VISION, *The plan*).
//
// The learner says where and by when. Lexi says what that costs, in new words a day and
// in minutes a day all the way to the date, and then turns it into a school timetable:
// today's five subjects, the week ticked off in blue ink, and a ruler with the levels on
// it. Two of the five happen away from Lexi and are the learner's own tick, because a
// year of vocabulary without a year of listening and talking does not add up to a
// language, and an app that stayed quiet about that would be flattering itself.
//
// **What it is not.** Not a home screen: the front door is still a German word, and this
// is the third part of Üben. Not a gate and not a streak: a day off leaves its cells
// empty and nothing else happens. Not a judgement: it plans words and hours, and never
// says a learner is, or will be, a level.
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { BookOpen, ChevronRight, GraduationCap, Headphones, MessageCircle, RotateCcw } from 'lucide-react';
import UebenSwitch from '../components/UebenSwitch.tsx';
import Kicker from '../components/ui/Kicker.tsx';
import Button from '../components/ui/Button.tsx';
import LibraryBand from './library/LibraryBand.tsx';
import { loadChapters } from '../data/stories/load.ts';
import { nextUnit, unitCards, unitsFor, type Unit } from '../data/course.ts';
import { CHAPTERS } from '../data/course-index.ts';
import { HOEREN, SPRECHEN } from '../data/sprechen.ts';
import { estimateMinutes } from '../session.ts';
import { otherMinutes } from './kurs/UnitPage.tsx';
import {
  buildBriefing, goal, introducedToday, levelStats, planGoal, reviewLog, setGoal, statusOf, studyLevel, unmetAt,
} from '../store.ts';
import { useStore } from '../useStore.ts';
import { dayKey, dayLog, daysBetween, MAX_NEW, plan, setDay, setPlan, usePlan, type PlanSettings } from '../lib/plan-store.ts';
import { addDays, CLASS_HOURS, planCost, projected, READ_WORDS, type PlanCost } from '../lib/plan.ts';
import { fmt, haptic } from '../lib/ui.ts';
import { ALL_LEVELS, type CEFR } from '../types.ts';
import './plan/plan.css';

const WEEKDAY = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const;
const WEEKDAY_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'] as const;
const mondayIndex = (day: string) => (new Date(`${day}T12:00:00`).getDay() + 6) % 7;
const nice = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const span = (min: number) => (min < 60 ? `${Math.round(min / 5) * 5} min` : `${Math.floor(min / 60)} h${Math.round((min % 60) / 5) * 5 ? ` ${Math.round((min % 60) / 5) * 5}` : ''}`);

const metTotal = () => levelStats().reduce((n, l) => n + l.learned, 0);

interface Draft { goal: CEFR; by: string; week: number; hoeren: number; sprechen: number }

export default function Plan({ onToday, onKurs, onLibrary }: {
  onToday: () => void;
  onKurs: (level?: CEFR, unit?: string) => void;
  onLibrary: (book?: string) => void;
}) {
  useStore();
  usePlan();
  const today = dayKey();
  const level = studyLevel();
  const p = plan();
  const g = goal();
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState<Draft>(() => ({
    goal: g?.level ?? (ALL_LEVELS[Math.min(5, ALL_LEVELS.indexOf(level) + 2)]),
    by: g && g.date > today ? g.date : addDays(today, 365),
    week: p?.week ?? 6, hoeren: p?.hoeren ?? 30, sprechen: p?.sprechen ?? 15,
  }));
  useEffect(() => { loadChapters(level).catch(() => {}); }, [level]);

  // What is left, counted once per change in how many words were met.
  const metN = metTotal();
  const left = useMemo(() => {
    const unmet: Partial<Record<CEFR, number>> = {}, course: Partial<Record<CEFR, number>> = {};
    for (const l of ALL_LEVELS.slice(ALL_LEVELS.indexOf(level))) {
      unmet[l] = unmetAt(l);
      course[l] = unitsFor(l).reduce((n, u) => n + (unitShare(u) >= 0.8 ? 0 : otherMinutes(u)), 0);
    }
    return { unmet, course };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, metN]);
  const costOf = (d: Draft) => planCost({ today, goal: d.goal, by: d.by, week: d.week, ...left, hoeren: d.hoeren, sprechen: d.sprechen, minutesFor: estimateMinutes });

  const on = p && g ? { p, g, over: g.date < today } : null;
  const begin = () => {
    setGoal({ level: draft.goal, date: draft.by });
    // A changed plan keeps the day it began, so the pace it reports covers all of it.
    setPlan({ since: p?.since ?? today, met: p?.met ?? metN, week: draft.week, hoeren: draft.hoeren, sprechen: draft.sprechen });
    setEdit(false);
    haptic('grade');
  };

  return (
    <div className="plan w-full max-w-[760px] mx-auto">
      <UebenSwitch at="plan" onGo={(h) => { if (h === 'heute') onToday(); if (h === 'kurs') onKurs(); }} className="mt-[9px] mb-4" />
      {on && !edit ? (
        <Timetable on={on} level={level} cost={costOf({ goal: on.g.level, by: on.g.date, week: on.p.week, hoeren: on.p.hoeren, sprechen: on.p.sprechen })}
          today={today} onToday={onToday} onKurs={onKurs} onLibrary={onLibrary} onEdit={() => setEdit(true)} />
      ) : (
        <Setup draft={draft} level={level} cost={costOf(draft)} today={today} running={!!on}
          onDraft={(d) => setDraft((x) => ({ ...x, ...d }))} onBegin={begin}
          onCancel={on ? () => setEdit(false) : undefined}
          onDrop={on ? () => { setPlan(null); setEdit(false); } : undefined} />
      )}
    </div>
  );
}

const unitShare = (u: Unit) => {
  const ws = unitCards(u);
  return ws.length ? ws.filter((w) => statusOf(w.id) !== 'new').length / ws.length : 0;
};

/* ---- choosing ------------------------------------------------------------ */

const PRESETS = [{ d: 91, label: '3 months' }, { d: 182, label: '6 months' }, { d: 365, label: '1 year' }, { d: 730, label: '2 years' }] as const;

function Setup({ draft, level, cost, today, running, onDraft, onBegin, onCancel, onDrop }: {
  draft: Draft; level: CEFR; cost: PlanCost; today: string; running: boolean;
  onDraft: (d: Partial<Draft>) => void; onBegin: () => void; onCancel?: () => void; onDrop?: () => void;
}) {
  const goals = ALL_LEVELS.slice(ALL_LEVELS.indexOf(level));
  const chip = (on: boolean) => `tap-44 rounded-full h-10 px-3.5 text-sm font-semibold transition-colors ${on ? 'bg-key text-key-ink' : 'glass text-dim hover:text-txt'}`;
  return (
    <>
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1">Stundenplan</h1>
      <p className="text-dim text-sm max-w-[60ch] text-pretty">
        Say how far you want to go and by when. Lexi works out what each day has to hold, and shows you the last month as plainly as the first.
      </p>

      <fieldset className="mt-6">
        <legend className="text-base font-bold mb-2">Every word up to</legend>
        <div className="flex gap-1.5">
          {goals.map((l) => (
            <button key={l} aria-pressed={draft.goal === l} onClick={() => onDraft({ goal: l })}
              className={`${chip(draft.goal === l)} !px-0 flex-1 max-w-[4.5rem] font-mono`}>{l}</button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-base font-bold mb-2">In</legend>
        <div className="flex gap-1.5 flex-wrap items-center">
          {PRESETS.map((x) => (
            <button key={x.d} aria-pressed={draft.by === addDays(today, x.d)} onClick={() => onDraft({ by: addDays(today, x.d) })}
              className={chip(draft.by === addDays(today, x.d))}>{x.label}</button>
          ))}
          <label className="inline-flex flex-wrap max-w-full items-center gap-2 text-sm text-dim">
            <span>or by</span>
            <input type="date" value={draft.by} min={addDays(today, 14)} max={addDays(today, 3650)}
              onChange={(e) => { if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value) && e.target.value > today) onDraft({ by: e.target.value }); }}
              className="tap-44 min-w-[min(9.5rem,240px)] w-[min(10rem,240px)] max-w-full bg-panel2 border border-line rounded-md px-2.5 h-10 text-[length:min(0.875rem,24px)] leading-[normal] text-txt outline-none focus:border-accent" />
          </label>
        </div>
      </fieldset>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <Choice label="Days a week" value={draft.week} options={[4, 5, 6, 7]} onPick={(week) => onDraft({ week })} chip={chip} />
        <Choice label="Listening a day, min" value={draft.hoeren} options={[15, 30, 45, 60]} onPick={(hoeren) => onDraft({ hoeren })} chip={chip} />
        <Choice label="Speaking a day, min" value={draft.sprechen} options={[10, 15, 30, 45]} onPick={(sprechen) => onDraft({ sprechen })} chip={chip} />
      </div>

      <section aria-live="polite" className="mt-7 -mx-3 sm:-mx-5 px-3 sm:px-5 border-y border-line py-5">
        {cost.words === 0 ? (
          <p className="text-base">You have met every word up to {draft.goal}. Pick a higher level.</p>
        ) : (
          <>
            <p className="flex items-baseline gap-2 flex-wrap">
              <span className="font-mono text-4xl font-bold tabular-nums">{cost.perDay}</span>
              <span className="text-base">new words a study day, {fmt(cost.words)} in all</span>
            </p>
            {!cost.holds && cost.earliest && (
              <div className="mt-3 border-l-[3px] border-red pl-3 py-0.5">
                <p className="text-sm max-w-[56ch] text-pretty">
                  This date needs {Number.isFinite(cost.asked) ? fmt(cost.asked) : 'more than a day'} a day. Past {MAX_NEW} the reviews bury the new words,
                  so {MAX_NEW} is the most Lexi will plan. The earliest date that holds is {nice(cost.earliest)}.
                </p>
                <button onClick={() => onDraft({ by: cost.earliest! })} className="tap-44 mt-2 rounded-full glass px-4 h-10 text-sm font-semibold">
                  Use {nice(cost.earliest)}
                </button>
              </div>
            )}
            <Workload cost={cost} />
            <Lineal cost={cost} elapsed={0} />
            <Scale cost={cost} goal={draft.goal} />
          </>
        )}
      </section>

      <div className="mt-6 flex items-center gap-3 flex-wrap">
        <Button onClick={onBegin} disabled={cost.words === 0}>{running ? 'Keep this plan' : 'Make this my plan'}</Button>
        {onCancel && <Button variant="secondary" onClick={onCancel}>Cancel</Button>}
        {onDrop && <button onClick={onDrop} className="tap-44 text-sm text-dim underline underline-offset-2 hover:text-accent">Stop the plan</button>}
      </div>
      <p className="text-2xs text-dim mt-4 max-w-[60ch] text-pretty">
        A plan changes how many new words Lexi brings, and lifts the cap on daily reviews. Your cards and their schedule stay as they
        are, whether you change the plan or stop it. The goal is words met; your level is for you, a teacher or an examiner to say.
      </p>
    </>
  );
}

function Choice({ label, value, options, onPick, chip }: {
  label: string; value: number; options: number[]; onPick: (n: number) => void; chip: (on: boolean) => string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold mb-1.5">{label}</legend>
      <div className="flex gap-1.5">
        {options.map((n) => (
          <button key={n} aria-pressed={value === n} onClick={() => onPick(n)} className={`${chip(value === n)} !px-0 flex-1 max-w-[3.5rem] font-mono`}>{n}</button>
        ))}
      </div>
    </fieldset>
  );
}

/* ---- the cost, drawn ------------------------------------------------------ */

const PARTS = [
  { key: 'out', label: 'Reading, listening, speaking', color: 'var(--work-out)' },
  { key: 'course', label: 'New words and the course', color: 'var(--work-course)' },
  { key: 'review', label: 'Reviews', color: 'var(--work-review)' },
] as const;

/** Minutes a study day, month by month. The reviews sit on the baseline because they are
 *  the part that grows, and the growth is what the chart is for. */
function Workload({ cost }: { cost: PlanCost }) {
  const [at, setAt] = useState<number | null>(null);
  // At most twelve columns: a longer plan is read a few months at a time.
  const step = Math.ceil(cost.months.length / 12);
  const cols = cost.months.filter((_, i) => i % step === step - 1 || cost.months.length <= 12);
  const parts = cols.map((m) => ({ out: m.lesen + m.draussen, course: m.neu + m.kurs, review: m.wiederholen, total: m.total, m }));
  const max = Math.max(60, ...parts.map((x) => x.total));
  const sel = parts[at !== null && at < parts.length ? at : parts.length - 1];
  if (!sel) return null;
  const selN = cols.indexOf(sel.m);
  return (
    <div className="mt-5">
      <h2 className="text-base font-bold">Minutes a study day</h2>
      <p className="text-xs text-dim max-w-[56ch] text-pretty">
        From {span(cost.first)} in the first month to {span(cost.peak)} at the most. What you learn comes back, so the days get longer.
      </p>
      <div className="saeulen mt-3" role="group" aria-label="Minutes a study day, by month. Pick a month for its numbers.">
        {parts.map((x, i) => (
          <button key={x.m.day} className="saeule" aria-pressed={i === selN} onClick={() => setAt(i)} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}
            aria-label={`Month ${Math.ceil(x.m.day / 30.4)}: ${span(x.total)}`}>
            {PARTS.map((q) => (x[q.key] > 0
              ? <i key={q.key} style={{ height: `${(x[q.key] / max) * 100}%`, background: q.color }} /> : null))}
          </button>
        ))}
      </div>
      <div className="flex gap-[4px] mt-1" aria-hidden>
        {parts.map((x, i) => (
          <span key={x.m.day} className={`flex-1 text-center font-mono text-2xs tabular-nums ${i === selN ? 'font-bold' : 'text-dim'}`}>{Math.ceil(x.m.day / 30.4)}</span>
        ))}
      </div>
      <p className="text-2xs text-dim text-center">month</p>
      <dl className="mt-2 text-sm grid gap-1">
        <div className="flex items-baseline gap-2 font-semibold">
          <dt className="flex-1">Month {Math.ceil(sel.m.day / 30.4)}, around {sel.m.level}</dt>
          <dd className="font-mono tabular-nums">{span(sel.total)}</dd>
        </div>
        {[...PARTS].reverse().map((q) => (
          <div key={q.key} className="flex items-center gap-2">
            <dt className="flex-1 flex items-center gap-2"><span className="legende" style={{ background: q.color }} aria-hidden />{q.label}</dt>
            <dd className="font-mono tabular-nums">{Math.round(sel[q.key])} min</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The way there, as a ruler: one mark a level, and a red pointer for today. It starts
 *  where the plan did, so the pointer moves along it as the days pass. */
function Lineal({ cost, elapsed }: { cost: PlanCost; elapsed: number }) {
  const end = Math.max(1, elapsed + (cost.milestones[cost.milestones.length - 1]?.day ?? 1));
  return (
    <div className="mt-7">
      <h2 className="text-base font-bold mb-3">The way there</h2>
      <div className="lineal" style={{ '--ticks': Math.min(52, Math.max(8, Math.round(end / 7))) } as React.CSSProperties} aria-hidden>
        <span className="lineal-heute" style={{ left: `${(elapsed / end) * 100}%` }} />
        {cost.milestones.map((m, i) => {
          const from = i ? cost.milestones[i - 1].day : -elapsed;
          return (
            <span key={m.level} className="lineal-mark" style={{ left: `${Math.min(99.6, ((elapsed + m.day) / end) * 100)}%` }}>
              {(m.day - from) / end > 0.07 && <span>{m.level}</span>}
            </span>
          );
        })}
      </div>
      <ul className="mt-3 text-sm">
        {cost.milestones.map((m) => (
          <li key={m.level} className="flex items-baseline gap-2 py-0.5">
            <span className="font-mono font-bold w-[2.2rem]">{m.level}</span>
            <span className="flex-1">{fmt(m.words)} words</span>
            <span className="text-dim tabular-nums">met by {nice(m.date)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Scale({ cost, goal: to }: { cost: PlanCost; goal: CEFR }) {
  const [lo, hi] = CLASS_HOURS[to];
  return (
    <p className="mt-5 text-sm max-w-[58ch] text-pretty">
      That is about <span className="font-mono font-bold">{fmt(cost.hours)}</span> hours in all. For scale, the Goethe-Institut
      reckons with {hi ? `${lo} to ${hi}` : `${lo} or more`} class hours from zero to {to}, homework not counted.
    </p>
  );
}

/* ---- the running plan ----------------------------------------------------- */

function Timetable({ on, level, cost, today, onToday, onKurs, onLibrary, onEdit }: {
  on: { p: PlanSettings; g: { level: CEFR; date: string }; over: boolean };
  level: CEFR; cost: PlanCost; today: string;
  onToday: () => void; onKurs: (l?: CEFR, u?: string) => void; onLibrary: (b?: string) => void; onEdit: () => void;
}) {
  const { p, g } = on;
  const due = useMemo(() => buildBriefing().dueTotal, []);
  const log = dayLog(today);
  const cards = reviewLog();
  const perDay = planGoal()?.perDay ?? 0;
  const introduced = introducedToday();
  const units = unitsFor(level);
  const unit = nextUnit(units, unitShare);
  const wantRead = READ_WORDS[level];
  const books = ALL_LEVELS.indexOf(level) >= 3;
  const chapter = unit && CHAPTERS[unit.id];
  const say = SPRECHEN[level][mondayIndex(today)];

  const done = {
    wiederholen: due === 0 && (cards[today]?.n ?? 0) > 0,
    kurs: perDay > 0 ? introduced >= perDay : true,
    lesen: (log.lesen ?? 0) >= wantRead,
    hoeren: (log.hoeren ?? 0) > 0,
    sprechen: (log.sprechen ?? 0) > 0,
  };
  const n = Object.values(done).filter(Boolean).length;
  const wd = mondayIndex(today);
  const week = WEEKDAY.map((_, i) => addDays(today, i - wd));
  const metNow = metTotal();
  const lands = projected({ today, since: p.since, metThen: p.met, metNow, left: cost.words });
  const planned = Math.max(1, daysBetween(p.since, g.date));

  return (
    <>
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <Kicker className="block mb-0.5">{g.level} by {nice(g.date)}</Kicker>
          <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl">{WEEKDAY_LONG[wd]}</h1>
        </div>
        {n === 5 && <span lang="de" translate="no" className="stamp stamp-in text-red text-lg mt-1">Fertig</span>}
      </div>
      <p className="text-sm text-dim mt-1">
        {n === 5 ? 'That is the whole day. Anything after this is extra.' : n === 0 ? 'Five subjects today, in any order.' : `${n} of 5 done.`}
      </p>

      <ol className="-mx-3 sm:-mx-5 border-y border-line divide-y divide-line mt-5" aria-label="Today">
        <Fach icon={<RotateCcw size={17} />} name="Wiederholen" done={done.wiederholen} onClick={onToday}
          line={due > 0 ? `${fmt(due)} words are due · about ${estimateMinutes(due)} min` : done.wiederholen ? 'Nothing left to review today' : 'Nothing is due yet'} />
        <Fach icon={<GraduationCap size={18} />} name="Kurs" done={done.kurs} onClick={() => onKurs(level, unit?.id)}
          line={<>{Math.min(introduced, perDay)} of {perDay} new words{unit && <> · <span lang="de" translate="no">{unit.title}</span></>}</>}
          part={perDay ? introduced / perDay : 1} />
        <Fach icon={<BookOpen size={17} />} name="Lesen" done={done.lesen}
          onClick={() => (books ? onLibrary() : onKurs(level, unit?.id))}
          line={<>{fmt(log.lesen ?? 0)} of {fmt(wantRead)} words{books ? <> · <span lang="de" translate="no">Bibliothek</span></> : chapter && <> · Kapitel {chapter.n}, <span lang="de" translate="no">{chapter.title}</span></>}</>}
          part={(log.lesen ?? 0) / wantRead} />
        <Fach icon={<Headphones size={17} />} name="Hören" done={done.hoeren} tick
          onClick={() => { setDay('hoeren', done.hoeren ? 0 : p.hoeren); haptic('grade'); }}
          line={`${p.hoeren} min away from Lexi`} more={HOEREN[level]} />
        <Fach icon={<MessageCircle size={17} />} name="Sprechen" done={done.sprechen} tick
          onClick={() => { setDay('sprechen', done.sprechen ? 0 : p.sprechen); haptic('grade'); }}
          line={`${p.sprechen} min aloud, to anybody`}
          more={<><span lang="de" translate="no" className="text-txt font-semibold">{say.de}</span> {say.en} Say it three times, faster each time.</>} />
      </ol>

      <h2 className="text-lg font-bold mt-8 mb-2">This week</h2>
      <table className="stundenplan">
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Subject</span></th>
            {WEEKDAY.map((d, i) => <th key={d} scope="col" lang="de" translate="no" className={i === wd ? 'heute' : undefined}>{d}</th>)}
          </tr>
        </thead>
        <tbody>
          {([
            ['Wörter', (d: string) => (cards[d]?.n ?? 0) > 0],
            ['Lesen', (d: string) => (dayLog(d).lesen ?? 0) > 0],
            ['Hören', (d: string) => (dayLog(d).hoeren ?? 0) > 0],
            ['Sprechen', (d: string) => (dayLog(d).sprechen ?? 0) > 0],
          ] as const).map(([name, did]) => (
            <tr key={name}>
              <th scope="row" lang="de" translate="no">{name}</th>
              {week.map((d, i) => (
                <td key={d} className={i === wd ? 'heute' : undefined}>
                  {did(d) ? <Haken fresh={i === wd} label="done" /> : <span className="sr-only">{i > wd ? 'ahead' : 'empty'}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-2xs text-dim mt-1.5">{p.week} study days a week. An empty day is a day off, and nothing is lost by it.</p>

      {on.over ? (
        <p className="mt-7 text-base max-w-[56ch] text-pretty">
          {nice(g.date)} has passed, with {fmt(cost.words)} words of the plan still to meet. Pick a new date to carry on; everything you learned is here.
        </p>
      ) : (
        <>
          <Lineal cost={cost} elapsed={daysBetween(p.since, today)} />
          <p className="mt-4 text-sm max-w-[58ch] text-pretty">
            Day {fmt(daysBetween(p.since, today) + 1)} of {fmt(planned)}. {fmt(Math.max(0, metNow - p.met))} words met since you began.{' '}
            {lands === null
              ? 'After a week Lexi can say where your own pace leads.'
              : lands <= g.date
                ? <>At your own pace so far, the last word is met around <span className="font-semibold">{nice(lands)}</span>.</>
                : <>At your own pace so far, that is <span className="font-semibold">{nice(lands)}</span>, later than you planned. More days a week or a later date would both close the gap.</>}
          </p>
          {!cost.holds && cost.earliest && (
            <p className="mt-2 text-sm max-w-[58ch] text-pretty">The date now asks for more than {MAX_NEW} new words a day. {nice(cost.earliest)} is the earliest that holds.</p>
          )}
        </>
      )}

      <LibraryBand onOpen={onLibrary} />

      <div className="mt-6 flex gap-3 flex-wrap">
        <Button variant="secondary" onClick={onEdit}>{on.over ? 'Pick a new date' : 'Change the plan'}</Button>
      </div>
    </>
  );
}

function Fach({ icon, name, line, more, done, part, tick = false, onClick }: {
  icon: ReactNode; name: string; line: ReactNode; more?: ReactNode; done: boolean;
  /** How far through it is, 0 to 1: drawn round the icon. */
  part?: number;
  /** The learner's own tick, for what Lexi cannot see. */
  tick?: boolean;
  onClick: () => void;
}) {
  const c = 2 * Math.PI * 19;
  return (
    <li>
      <button onClick={onClick} role={tick ? 'checkbox' : undefined} aria-checked={tick ? done : undefined}
        className="w-full px-3 sm:px-5 py-3.5 flex items-start gap-3.5 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
        <span className={`relative grid place-items-center w-[44px] h-[44px] flex-shrink-0 ${done ? '' : 'text-accent'}`} aria-hidden>
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            {tick
              ? <rect x="5" y="5" width="34" height="34" rx="4" fill="none" stroke={done ? 'var(--color-txt)' : 'var(--color-dim)'} strokeWidth="1.75" />
              : <circle cx="22" cy="22" r="19" fill="none" stroke="var(--color-line)" strokeWidth="3" />}
            {!tick && part !== undefined && part > 0 && (
              <circle cx="22" cy="22" r="19" fill="none" stroke="var(--color-green)" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${(c * Math.min(1, part)).toFixed(1)} 200`} />
            )}
          </svg>
          {done ? <Haken fresh /> : icon}
        </span>
        <span className="flex-1 min-w-0">
          <span lang="de" translate="no" className="block text-lg font-semibold leading-tight">{name}</span>
          <span className="block text-sm text-dim text-pretty">{line}</span>
          {more && <span className="block text-sm text-dim text-pretty mt-1">{more}</span>}
        </span>
        {!tick && <ChevronRight size={17} className="text-dim flex-shrink-0 self-center" />}
      </button>
    </li>
  );
}

function Haken({ fresh = false, label }: { fresh?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`haken relative ${fresh ? 'haken-neu' : ''}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d="M4.5 13.2 9.6 19 20.5 4.2" />
    </svg>
  );
}

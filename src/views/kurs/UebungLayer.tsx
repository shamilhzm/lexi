// A unit's practice sheet (2026-12-25): the film's idea, tried out.
//
// The course explained grammar and never let anybody use it. A year from nothing to C2
// needs both, so every unit has a sheet of about nine items: choose, write, put in
// order. It is marked the way a school exercise book is: an answer at once with its
// reason, and at the end the *Verbesserung*, every wrong item done again.
//
// It never writes a schedule. A sheet practises a rule, FSRS holds words, and one
// answer says nothing reliable about the other (VISION, *Practice sheets*). What is
// kept is the best first pass, in `lexi.kurs.v1`, beside the chapters read.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, GraduationCap, Lightbulb, RotateCcw, X } from 'lucide-react';
import Layer from '../../components/Layer.tsx';
import Button from '../../components/ui/Button.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import Snips from '../../components/Snips.tsx';
import UmlautBar from '../../components/UmlautBar.tsx';
import { checkTyped, chipsOf, marked, matchOrder, optionOrder, sentence, solved, type Item, type Sheet } from '../../lib/uebung.ts';
import { recordSheet } from '../../lib/kurs-store.ts';
import { DE } from '../../lib/german.ts';
import { chime } from '../../lib/sound.ts';
import { haptic } from '../../lib/ui.ts';
import { singleKeysOn } from '../../store.ts';
import '../paper.css';
import './uebung.css';

/** Prose with its German marked as German, for the screen reader and the browser. */
export function Marked({ children }: { children: string }) {
  return <>{marked(children).map((p, i) => (p.de
    ? <i key={i} lang="de" translate="no" className="font-semibold not-italic">{p.text}</i>
    : <span key={i}>{p.text}</span>))}</>;
}

interface Answer { ok: boolean; said: string; spelling?: string }

const ASK: Record<Item['kind'], string> = { wahl: 'Was passt?', schreib: 'Ergänze.', ordne: 'Bring den Satz in Ordnung.' };

export default function UebungLayer({ sheet, title, level, back, onClose, onLesson }: {
  sheet: Sheet;
  /** The unit's grammar idea, as its film has it. */
  title: string;
  level: string;
  back: string;
  onClose: () => void;
  onLesson?: () => void;
}) {
  const n = sheet.items.length;
  const [seed, setSeed] = useState(() => Date.now() % 9973);
  // The items still to do in this round: all of them, then the wrong ones once more.
  const [queue, setQueue] = useState<number[]>(() => sheet.items.map((_, i) => i));
  const [at, setAt] = useState(0);
  const [round, setRound] = useState<1 | 2>(1);
  const [first, setFirst] = useState<(Answer | undefined)[]>([]);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [draft, setDraft] = useState('');
  const [placed, setPlaced] = useState<number[]>([]);
  const [rule, setRule] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const why = useRef<HTMLDivElement>(null);

  const done = at >= queue.length;
  const ix = queue[at];
  const it = done ? null : sheet.items[ix];
  const right = first.filter((a) => a?.ok).length;
  const chips = useMemo(() => (it?.kind === 'ordne' ? chipsOf(it, seed + ix) : []), [it, seed, ix]);
  const order = useMemo(() => (it?.kind === 'wahl' ? optionOrder(it, seed + ix) : []), [it, seed, ix]);

  // Three articles fit in a row, and a row leaves the question on an SE's screen.
  const short = it?.kind === 'wahl' && it.options.every((o) => o.length <= (it.options.length === 2 ? 12 : 7));

  const give = (a: Answer) => {
    if (answer) return;
    setAnswer(a);
    if (round === 1) setFirst((f) => { const next = [...f]; next[ix] = a; return next; });
    haptic(a.ok ? 'grade' : 'wrong');
    chime(a.ok);
  };
  const choose = (k: number) => { if (it?.kind === 'wahl') give({ ok: k === it.answer, said: it.options[k] }); };
  const ready = it?.kind === 'schreib' ? !!draft.trim() : it?.kind === 'ordne' ? placed.length === chips.length : false;
  const check = () => {
    if (!it || !ready) return;
    if (it.kind === 'schreib') give({ ...checkTyped(it, draft), said: draft.trim() });
    if (it.kind === 'ordne') { const said = placed.map((k) => chips[k]); const hit = matchOrder(it, said); give({ ok: !!hit, said: sentence(hit ?? said, it.end) }); }
  };

  const clear = () => { setAnswer(null); setDraft(''); setPlaced([]); };
  const next = () => {
    // A correction that is wrong again comes back at the end, until every item has been
    // right once.
    const redo = round === 2 && answer && !answer.ok;
    clear();
    if (redo) setQueue([...queue, ix]);
    if (redo || at + 1 < queue.length) { setAt(at + 1); return; }
    const wrong = sheet.items.map((_, i) => i).filter((i) => !first[i]?.ok);
    if (round === 1) recordSheet(sheet.unit, right, n);
    if (round === 1 && wrong.length) { setRound(2); setQueue(wrong); setAt(0); return; }
    setAt(queue.length);
  };
  const again = () => { clear(); setSeed((s) => s + 17); setQueue(sheet.items.map((_, i) => i)); setAt(0); setRound(1); setFirst([]); };

  // The next item starts at the top, and VoiceOver with it. The layer's own scroller is
  // moved, never `scrollIntoView`: while the layer slides in, that one scrolled the
  // whole app sideways to reach it. Not on the first item, where the layer has focus.
  const began = useRef(false);
  useEffect(() => {
    if (!began.current) { began.current = true; return; }
    top.current?.closest('.overflow-y-auto')?.scrollTo({ top: 0 });
    top.current?.focus({ preventScroll: true });
  }, [at, round, done]);

  useEffect(() => { if (answer) why.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [answer]);

  const keys = useRef({ choose, next, check, answered: !!answer, order, ready });
  useEffect(() => { keys.current = { choose, next, check, answered: !!answer, order, ready }; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = keys.current;
      const typing = (e.target as HTMLElement | null)?.tagName === 'INPUT';
      const button = (e.target as HTMLElement | null)?.tagName === 'BUTTON';
      const d = Number(e.key);
      if (!typing && !k.answered && singleKeysOn() && d >= 1 && d <= k.order.length) { e.preventDefault(); k.choose(k.order[d - 1]); }
      else if (e.key === 'Enter' && !button) { if (k.answered) { e.preventDefault(); k.next(); } else if (k.ready) { e.preventDefault(); k.check(); } }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Nothing to press while a choice waits: an empty footer hid the last choice on an SE.
  const footer = done || (it?.kind === 'wahl' && !answer) ? undefined : (
    <div className="max-w-[560px] mx-auto">
      {answer
        ? <Button block data-focus-next {...DE} onClick={next}>{at + 1 < queue.length || !answer.ok || (round === 1 && right < n) ? 'Weiter' : 'Ergebnis'} <ArrowRight size={16} /></Button>
        : it?.kind !== 'wahl' && (
          <Button block {...DE} onClick={check} aria-disabled={!ready || undefined} className={ready ? '' : 'opacity-40'}>Prüfen</Button>
        )}
    </div>
  );

  return (
    <Layer side="right" label={`Übung · ${title}`} back={back} onClose={onClose} footer={footer}>
      <div ref={top} tabIndex={-1} className="pb-6 max-w-[560px] mx-auto outline-none">
        <Kicker tone="accent" className="block"><span lang="de" translate="no">{round === 2 && !done ? 'Verbesserung' : 'Übung'}</span> · {level}</Kicker>
        <h2 className="display text-xl leading-tight mt-0.5">{title}</h2>

        {done ? (
          <Result sheet={sheet} first={first} right={right} onAgain={again} onLesson={onLesson} onClose={onClose} />
        ) : it && (
          <>
            <div className="flex gap-1 mt-3" role="img" aria-label={round === 1 ? `Question ${at + 1} of ${n}, ${right} right so far` : `Correction ${at + 1} of ${queue.length}`}>
              {(round === 1 ? sheet.items.map((_, i) => i) : queue).map((i, k) => (
                <span key={k} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  round === 1
                    ? first[i] ? (first[i]!.ok ? 'bg-green' : 'bg-red') : k === at ? 'bg-key' : 'bg-panel2'
                    : k < at || (k === at && answer?.ok) ? 'bg-green' : k === at ? 'bg-key' : 'bg-panel2'}`} />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 mt-3">
              <span className="text-sm text-dim" lang="de" translate="no">{ASK[it.kind]}</span>
              <button onClick={() => setRule((r) => !r)} aria-expanded={rule}
                className="tap-44 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                <Lightbulb size={15} /> {rule ? 'Hide the rule' : 'Show the rule'}
              </button>
            </div>
            {rule && <p className="text-sm leading-relaxed border-l-2 border-accent pl-3 mt-1"><Marked>{sheet.rule}</Marked></p>}

            <div className="sheet karo mt-2">
              <span className="sheet-n" aria-hidden>{ix + 1}.</span>
              <Prompt item={it} answer={answer} />
              {it.kind === 'ordne' && (
                <Order chips={chips} placed={placed} answer={answer} end={it.end} onChange={setPlaced} />
              )}
              {it.kind === 'schreib' && !answer && <Write value={draft} onChange={setDraft} onEnter={check} />}
              {/* The reason stands on the sheet, under the sentence it is about, as a teacher
                  writes it: below the choices, *Weiter* covered it on an SE. */}
              <div role="status" ref={why}>
                {answer && (
                  <p className="text-sm leading-relaxed mt-3">
                    <b className={answer.ok ? 'text-green' : 'text-red-txt'}>
                      {answer.ok ? (answer.spelling ? <>Right, but spelled <span lang="de" translate="no">{answer.spelling}</span>.</> : 'Right.') : 'Not quite.'}
                    </b>{' '}<Marked>{it.why}</Marked>
                  </p>
                )}
              </div>
            </div>

            {it.kind === 'wahl' && (
              <div className={`choices grid gap-2 mt-4 ${short ? it.options.length === 2 ? 'grid-cols-2' : 'grid-cols-3' : ''}`}>
                {order.map((k, pos) => {
                  const key = !!answer && k === it.answer;
                  const miss = !!answer && !answer.ok && it.options[k] === answer.said;
                  return (
                    <button key={k} onClick={() => choose(k)} disabled={!!answer} data-verdict={key && answer.ok ? 'right' : miss ? 'wrong' : undefined} {...(it.en ? {} : { lang: 'de', translate: 'no' as const })}
                      className={`tap-44 w-full rounded-md border-2 px-4 py-3 text-base font-semibold transition-colors disabled:pointer-events-none flex items-center gap-2 ${short ? 'justify-center !px-2' : 'text-left'}
                        ${key ? 'border-green bg-knew' : miss ? 'border-red bg-again' : answer ? 'border-line bg-panel2 text-dim' : 'border-line bg-card hover:border-accent'}`}>
                      {!answer && <kbd aria-hidden className="hidden sm:grid place-items-center w-[1.8em] h-[1.8em] rounded border border-line font-mono text-2xs text-dim flex-shrink-0">{pos + 1}</kbd>}
                      {key && <Check size={16} className="flex-shrink-0" aria-label="right" />}
                      {miss && <X size={16} className="flex-shrink-0 text-red-txt" aria-label="your answer" />}
                      <span className={miss ? 'pen' : ''}>{it.options[k]}</span>
                      {key && answer.ok && <Snips />}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </Layer>
  );
}

function Prompt({ item, answer }: { item: Item; answer: Answer | null }): ReactNode {
  if (item.kind === 'ordne') {
    return (
      <>
        <p className="text-lg font-semibold leading-snug"><Marked>{item.prompt}</Marked></p>
        {answer && !answer.ok && <p lang="de" translate="no" className="text-lg font-bold leading-snug mt-2"><span className="swash swash-in">{solved(item)}</span></p>}
      </>
    );
  }
  if (!item.prompt.includes('___')) return <p className="text-lg font-semibold leading-snug"><Marked>{item.prompt}</Marked></p>;
  const [before, after] = item.prompt.split('___');
  const key = item.kind === 'wahl' ? item.options[item.answer] : item.answers[0];
  // The bracket is a note to the learner, not part of the sentence.
  // In a written item it is the word to use, and once that is written it has done its job.
  const note = (s: string) => (item.kind === 'schreib' && answer ? s.replace(/\s*\([^)]*\)/, '') : s).split(/(\([^)]*\))/g).map((x, i) => (x.startsWith('(')
    ? <span key={i} className="text-base font-normal text-dim">{x}</span> : x));
  return (
    <p lang="de" translate="no" className="text-xl font-semibold leading-relaxed">
      {note(before)}
      {answer
        ? <>{!answer.ok && <><span className="pen text-lg">{answer.said}</span>{' '}</>}<span className="swash swash-in">{answer.ok ? answer.spelling ?? answer.said : key}{answer.ok && item.kind === 'schreib' && <Snips />}</span></>
        : <span className="gap" role="img" aria-label="Lücke">&nbsp;</span>}
      {note(after)}
    </p>
  );
}

function Write({ value, onChange, onEnter }: { value: string; onChange: (s: string) => void; onEnter: () => void }) {
  const box = useRef<HTMLInputElement>(null);
  // Only with a real keyboard: on a phone it would cover the question it asks.
  useEffect(() => { if (matchMedia('(pointer: fine)').matches) box.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="mt-4">
      <input ref={box} value={value} onChange={(e) => onChange(e.target.value)} lang="de" translate="no" aria-label="Your answer"
        autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done"
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter(); } }}
        className="w-full bg-card border-2 border-line focus:border-accent rounded-md px-4 py-3 text-xl font-semibold outline-none" />
      <div className="mt-2"><UmlautBar targetRef={box} value={value} onChange={onChange} /></div>
    </div>
  );
}

/** Pieces of a sentence and the line they go on. A tap moves a piece, and a second tap
 *  on the line takes it back. The piece just pressed is gone, so each group takes the
 *  focus it leaves (lib/keepFocus.ts). */
function Order({ chips, placed, answer, end, onChange }: {
  chips: string[]; placed: number[]; answer: Answer | null; end: string; onChange: (p: number[]) => void;
}) {
  const reduce = useReducedMotion();
  const cap = (s: string, first: boolean) => (first ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  if (answer) {
    return answer.ok
      ? <p lang="de" translate="no" className="text-lg font-bold leading-snug mt-2"><span className="swash swash-in">{answer.said}<Snips /></span></p>
      : <p lang="de" translate="no" className="pen text-base mt-2">{answer.said}</p>;
  }
  return (
    <div className="mt-3" lang="de" translate="no">
      <div className="sheet-line" data-focus-scope role="group" aria-label="Your sentence">
        {placed.map((k, i) => (
          <motion.button key={k} layoutId={reduce ? undefined : `chip-${k}`} transition={{ type: 'spring', stiffness: 520, damping: 38 }}
            className="chip" aria-label={`${chips[k]}, take back`}
            onClick={() => { onChange(placed.filter((p) => p !== k)); }}>
            {cap(chips[k], i === 0)}
          </motion.button>
        ))}
        {placed.length === chips.length && <span className="text-xl font-bold" aria-hidden>{end}</span>}
      </div>
      <div className="flex flex-wrap gap-1.5 mt-4" data-focus-scope role="group" aria-label="Pieces">
        {chips.map((c, k) => (placed.includes(k)
          ? <span key={k} className="chip chip-gone" aria-hidden>{c}</span>
          : (
            <motion.button key={k} layoutId={reduce ? undefined : `chip-${k}`} transition={{ type: 'spring', stiffness: 520, damping: 38 }}
              className="chip" onClick={() => { onChange([...placed, k]); }}>{c}</motion.button>
          )))}
      </div>
    </div>
  );
}

/** The sheet handed back: every sentence as it should read, the slips in red beside it. */
function Result({ sheet, first, right, onAgain, onLesson, onClose }: {
  sheet: Sheet; first: (Answer | undefined)[]; right: number;
  onAgain: () => void; onLesson?: () => void; onClose: () => void;
}) {
  const n = sheet.items.length;
  const stamp = right === n ? 'Fehlerfrei' : right / n >= 0.75 ? 'Gut' : 'Verbessert';
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-4">
        <p className="display text-5xl tabular-nums leading-none">{right}<span className="text-dim text-2xl font-semibold">/{n}</span></p>
        <span role="status" lang="de" translate="no" className={`stamp stamp-in text-base ${right === n ? 'text-green' : 'text-accent'}`}>{stamp}</span>
      </div>
      <p className="text-sm text-dim mt-3">
        {right === n ? 'Every answer right the first time.' : 'Right the first time. You have corrected the rest, and that is where most of the learning is.'}
      </p>
      <p className="text-sm leading-relaxed border-l-2 border-accent pl-3 mt-4"><Marked>{sheet.rule}</Marked></p>

      <div className="flex flex-wrap gap-2 mt-5">
        {onLesson && <Button onClick={onLesson}><GraduationCap size={16} /> Study the words</Button>}
        <Button variant="secondary" onClick={onAgain}><RotateCcw size={14} /> Do it again</Button>
        <Button variant="quiet" onClick={onClose}>Close</Button>
      </div>

      <ol className="sheet karo mt-6 flex flex-col gap-3" aria-label="Your sheet">
        {sheet.items.map((it, i) => {
          const a = first[i];
          return (
            <li key={i}>
              <span className="sheet-n" aria-hidden>{i + 1}.</span>
              <span className="flex items-baseline gap-2">
                {a?.ok ? <Check size={14} className="text-green flex-shrink-0 self-center" aria-label="right" /> : <X size={14} className="text-red-txt flex-shrink-0 self-center" aria-label="corrected" />}
                <span lang="de" translate="no" className="font-semibold leading-snug">
                  {it.kind !== 'ordne' && !it.prompt.includes('___') ? `${it.prompt.replace(/_/g, '')} → ${solved(it)}` : solved(it).replace(/\s*\([^)]*\)/g, '')}
                  {a && !a.ok && <span className="pen block text-sm font-normal mt-0.5">{a.said}</span>}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-2xs text-dim mt-4 max-w-[60ch]">A practice sheet keeps your best first pass and nothing else. It never changes when a word comes back.</p>
    </div>
  );
}

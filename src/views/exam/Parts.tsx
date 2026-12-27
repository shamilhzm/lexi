// The five item types, rendered as the paper prints them.
//
// One rule runs through all of them: the answer sheet is a *sheet*. Every item
// in a Teil is on one scrollable surface, numbered as telc numbers it (1–60
// continuously, not 1–5 five times), because a real candidate skips item 14,
// answers 15–20 and comes back — and a wizard that shows one question at a time
// makes that impossible while feeling more modern.
//
// `reveal` is the only mode switch. Before it, the sheet says nothing about
// whether an answer is right; after it, every item shows the key and the reason.
// Nothing in between — a paper that turns a chip green as you tap it is not a
// practice exam, it is a quiz.
import { DE } from '../../lib/german.ts';
import { onRovingKeys, rovingTab } from '../../lib/roving.ts';
import { Check, X } from 'lucide-react';
import Card from '../../components/ui/Card.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import { clozeSegments, fmtPoints as fmtPts, type AdsPart, type ClozePart, type MatchPart, type McPart, type Part, type Responses, type TfPart } from '../../lib/exam.ts';
import Rich from './Rich.tsx';

export interface PartProps {
  part: Part;
  responses: Responses;
  onAnswer: (n: number, key: string) => void;
  /** Show the key and the explanation. */
  reveal: boolean;
  /** Time is up, or the part has been checked — the sheet is read-only. */
  locked: boolean;
}

export default function PartView(props: PartProps) {
  const { part } = props;
  return (
    <div className="w-full">
      <Rubric part={part} />
      {part.kind === 'match' && <MatchView {...props} part={part} />}
      {part.kind === 'mc' && <McView {...props} part={part} />}
      {part.kind === 'ads' && <AdsView {...props} part={part} />}
      {part.kind === 'cloze' && <ClozeView {...props} part={part} />}
      {part.kind === 'tf' && <TfView {...props} part={part} />}
    </div>
  );
}

function Rubric({ part }: { part: Part }) {
  const first = part.items[0]?.n;
  const last = part.items[part.items.length - 1]?.n;
  return (
    <div className="mb-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
        <h2 {...DE} className="text-lg sm:text-xl font-bold">{part.label}</h2>
        <span {...DE} className="font-mono text-2xs text-dim tabular-nums">
          {part.skill} · {first}–{last} · {fmtPts(part.items.length * part.pointsPerItem)} Punkte
        </span>
      </div>
      <Card tone="sunken" pad="sm" className="text-sm">
        <p {...DE} className="leading-relaxed">{part.rubric}</p>
        <p className="text-dim text-xs mt-2 leading-relaxed"><Rich>{part.rubricEn}</Rich></p>
      </Card>
    </div>
  );
}


// ---- the shared answer control ---------------------------------------------
// One grid of letters, used by three of the five item types. Squares rather than
// pills because a letter key is a *coordinate*, not a word, and because 44px
// squares survive a phone where thirteen labelled buttons in a row would not.

function LetterGrid({ keys, value, answer, reveal, disabled, onPick, label }: {
  keys: string[];
  value?: string;
  answer: string;
  reveal: boolean;
  disabled: boolean;
  onPick: (k: string) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" tabIndex={-1} {...DE} aria-label={label} onKeyDown={onRovingKeys} className="flex flex-wrap gap-1.5">
      {keys.map((k, n) => {
        const picked = value === k;
        const isKey = reveal && k === answer;
        const isMiss = reveal && picked && k !== answer;
        return (
          <button
            key={k}
            role="radio"
            aria-checked={picked}
            tabIndex={rovingTab(picked, value != null && keys.includes(value), n)}
            aria-label={`${label}: ${k}`}
            disabled={disabled}
            onClick={() => onPick(k)}
            className={`tap-44-sq grid place-items-center w-[2.6em] h-[2.6em] rounded-md border font-mono text-sm font-bold
              transition-colors disabled:pointer-events-none
              ${isKey ? 'border-green bg-green-d text-green'
                : isMiss ? 'border-red bg-red-d text-red-txt'
                : picked ? 'border-accent bg-accent text-bg'
                : 'border-line bg-panel2 text-dim hover:border-accent hover:text-accent'}`}
          >
            {k}
          </button>
        );
      })}
    </div>
  );
}

/** The verdict strip under an item once the keys are out. */
function Why({ n, given, answer, why, reveal }: {
  n: number; given?: string; answer: string; why?: string; reveal: boolean;
}) {
  if (!reveal) return null;
  const right = given === answer;
  return (
    <div className={`mt-2 flex items-start gap-2 rounded-md px-2.5 py-2 text-xs leading-relaxed
      ${right ? 'bg-green-d' : 'bg-red-d'}`}>
      <span className={`grid place-items-center w-[16px] h-[16px] rounded-full flex-shrink-0 mt-0.5
        ${right ? 'text-green' : 'text-red-txt'}`}>
        {right ? <Check size={14} /> : <X size={14} />}
      </span>
      <span className="min-w-0">
        <span className={`font-mono font-bold ${right ? 'text-green' : 'text-red-txt'}`}>
          {n}. {answer.toUpperCase()}
        </span>
        {!right && given && <span className="font-mono text-dim"> · you put {given.toUpperCase()}</span>}
        {!right && !given && <span className="font-mono text-dim"> · left blank</span>}
        {why && <span className="block text-txt mt-1"><Rich>{why}</Rich></span>}
      </span>
    </div>
  );
}

// ---- Leseverstehen Teil 1 · headings ---------------------------------------

function MatchView({ part, responses, onAnswer, reveal, locked }: PartProps & { part: MatchPart }) {
  const keys = part.options.map((o) => o.k);
  // Which headings are already spoken for, so the sheet shows what a candidate
  // tracks with a pencil. telc does not forbid reusing one here, but five texts
  // and five real headings means a repeat is always a mistake somewhere.
  const used = new Set(Object.values(responses).filter(Boolean));

  return (
    <>
      <Card pad="sm" className="mb-4">
        <Kicker {...DE} tone="accent" className="block mb-2">
          Die Überschriften
        </Kicker>
        <ol className="space-y-1.5">
          {part.options.map((o) => (
            <li key={o.k} className="flex gap-2.5 text-sm">
              <span className={`font-mono font-bold flex-shrink-0 w-4 ${used.has(o.k) ? 'text-accent' : 'text-dim'}`}>{o.k}</span>
              <span {...DE} className={used.has(o.k) ? 'text-dim' : ''}>{o.text}</span>
            </li>
          ))}
        </ol>
      </Card>

      <div className="space-y-3">
        {part.texts.map((t) => {
          const item = part.items.find((i) => i.n === t.n)!;
          return (
            <Card key={t.n} pad="sm">
              <div className="flex items-start gap-3">
                <span className="grid place-items-center w-[2.3em] h-[2.3em] rounded-md bg-panel2 font-mono font-bold text-sm flex-shrink-0">{t.n}</span>
                <p {...DE} className="text-sm leading-relaxed flex-1 min-w-0">{t.body}</p>
              </div>
              <div className="mt-3 pl-11">
                <LetterGrid
                  label={`Text ${t.n}`} keys={keys} value={responses[t.n]} answer={item.answer}
                  reveal={reveal} disabled={locked} onPick={(k) => onAnswer(t.n, k)} />
                <Why n={t.n} given={responses[t.n]} answer={item.answer} why={item.why} reveal={reveal} />
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}

// ---- Leseverstehen Teil 2 · the article ------------------------------------

function McView({ part, responses, onAnswer, reveal, locked }: PartProps & { part: McPart }) {
  return (
    <>
      {part.passage && (
        <Card {...DE} pad="md" className="mb-4">
          <h3 className="text-xl font-bold mb-1">{part.passage.title}</h3>
          {part.passage.standfirst && (
            <p className="text-sm text-dim mb-3 leading-relaxed">{part.passage.standfirst}</p>
          )}
          <div className="space-y-3">
            {part.passage.paras.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed">{p}</p>
            ))}
          </div>
        </Card>
      )}

      <div className="space-y-3">
        {part.questions.map((q) => {
          const item = part.items.find((i) => i.n === q.n)!;
          const given = responses[q.n];
          return (
            <Card key={q.n} pad="sm">
              <p {...DE} id={`stem-${q.n}`} className="text-sm font-semibold mb-2.5">
                <span className="font-mono text-dim mr-2">{q.n}.</span>{q.stem}
              </p>
              {/* The notices are framed, not filled *(2026-11-26)*: they were the
                  same beige as the answer rows under them, so on a phone the ad
                  you read looked like a button and the button like more text. A
                  frame is how the printed paper sets them. */}
              {q.stimulus && (
                <div className="grid sm:grid-cols-2 gap-2 mb-2.5">
                  {q.stimulus.map((st) => (
                    <Card key={st.label} {...DE} tone="panel" nested pad="sm">
                      <Kicker tone="accent" className="block mb-1">{st.label}</Kicker>
                      <p className="text-xs leading-relaxed whitespace-pre-line">{st.body}</p>
                    </Card>
                  ))}
                </div>
              )}
              <div role="radiogroup" tabIndex={-1} aria-labelledby={`stem-${q.n}`} onKeyDown={onRovingKeys} className="space-y-1.5">
                {q.options.map((o, n) => (
                  <OptionRow key={o.k} opt={o} picked={given === o.k} tab={rovingTab(given === o.k, given != null, n)} isKey={reveal && o.k === item.answer}
                    isMiss={reveal && given === o.k && o.k !== item.answer}
                    disabled={locked} onPick={() => onAnswer(q.n, o.k)} />
                ))}
              </div>
              <Why n={q.n} given={given} answer={item.answer} why={item.why} reveal={reveal} />
            </Card>
          );
        })}
      </div>
    </>
  );
}

function OptionRow({ opt, picked, tab, isKey, isMiss, disabled, onPick }: {
  opt: { k: string; text: string };
  picked: boolean; tab: 0 | -1; isKey: boolean; isMiss: boolean; disabled: boolean; onPick: () => void;
}) {
  return (
    <button
      role="radio" {...DE} aria-checked={picked} tabIndex={tab} disabled={disabled} onClick={onPick}
      className={`tap-44 w-full flex items-start gap-2.5 rounded-md border px-3 py-2 text-left text-sm
        transition-colors disabled:pointer-events-none
        ${isKey ? 'border-green bg-green-d'
          : isMiss ? 'border-red bg-red-d'
          : picked ? 'border-accent bg-accent text-bg'
          : 'border-line bg-panel2 hover:border-accent'}`}
    >
      {/* Picked is filled in the pen's ink, as richtig/falsch is *(2026-11-26)*.
          It was an outline on the same beige, the weakest mark on the sheet for
          the one thing the candidate did. */}
      <span className={`font-mono font-bold flex-shrink-0 ${isKey ? 'text-green' : isMiss ? 'text-red-txt' : picked ? 'text-bg' : 'text-dim'}`}>
        {opt.k})
      </span>
      <span className="min-w-0">{opt.text}</span>
    </button>
  );
}

// ---- Leseverstehen Teil 3 · the adverts ------------------------------------

function AdsView({ part, responses, onAnswer, reveal, locked }: PartProps & { part: AdsPart }) {
  // `x` is a real answer here and is deliberately set apart from the letters:
  // it is the one key candidates forget exists, and it is worth 2.5 points.
  const keys = part.ads.map((a) => a.k);
  const used = new Set(Object.values(responses).filter((k) => k && k !== 'x'));

  return (
    <>
      <div className="space-y-2.5 mb-5">
        {part.situations.map((s) => {
          const item = part.items.find((i) => i.n === s.n)!;
          return (
            <Card key={s.n} pad="sm">
              <p {...DE} className="text-sm leading-relaxed mb-2.5">
                <span className="font-mono text-dim mr-2">{s.n}.</span>{s.text}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <LetterGrid
                  label={`Situation ${s.n}`} keys={keys} value={responses[s.n]} answer={item.answer}
                  reveal={reveal} disabled={locked} onPick={(k) => onAnswer(s.n, k)} />
                <span className="w-px h-6 bg-line mx-0.5" aria-hidden />
                <LetterGrid
                  label={`Situation ${s.n}, nichts passt`} keys={['x']} value={responses[s.n]} answer={item.answer}
                  reveal={reveal} disabled={locked} onPick={() => onAnswer(s.n, 'x')} />
              </div>
              <Why n={s.n} given={responses[s.n]} answer={item.answer} why={item.why} reveal={reveal} />
            </Card>
          );
        })}
      </div>

      <Kicker {...DE} tone="accent" className="block mb-2">Die Anzeigen</Kicker>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {part.ads.map((a) => (
          // An ad already given to a situation is marked as *used* — dashed edge, its
          // letter struck — rather than faded, which would drop its text below the
          // contrast it was tested at (DESIGN §2) while it may still be the answer.
          <div key={a.k} {...DE} className={`clipping p-3 sm:p-4 ${used.has(a.k) ? 'border-dashed' : ''}`}>
            <div className="flex items-start gap-2.5">
              <span className={`grid place-items-center w-[2em] h-[2em] rounded-[3px] border font-mono font-bold text-sm flex-shrink-0 ${
                used.has(a.k) ? 'border-dashed border-line text-dim line-through' : 'border-line'}`}>{a.k}</span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug">{a.head}</p>
                <p className="text-xs text-dim leading-relaxed mt-1">{a.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ---- Sprachbausteine · both cloze modes ------------------------------------

function ClozeView({ part, responses, onAnswer, reveal, locked }: PartProps & { part: ClozePart }) {
  const segs = clozeSegments(part.body);
  // How often each word in the box is in a gap. Where the rubric lets a word be used
  // twice, a used word is counted, not struck through: it is not spent (`reuse`).
  const bankUses = new Map<string, number>();
  for (const [n, k] of Object.entries(responses)) {
    if (k && part.items.some((i) => i.n === Number(n))) bankUses.set(k, (bankUses.get(k) ?? 0) + 1);
  }
  const wordFor = (k?: string) => part.bank?.find((b) => b.k === k)?.text;

  return (
    <>
      {part.mode === 'bank' && part.bank && (
        <Card pad="sm" className="mb-4">
          <Kicker {...DE} tone="accent" className="block mb-2">Der Kasten</Kicker>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1">
            {part.bank.map((b) => {
              const uses = bankUses.get(b.k) ?? 0;
              return (
                <span key={b.k} className={`font-mono text-xs ${uses && !part.reuse ? 'text-dim line-through' : ''}`}>
                  <span className="text-dim">{b.k})</span> <span {...DE}>{b.text}</span>
                  {part.reuse && uses > 0 && (
                    <span className="text-accent" aria-label={`used ${uses === 1 ? 'once' : `${uses} times`}`}> ×{uses}</span>
                  )}
                </span>
              );
            })}
          </div>
        </Card>
      )}

      <Card pad="md" className="mb-4">
        <p {...DE} className="text-sm leading-loose whitespace-pre-line">
          {segs.map((s, i) => (typeof s === 'string'
            ? <span key={i}>{s}</span>
            : <GapChip key={i} n={s} shown={part.mode === 'bank' ? wordFor(responses[s]) : responses[s]} />))}
        </p>
      </Card>

      <div className="space-y-2.5">
        {part.items.map((item) => (
          <Card key={item.n} pad="sm">
            <div className="flex items-start gap-3">
              <span className="grid place-items-center w-[2.3em] h-[2.3em] rounded-md bg-panel2 font-mono font-bold text-sm flex-shrink-0">{item.n}</span>
              <div className="flex-1 min-w-0">
                {part.mode === 'mc' ? (
                  <div role="radiogroup" tabIndex={-1} {...DE} aria-label={`Lücke ${item.n}`} onKeyDown={onRovingKeys} className="flex flex-wrap gap-1.5">
                    {(part.options?.[item.n] ?? []).map((o, n) => {
                      const picked = responses[item.n] === o.k;
                      const isKey = reveal && o.k === item.answer;
                      const isMiss = reveal && picked && o.k !== item.answer;
                      return (
                        <button key={o.k} role="radio" aria-checked={picked} disabled={locked}
                          tabIndex={rovingTab(picked, responses[item.n] != null, n)}
                          onClick={() => onAnswer(item.n, o.k)}
                          className={`tap-44 rounded-md border px-3 py-2 text-sm transition-colors disabled:pointer-events-none
                            ${isKey ? 'border-green bg-green-d'
                              : isMiss ? 'border-red bg-red-d'
                              : picked ? 'border-accent bg-accent text-bg' : 'border-line bg-panel2 hover:border-accent'}`}>
                          <span className={`font-mono mr-1.5 ${isKey ? 'text-green' : isMiss ? 'text-red-txt' : picked ? 'text-bg' : 'text-dim'}`}>{o.k})</span>
                          {o.text}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <LetterGrid
                    label={`Lücke ${item.n}`} keys={(part.bank ?? []).map((b) => b.k)}
                    value={responses[item.n]} answer={item.answer}
                    reveal={reveal} disabled={locked} onPick={(k) => onAnswer(item.n, k)} />
                )}
                <Why n={item.n} given={responses[item.n]} answer={item.answer} why={item.why} reveal={reveal} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function GapChip({ n, shown }: { n: number; shown?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1 mx-0.5 px-1.5 rounded border-b-2 align-baseline
      ${shown ? 'border-accent bg-panel2' : 'border-dim'}`}>
      <span className="font-mono text-2xs text-dim">{n}</span>
      <span className="font-semibold text-sm">{shown ?? '     '}</span>
    </span>
  );
}

// ---- true/false ------------------------------------------------------------
// Heard or read in the papers; only ever read in Lexi while it is silent — the
// listening parts are not sat (exam.ts, *Lexi is silent*), so there is no
// transport here and no script to reveal.

function TfView({ part, responses, onAnswer, reveal, locked }: PartProps & { part: TfPart }) {
  return (
    <>
      {part.texts?.map((t, i) => (
        <Card key={i} {...DE} pad="md" className="mb-3">
          {t.label && <Kicker tone="accent" className="block mb-1.5">{t.label}</Kicker>}
          <p className="text-sm leading-relaxed whitespace-pre-line">{t.body}</p>
        </Card>
      ))}

      <div className="space-y-2.5">
        {part.statements.map((s) => {
          const item = part.items.find((i) => i.n === s.n)!;
          const given = responses[s.n];
          return (
            <Card key={s.n} pad="sm">
              <div className="flex items-start gap-3">
                <span className="grid place-items-center w-[2.3em] h-[2.3em] rounded-md bg-panel2 font-mono font-bold text-sm flex-shrink-0">{s.n}</span>
                <p {...DE} id={`stem-${s.n}`} className="text-sm leading-relaxed flex-1 min-w-0 pt-1.5">{s.text}</p>
              </div>
              <div role="radiogroup" tabIndex={-1} {...DE} aria-labelledby={`stem-${s.n}`} onKeyDown={onRovingKeys} className="mt-2.5 pl-11 flex gap-2">
                {(['r', 'f'] as const).map((k, ki) => {
                  const picked = given === k;
                  const isKey = reveal && k === item.answer;
                  const isMiss = reveal && picked && k !== item.answer;
                  const label = part.labels ? part.labels[ki] : (k === 'r' ? '+ richtig' : '– falsch');
                  return (
                    <button key={k} role="radio" aria-checked={picked} disabled={locked} tabIndex={rovingTab(picked, given != null, ki)}
                      onClick={() => onAnswer(s.n, k)}
                      className={`tap-44 flex-1 rounded-md border px-3 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none
                        ${isKey ? 'border-green bg-green-d text-green'
                          : isMiss ? 'border-red bg-red-d text-red-txt'
                          : picked ? 'border-accent bg-accent text-bg' : 'border-line bg-panel2 hover:border-accent'}`}>
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="pl-11">
                <Why n={s.n} given={given} answer={item.answer} why={item.why} reveal={reveal} />
              </div>
            </Card>
          );
        })}
      </div>

    </>
  );
}

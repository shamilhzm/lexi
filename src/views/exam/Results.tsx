// The result — reported the way the board that owns the paper reports it.
//
// Three things this screen refuses to do. It does not print one number where the
// pass rule is not one number: telc B1 wants 60% of *each* half, so a 240 with a
// weak oral is a fail and leading with "240/300" would be lying by emphasis. It
// does not quietly count an unmarked letter as zero — until both productive parts
// have been self-assessed, every total here is a floor, said out loud. And it does
// not print telc's arithmetic over somebody else's paper: the halves, the total,
// the 60% line on every bar and the sentence under the grade all come from the
// paper's own `Scheme`. Goethe B2 and C2 are *modular* — four independent 60%
// gates and no total at all — and that is a different screen, not a footnote.
//
// *(2026-11-26)* The verdict is a **stamp** — pressed, rotated, in green or red
// pen — because that is what a result on paper looks like, and the one moment in
// the room that should feel like an event. And Hören, not sat while Lexi is
// silent, is named rather than hidden: every maximum and floor on this screen is
// of what was sat, and the screen says so.
import { DE } from '../../lib/german.ts';
import { AlertTriangle, ArrowRight, Check, VolumeX, X } from 'lucide-react';
import Card from '../../components/ui/Card.tsx';
import Snips from '../../components/Snips.tsx';
import Button from '../../components/ui/Button.tsx';
import Chip from '../../components/ui/Chip.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import { MAX, fmtPoints as fmt, type ExamPaper, type Result, type Scheme, type Subtest } from '../../lib/exam.ts';

const SUBTEST_LABEL: Record<Subtest, string> = {
  reading: 'Leseverstehen',
  language: 'Sprachbausteine',
  listening: 'Hörverstehen',
  writing: 'Schriftlicher Ausdruck',
  speaking: 'Mündliche Prüfung',
};

/** Goethe names its four parts by the skill. telc's longer names ("Schriftlicher
 *  Ausdruck") on a Goethe result read as somebody else's certificate. */
const GOETHE_LABEL: Partial<Record<Subtest, string>> = {
  reading: 'Lesen', listening: 'Hören', writing: 'Schreiben', speaking: 'Sprechen',
};

/** The fallback when a paper says nothing of its own. Deliberately free of point
 *  totals and Teil numbers, because those are exactly the facts that differ from
 *  paper to paper — the specific version lives on `paper.remedy`. */
const REMEDY: Record<Subtest, string> = {
  reading: 'Reading is mostly vocabulary breadth under time pressure. The matching tasks are the '
    + 'cheapest marks to recover: they are scanning, not comprehension.',
  language: 'Sprachbausteine is grammar in context — connectors, cases, verbs with fixed prepositions. '
    + 'This maps one-to-one onto the Library’s concepts for your level.',
  listening: 'Listening is the part practice reaches least, and the tracks heard **once** are where the '
    + 'marks go. Read the items in the seconds you are given, and answer as you listen rather than after.',
  writing: 'The content criterion is a count, not a judgement: every prompt point wants its own '
    + 'sentence. If you lost marks here, check whether you actually ran out of time on the last one.',
  speaking: 'Half of the oral is behaviour rather than language — participating, reacting, and in the '
    + 'planning tasks actually deciding things. Work the three-level scripts.',
};

export default function Results({ paper, result, onReview }: {
  paper: ExamPaper;
  result: Result;
  onReview: () => void;
}) {
  const { bySubtest } = result;
  const scheme = sat(paper.scheme ?? MAX, result);
  const remedy = { ...REMEDY, ...paper.remedy };
  const label = { ...SUBTEST_LABEL, ...(paper.provider === 'goethe' ? GOETHE_LABEL : {}), ...paper.subtestLabels };
  const unmarked = new Set(result.unmarked);
  const unmarkedNames = result.unmarked.map((s) => label[s]);
  // Weakest as a *proportion* of its own maximum — Sprachbausteine can never
  // lose 40 points, so ranking by raw loss would always name Hörverstehen. A
  // subtest this paper does not have (`max` 0) is not a candidate.
  const objective = (['reading', 'language', 'listening'] as Subtest[])
    .filter((s) => bySubtest[s].max > 0);
  const weakest = [...objective].sort((a, b) =>
    bySubtest[a].points / bySubtest[a].max - bySubtest[b].points / bySubtest[b].max)[0];

  const verdict = result.provisional ? 'Vorläufig' : result.passed ? 'Bestanden' : 'Nicht bestanden';
  return (
    <div className="w-full">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h2 {...DE} className="display text-3xl leading-none mb-1.5">Ergebnis</h2>
          <p {...DE} className="text-dim text-xs">
            {paper.title} · {scheme.modular ? 'Ergebnis nach Modulen' : 'Punkte, Gewichtung und Benotung'}
          </p>
        </div>
        {/* role="status" so the verdict is announced as the result, not read as decoration. */}
        <p role="status" {...DE} className={`stamp stamp-in text-lg sm:text-xl flex-shrink-0 mt-1 ${
          result.provisional ? 'text-accent' : result.passed ? 'text-green' : 'text-red'}`}>
          {verdict}
          {!result.provisional && result.passed && <Snips delay={270} n={40} reach={160} />}
          {!result.provisional && result.passed && <span className="block text-2xs tracking-widest mt-0.5">{result.note}</span>}
        </p>
      </div>

      {result.skipped.length > 0 && (
        <Card tone="sunken" pad="sm" className="mb-4">
          <div className="flex items-start gap-2.5">
            <VolumeX size={16} className="text-dim flex-shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">
              <span className="font-semibold"><span {...DE}>Hören</span> was not part of this sitting.</span> Lexi can set it
              only once an open-source German voice exists, because a listening part read as a transcript is a
              reading test. Every maximum and pass mark below is of what you sat — still 60%.
            </p>
          </div>
        </Card>
      )}

      {result.provisional && (
        <Card accent pad="sm" className="mb-4">
          <div className="flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">
              {/* Names what is actually unmarked. It said "the letter and the oral"
                  whatever the learner had done (2026-11-26). */}
              <span className="font-semibold">Provisional.</span> {unmarkedNames.map((n, i) => <span key={n}>{i > 0 && ' and '}<span {...DE}>{n}</span></span>)}
              {unmarkedNames.length > 1 ? ' are' : ' is'} not marked yet, so everything below is
              a <em>floor</em>, not a score. Mark {unmarkedNames.length > 1 ? 'them' : 'it'} against the
              criteria and this becomes a real total.
            </p>
          </div>
        </Card>
      )}

      {/* Modular papers get a gate per module and no total; everything else gets
          the two halves. Showing both would invite the learner to average them,
          which is the one arithmetic the boards never do. */}
      {result.modules.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-2.5 mb-4">
          {result.modules.map((m) => (
            <Half key={m.subtest} label={label[m.subtest]} points={m.points} max={m.max}
              need={m.need} passed={m.passed} pending={unmarked.has(m.subtest as 'writing') ? 'blank' : undefined} />
          ))}
        </div>
      ) : (
        // A half with no floor of its own gets no verdict. Goethe A1 and C1 pass
        // on the total alone, so `pass.written` is 0 — and a card that read the
        // floor off that printed a green **bestanden** against 0 / 75, directly
        // above a grade of *nicht bestanden*. The points are still worth showing;
        // the claim is not.
        <div className="grid sm:grid-cols-2 gap-2.5 mb-4">
          <Half label="Schriftliche Prüfung" points={result.written} max={scheme.written}
            need={scheme.pass.written} passed={result.passedWritten} judged={scheme.pass.written > 0}
            pending={unmarked.has('writing') ? 'floor' : undefined} />
          <Half label="Mündliche Prüfung" points={result.oral} max={scheme.oral}
            need={scheme.pass.oral} passed={result.passedOral} judged={scheme.pass.oral > 0}
            pending={unmarked.has('speaking') ? 'blank' : undefined} />
        </div>
      )}

      <Card {...DE} pad="md" className="mb-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Kicker tone="accent" className="block mb-1">
              {scheme.modular ? 'Punkte insgesamt (nicht die Bestehensregel)' : 'Gesamtpunktzahl'}
            </Kicker>
            <p className="text-3xl font-bold tabular-nums">
              {fmt(result.total)}<span className="text-dim text-lg font-normal"> / {scheme.total}</span>
            </p>
          </div>
          <div className="text-right">
            <Kicker className="block mb-1">Note</Kicker>
            {/* No grade while a part is unmarked: a red "nicht bestanden" under a
                VORLÄUFIG stamp was a verdict on work not yet graded (2026-11-26). */}
            {result.provisional ? (
              <p className="text-xl font-bold text-dim">steht aus</p>
            ) : (
              <p className={`text-xl font-bold ${result.passed ? 'text-green' : 'text-red-txt'}`}>
                {result.note}
              </p>
            )}
          </div>
        </div>
        <p className="text-2xs text-dim mt-3 leading-relaxed">{passRule(scheme)}</p>
      </Card>

      <Kicker {...DE} tone="accent" className="block mb-2">Nach Prüfungsteilen</Kicker>
      <div className="space-y-1.5 mb-4">
        {/* A subtest this paper does not have is not a zero — it is absent. No
            Goethe paper has Sprachbausteine, and printing it as 0/0 would read
            as a wiped part. */}
        {(Object.keys(SUBTEST_LABEL) as Subtest[]).filter((s) => bySubtest[s].max > 0).map((s) => (
          <SubtestRow key={s} label={label[s]} points={bySubtest[s].points} max={bySubtest[s].max}
            parts={result.parts.filter((p) => p.subtest === s)} unmarked={unmarked.has(s as 'writing')} />
        ))}
      </div>

      <Card tone="sunken" pad="sm" className="mb-4">
        <Kicker {...DE} tone="accent" className="block mb-1.5">
          Ihr schwächster objektiv bewerteter Teil: {label[weakest]}
        </Kicker>
        <p className="text-sm leading-relaxed">{remedy[weakest]}</p>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button {...DE} onClick={onReview}>Antworten durchgehen <ArrowRight size={14} /></Button>
      </div>
    </div>
  );
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** The scheme as sat: what was not set (Hören) leaves the written half and the
 *  total, and every floor shrinks with its maximum — the arithmetic `scoreExam`
 *  passed on, restated for the bars and the sentence that explain it. */
function sat(s: Scheme, r: Result): Scheme {
  const gone = r.skipped.reduce((n, k) => n + s[k], 0);
  if (!gone) return s;
  const ws = s.written ? (s.written - gone) / s.written : 1;
  const ts = (s.total - gone) / s.total;
  return {
    ...s, listening: 0, written: s.written - gone, total: s.total - gone,
    pass: { written: round1(s.pass.written * ws), oral: s.pass.oral, total: round1(s.pass.total * ts) },
    bands: s.bands.map(([floor, name]) => [round1(floor * ts), name]),
  };
}

/** The pass rule in the board's own words. Three genuinely different rules ship
 *  here, and paraphrasing them into one sentence would make two of them false. */
function passRule(s: Scheme): string {
  if (s.modular) {
    return `Bestanden wird modulweise: jedes Modul braucht 60 % von sich selbst. Ein bestandenes `
      + `Modul bleibt bestehen, ein nicht bestandenes wiederholen Sie allein — die Gesamtpunktzahl `
      + `oben ist nur zur Information.`;
  }
  if (s.pass.written === 0 && s.pass.oral === 0) {
    return `Bestanden heißt: mindestens ${s.pass.total} von ${s.total} Punkten insgesamt. Es gibt keine `
      + `Mindestpunktzahl für die einzelnen Teile — ein starker Teil gleicht hier einen schwachen aus.`;
  }
  return `Bestanden heißt: mindestens ${s.pass.written} von ${s.written} Punkten schriftlich `
    + `und ${s.pass.oral} von ${s.oral} mündlich, und insgesamt ${s.pass.total} von ${s.total}. `
    + `Ein starker Teil gleicht einen schwachen nicht aus.`;
}

function Half({ label, points, max, need, passed, judged = true, pending }: {
  label: string; points: number; max: number; need: number; passed: boolean;
  /** False when this half carries no pass rule of its own — see the call site. */
  judged?: boolean;
  /** A self-assessed part in this half is still unmarked: `floor` when the half
   *  has other points (they show, unjudged), `blank` when it has nothing else. */
  pending?: 'floor' | 'blank';
}) {
  const pct = pending === 'blank' ? 0 : Math.max(0, Math.min(1, points / max));
  const needPct = need / max;
  const ink = pending ? 'var(--color-dim)' : passed ? 'var(--color-green)' : 'var(--color-red)';
  return (
    <Card {...DE} pad="sm">
      <div className="flex items-baseline justify-between gap-2 mb-2">
        <span className="text-sm font-semibold">{label}</span>
        {pending ? (
          <Chip tone="dim">{pending === 'blank' ? 'nicht bewertet' : 'vorläufig'}</Chip>
        ) : judged ? (
          <Chip tone={passed ? 'good' : 'bad'}>
            {passed ? <Check size={11} /> : <X size={11} />}
            {passed ? 'bestanden' : 'nicht bestanden'}
          </Chip>
        ) : (
          <Chip tone="dim">zählt zur Gesamtpunktzahl</Chip>
        )}
      </div>
      <p className="text-2xl font-bold tabular-nums mb-2">
        {pending === 'blank' ? <span className="text-dim">–</span> : fmt(points)}
        <span className="text-dim text-base font-normal"> / {max}</span>
      </p>
      <div className="relative h-2 rounded-full bg-bg overflow-hidden">
        <div className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
          style={{ width: `${pct * 100}%`, background: ink }} />
      </div>
      {/* The floor line, drawn on the bar rather than stated beside it: the only
          question a learner has here is "am I over it". Omitted when there is no
          floor to draw — a marker at zero reads as a threshold of zero. */}
      {judged && (
        <div className="relative h-3">
          <span className="absolute -top-2 w-px h-3 bg-txt" style={{ left: `${needPct * 100}%` }} aria-hidden />
          <span className="absolute top-1 font-mono text-2xs text-dim -translate-x-1/2 whitespace-nowrap"
            style={{ left: `${needPct * 100}%` }}>
            {need}
          </span>
        </div>
      )}
    </Card>
  );
}

function SubtestRow({ label, points, max, parts, unmarked = false }: {
  label: string; points: number; max: number;
  parts: { partId: string; label: string; correct: number; total: number; points: number; max: number }[];
  /** A self-assessed part not yet marked: no bar, no zero, no red. */
  unmarked?: boolean;
}) {
  const pct = max ? points / max : 0;
  return (
    <Card {...DE} pad="sm">
      <div className="flex items-center gap-3">
        <span className="flex-1 min-w-0">
          <span className="block text-sm font-semibold truncate">{label}</span>
          {parts.length > 0 && (
            <span className="block font-mono text-2xs text-dim">
              {parts.map((p) => `Teil ${p.partId.slice(-1)} ${p.correct}/${p.total}`).join(' · ')}
            </span>
          )}
          {parts.length === 0 && (
            <span className="block font-mono text-2xs text-dim">{unmarked ? 'noch nicht bewertet' : 'selbst bewertet'}</span>
          )}
        </span>
        <span className="w-16 sm:w-24 flex-shrink-0">
          <span className="block h-1.5 rounded-full bg-bg overflow-hidden">
            {!unmarked && <span className="block h-full transition-[width] duration-500"
              style={{ width: `${Math.max(pct * 100, 2)}%`, background: pct >= 0.6 ? 'var(--color-green)' : 'var(--color-red)' }} />}
          </span>
        </span>
        <span className="font-mono text-sm tabular-nums w-16 text-right flex-shrink-0">
          {unmarked ? <span className="text-dim">–</span> : fmt(points)}<span className="text-dim">/{max}</span>
        </span>
      </div>
    </Card>
  );
}

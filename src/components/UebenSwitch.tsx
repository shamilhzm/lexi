// Üben's three parts: *Heute*, the day's session the scheduler builds, *Kurs*, the path
// a learner walks on purpose (2026-11-27), and *Plan*, what a date asks of a day
// (2026-12-25). All of it is study, so it shares a door; the switch says which part you
// are in and moves between them.
//
// Taps only. A swipe between the parts would be a second horizontal axis, and the
// one axis there is belongs to the word (CLAUDE.md, the gesture grammar).
//
// The pills keep their drawn 34px and take a 44px hit area from `tap-hit`. Side by
// side, the halos grow only vertically, so they cannot overlap each other.
//
// It sits 25px below the column's top in every state of every part (the session's
// header row centres it at 16 + 8 + 1; Kurs and the empty day give it `mt-[9px]`), so
// switching parts never moves the control under the thumb.
export type UebenPart = 'heute' | 'kurs' | 'plan';

const LABEL: Record<UebenPart, string> = { heute: 'Heute', kurs: 'Kurs', plan: 'Plan' };
const HINT: Record<UebenPart, string> = { heute: 'Today’s session', kurs: 'The course, A1 to C2', plan: 'A date, and what each day holds' };

export default function UebenSwitch({ at, onGo, className = '' }: {
  at: UebenPart;
  onGo: (part: UebenPart) => void;
  className?: string;
}) {
  return (
    <div role="tablist" aria-label="Üben" className={`ueben-switch inline-flex flex-shrink-0 p-[3px] rounded-full bg-panel2 border border-line ${className}`}>
      {(['heute', 'kurs', 'plan'] as const).map((k) => (
        <button key={k} role="tab" aria-selected={at === k} title={HINT[k]}
          onClick={() => { if (at !== k) onGo(k); }}
          className={`tap-hit h-[34px] px-3.5 rounded-full text-sm font-semibold transition-colors ${
            at === k ? 'bg-key text-key-ink' : 'text-dim hover:text-txt'}`}>
          <span lang="de" translate="no">{LABEL[k]}</span>
        </button>
      ))}
    </div>
  );
}

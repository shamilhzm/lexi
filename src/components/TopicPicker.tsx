// Toggleable chips for the 16 fine-group interest topics. Shared by the
// onboarding step and Profile. Selection persists in the store; weakestSectors()
// floats chosen topics to the front of the daily fresh-vocabulary pick.
import { Check } from 'lucide-react';
import { topicOptions, interests, toggleInterest } from '../store.ts';
import { useStore } from '../useStore.ts';

export default function TopicPicker() {
  useStore();
  const picks = interests();
  return (
    <div className="flex flex-wrap gap-2">
      {topicOptions().map(({ name, cards }) => {
        const on = picks.has(name);
        return (
          <button key={name} onClick={() => toggleInterest(name)} aria-pressed={on}
            className={`tap-44 flex items-center gap-1.5 max-w-full rounded-full border px-[min(0.75rem,12px)] py-1.5 text-[length:min(0.8125rem,24px)] leading-[normal] [overflow-wrap:anywhere] transition-colors ${
              on ? 'bg-key text-key-ink border-lip font-semibold' : 'bg-panel2 border-line hover:border-accent'}`}>
            {on && <Check size={13} />}
            {name}
            <span className={`shrink-0 font-mono text-[length:min(0.6875rem,20px)] leading-[normal] ${on ? '' : 'text-dim'}`}>{cards}</span>
          </button>
        );
      })}
    </div>
  );
}

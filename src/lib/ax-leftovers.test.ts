// The accessibility sweep's leftovers, each seen on a 375px phone at AX3 (a 40px
// root) on 2026-12-25. Same method as `dynamic-type.test.ts`: source guards, since
// the behaviour needs a phone. Every cap is what the Tailwind class it replaces
// resolves to at a 16px root, so nothing moves at the default size.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (f: string) => readFileSync(f, 'utf8');

describe('nothing on these surfaces runs off the phone at AX3', () => {
  // A chip was 314px wide in a card with 195px inside it, and the page scrolled
  // sideways (Interests and Profile share the picker).
  it('a topic chip wraps and its type and padding stop growing', () => {
    const s = read('src/components/TopicPicker.tsx');
    expect(s).toContain('max-w-full');
    expect(s).toContain('shrink-0 font-mono');
    expect(s).toContain('text-[length:min(0.8125rem,24px)]');
    expect(s).toContain('px-[min(0.75rem,12px)]');
  });

  it('the interests card’s padding stops growing', () => {
    expect(read('src/views/Interests.tsx')).toContain('px-[min(1.5rem,24px)]');
  });

  // Six keys in one row: at 40px the gaps alone took 75px and each key was 40px.
  it('the course’s level keys keep 44px', () => {
    const s = read('src/views/Kurs.tsx');
    expect(s).toContain('gap-[min(0.375rem,6px)]');
    expect(s).toContain('text-[length:min(0.875rem,18px)]');
  });

  // The label column is 220px at 40px, leaving 80px for the sentence.
  it('a C1 route’s sentence takes its own line when the label leaves no room', () => {
    const s = read('src/views/Kurs.tsx');
    expect(s).toContain('flex flex-wrap gap-x-3');
    expect(s).toContain('grow basis-[9rem] min-w-0');
  });

  // *Placemen/t test* beside *skip*, and the count ran 41px off the screen.
  it('placement’s title and count wrap instead of squeezing or leaving', () => {
    const s = read('src/views/Placement.tsx');
    expect(s).toContain('flex flex-wrap items-center justify-between gap-x-3');
    expect(s).toContain('flex flex-wrap items-baseline justify-between gap-x-2');
    expect(s).not.toContain('tabular-nums flex-shrink-0');
    expect(s).toContain('grow basis-[8rem] min-w-0');
  });

  // The goal's date field moved from the profile to the plan on 2026-12-25.
  it('the plan’s date field and the profile’s three counts fit, and Clear can be hit', () => {
    const plan = read('src/views/Plan.tsx');
    expect(plan).toContain('min-w-[min(9.5rem,240px)]');
    expect(plan).toContain('w-[min(10rem,240px)] max-w-full bg-panel2');
    const s = read('src/views/Profile.tsx');
    expect(s).toContain('text-[length:min(1.375rem,32px)]');
    expect(s).toContain('grow basis-[8rem] min-w-0');
    expect(s).toMatch(/tap-44[^"]*underline[^>]*>Clear the goal/);
  });

  it('Fortschritt’s six level buttons fit, and the two links under them can be hit', () => {
    const s = read('src/components/LevelProgress.tsx');
    expect(s).toContain('flex-1 min-w-0');
    expect(s).toContain('text-[length:min(0.8125rem,16px)]');
    expect(s.match(/tap-hit mt-2/g)).toHaveLength(2);
  });

  // *Appearan/ce* in the card's heading, and *Download the words* ran off the right
  // edge: a pill's label is one line until the pill may shrink.
  it('Settings’ headings stop growing before a word breaks, and the download keys wrap', () => {
    expect(read('src/views/Settings.tsx')).not.toMatch(/break-words text-base/);
    expect(read('src/views/Settings.tsx')).toContain('text-[length:min(0.9375rem,28px)]');
    expect(read('src/components/OfflinePack.tsx').match(/<Button [^>]*max-w-full flex-wrap/g)).toHaveLength(3);
  });
});

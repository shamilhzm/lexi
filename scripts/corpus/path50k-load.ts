// How many cards a daily habit can carry: PATH-50K §6 (2026-12-11).
//
//   node scripts/corpus/path50k-load.ts            → the budget table (what each daily habit reaches)
//   node scripts/corpus/path50k-load.ts --size     → reviews a day to hold N cards, uncapped
//
// One FSRS clock per card, built as src/srs.ts builds it (ts-fsrs defaults,
// request_retention as given). A learner is the model's own forgetting curve: a review
// succeeds with the probability FSRS predicts (seeded, so a rerun prints the same table).
//
// A day serves, as `buildBriefing` and `SESSION_CEILING` do: due cards oldest first, up
// to the pace's due cap and the day's item budget; then new cards up to the pace's
// `fresh`, if budget is left and the backlog is under `BACKLOG_CLOSES_FRESH` (2) days of
// due serving. A card not served waits, and its retrievability keeps falling.
// An item is one due review or one first sight; same-day learning steps ride free, as
// retries do (`MAX_RETRIES`). Minutes use Lexi's own estimate: about ten seconds an item
// (`SECONDS_PER_FLIP` 7, `SECONDS_PER_DRILL` 16, `DRILLS_PER_WORD` 0.5 in session.ts).
// Drill clocks (gender, plural, recall) are not modelled: they add items on top.
import { fsrs, createEmptyCard, Rating, State, type Card } from 'ts-fsrs';

const DAY = 86_400_000;
const T0 = Date.UTC(2027, 0, 1, 8);
const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

interface Habit { name: string; budget: number; fresh: number; dueCap: number; retention: number }

function simulate(h: Habit, years: number, supply = Infinity) {
  const f = fsrs({ request_retention: h.retention });
  const rnd = rng(h.budget * 7919 + h.fresh * 31 + Math.round(h.retention * 1000));
  const cards: Card[] = [];
  const buckets = new Map<number, number[]>();
  const push = (i: number, d: number) => { const b = buckets.get(d); if (b) b.push(i); else buckets.set(d, [i]); };
  let backlog: number[] = [];
  const marks: Record<number, { cards: number; items: number; backlog: number; recall: number }> = {};
  let itemsThisYear = 0;
  const work = (i: number, d: number) => {
    const now0 = T0 + d * DAY;
    let c = cards[i], t = now0;
    for (let guard = 0; guard < 8; guard++) {
      const p = c.state === State.Review ? f.get_retrievability(c, new Date(t), false) as number : 0.9;
      c = f.next(c, new Date(t), rnd() < p ? Rating.Good : Rating.Again).card;
      const due = c.due.getTime();
      if (due < now0 + DAY - 3_600_000) { t = Math.max(due, t + 60_000); continue; }
      break;
    }
    cards[i] = c;
    push(i, Math.max(d + 1, Math.floor((c.due.getTime() - T0) / DAY)));
  };
  for (let d = 0; d < years * 365; d++) {
    const due = backlog.concat(buckets.get(d) ?? []);
    buckets.delete(d);
    const serve = Math.min(due.length, h.dueCap, h.budget);
    for (let k = 0; k < serve; k++) work(due[k], d);
    backlog = due.slice(serve);
    let items = serve;
    const open = backlog.length <= 2 * h.dueCap;
    if (open) {
      const k = Math.min(h.fresh, h.budget - items, supply - cards.length);
      for (let j = 0; j < k; j++) { cards.push(createEmptyCard(new Date(T0 + d * DAY))); work(cards.length - 1, d); }
      items += Math.max(0, k);
    }
    itemsThisYear += items;
    if ((d + 1) % 365 === 0) {
      const y = (d + 1) / 365;
      const now = new Date(T0 + (d + 1) * DAY);
      let r = 0, n = 0;
      for (const c of cards) if (c.state === State.Review) { r += f.get_retrievability(c, now, false) as number; n++; }
      marks[y] = { cards: cards.length, items: Math.round(itemsThisYear / 365), backlog: backlog.length, recall: n ? r / n : 0 };
      itemsThisYear = 0;
    }
  }
  return marks;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;
if (process.argv.includes('--size')) {
  // Uncapped: the learner does whatever falls due. Reviews a day in the third year after
  // the last card is introduced, at 24 new a day.
  console.log('cards\tretention\tintro years\titems/day, year 3 after intro\tminutes/day at 10 s');
  for (const N of [11_656, 20_000, 25_000, 30_000, 50_000]) for (const R of [0.9, 0.8]) {
    const intro = Math.ceil(N / 24 / 365);
    const m = simulate({ name: '', budget: 1e9, fresh: 24, dueCap: 1e9, retention: R }, intro + 3, N);
    const y = m[intro + 3];
    console.log([N, R, intro, y.items, Math.round(y.items * 10 / 60)].join('\t'));
  }
} else {
  const habits: Habit[] = [
    { name: 'today: one session (40 items, steady caps)', budget: 40, fresh: 24, dueCap: 60, retention: 0.9 },
    { name: 'intense caps, if unhidden (50 new, 150 due)', budget: 200, fresh: 50, dueCap: 150, retention: 0.9 },
    { name: 'open, 20 min a day (120 items)', budget: 120, fresh: 40, dueCap: 1e9, retention: 0.9 },
    { name: 'open, 30 min a day (180 items)', budget: 180, fresh: 50, dueCap: 1e9, retention: 0.9 },
    { name: 'open, 45 min a day (270 items)', budget: 270, fresh: 60, dueCap: 1e9, retention: 0.9 },
    { name: 'open, 30 min, retention 80%', budget: 180, fresh: 50, dueCap: 1e9, retention: 0.8 },
  ];
  const Y = [1, 2, 3, 5, 10];
  console.log(`habit\t${Y.map((y) => `cards y${y}`).join('\t')}\titems/day y10\tbacklog y10\tmean recall y10`);
  for (const h of habits) {
    const m = simulate(h, 10);
    console.log([h.name, ...Y.map((y) => m[y].cards), m[10].items, m[10].backlog, pct(m[10].recall)].join('\t'));
  }
}

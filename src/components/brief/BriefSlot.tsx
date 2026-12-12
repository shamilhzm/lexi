// The world brief, as a slot in the feed: once a day (2026-12-12).
//
// A newspaper front, glued into the Heft: the masthead, the day, and the lead
// story's sentence as the headline. One press opens the edition (BriefLayer).
//
// It carries no `data-word`, so the dwell observer never sees it: it records no
// exposure and grades nothing. Before the learner has opened a brief it fetches
// nothing — it is an invitation, and says what opening it does. After that it
// shows the day's lead from this device, or fetches the day's edition once.
import { useEffect, useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { briefSetting, latestKept, loadBrief } from '../../lib/brief/brief.ts';
import type { Brief } from '../../lib/brief/parse.ts';
import { isRead } from '../../lib/reader/library.ts';
import { useStore } from '../../useStore.ts';

const slotClass = 'feed-slot snap-start snap-always h-full flex-shrink-0 w-full relative overflow-hidden';

/** "Sa., 12. Dez." — the masthead's dateline. */
const dateline = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
};

export default function BriefSlot({ onOpen }: { onOpen: () => void }) {
  useStore();
  const setting = briefSetting();
  const [brief, setBrief] = useState<Brief | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'offline'>('idle');

  // Re-run when the setting turns on: the first press is in the layer, and the
  // slot under it should show the edition the learner just opened.
  useEffect(() => {
    if (setting !== 'on') return;
    let live = true;
    setState('loading');
    loadBrief()
      .then((b) => { if (live) { setBrief(b); setState(b ? 'idle' : 'offline'); } })
      .catch(async () => {
        const kept = await latestKept();
        if (live) { setBrief(kept); setState(kept ? 'idle' : 'offline'); }
      });
    return () => { live = false; };
  }, [setting]);

  const lead = brief?.stories[0];
  const more = brief ? brief.stories.length - 1 : 0;
  const read = brief ? isRead(`brief:${brief.date}`) : false;

  return (
    <section aria-labelledby="brief-slot" className={`${slotClass} flex flex-col items-center justify-safe-center px-4 sm:px-6
      pt-[var(--bar-t)] pb-[calc(var(--bar-b)+1rem)]`}>
      <button onClick={onOpen}
        className="w-full max-w-[560px] text-left rounded-xl border border-line bg-panel px-5 py-5 shadow-sm active:scale-[.99] transition">
        <span className="flex items-baseline justify-between gap-3 border-b-4 border-double border-txt/70 pb-2">
          <span id="brief-slot" lang="de" translate="no" className="display text-3xl sm:text-4xl leading-none">Die Welt heute</span>
          {brief && <span lang="de" translate="no" className="font-mono text-2xs text-dim whitespace-nowrap">{dateline(brief.date)}</span>}
        </span>

        {lead ? (
          <>
            <span className="mt-3 flex items-center gap-2 text-2xs font-semibold uppercase tracking-widest">
              <span lang="de" translate="no" className="text-accent">Das Thema des Tages</span>
              {read && <span className="inline-flex items-center gap-0.5 text-green normal-case tracking-normal"><Check size={11} /> read</span>}
            </span>
            <span lang="de" translate="no" className="block headword text-[1.5rem] sm:text-3xl font-bold leading-[1.2] mt-1 line-clamp-6 break-words">
              {lead.text}
            </span>
            {more > 0 && (
              <span className="block text-sm text-dim mt-2">
                and {more} more {more === 1 ? 'story' : 'stories'}, with the background to each
              </span>
            )}
          </>
        ) : (
          <>
            <span className="block headword text-2xl sm:text-3xl font-bold leading-tight mt-3">Today’s news, in German.</span>
            <span className="block text-sm text-dim mt-2 max-w-[44ch]">
              {state === 'loading'
                ? <span className="inline-flex items-center gap-1.5"><Loader2 size={13} className="animate-spin" /> Fetching today’s edition…</span>
                : state === 'offline'
                  ? 'Today’s edition arrives when you are online.'
                  : 'Once a day: the stories German Wikipedia’s editors chose, the background to the day’s topic, and the words it turns on.'}
            </span>
          </>
        )}

        <span className="mt-4 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 key rounded-full bg-key text-key-ink font-bold text-sm px-4 h-10">
            Lesen <ArrowRight size={15} />
          </span>
        </span>
        <span className="block mt-3 text-2xs text-dim">
          From Wikipedia, CC BY-SA.{setting === null && ' Fetched when you open it; nothing about you is sent.'}
        </span>
      </button>
    </section>
  );
}

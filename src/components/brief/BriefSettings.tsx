// The world brief's one setting (2026-12-12): whether the feed carries it daily.
// Off means the feed asks Wikipedia for nothing; the brief still opens from Themen.
import { Newspaper } from 'lucide-react';
import Card from '../ui/Card.tsx';
import { briefSetting, setBriefSetting } from '../../lib/brief/brief.ts';
import { wordsRead } from '../../lib/reader/library.ts';
import { useStore } from '../../useStore.ts';
import { fmt } from '../../lib/ui.ts';

export default function BriefSettings() {
  useStore();
  const on = briefSetting() !== 'off';
  const week = wordsRead(7);
  return (
    <Card as="section" className="mb-4">
      <div className="flex items-center gap-2 mb-1">
        <Newspaper size={16} className="text-accent" />
        <h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold"><span lang="de" translate="no">Die Welt heute</span>, the world brief</h2>
      </div>
      <p className="text-dim text-xs mb-3">
        Once a day in the feed: the news German Wikipedia’s editors chose, with the background to it. Your browser fetches it
        from Wikipedia when it is due; nothing about you is sent, and it stays on this device.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button role="switch" aria-checked={on} onClick={() => setBriefSetting(on ? 'off' : 'on')}
          className={`tap-44 inline-flex items-center gap-2 rounded-full px-4 h-10 text-sm font-semibold transition active:scale-95
            ${on ? 'bg-key text-key-ink' : 'glass'}`}>
          {on ? 'In the feed' : 'Off'}
        </button>
        {week.words > 0 && (
          <span className="text-xs text-dim">
            {fmt(week.words)} words read in the last seven days
          </span>
        )}
      </div>
    </Card>
  );
}

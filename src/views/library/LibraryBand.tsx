// The library's row, on the course page and the plan. Its own file, so that neither page
// carries the reader in its chunk.
import { BookOpen, ChevronRight } from 'lucide-react';
import { SHELF } from '../../data/library-index.ts';
import { openBook, places, useLibrary } from '../../lib/library-store.ts';
import Kicker from '../../components/ui/Kicker.tsx';

/** The library's row on the course page and the plan: the book in hand, or an invitation. */
export default function LibraryBand({ onOpen }: { onOpen: (book?: string) => void }) {
  useLibrary();
  const id = openBook((x) => SHELF.find((b) => b.id === x)?.pages);
  const b = SHELF.find((x) => x.id === id);
  const p = b && places()[b.id];
  return (
    <button onClick={() => onOpen(b?.id)}
      className="-mx-3 sm:-mx-5 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2.5rem)] px-3 sm:px-5 mt-6 border-y border-line py-4 flex items-center gap-3.5 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
      <span className="grid place-items-center w-[44px] h-[44px] rounded-full flex-shrink-0 border-[1.5px] border-line text-accent" aria-hidden><BookOpen size={18} /></span>
      <span className="flex-1 min-w-0">
        <Kicker className="block">Bibliothek</Kicker>
        <span lang="de" translate="no" className="block text-lg font-semibold leading-tight">{b ? b.title : 'Kafka, Storm, Zweig, Mann'}</span>
        <span className="block text-xs text-dim">{b && p ? `Page ${p.at + 1} of ${b.pages}` : 'Eighteen German books to read a page at a time'}</span>
      </span>
      <ChevronRight size={18} className="text-dim flex-shrink-0" />
    </button>
  );
}

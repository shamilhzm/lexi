// Konnektoren — the connectors as one set, sorted by what each does to the verb
// (2026-11-30; BACKLOG, *Connectors as a set*). The data and why it is sorted this
// way are in `data/connectors.ts`. This page browses and studies; it never grades.
import { useMemo, useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { cardByTerm } from '../data/byTerm.ts';
import { CONNECTORS } from '../data/connectors.ts';
import { levels } from '../store.ts';
import { LEVEL_INK } from '../lib/ui.ts';
import { Band } from '../components/ui/Band.tsx';
import Button from '../components/ui/Button.tsx';
import IconButton from '../components/ui/IconButton.tsx';
import Kicker from '../components/ui/Kicker.tsx';
import WordDetail from '../components/WordDetail.tsx';
import type { Target, Word } from '../types.ts';
import './konnektoren.css';

export default function Konnektoren({ onBack, onStudy }: { onBack: () => void; onStudy: (t: Target) => void }) {
  const [open, setOpen] = useState<Word | null>(null);
  const lvKey = [...levels()].sort().join('');
  const groups = useMemo(() => CONNECTORS.map((g) => ({
    ...g, words: g.terms.map((t) => cardByTerm(t)).filter((w): w is Word => !!w),
  })), []);
  // Study what is in the learner's levels; a learner scoped past all of it gets all of it.
  const ids = useMemo(() => {
    const all = groups.flatMap((g) => g.words);
    const mine = all.filter((w) => levels().has(w.level));
    return (mine.length ? mine : all).map((w) => w.id);
  }, [groups, lvKey]);

  return (
    <div className="w-full max-w-[1000px] mx-auto">
      <div className="flex items-center gap-1.5 mb-3">
        <IconButton label="Back to Themen" pull onClick={onBack}><ArrowLeft size={18} /></IconButton>
        <nav aria-label="Breadcrumb" className="flex items-baseline gap-1.5 min-w-0 ml-1.5">
          <Kicker className="flex-shrink-0"><span lang="de" translate="no">Themen</span> /</Kicker>
          <span lang="de" translate="no" className="text-base font-semibold truncate">Konnektoren</span>
        </nav>
      </div>

      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1 hyphens-auto">Konnektoren</h1>
      <p className="text-sm text-dim mb-4 max-w-[60ch] text-balance">
        The words that join one clause to another, sorted by what each one does to the verb.
        The same sentence, three ways, shows the difference.
      </p>
      <Button onClick={() => onStudy({ kind: 'custom', name: 'Konnektoren', ids })} className="mb-6">
        <Play size={14} /> Study these {ids.length}
      </Button>

      {groups.map((g) => (
        <section key={g.id} className="mb-7">
          <h2 className="text-lg font-semibold leading-snug text-balance">{g.en}</h2>
          <p lang="de" translate="no" className="text-lg mt-2">
            {split(g.example.de, g.example.verb).map((p, k) => p.on
              ? <mark key={k} className="bg-key text-key-ink rounded px-1 font-semibold">{p.t}</mark>
              : <span key={k}>{p.t}</span>)}
          </p>
          <p className="text-sm text-dim italic mb-3">{g.example.en}</p>
          <Band label={g.en}>
            {g.words.map((w) => (
              <button key={w.id} onClick={() => setOpen(w)}
                className="konn-row w-full flex items-baseline gap-3 px-3 sm:px-5 py-2.5 text-left hover:bg-panel2 active:bg-panel2 transition-colors">
                <span lang="de" translate="no" className="headword font-semibold text-base min-w-[min(8.5rem,136px)] hyphens-auto [overflow-wrap:anywhere]">{w.term}</span>
                <span className="flex-1 min-w-0 text-sm text-dim truncate">{w.en}</span>
                <span className="font-mono text-2xs font-bold" style={{ color: LEVEL_INK[w.level] }}>{w.level}</span>
              </button>
            ))}
          </Band>
        </section>
      ))}

      {open && <WordDetail word={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** The sentence, with its verb marked: the verb's first whole-word occurrence. */
function split(s: string, verb: string): { t: string; on: boolean }[] {
  const m = new RegExp(`(?<!\\p{L})${verb}(?!\\p{L})`, 'u').exec(s);
  if (!m) return [{ t: s, on: false }];
  return [{ t: s.slice(0, m.index), on: false }, { t: m[0], on: true }, { t: s.slice(m.index + m[0].length), on: false }];
}

// Write — the course's writing task, kept in the learner's journal.
//
// The feed and Üben are both about single words; this is where the learner
// produces German of their own, with up to a handful of words to try — pushed
// output with words met minutes ago is retrieval in context, which is the
// strongest form of practice the evidence describes.
//
// Nothing marks it: no score, no FSRS grade, no effect on any number in the app.
// What is kept is the writing itself, in the journal on this device, because
// having written is the point. Until 2026-12-12 an optional tutor could correct
// it; the tutor went with the news stories (VISION, *Die Welt heute*), and a past
// correction stays in the journal as the learner's own record.
import { useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import UmlautBar from '../UmlautBar.tsx';
import { addJournal, updateJournal } from '../../lib/reader/library.ts';

const pill = 'tap-44 inline-flex items-center gap-1.5 rounded-full px-4 h-11 text-sm font-semibold active:scale-95 transition disabled:opacity-40';

export default function Respond({ articleId, title, targets, kicker = 'Your turn', heading = 'Was denkst du?',
  intro, placeholder = 'Ich finde, dass …', limit = 3, rows = 4 }: {
  /** The journal's key for what this text answers (`kurs:<unit>`). */
  articleId: string;
  title: string;
  /** Words worth trying to use — headwords, article stripped. */
  targets: string[];
  kicker?: string;
  heading?: string;
  intro?: ReactNode;
  placeholder?: string;
  /** How many words to suggest. */
  limit?: number;
  rows?: number;
}) {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const words = targets.slice(0, limit);
  // A stem test, not a word test: *Konzept* is used in *Konzepte*. Plain string
  // search — the word is learner-facing data, never a pattern (LESSONS, Class 12).
  const used = (w: string) => text.toLowerCase().includes(w.toLowerCase().slice(0, Math.max(4, w.length - 2)));

  const submit = () => {
    const body = text.trim();
    if (!body) return;
    if (entryId) updateJournal(entryId, { text: body, correction: null });
    else setEntryId(addJournal({ articleId, title, text: body, correction: null }).id);
    setSaved(true);
  };

  return (
    <section aria-labelledby="respond-h" className="mt-10 border-t border-line pt-6">
      <p className="font-semibold text-2xs uppercase tracking-widest text-accent">{kicker}</p>
      <h2 id="respond-h" lang="de" translate="no" className="headword text-2xl font-bold mt-1">{heading}</h2>
      {intro ?? (
        <p className="text-sm text-dim mt-1">Two to four sentences in German: your opinion, a question, what it means for you.</p>
      )}
      {words.length > 0 && (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-dim">
          Try to use
          {words.map((w) => (
            <span key={w} lang="de" translate="no"
              className={`rounded-full px-2.5 py-1 ${used(w) ? 'bg-green-d text-green' : 'glass text-txt'}`}>
              {used(w) && <Check size={10} className="inline -mt-0.5 mr-0.5" />}{w}
            </span>
          ))}
        </p>
      )}

      <textarea
        ref={box}
        value={text}
        onChange={(e) => { setText(e.target.value); setSaved(false); }}
        rows={rows}
        lang="de" translate="no"
        spellCheck={false}
        aria-label="Your text in German"
        placeholder={placeholder}
        className="mt-3 w-full rounded-xl bg-panel2 border border-line p-3.5 text-base leading-relaxed focus:border-accent focus:outline-none"
      />
      <div className="mt-2"><UmlautBar targetRef={box} value={text} onChange={setText} /></div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={submit} disabled={!text.trim() || saved} className={`${pill} key bg-key text-key-ink`}>
          {saved ? <><Check size={14} /> Saved</> : <>Save to my journal</>}
        </button>
        {saved && <span className="text-xs text-dim">In your journal, on this device.</span>}
      </div>
    </section>
  );
}

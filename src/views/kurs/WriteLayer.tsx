// A unit's writing task (2026-11-28): the course's output strand.
//
// Set the way a course book sets one: a situation, what to write, the phrases to
// build it from (Redemittel) and the unit's words worth using. The learner's text
// goes to the journal under `kurs:<unit>`. Nothing marks it: no FSRS write, no
// number anywhere in the app moves because something was written, and since
// 2026-12-12 nothing sends it anywhere either (the tutor that could correct it was
// removed with the stories, VISION *Die Welt heute*).
import { useMemo } from 'react';
import Layer from '../../components/Layer.tsx';
import Kicker from '../../components/ui/Kicker.tsx';
import Respond from '../../components/reader/Respond.tsx';
import { journal } from '../../lib/reader/library.ts';
import { writingId } from '../../lib/kurs-store.ts';
import type { WritingTask } from '../../data/stories/types.ts';
import type { CEFR } from '../../types.ts';
import '../paper.css';

const bare = (t: string) => t.replace(/^(der|die|das)\s+/i, '');

export default function WriteLayer({ story, unitTitle, back, onClose }: {
  /** A chapter or its index: the task is all this sheet needs. */
  story: { unit: string; level: CEFR; task: WritingTask };
  unitTitle: string;
  back: string;
  onClose: () => void;
}) {
  const t = story.task;
  const before = useMemo(() => journal().filter((e) => e.articleId === writingId(story.unit)), [story.unit]);
  return (
    <Layer side="right" label={`Schreiben · ${unitTitle}`} back={back} onClose={onClose}>
      <div className="pb-6">
        <Kicker className="block"><span lang="de" translate="no">Schreiben</span> · {story.level}</Kicker>
        <h2 lang="de" translate="no" className="display text-3xl leading-tight mt-1">{unitTitle}</h2>
        <div className="mt-5 border-y border-line py-4">
          <p lang="de" translate="no" className="text-lg font-semibold leading-snug">{t.de}</p>
          <p className="text-sm text-dim mt-1.5">{t.en}</p>
        </div>

        <section aria-labelledby="redemittel" className="mt-5">
          <h3 id="redemittel" lang="de" translate="no" className="text-base font-bold">Redemittel</h3>
          <p className="text-xs text-dim mt-0.5">Phrases to build it from.</p>
          <ul className="mt-3 flex flex-col divide-y divide-line border-y border-line">
            {t.phrases.map((p) => (
              <li key={p.de} className="py-2.5">
                <span lang="de" translate="no" className="block font-semibold">{p.de}</span>
                <span className="block text-sm text-dim">{p.en}</span>
              </li>
            ))}
          </ul>
        </section>

        <Respond articleId={writingId(story.unit)} title={`${unitTitle} — ${t.de}`}
          targets={t.use.map(bare)} limit={8} rows={7}
          kicker="Your turn" heading="Dein Text"
          intro={<p className="text-sm text-dim mt-1">Write it in German. It goes to your journal on this device; read it back against the Redemittel above.</p>}
          placeholder={t.phrases[0]?.de.replace(/…$/, '') ?? ''} />

        {before.length > 0 && (
          <details className="mt-8 border-t border-line pt-4">
            <summary className="text-sm font-semibold cursor-pointer">You wrote this {before.length === 1 ? 'once' : `${before.length} times`} before</summary>
            <ul className="mt-3 flex flex-col gap-3">
              {before.map((e) => (
                <li key={e.id} lang="de" translate="no" className="lined rounded-md px-3 py-2 text-base leading-relaxed whitespace-pre-wrap">{e.text}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </Layer>
  );
}

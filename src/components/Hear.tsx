// A word's pronunciation: its IPA and, where a person has recorded the word, the button
// that plays them (lib/voice.ts; VISION, *A human voice for single words*).
//
// Shown where a word is met (the feed, the entry) and where it has just been answered (the
// card's back). Never on a card's front, in a drill or in a test, and never on a dictionary
// entry, which is not a card. A word nobody has recorded shows its IPA alone, as every word
// did before.
import { useEffect, useSyncExternalStore } from 'react';
import { Loader2, Volume2, VolumeX } from 'lucide-react';
import { hearing, loadVoice, recordingOf, say, subscribe } from '../lib/voice.ts';
import { said } from '../lib/slug.ts';

const TROUBLE = { offline: 'Offline. Connect to hear it.', failed: 'Didn’t play. Try again.' } as const;

function useHear(id: string) {
  useEffect(() => { void loadVoice(id); }, [id]);
  const recording = useSyncExternalStore(subscribe, () => recordingOf(id));
  const state = useSyncExternalStore(subscribe, () => hearing(id));
  const trouble = state === 'offline' || state === 'failed' ? TROUBLE[state] : '';
  const Icon = state === 'loading' ? Loader2 : trouble ? VolumeX : Volume2;
  return { recording, state, trouble, Icon, spin: state === 'loading' ? 'animate-spin' : '' };
}

const SPEAKER = 'min(1.14em, 28px)';

/** The button is named after what is heard: the recordings say *Kuchen*, not *der Kuchen*. */
const Name = ({ term }: { term: string }) => (
  <span className="sr-only">Hear <span lang="de" translate="no">{said(term)}</span></span>
);

/** The IPA line. The IPA keeps its place with or without a recording: the speaker hangs in
 *  a margin both have, so nothing moves when a level's recordings arrive. Both grow with the
 *  learner's text size, up to the point where a long pronunciation would lose its room. */
export default function Hear({ id, term, ipa, pending = false, className = '' }: {
  id: string; term: string; ipa?: string | null;
  /** The level's file is still on its way: hold the line, so nothing moves when it lands. */
  pending?: boolean; className?: string;
}) {
  const { recording, state, trouble, Icon, spin } = useHear(id);
  const line = `inline-block text-sm ${className}`;
  if (!ipa) return pending ? <span aria-hidden className={line}><span className="ipa">{'\u00a0'}</span></span> : null;
  const margin = { paddingInline: 'min(1.86em, 38px)' };
  if (!recording) return <span aria-hidden className={`${line} text-dim`} style={margin}><span className="ipa">{ipa}</span></span>;
  return (
    <>
      <button type="button" onClick={(e) => { void say(id, e.currentTarget); }} style={margin}
        className={`relative tap-hit ${line} transition active:scale-90 hover:text-accent ${state === 'playing' ? 'text-accent' : 'text-dim'}`}>
        <span aria-hidden className="text-accent" style={{ position: 'absolute', left: '.29em', top: `calc(50% - ${SPEAKER} / 2)` }}>
          <Icon strokeWidth={1.8} className={spin} style={{ width: SPEAKER, height: SPEAKER }} />
        </span>
        {trouble ? <span aria-hidden>{trouble}</span> : <span aria-hidden className="ipa">{ipa}</span>}
        <Name term={term} />
      </button>
      <span role="status" className="sr-only">{trouble}</span>
    </>
  );
}

/** The speaker alone, for a row that has no IPA in it. */
export function HearButton({ id, term }: { id: string; term: string }) {
  const { recording, trouble, Icon, spin } = useHear(id);
  if (!recording) return null;
  return (
    <>
      <button type="button" onClick={(e) => { e.stopPropagation(); void say(id, e.currentTarget); }}
        className="grid place-items-center w-[44px] h-[44px] -m-2 rounded-md transition-colors flex-shrink-0 text-accent" style={{ marginLeft: -14 }}>
        <Icon size={16} aria-hidden className={spin} />
        <Name term={term} />
      </button>
      {trouble && <span aria-hidden className="text-2xs text-dim truncate">{trouble}</span>}
      <span role="status" className="sr-only">{trouble}</span>
    </>
  );
}

/** Who said it, for *Where this came from*. The licences ask for the name, the licence and
 *  that the recording was changed; `public/data/voice/CREDITS.txt` says how. */
export function SpokenBy({ id }: { id: string }) {
  const { recording: r } = useHear(id);
  if (!r) return null;
  const link = 'text-accent hover:underline';
  return (
    <p className="text-dim">
      Said by {r.by}, <a href={r.page} target="_blank" rel="noopener noreferrer" className={link}>Wikimedia Commons</a>.{' '}
      {r.licenceUrl
        ? <a href={r.licenceUrl} target="_blank" rel="noopener noreferrer" className={link}>{r.licence}</a>
        : r.licence}. Trimmed and evened out.
    </p>
  );
}

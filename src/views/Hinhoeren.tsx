// Genau hinhören: the ear trainer (2026-12-26; VISION, *A drill that starts from the
// sound*). Two words that differ by one sound, each said by a person. First they stand side
// by side and can be compared. Then one is played and the learner says which it was.
//
// It is the one place where a recording is the question. It writes nothing: which of two
// words you heard is not whether you know either, so no schedule, no exposure and no score
// is kept. A word still plays only on a press; *Play the next word* is one.
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, Check, ChevronRight, Ear, Loader2, RotateCcw, Volume2, X } from 'lucide-react';
import { BY_ID } from '../data/index.ts';
import { loadDetailFor } from '../data/detail.ts';
import { LAUTE, type Laut } from '../data/lautpaare.ts';
import { round, type Frage } from '../lib/lautpaare.ts';
import { said } from '../lib/slug.ts';
import { chime } from '../lib/sound.ts';
import { haptic } from '../lib/ui.ts';
import { VOICE_LEVELS, hearing, loadVoice, recordingOf, say, subscribe } from '../lib/voice.ts';
import { useStore } from '../useStore.ts';
import { Band, BandRow } from '../components/ui/Band.tsx';
import Button from '../components/ui/Button.tsx';
import Snips from '../components/Snips.tsx';
import Hear from '../components/Hear.tsx';
import IconButton from '../components/ui/IconButton.tsx';
import Kicker from '../components/ui/Kicker.tsx';

/** Two columns, and one where the learner's text is too large for two. */
const TWO = { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr))' };

const LEVELS = VOICE_LEVELS.map((l) => `voc:${l}:`);
const word = (id: string) => said(BY_ID.get(id)?.term ?? '');

/** Whether the recordings' lists have arrived, and a way to ask again. */
function useRecordings(laut: Laut) {
  const ready = useSyncExternalStore(subscribe, () => laut.pairs.every((p) => p.every((id) => recordingOf(id))));
  const [asked, setAsked] = useState(false);
  const ask = useCallback(() => {
    setAsked(false);
    void Promise.all(LEVELS.map(loadVoice)).then(() => setAsked(true));
  }, []);
  useEffect(ask, [ask]);
  return { ready, failed: asked && !ready, ask };
}

export default function Hinhoeren({ open, onOpen, onBack }: {
  /** The sound that is open, from the address; one Lexi does not have shows the list. */
  open?: string; onOpen: (id?: string) => void; onBack: () => void;
}) {
  const laut = LAUTE.find((l) => l.id === open);
  return (
    <div className="w-full max-w-[640px] mx-auto">
      <div className="flex items-center gap-1.5 mb-3">
        <IconButton label={laut ? 'Back to the sounds' : 'Back to Themen'} pull onClick={laut ? () => onOpen() : onBack}><ArrowLeft size={18} /></IconButton>
        <nav aria-label="Breadcrumb" className="flex items-baseline gap-1.5 min-w-0 ml-1.5">
          <Kicker className="flex-shrink-0">{laut ? 'Hinhören /' : 'Themen /'}</Kicker>
          <span className="text-base font-semibold truncate">{laut ? laut.en : 'Genau hinhören'}</span>
        </nav>
      </div>
      {laut ? <Sound key={laut.id} laut={laut} onDone={() => onOpen()} /> : <Sounds onOpen={onOpen} />}
    </div>
  );
}

function Sounds({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <>
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-1 hyphens-auto">Genau hinhören</h1>
      <p className="text-sm text-dim mb-4 max-w-[60ch]">
        Two words, one sound apart, each said by a person. Compare them, then hear one and say which it was.
      </p>
      <Band label="The sounds">
        {LAUTE.map((l) => (
          <BandRow key={l.id} onClick={() => onOpen(l.id)}>
            <span className="flex-1 min-w-0">
              <span className="block text-base font-semibold leading-tight">{l.en}</span>
              <span lang="de" translate="no" className="block text-sm text-dim mt-0.5">
                {l.pairs.slice(0, 2).map((p) => p.map(word).join(' · ')).join(', ')}
              </span>
            </span>
            <ChevronRight size={18} className="text-dim flex-shrink-0" />
          </BandRow>
        ))}
      </Band>
    </>
  );
}

function Sound({ laut, onDone }: { laut: Laut; onDone: () => void }) {
  useStore(); // the IPA arrives with the level's detail
  const { ready, failed, ask } = useRecordings(laut);
  const [fragen, setFragen] = useState<Frage[] | null>(null);
  const [nth, setNth] = useState(0);
  const start = () => { setFragen(round(laut)); setNth((n) => n + 1); };
  useEffect(() => {
    void loadDetailFor(laut.pairs.flat().flatMap((id) => BY_ID.get(id) ?? []));
  }, [laut]);

  if (fragen) {
    return <Round key={nth} fragen={fragen} onAgain={start} onStop={() => setFragen(null)} onDone={onDone} />;
  }
  return (
    <>
      <h1 className="display text-2xl sm:text-3xl mb-2">{laut.en}</h1>
      <p className="text-base mb-4 max-w-[60ch]">{laut.how}</p>
      {failed
        ? <p role="status" className="text-sm mb-5">The recordings didn’t load. <button onClick={ask} className="tap-hit text-accent font-semibold underline">Try again</button></p>
        : <Button className="mb-5" disabled={!ready} onClick={start}><Ear size={16} /> Test your ear</Button>}
      <h2 className="text-lg font-semibold">Compare them</h2>
      <p className="text-sm text-dim mb-3">Press a word to hear it. Then say both aloud, and press again to check yourself.</p>
      <Pairs pairs={laut.pairs} />
    </>
  );
}

function Pairs({ pairs, mark }: { pairs: Laut['pairs']; /** The word that was said, highlighted. */ mark?: string }) {
  return (
    <Band label="Word pairs">
      {pairs.map((p) => (
        <div key={p.join()} style={TWO} className="grid gap-3 px-3 sm:px-5 py-3">
          {p.map((id) => <Said key={id} id={id} on={id === mark} />)}
        </div>
      ))}
    </Band>
  );
}

/** One word of a pair, with its sound and its meaning. */
function Said({ id, on }: { id: string; on: boolean }) {
  const w = BY_ID.get(id);
  if (!w) return null;
  return (
    <div className="min-w-0">
      <p lang="de" translate="no" className="headword text-xl font-semibold [overflow-wrap:anywhere]"><span className={on ? 'swash' : ''}>{word(id)}</span></p>
      <div style={{ marginLeft: '-.29em' }}><Hear id={id} term={w.term} ipa={w.ipa} pending /></div>
      <p className="text-xs text-dim">{w.en}</p>
    </div>
  );
}

function Round({ fragen, onAgain, onStop, onDone }: {
  fragen: Frage[]; onAgain: () => void; onStop: () => void; onDone: () => void;
}) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [heard, setHeard] = useState(false);
  const [marks, setMarks] = useState<boolean[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const f = fragen[at];
  const id = f?.pair[f.said] ?? '';
  const state = useSyncExternalStore(subscribe, () => hearing(id));

  // A new round is a new mount (its key), and starts at the top.
  useEffect(() => { box.current?.scrollIntoView({ block: 'start' }); }, []);
  // Nothing can be answered before it has been heard.
  useEffect(() => { if (state === 'playing') setHeard(true); }, [state]);
  // The options go when one is chosen, so focus moves on to what comes next.
  useEffect(() => { if (picked !== null) next.current?.focus({ preventScroll: true }); }, [picked]);

  const choose = (n: number) => {
    if (!heard || picked !== null) return;
    const right = n === f.said;
    setPicked(n); setMarks((m) => [...m, right]);
    haptic(right ? 'grade' : 'wrong'); chime(right);
  };
  const go = () => {
    const n = fragen[at + 1];
    setAt(at + 1); setPicked(null); setHeard(false);
    // Said from this press, which is where iOS allows sound.
    if (n) { void say(n.pair[n.said], box.current ?? undefined); play.current?.focus({ preventScroll: true }); }
  };
  const missed = useMemo(() => [...new Set(fragen.filter((_, k) => marks[k] === false).map((x) => x.pair))], [fragen, marks]);

  if (!f) {
    const right = marks.filter(Boolean).length;
    return (
      <div ref={box}>
        <h1 className="display text-2xl sm:text-3xl mb-1" role="status">{right} of {fragen.length} heard right</h1>
        <p className="text-sm text-dim mb-5">Guessing gets about half. This is practice for your ear: it is not kept, and your reviews stay as they were.</p>
        <div className="flex flex-wrap gap-2 mb-6">
          <Button onClick={onAgain}><RotateCcw size={14} /> Again</Button>
          <Button variant="secondary" onClick={onDone}>Another sound</Button>
        </div>
        {missed.length > 0 && <>
          <h2 className="text-lg font-semibold mb-2">Listen to these again</h2>
          <Pairs pairs={missed} />
        </>}
      </div>
    );
  }

  const trouble = state === 'offline' ? 'You’re offline, and this word isn’t on your device yet.' : state === 'failed' ? 'It didn’t play. Press again.' : '';
  return (
    <div ref={box}>
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="font-mono text-xs text-dim tabular-nums">{at + 1} / {fragen.length}</p>
        <Button variant="quiet" size="sm" onClick={onStop}>Stop</Button>
      </div>
      <h1 className="text-xl font-bold mb-4 text-center">Which word do you hear?</h1>
      <div className="flex justify-center mb-2">
        <button ref={play} onClick={() => { void say(id, box.current ?? undefined); }}
          aria-label={heard ? 'Play it again' : 'Play the word'}
          className={`key grid place-items-center rounded-full ${heard ? 'bg-card text-accent' : 'bg-key text-key-ink'}`} style={{ width: 88, height: 88 }}>
          {state === 'loading' ? <Loader2 size={34} aria-hidden className="animate-spin" /> : <Volume2 size={34} aria-hidden />}
        </button>
      </div>
      <p role="status" className="text-sm text-dim text-center mb-4" style={{ minHeight: '1.5em' }}>{trouble || (heard ? '' : 'Press play first.')}</p>

      {picked === null ? (
        <div style={TWO} className="grid gap-3">
          {f.pair.map((x, n) => (
            <button key={x} onClick={() => choose(n)} disabled={!heard} style={heard ? undefined : { borderStyle: 'dashed' }}
              className="tap-44 min-w-0 rounded-md border-2 border-line bg-card px-3 py-4 text-center transition-colors hover:border-accent disabled:pointer-events-none">
              <span lang="de" translate="no" className="block headword text-xl font-semibold [overflow-wrap:anywhere]">{word(x)}</span>
              <span className="block text-xs text-dim mt-1">{BY_ID.get(x)?.en}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <p role="status" data-verdict={picked === f.said ? 'right' : 'wrong'} className={`flex items-center justify-center gap-2 text-base font-semibold mb-3 ${picked === f.said ? 'text-green' : 'text-red-txt'}`}>
            {picked === f.said ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
            {picked === f.said && <Snips />}
            <span>{picked === f.said ? 'Yes, ' : 'No, it was '}<span lang="de" translate="no">{word(id)}</span>.</span>
          </p>
          <Pairs pairs={[f.pair]} mark={id} />
          <p className="text-sm text-dim mt-3 mb-4">Play both, then say them aloud.</p>
          <Button ref={next} block onClick={go}>
            {at + 1 < fragen.length ? <><Volume2 size={16} aria-hidden /> Play the next word</> : 'See how you did'}
          </Button>
        </>
      )}
    </div>
  );
}

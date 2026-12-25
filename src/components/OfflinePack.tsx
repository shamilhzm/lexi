// Settings → "Use Lexi offline". The one place a learner can say *put all of it
// on this phone*, instead of finding out on a train which parts they had never
// opened. See lib/offline.ts for what is fetched and why nothing is cached here.
import { useRef, useState } from 'react';
import { PlaneTakeoff, Check, Loader2, Download, X } from 'lucide-react';
import Card from './ui/Card.tsx';
import Button from './ui/Button.tsx';
import { downloadOffline, offlineRecord, VOICE_LEVELS, VOICE_MB, type OfflineOptions, type OfflineProgress, type OfflineResult } from '../lib/offline.ts';
import { BUILD, buildLabel } from '../lib/build.ts';

const list = (xs: readonly string[]) => (xs.length < 2 ? xs[0] : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

export default function OfflinePack() {
  const [record, setRecord] = useState(offlineRecord);
  const [progress, setProgress] = useState<OfflineProgress | null>(null);
  const [result, setResult] = useState<OfflineResult | null>(null);
  const abort = useRef<AbortController | null>(null);

  const run = async (opts: OfflineOptions) => {
    setResult(null);
    setProgress({ done: 0, total: 1 });
    abort.current = new AbortController();
    const r = await downloadOffline(opts, BUILD.sha, setProgress, abort.current.signal);
    setProgress(null);
    setResult(r);
    setRecord(offlineRecord());
  };

  const online = typeof navigator === 'undefined' || navigator.onLine !== false;
  const hasWords = !!record;
  const hasDictionary = !!record?.dictionary;
  const hasVoice = !!record?.voice;
  const onDevice = list(['Words', ...(hasDictionary ? ['dictionary'] : []), ...(hasVoice ? ['recordings'] : [])]);
  // A new build names new screen files; the data mostly carries over, but the
  // honest label for "downloaded under a different build" is "refresh it".
  const stale = !!record && record.sha !== BUILD.sha;

  return (
    <Card as="section" className="mt-4">
      <div className="flex items-center gap-2 mb-1">
        <PlaneTakeoff size={16} className="text-accent" />
        <h2 className="text-base font-semibold">Use Lexi offline</h2>
      </div>
      <p className="text-dim text-xs mb-3 max-w-[60ch]">
        Lexi keeps what you have opened. This downloads the rest too: every word’s examples at every level, every chapter, film and exam paper, and the 18 books. The dictionary, about 20 MB once unpacked, and the recordings of the {list(VOICE_LEVELS)} words are separate downloads.
      </p>

      {progress ? (
        <div>
          <div className="flex items-center gap-2 text-xs text-dim mb-2" role="status" aria-live="polite">
            <Loader2 size={15} className="animate-spin" />
            Downloading… {progress.done} of {progress.total}
            <button onClick={() => abort.current?.abort()} className="ml-auto text-dim hover:text-red-txt">Stop</button>
          </div>
          <div className="h-1 rounded-full bg-panel2 overflow-hidden" aria-hidden>
            <div className="h-full bg-accent transition-[width] duration-200"
              style={{ width: `${Math.round((100 * progress.done) / Math.max(1, progress.total))}%` }} />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 items-center">
          <Button variant={hasWords && !stale ? 'secondary' : 'primary'} className="max-w-full flex-wrap" onClick={() => { void run({ dictionary: false }); }} disabled={!online}>
            <Download size={15} /> {hasWords ? 'Refresh the words' : 'Download the words'}
            <span className="font-normal">· about 3.5 MB</span>
          </Button>
          <Button variant="secondary" className="max-w-full flex-wrap" onClick={() => { void run({ dictionary: true }); }} disabled={!online}>
            <Download size={14} className="text-accent" /> {hasDictionary ? 'Refresh the dictionary' : 'Add the dictionary'}
            <span className="font-normal">· about 4.5 MB</span>
          </Button>
          <Button variant="secondary" className="max-w-full flex-wrap" onClick={() => { void run({ dictionary: false, voice: true }); }} disabled={!online}>
            <Download size={14} className="text-accent" /> {hasVoice ? 'Refresh the recordings' : 'Add the recordings'}
            <span className="font-normal">· about {VOICE_MB} MB</span>
          </Button>
        </div>
      )}

      {!online && !progress && <p className="text-dim text-xs mt-2">You’re offline. Connect to download.</p>}

      {result && result.failed > 0 && (
        <p className="text-red-txt text-xs mt-2 flex items-center gap-1.5">
          <X size={14} /> {result.failed} of {result.fetched + result.failed} files didn’t arrive. The rest are kept, so try again on a better connection.
        </p>
      )}
      {result && result.failed === 0 && result.kept !== result.wanted && (
        <p className="text-dim text-xs mt-2 max-w-[60ch]">
          Downloaded, but this browser didn’t keep the files. It has no offline storage for Lexi here, which happens in a private window. Open Lexi from your Home Screen and try again.
        </p>
      )}
      {record && !progress && (
        <p className="text-xs mt-2 flex items-center gap-1.5 text-green">
          <Check size={14} />
          <span>
            {onDevice} on this device since {buildLabel(record.at)}
            {stale && <span className="text-dim">. From an earlier version, so refresh to update it.</span>}
          </span>
        </p>
      )}
      {result && result.failed === 0 && result.kept === result.wanted && result.persisted === false && (
        <p className="text-dim text-2xs mt-1.5 max-w-[60ch]">
          This browser may still clear sites it thinks you have stopped using. Adding Lexi to
          your Home Screen is what prevents that.
        </p>
      )}
    </Card>
  );
}

// Einstellungen — device-local settings: appearance, review intensity and backup /
// restore. (The HD voice and the sound cues went on 2026-11-26. No model speaks until
// an open-source German voice exists — VISION.) Everything here lives in localStorage / the browser; nothing is sent
// anywhere.
import { useState, useRef, type ChangeEvent } from 'react';
import { Check, Loader2, Download, Upload, Archive, X, Palette, Sun, Moon, Monitor, Gauge, Type, DoorOpen, CalendarClock, List, Layers, RefreshCw, Info, History, ArrowLeft, MapPin, Volume2, Play, Keyboard } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { retention, setRetentionTarget, textScale, setTextScale, pace, setPace, PACE, statusOf, mutedModes, toggleDrillMode, setAllDrillModes, region, setRegion, chimeOn, setChimeOn, singleKeysOn, setSingleKeysOn, type Pace } from '../store.ts';
import { chime } from '../lib/sound.ts';
import { REGIONS } from '../data/jetzt.ts';
import { downloadBackup, restoreBackup } from '../lib/backup.ts';
import { MODE_TAG, MODES, type Mode } from './drills.tsx';
import { FOCUS } from '../lib/focus.ts';
import { WORDS } from '../data/index.ts';
import { useStore } from '../useStore.ts';
import { themePref, setThemePref, type ThemePref } from '../theme.ts';
import { BUILD, PREVIOUS_BUILD, buildLabel, checkForUpdate, updateNow, type UpdateState } from '../lib/build.ts';
import Card from '../components/ui/Card.tsx';
import Button, { buttonClass } from '../components/ui/Button.tsx';
import IconButton from '../components/ui/IconButton.tsx';
import BriefSettings from '../components/brief/BriefSettings.tsx';
import { briefAvailable } from '../lib/platform.ts';
import { resetTours } from '../lib/hints.ts';
import OfflinePack from '../components/OfflinePack.tsx';
import OnThisDevice from '../components/OnThisDevice.tsx';

/** The one segmented-control style, shared by every toggle group on this page.
 *  Previously each group re-typed it with a slightly different "off" hover. */
const toggle = (on: boolean) =>
  // `tap-44` here reaches every toggle group on the page at once — theme, text
  // size and pace were all 33px, and Settings is the surface most likely to be
  // used one-handed on a phone.
  `tap-44 flex items-center gap-2 text-xs rounded-md px-3.5 py-2 border transition-colors ${
    on ? 'border-accent text-accent bg-panel2' : 'border-line text-dim hover:border-accent'}`;

const THEMES: { id: ThemePref; label: string; icon: LucideIcon }[] = [
  { id: 'system', label: 'System', icon: Monitor },
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
];

const RETENTIONS: { v: number; label: string; hint: string }[] = [
  { v: 0.85, label: '85% · Relaxed', hint: 'Fewer reviews, a little more forgetting.' },
  { v: 0.9, label: '90% · Balanced', hint: 'The recommended sweet spot.' },
  { v: 0.95, label: '95% · Intensive', hint: 'More reviews, minimal forgetting.' },
];

/** Every drill a session can weave in. `MODES` is the source of truth, so this
 *  list cannot fall behind the drills that exist. */
const DRILL_MODES: Mode[] = MODES.map((m) => m.m);

export default function Settings({ onExit }: { onExit: () => void }) {
  useStore();
  const muted = mutedModes();
  const [update, setUpdate] = useState<UpdateState | null>(null);
  const [checking, setChecking] = useState(false);
  const [toursReset, setToursReset] = useState(false);
  const check = async () => {
    setChecking(true);
    setUpdate(await checkForUpdate());
    setChecking(false);
  };

  const [theme, setTheme] = useState<ThemePref>(themePref());
  const pickTheme = (p: ThemePref) => { setThemePref(p); setTheme(p); };

  const [pc, setPc] = useState<Pace>(pace());
  const pickPace = (p: Pace) => { setPace(p); setPc(p); };

  // A plain word list, for the tools Lexi is not: a spreadsheet, Anki, a printout
  // for the fridge. exportData() is a backup blob meant only for Lexi to read
  // back; this is the same knowledge in a format anything can open.
  const exportWordList = () => {
    const rows = [['German', 'English', 'Level', 'Status', 'Topic'].join('\t')];
    for (const w of WORDS) {
      if (w.kind !== 'word') continue;
      const st = statusOf(w.id);
      if (st === 'new') continue;   // a list of what you know, not the whole corpus
      rows.push([w.term, w.en, w.level, st, w.field].map((c) => String(c).replace(/\t/g, ' ')).join('\t'));
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/tab-separated-values' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `lexi-words-${new Date().toISOString().slice(0, 10)}.tsv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  const [ret, setRet] = useState(retention());
  const pickRet = (r: number) => { setRetentionTarget(r); setRet(r); };

  const fileRef = useRef<HTMLInputElement>(null);
  const [restoreErr, setRestoreErr] = useState('');
  // lib/backup.ts: the same download, now carrying the review ledger too.
  const doExport = () => { void downloadBackup(); };
  const onRestoreFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // let the same file be picked again later
    if (!file) return;
    if (!confirm('Restore this backup? It replaces the cards, streak, and progress on this device.')) return;
    setRestoreErr('');
    try {
      await restoreBackup(await file.text());
      location.reload(); // re-hydrate cleanly from the restored data
    } catch (err) {
      setRestoreErr((err instanceof Error && err.message) || 'Could not read that backup file.');
    }
  };

  return (
    <div className="w-full max-w-[640px] mx-auto">
      {/* Its own page since 2026-09-05, so its own h1 — it used to render inside
          Profile, which owned the heading and left this an h2 in the middle of
          somebody else's document. */}
      <div className="flex items-center gap-1.5 mb-4">
        <IconButton label="Back to profile" pull onClick={onExit}><ArrowLeft size={18} /></IconButton>
        <h1 className="text-xl font-bold ml-1.5">Settings</h1>
      </div>

      {/* Appearance */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Palette size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Appearance</h2></div>
        <p className="text-dim text-xs mb-3">Lexi is light by default, because it’s made for reading. Pick a fixed theme or follow your system.</p>
        <div className="flex flex-wrap gap-2">
          {THEMES.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => pickTheme(id)} aria-pressed={theme === id} className={toggle(theme === id)}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      </Card>

      {/* Text size — the rem ramp scales from the root. "Standard" defers to the
          browser/OS preference (incl. iOS Dynamic Type); a choice overrides it. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Type size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Text size</h2></div>
        <p className="text-dim text-xs mb-3">Standard follows your device’s text-size setting.</p>
        <div className="flex flex-wrap gap-2">
          {[{ v: 0.875, label: 'Compact' }, { v: 1, label: 'Standard' }, { v: 1.125, label: 'Large' }, { v: 1.25, label: 'Larger' }].map(({ v, label }) => (
            <button key={v} onClick={() => setTextScale(v)} aria-pressed={textScale() === v} className={toggle(textScale() === v)}>
              {label}
            </button>
          ))}
        </div>
      </Card>

      {/* Sounds (2026-11-30): two synthesized tones when an answer is checked. Not a
          voice: VISION, *Two tones*. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Volume2 size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Sounds</h2></div>
        <p className="text-dim text-xs mb-3">
          Two short tones when an answer is checked: a bell when it’s right, two soft notes when it isn’t.
          A flashcard rings the bell when you knew it, and only ticks the first time you meet it.
          They are not a voice. On an iPhone, the silent switch mutes them.
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setChimeOn(true)} aria-pressed={chimeOn()} className={toggle(chimeOn())}>On</button>
          <button onClick={() => setChimeOn(false)} aria-pressed={!chimeOn()} className={toggle(!chimeOn())}>Off</button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <Button variant="secondary" size="sm" onClick={() => chime(true, { force: true })}><Play size={13} aria-hidden /> Right</Button>
          <Button variant="secondary" size="sm" onClick={() => chime(false, { force: true })}><Play size={13} aria-hidden /> Wrong</Button>
        </div>
      </Card>

      {/* Single-key shortcuts (2026-12-26): WCAG 2.1.4 asks for the switch. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Keyboard size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Keyboard shortcuts</h2></div>
        <p className="text-dim text-xs mb-3">
          On a keyboard, <b>J</b> and <b>K</b> move through the words, <b>B</b> saves one, and the number keys answer.
          Switch these off if you dictate to your computer. The arrows, Enter and Space always work.
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSingleKeysOn(true)} aria-pressed={singleKeysOn()} className={toggle(singleKeysOn())}>On</button>
          <button onClick={() => setSingleKeysOn(false)} aria-pressed={!singleKeysOn()} className={toggle(!singleKeysOn())}>Off</button>
        </div>
      </Card>

      {/* Regional German (2026-11-30): what Jetzt adds beside the standard. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><MapPin size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Regional German</h2></div>
        <p className="text-dim text-xs mb-3">
          Lexi teaches the standard, which is understood everywhere. Say where you hear German and <i lang="de" translate="no">Jetzt</i> adds
          what is said there too, such as <i lang="de" translate="no">viertel drei</i> for 2:15, <i lang="de" translate="no">Moin</i>, <i lang="de" translate="no">Grüezi</i> or <i lang="de" translate="no">Jänner</i>.
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setRegion(null)} aria-pressed={region() === null} className={toggle(region() === null)}>Standard only</button>
          {REGIONS.map(({ id, label }) => (
            <button key={id} onClick={() => setRegion(id)} aria-pressed={region() === id} className={toggle(region() === id)}>
              {label}
            </button>
          ))}
        </div>
        {region() && <p className="text-dim text-xs mt-2">{REGIONS.find((r) => r.id === region())?.where}, and around.</p>}
      </Card>

      {/* The first-visit tours (components/Tour.tsx), on demand. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Info size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Tips</h2></div>
        <p className="text-dim text-xs mb-3">Each screen has a short tour the first time you open it. Bring them back if you want a reminder.</p>
        <Button variant="secondary" size="sm" onClick={() => { resetTours(); setToursReset(true); }} disabled={toursReset}>
          {toursReset ? 'Tips will show on each screen' : 'Show the tips again'}
        </Button>
      </Card>

      {/* Der Türsteher, phase 0 (lib/tuer.ts): the guide to the Shortcuts door. */}
      <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><DoorOpen size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold"><span lang="de" translate="no">Türsteher</span> (prototype)</h2></div>
        <p className="text-dim text-xs mb-3">Three words before Reddit, Instagram or YouTube opens. Set up once with two shortcuts on your iPhone.</p>
        <Button variant="secondary" size="sm" onClick={() => { location.hash = '#/tuer'; }}>Set up the door</Button>
      </Card>

      {/* Review intensity (FSRS desired retention). Hidden while Lexi does one
          thing (lib/focus.ts): the recommended 90% applies, the stored choice waits. */}
      {FOCUS.tuning && <Card as="section" className="mb-4">
        <div className="flex items-center gap-2 mb-1"><Gauge size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Review intensity</h2></div>
        <p className="text-dim text-xs mb-3">
          How hard the scheduler pushes. Higher retention means shorter intervals and
          more reviews per day, but you forget less. 90% is the recommended balance.
        </p>
        <div className="flex flex-wrap gap-2">
          {RETENTIONS.map(({ v, label, hint }) => (
            <button key={v} onClick={() => pickRet(v)} aria-pressed={ret === v}
              className={`flex flex-col items-start gap-0.5 text-left rounded-md px-3.5 py-2.5 border transition-colors min-w-[132px] ${ret === v ? 'border-accent bg-panel2' : 'border-line hover:border-accent'}`}>
              <span className={`text-base font-semibold ${ret === v ? 'text-accent' : ''}`}>{label}</span>
              <span className="text-2xs text-dim leading-tight">{hint}</span>
            </button>
          ))}
        </div>
      </Card>}

      {/* The world brief (2026-12-12), which replaced the stories and the tutor. */}
      {briefAvailable() && <BriefSettings />}

      <OfflinePack />

      {/* Where Lexi is going: open models, on this device (lib/engines). */}
      <OnThisDevice />

      {/* Your data — backup & restore (local-first insurance) */}
      <Card as="section" className="mt-4">
        <div className="flex items-center gap-2 mb-1"><Archive size={16} className="text-accent" /><h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold">Your data</h2></div>
        <p className="text-dim text-xs mb-3">
          Everything lives on this device. Export a backup to keep your cards, streak and progress safe, or to move to another device. Importing replaces what’s
          on this device, so export first if unsure.
        </p>
        <p className="text-dim text-xs mb-3">
          Lexi keeps one learner per browser. Two people sharing this device would share one schedule and one streak, so each needs a browser profile of their own.
        </p>
        {/* The one page that lists every exception to "lives on this device" —
            the world brief and dictionary lookups — with credits and the
            Impressum. Static, so it opens without this bundle (public/legal.html). */}
        <p className="text-dim text-xs mb-3">
          <a href="./legal.html" target="_blank" rel="noopener" className="underline decoration-dotted hover:text-accent">
            What leaves this device, credits and legal notice</a>
        </p>
        <div className="flex flex-wrap gap-2 items-center">
          <Button onClick={doExport}><Download size={15} /> Export backup</Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={14} className="text-accent" /> Import backup
          </Button>
          {/* A backup is only readable by Lexi. This is the same knowledge in a
              format a spreadsheet, Anki or a printout can open. */}
          <Button variant="quiet" onClick={exportWordList}>
            <List size={14} /> Export word list
          </Button>
          {/* Hidden, and driven by the button above — but it is still a real
              control in the tree, so it still needs a name. */}
          <input ref={fileRef} type="file" accept="application/json,.json" aria-label="Choose a Lexi backup file to import"
            onChange={onRestoreFile} className="hidden" tabIndex={-1} />
        </div>
        {restoreErr && <p role="alert" className="text-red-txt text-xs mt-2 flex items-center gap-1.5"><X size={14} /> {restoreErr}</p>}
      </Card>

      {/* Which build is on this device.
          An offline-first service worker serves the shell from cache, so "is the
          phone running the fix that just shipped?" could only be answered by
          reloading and hoping — a fix that landed and a fix that did not looked
          identical. The stamp says what is running; the check asks the server what
          is deployed and compares. See lib/build.ts. */}
      <Card pad="none" className="p-4 mt-4">
        <h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold flex items-center gap-2 mb-1"><Info size={16} className="text-accent flex-shrink-0" /> <span className="min-w-0">Version</span></h2>
        <p className="text-dim text-xs mb-3 max-w-[60ch]">
          What this device is running. If you’ve just been sent a fix, check here before
          deciding whether it worked.
        </p>
        <dl className="text-xs font-mono mb-3">
          <div className="flex gap-2"><dt className="text-dim w-16">built</dt><dd>{buildLabel()}</dd></div>
          <div className="flex gap-2"><dt className="text-dim w-16">commit</dt><dd>{BUILD.sha}</dd></div>
        </dl>

        {/* The version before the redesign, kept openable.
            A Vercel deployment URL is immutable, so "let me see how it used to
            work" costs a link rather than a feature flag, two UIs in one bundle,
            or a rollback nobody can undo.
            The caveat is stated rather than discovered: it is a different origin,
            so browser storage does not follow — that build opens empty. It is a
            place to compare the *experience*. Anyone who wants the comparison
            with real data has Backup and Restore a few centimetres above. */}
        <div className="border-t border-line pt-3 mt-1">
          <p className="text-xs font-semibold mb-1">Compare with the previous version</p>
          <p className="text-dim text-2xs mb-2.5 max-w-[56ch] leading-relaxed">
            The build from {PREVIOUS_BUILD.label}. It opens in a new tab and starts empty, because browser storage belongs to one address. Your progress stays here. To compare
            like for like, back up above and restore into it.
          </p>
          <a href={PREVIOUS_BUILD.url} target="_blank" rel="noopener noreferrer"
            className={`${buttonClass('secondary', 'sm')} no-underline`}>
            <History size={14} /> Open the old version
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <Button size="sm" variant="secondary" onClick={check} disabled={checking}>
            {checking ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            {checking ? 'Checking…' : 'Check for updates'}
          </Button>
          {update?.kind === 'stale' && (
            <Button size="sm" onClick={() => { void updateNow(); }}>Update now</Button>
          )}
        </div>
        {update && (
          <p role="status" className={`text-xs mt-2.5 ${update.kind === 'current' ? 'text-green' : update.kind === 'stale' ? 'text-accent' : 'text-dim'}`}>
            {update.kind === 'current' && 'You’re on the latest version.'}
            {update.kind === 'stale' && (
              <>A newer version is available ({update.sha}
              {update.builtAt ? `, built ${buildLabel(update.builtAt)}` : ''}). Updating clears the
              cached app. Your progress is stored separately and isn’t affected.</>
            )}
            {update.kind === 'unknown' && update.why}
          </p>
        )}
      </Card>

      {/* What a session is made of.
          "Sometimes I just want to casually flick through new words" — and there
          was no way to say so. A mixed session weaves generated drills between the
          flip cards, which is the right default and the wrong thing when you are
          browsing. Switching them all off leaves a pure flip session, which is a
          real way to study and not a degenerate case.

          Governs *sessions only*: opening a drill by name from Blind spots still
          drills it, because there you asked for it. */}
      {FOCUS.grammar && <Card pad="none" className="p-4">
        <h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold flex items-center gap-2 mb-1"><Layers size={16} className="text-accent" /> What’s in a session</h2>
        <p className="text-dim text-xs mb-3 max-w-[60ch]">
          Flip cards are always there. These are the drills woven between them, asking the same word another way. Switch any off and it stops appearing in sessions; turn them
          all off to just flick through words. Blind spots on Fortschritt still runs any of them
          on request.
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <button onClick={() => setAllDrillModes(DRILL_MODES, true)} className={toggle(muted.size === 0)}
            aria-pressed={muted.size === 0}>Everything</button>
          <button onClick={() => setAllDrillModes(DRILL_MODES, false)} className={toggle(muted.size === DRILL_MODES.length)}
            aria-pressed={muted.size === DRILL_MODES.length}>Flip cards only</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {DRILL_MODES.map((m) => {
            const on = !muted.has(m);
            return (
              <button key={m} onClick={() => toggleDrillMode(m)} aria-pressed={on} className={toggle(on)}>
                {on && <Check size={13} aria-hidden className="inline-block mr-1 -mt-0.5" />}
                {MODE_TAG[m]}
              </button>
            );
          })}
        </div>
      </Card>}

      {/* Daily pace. The caps were good defaults and also a ceiling with no
          override — an exam in three weeks could not ask for more. */}
      {FOCUS.tuning && <Card pad="none" className="p-4">
        <h2 className="min-w-0 break-words text-[length:min(0.9375rem,28px)] leading-[normal] font-semibold flex items-center gap-2 mb-1"><CalendarClock size={16} className="text-accent" /> Daily pace</h2>
        <p className="text-dim text-xs mb-3 max-w-[60ch]">
          How many new words a day, and how much of a backlog one day serves. The new-word
          budget is for the whole day, however many times you open Üben; your saved words
          come first, and a backlog of more than two days closes it to all but five of them.
          FSRS tolerates delay by design, so this changes your pace, not your schedule.
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PACE) as Pace[]).map((p) => (
            <button key={p} onClick={() => pickPace(p)} aria-pressed={pc === p} className={toggle(pc === p)}>
              {PACE[p].label}
              {/* "Up to", because it is a ceiling for the day and not a quota — the
                  label used to promise 24 or 50 while the briefing could never serve
                  more than 20, and none at all past twenty due. */}
              <span className="font-mono text-2xs">up to {PACE[p].fresh} new a day · {PACE[p].due} due</span>
            </button>
          ))}
        </div>
      </Card>}

    </div>
  );
}

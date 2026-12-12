// "On this device" — whether the browser has promised to keep Lexi's storage, and
// when the learner last took a copy.
//
// `main.tsx` has asked for persistent storage on every boot since the start, and
// thrown the answer away (BACKLOG F6, panel review 2026-09-25). A refusal is
// normal — Safari decides by its own rules, a managed or private profile always
// refuses — and in a local-first app it is the difference between a year of work
// and none. The learner is the only one who can act on it (install, or keep a
// backup), so the answer is shown to them, on the page about what they have built.
//
// `persisted()` only reads; it never prompts. The one button that asks is a
// deliberate press, and on Firefox it is the press that raises the browser's own
// question.
import { useEffect, useState } from 'react';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import { lastBackup } from '../store.ts';
import { useStore } from '../useStore.ts';
import { downloadBackup } from '../lib/backup.ts';
import { inMacApp, installedApp, macBackups, revealMacBackups, type MacBackups } from '../lib/platform.ts';
import { Section } from './ui/Band.tsx';
import Button from './ui/Button.tsx';

export type Persisted = boolean | null; // null: the browser does not say

export interface DurabilityState {
  persisted: Persisted;
  installed: boolean;
  lastBackup: string | null;
  /** The Mac app's copies on disk (lib/shell.ts), when this page runs inside it. */
  mac?: { count: number; latest?: string } | null;
}

/** "11 Dec 2026, 14:05" — day first, as `buildLabel` writes a date. */
function when(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

/** What to tell the learner. Pure, so the claims can be tested: the copy must
 *  never say *protected* on a browser that has not said so. */
export function durabilityCopy(s: DurabilityState): { safe: boolean; head: string; body: string } {
  // **The Mac app** (2026-12-11). Its storage belongs to the app, not to a browser
  // that clears sites, and the app copies it to a folder on the Mac when something
  // changes. *Safe* only once a copy exists: an app holding the only copy is the
  // browser's problem again, one level down.
  if (s.mac) {
    const copies = s.mac.count === 1 ? 'one copy' : `${s.mac.count} copies`;
    return s.mac.count > 0 && s.mac.latest
      ? {
        safe: true,
        head: 'Kept on this Mac',
        body: `The Lexi app keeps your progress in its own storage, which no browser clears, and copies it to a folder on this Mac whenever it changes: ${copies}, the newest from ${when(s.mac.latest)}. A copy you keep somewhere else survives anything.`,
      }
      : {
        safe: false,
        head: 'No copy on this Mac yet',
        body: 'The Lexi app keeps your progress in its own storage, which no browser clears. It copies it to a folder on this Mac once there is something to keep: a saved word or a first answer.',
      };
  }
  const backup = s.lastBackup
    ? `Last backup: ${s.lastBackup}.`
    : 'No backup yet. A backup is the one copy that survives anything.';
  if (s.persisted === true) {
    return {
      safe: true,
      head: 'Protected on this device',
      body: `This browser has agreed not to clear Lexi’s storage to make space. ${backup}`,
    };
  }
  if (s.persisted === false) {
    return {
      safe: false,
      head: 'Not protected on this device',
      body: (s.installed
        ? 'The browser may still clear Lexi’s storage if the phone runs short of space. '
        : 'Your browser may clear Lexi’s storage. Safari does after seven days without a visit. Adding Lexi to your Home Screen avoids that. ')
        + backup,
    };
  }
  return {
    safe: false,
    head: 'This browser doesn’t say whether it keeps Lexi’s storage',
    body: backup,
  };
}

async function readPersisted(): Promise<Persisted> {
  try { return (await navigator.storage?.persisted?.()) ?? null; } catch { return null; }
}

export default function DurabilityNote() {
  useStore(); // `lastBackup` changes when a backup is taken anywhere
  const [persisted, setPersisted] = useState<Persisted>(null);
  useEffect(() => { let live = true; void readPersisted().then((p) => { if (live) setPersisted(p); }); return () => { live = false; }; }, []);

  // Inside the Mac app, the copies on disk are the answer (lib/shell.ts).
  const [mac, setMac] = useState<MacBackups | null>(null);
  useEffect(() => {
    if (!inMacApp()) return;
    let live = true;
    void macBackups().then((m) => { if (live) setMac(m); });
    return () => { live = false; };
  }, []);

  const copy = durabilityCopy({ persisted, installed: installedApp(), lastBackup: lastBackup(), mac });
  const canAsk = !mac && persisted === false && typeof navigator.storage?.persist === 'function';
  const Icon = copy.safe ? ShieldCheck : ShieldAlert;

  return (
    <Section title="On this device" id="device-heading">
      <div className="flex items-start gap-3">
        <Icon size={20} aria-hidden className={`${copy.safe ? 'text-accent' : 'text-dim'} flex-shrink-0 mt-0.5`} />
        <div className="min-w-0">
          <p className="text-base font-semibold">{copy.head}</p>
          <p className="text-xs text-dim mt-0.5 max-w-[60ch]">{copy.body}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {mac ? (
              <>
                <Button size="sm" onClick={() => { void macBackups(true).then((m) => { if (m) setMac(m); }); }}>Back up now</Button>
                <Button size="sm" variant="quiet" onClick={revealMacBackups}>Show in Finder</Button>
                <Button size="sm" variant="quiet" onClick={() => { void downloadBackup(); }}>Save a copy…</Button>
              </>
            ) : (
              <Button size="sm" onClick={() => { void downloadBackup(); }}>Save a backup</Button>
            )}
            {canAsk && (
              <Button size="sm" variant="quiet"
                onClick={async () => {
                  try { await navigator.storage.persist(); } catch { /* the answer is read below either way */ }
                  setPersisted(await readPersisted());
                }}>
                Ask the browser to keep it
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

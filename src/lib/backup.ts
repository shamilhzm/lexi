// Saving the backup file — one door, used by Settings, the backup nudge and the
// storage line on Fortschritt, so a learner can take a copy from wherever they are
// told they should.
//
// `exportBackup` (store.ts) is async because it reads the review ledger out of
// IndexedDB. The download itself is the same anchor-and-blob that Settings has
// always used; iOS Safari hands it to the Files sheet.
import { exportBackup, importData } from '../store.ts';
import { macBackups } from './platform.ts';

export async function downloadBackup(): Promise<void> {
  let json: string;
  // Refused when progress has not loaded (see `exportData`). Every caller fires
  // this and forgets it, so the reason is said here rather than lost.
  try { json = await exportBackup(); } catch (err) { alert((err as Error).message); return; }
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `lexi-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  // Revoked on the next tick, not synchronously: WebKit can still be reading the
  // blob when `click()` returns, and a revoked URL downloads an empty file.
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Restore a backup file the learner chose. The caller has already asked them.
 *
 *  **Inside the Mac app, what is here is copied to disk first** (2026-12-11), so a
 *  restore of the wrong file is one more restore away from undone, not a year
 *  lost. On the web there is no disk to copy to; the confirm is all there is, as
 *  before. Throws `importData`'s message on a bad file; nothing has changed then. */
export async function restoreBackup(json: string): Promise<void> {
  await macBackups(true);
  await importData(json);
}

// Where this copy of Lexi was installed from, and what that rules out.
//
// ## Why a store copy differs at all
//
// The web app and a store listing are the same code under different terms. Two
// things Lexi does freely on the open web need something a store reviewer can ask
// to see (panel review, 2026-09-25; `docs/STORES.md`):
//
//  - **The support link.** A heart labelled "Support Lexi's development" reads to a
//    reviewer as a donation ask outside in-app purchase (3.1.1), whatever it links to.
//  - **The world brief** *(2026-12-12)*. Its text is Wikipedia's, under CC BY-SA,
//    whose licence is the permission 5.2.2 asks for. What it needs is an honest age
//    rating: it carries the day's news, wars and deaths included, and the listing's
//    4+ / Everyone estimate was made "because store copies carry no news". It stays
//    out of store copies until the owner answers the rating questionnaires with it
//    in, and then this function is the one line to change.
//
// Until 2026-12-12 the news stories were out of store copies for 5.2.2 (publishers'
// text, no written permission), and the tutor with them, which only served them.
//
// Nothing here removes anything from the web app, and nothing touches a learner's
// data.
//
// ## The two kinds of store copy
//
//  - **A bundled build** (Capacitor, iOS): `VITE_STORE_BUILD=1 npm run build`. The
//    flag is a literal after the build, so no launch-time signal can change it.
//  - **A Trusted Web Activity** (Bubblewrap, Google Play) *is* the website: same
//    deploy, same origin, same storage. It can only be told apart at runtime, by the
//    referrer Android hands the first navigation (`android-app://<package>/`).
//    Hash navigation keeps the document, but a reload or the build auto-reload can
//    drop the referrer, so the answer is remembered for the session.

const STORE_BUILD = import.meta.env.VITE_STORE_BUILD === '1';

/** sessionStorage, deliberately: it describes *this launch*, is never in a backup,
 *  and must not follow a learner from the Play app into a browser tab. */
const TWA_KEY = 'lexi.twa.v1';

/** Pure, for the test: was this launch opened by an Android app wrapper? */
export function isTwaReferrer(referrer: string): boolean {
  return /^android-app:\/\//.test(referrer);
}

function launchedFromTwa(): boolean {
  try {
    if (sessionStorage.getItem(TWA_KEY) === '1') return true;
    if (typeof document !== 'undefined' && isTwaReferrer(document.referrer)) {
      sessionStorage.setItem(TWA_KEY, '1');
      return true;
    }
  } catch { /* storage refused: fall back to the referrer alone */
    return typeof document !== 'undefined' && isTwaReferrer(document.referrer);
  }
  return false;
}

/** Is this copy distributed through an app store? */
export function isStoreCopy(): boolean {
  return STORE_BUILD || launchedFromTwa();
}

/** The Profile link to the project, which reads as a donation ask in a store copy. */
export function supportLinkShown(): boolean {
  return !isStoreCopy();
}

/** The world brief: the feed's slot, the Themen door and the Settings card. Off in a
 *  store copy until its age rating is answered with the news in (see above). */
export function briefAvailable(): boolean {
  return !isStoreCopy();
}

// ## The Mac app *(2026-12-11)*
//
// `mac/` wraps this same build in a window (docs/STORES.md, *macOS*). It is not a
// store copy: it serves the build production serves, from inside the app, so the
// world brief and the support link are as they are on the web. (Were it ever sold
// through the Mac App Store, it would be built as a store copy and the brief's
// rating question above would apply to it too.)
// What changes is where the learner's work lives: in the app's own storage, which
// no browser evicts, with a copy written to the Mac's disk whenever there is
// something new. The shell announces itself by defining `window.__lexiShell`
// before any page script runs; `lib/shell.ts` is the web's half of that door.

/** What the Mac app injects. `post` reaches the native side and resolves with its
 *  reply; `register` installs the page's answer to what the native side asks. */
export interface MacShell {
  platform: 'macos';
  version: string;
  post(msg: { kind: string } & Record<string, unknown>): Promise<unknown>;
  register(fn: (cmd: unknown) => Promise<unknown>): void;
}

/** The Mac app's door, or null in a browser. */
export function macShell(): MacShell | null {
  if (typeof window === 'undefined') return null;
  const s = (window as unknown as { __lexiShell?: Partial<MacShell> }).__lexiShell;
  return s && s.platform === 'macos' && typeof s.post === 'function' ? s as MacShell : null;
}

/** Is this page running inside the Mac app? */
export function inMacApp(): boolean {
  return macShell() !== null;
}

/** Is Lexi already an app here: a Home Screen install, or the Mac app? An install
 *  nudge to somebody who has installed is noise, and the storage advice differs. */
export function installedApp(): boolean {
  if (inMacApp()) return true;
  return (typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches)
    || (typeof navigator !== 'undefined' && (navigator as unknown as { standalone?: boolean }).standalone === true);
}

/** What the shell says about the backups on this Mac. */
export interface MacBackups {
  dir: string;
  count: number;
  /** ISO time of the newest, if any. */
  latest?: string;
}

/** Ask the shell about its backups, or to take one now. Null outside the Mac app,
 *  or when the shell does not answer: a readout must never break the page. */
export async function macBackups(now = false): Promise<MacBackups | null> {
  const shell = macShell();
  if (!shell) return null;
  try {
    const r = await shell.post({ kind: now ? 'backupNow' : 'backupInfo' }) as Partial<MacBackups> | null;
    return r && typeof r.dir === 'string' && typeof r.count === 'number' ? r as MacBackups : null;
  } catch {
    return null;
  }
}

/** Show the backups folder in Finder. */
export function revealMacBackups(): void {
  void macShell()?.post({ kind: 'revealBackups' }).catch(() => {});
}

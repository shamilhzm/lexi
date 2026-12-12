// The Mac app's Info.plist, written from what the repo already says
// (docs/STORES.md, *macOS*). Pure, so `mac.test.ts` can hold it to its sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', '..');

/** **Never change this.** WebKit keeps the app's storage (every schedule, every
 *  saved word) under the bundle identifier. A new identifier opens Lexi on empty
 *  storage; the copies in ~/Library/Application Support/Lexi/Backups survive it and
 *  the app offers to restore the newest, but that is a rescue, not a release
 *  process. `mac.test.ts` pins it. */
export const BUNDLE_ID = 'app.lexi.desktop';

/** The scheme the app serves itself from, and answers deep links on. Part of the
 *  storage origin (`lexi://app`), so pinned for the same reason as the id. */
export const SCHEME = 'lexi';

/** The two Services, as Info.plist names their messages. The Swift side declares the
 *  matching selectors (`@objc(lookUp:userData:error:)`); the test reads both. */
export const SERVICES = [
  { title: 'Look Up in Lexi', message: 'lookUp' },
  { title: 'Scan Text with Lexi', message: 'scanText' },
] as const;

/** What Finder may hand Lexi: a text to scan, a backup to offer for restore
 *  (MainWindow.swift, `open(file:)`). Always rank `Alternate`: Lexi is in *Open With*
 *  and takes a file dropped on its Dock icon, and never becomes the default app for
 *  either kind. `mac.test.ts` holds the rank. */
export const DOCUMENT_TYPES = [
  { name: 'Text', type: 'public.plain-text' },
  { name: 'Lexi backup', type: 'public.json' },
] as const;

/** Production's Content-Security-Policy, from vercel.json: the app serves the same
 *  pages under the same rules. */
export function productionCsp(vercelJson = readFileSync(join(root, 'vercel.json'), 'utf8')): string {
  const cfg = JSON.parse(vercelJson) as { headers?: { source: string; headers: { key: string; value: string }[] }[] };
  for (const block of cfg.headers ?? []) {
    const csp = block.headers.find((h) => h.key.toLowerCase() === 'content-security-policy');
    if (csp) return csp.value;
  }
  throw new Error('vercel.json has no Content-Security-Policy');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export interface PlistInput {
  version: string;
  build: string;
  sha: string;
  csp: string;
}

export function infoPlist(p: PlistInput): string {
  const services = SERVICES.map((s) => `
    <dict>
      <key>NSMenuItem</key>
      <dict><key>default</key><string>${esc(s.title)}</string></dict>
      <key>NSMessage</key><string>${s.message}</string>
      <key>NSPortName</key><string>Lexi</string>
      <key>NSSendTypes</key>
      <array><string>public.utf8-plain-text</string><string>NSStringPboardType</string></array>
      <key>NSRequiredContext</key><dict/>
    </dict>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleDevelopmentRegion</key><string>en</string>
  <key>CFBundleDisplayName</key><string>Lexi</string>
  <key>CFBundleExecutable</key><string>Lexi</string>
  <key>CFBundleIconFile</key><string>Lexi</string>
  <key>CFBundleIdentifier</key><string>${BUNDLE_ID}</string>
  <key>CFBundleInfoDictionaryVersion</key><string>6.0</string>
  <key>CFBundleName</key><string>Lexi</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>${esc(p.version)}</string>
  <key>CFBundleVersion</key><string>${esc(p.build)}</string>
  <key>CFBundleURLTypes</key>
  <array>
    <dict>
      <key>CFBundleURLName</key><string>${BUNDLE_ID}</string>
      <key>CFBundleURLSchemes</key><array><string>${SCHEME}</string></array>
    </dict>
  </array>
  <key>CFBundleDocumentTypes</key>
  <array>${DOCUMENT_TYPES.map((d) => `
    <dict>
      <key>CFBundleTypeName</key><string>${esc(d.name)}</string>
      <key>CFBundleTypeRole</key><string>Viewer</string>
      <key>LSHandlerRank</key><string>Alternate</string>
      <key>LSItemContentTypes</key><array><string>${d.type}</string></array>
    </dict>`).join('')}
  </array>
  <key>LSApplicationCategoryType</key><string>public.app-category.education</string>
  <key>LSMinimumSystemVersion</key><string>13.3</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSHumanReadableCopyright</key><string>Code: MIT. Corpus: its sources’ terms (Help ▸ Licences).</string>
  <key>NSPrincipalClass</key><string>NSApplication</string>
  <key>NSSupportsSuddenTermination</key><false/>
  <key>NSServices</key>
  <array>${services}
  </array>
  <key>LexiBuildSha</key><string>${esc(p.sha)}</string>
  <key>LexiContentSecurityPolicy</key><string>${esc(p.csp)}</string>
</dict>
</plist>
`;
}

// ---------------------------------------------------------------------------
// The desktop widgets (mac/Widget/): an app extension inside Lexi.app.

/** The extension's identifier: the app's, plus `.widget`, as WidgetKit requires. */
export const WIDGET_ID = `${BUNDLE_ID}.widget`;
/** Interactive widgets (a button that runs an intent) arrived in macOS 14. */
export const WIDGET_MIN_OS = '14.0';
/** The one folder the sandboxed extension may read, relative to the home folder:
 *  where the app writes the deck (mac/Sources/WidgetDeck.swift, `dir`). Read-only:
 *  the widgets never write the learner's store. */
export const WIDGET_DECK_DIR = '/Library/Application Support/Lexi/Widget/';

export function widgetPlist(p: { version: string; build: string }): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleDevelopmentRegion</key><string>en</string>
  <key>CFBundleDisplayName</key><string>Lexi</string>
  <key>CFBundleExecutable</key><string>LexiWidget</string>
  <key>CFBundleIdentifier</key><string>${WIDGET_ID}</string>
  <key>CFBundleInfoDictionaryVersion</key><string>6.0</string>
  <key>CFBundleName</key><string>LexiWidget</string>
  <key>CFBundlePackageType</key><string>XPC!</string>
  <key>CFBundleShortVersionString</key><string>${esc(p.version)}</string>
  <key>CFBundleVersion</key><string>${esc(p.build)}</string>
  <key>LSMinimumSystemVersion</key><string>${WIDGET_MIN_OS}</string>
  <key>ATSApplicationFontsPath</key><string>Fonts</string>
  <key>NSHumanReadableCopyright</key><string>Code: MIT. Corpus: its sources’ terms (Help ▸ Licences).</string>
  <key>NSExtension</key>
  <dict>
    <key>NSExtensionPointIdentifier</key><string>com.apple.widgetkit-extension</string>
  </dict>
</dict>
</plist>
`;
}

/** Sandboxed, as every app extension is, with one read-only door: the deck. */
export function widgetEntitlements(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>com.apple.security.app-sandbox</key><true/>
  <key>com.apple.security.temporary-exception.files.home-relative-path.read-only</key>
  <array><string>${esc(WIDGET_DECK_DIR)}</string></array>
</dict>
</plist>
`;
}

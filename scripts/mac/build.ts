// `npm run mac` — build Lexi.app, install it in Applications and open it.
// `npm run mac:build` builds only. `-- --skip-web` reuses a `dist/` built for `/`.
//
// The app wraps the bundle production serves (docs/STORES.md, *macOS*): the web build
// is made exactly as Vercel makes it (`VERCEL=1` sets the base to `/`, LESSONS *A
// local build and production differ in every file name*), copied into the app, and
// served from `lexi://app`. The Swift in `mac/Sources` is compiled with the system
// toolchain; nothing is downloaded and nothing is added to package.json.
//
// Signed ad hoc, for this Mac. Handing the app to anybody else needs a Developer ID
// and notarisation, which is the owner's (BACKLOG).
import { execFileSync, execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { encodePng } from '../icons/raster.ts';
import { macIcon, CANVAS } from './icon.ts';
import {
  BUNDLE_ID, WIDGET_ID, WIDGET_MIN_OS, infoPlist, productionCsp, widgetEntitlements, widgetPlist,
} from './plist.ts';

const root = join(import.meta.dirname, '..', '..');
const args = new Set(process.argv.slice(2));
const run = (cmd: string, opts: { env?: NodeJS.ProcessEnv } = {}) =>
  execSync(cmd, { cwd: root, stdio: 'inherit', env: opts.env ?? process.env });
const out = (cmd: string) => execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();

if (process.platform !== 'darwin') throw new Error('The Mac app builds on macOS only.');

// `--widget-preview`: render the widgets' faces to PNGs and stop (mac/WidgetPreview).
if (args.has('--widget-preview')) {
  const dir = join(root, 'build', 'mac', 'widget-preview');
  mkdirSync(dir, { recursive: true });
  const bin = join(tmpdir(), `lexi-widget-preview-${process.pid}`);
  execFileSync('swiftc', [
    '-O', '-swift-version', '5', '-target', 'arm64-apple-macos14.0', '-o', bin,
    join(root, 'mac', 'WidgetPreview', 'main.swift'),
    ...['Deck', 'HourWidget', 'QuizWidget'].map((f) => join(root, 'mac', 'Widget', `${f}.swift`)),
  ], { stdio: 'inherit' });
  execFileSync(bin, [dir, join(root, 'src', 'fonts')], { stdio: 'inherit' });
  rmSync(bin, { force: true });
  process.exit(0);
}

const sha = (() => { try { return out('git rev-parse --short HEAD') + (out('git status --porcelain') ? '+' : ''); } catch { return 'dev'; } })();
const build = (() => { try { return out('git rev-list --count HEAD'); } catch { return '1'; } })();
const version = (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { version: string }).version;

// 1. The web build, as production builds it.
const dist = join(root, 'dist');
if (!args.has('--skip-web')) {
  run('npm run build', { env: { ...process.env, VERCEL: '1', LEXI_BUILD_SHA: sha.replace('+', '') } });
}
const index = readFileSync(join(dist, 'index.html'), 'utf8');
if (!/src="\/assets\//.test(index)) {
  throw new Error('dist/ was not built for "/" (it is the GitHub Pages build). Run without --skip-web.');
}

// 2. The bundle.
const app = join(root, 'build', 'mac', 'Lexi.app');
const contents = join(app, 'Contents');
const resources = join(contents, 'Resources');
rmSync(app, { recursive: true, force: true });
mkdirSync(join(contents, 'MacOS'), { recursive: true });
mkdirSync(resources, { recursive: true });

console.log('› compiling the shell');
execFileSync('swiftc', [
  '-O', '-swift-version', '5', '-target', 'arm64-apple-macos13.3',
  '-o', join(contents, 'MacOS', 'Lexi'),
  ...['main', 'AppDelegate', 'MainWindow', 'SchemeHandler', 'Backups', 'HotKey', 'WidgetDeck', 'Reminders', 'Spotlight'].map((f) => join(root, 'mac', 'Sources', `${f}.swift`)),
], { stdio: 'inherit' });

// The desktop widgets: an app extension, compiled as Xcode would. Its buttons run
// App Intents, which the system finds only through `Metadata.appintents`: the
// compiler gathers the intents' constants, the linker records that the extension
// uses AppIntents.framework, and Xcode's own `appintentsmetadataprocessor` turns the
// two into the metadata. Without it a button press does nothing.
console.log('› compiling the widgets');
const appex = join(contents, 'PlugIns', 'LexiWidget.appex', 'Contents');
mkdirSync(join(appex, 'MacOS'), { recursive: true });
mkdirSync(join(appex, 'Resources', 'Fonts'), { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'lexi-widget-'));
const widgetSources = readdirSync(join(root, 'mac', 'Widget')).filter((f) => f.endsWith('.swift')).sort()
  .map((f) => join(root, 'mac', 'Widget', f));
const triple = `arm64-apple-macos${WIDGET_MIN_OS}`;
const constValues = join(work, 'LexiWidget.swiftconstvalues');
const linkDeps = join(work, 'LexiWidget_dependency_info.dat');
writeFileSync(join(work, 'protocols.json'), JSON.stringify([
  'AppIntent', 'AppEntity', 'AppEnum', 'EntityQuery', 'TransientEntity', 'TransientAppEntity', 'AppShortcutsProvider',
  'AppIntentsPackage', 'DynamicOptionsProvider', 'WidgetConfigurationIntent', 'ControlConfigurationIntent', 'OpenIntent',
  'UniqueAppEntity', 'UniqueAppEntityQuery', 'IntentValueQuery',
]));
execFileSync('swiftc', [
  '-O', '-swift-version', '5', '-parse-as-library', '-application-extension', '-target', triple,
  '-module-name', 'LexiWidget', '-wmo',
  '-emit-const-values-path', constValues,
  '-Xfrontend', '-const-gather-protocols-file', '-Xfrontend', join(work, 'protocols.json'),
  '-Xlinker', '-dependency_info', '-Xlinker', linkDeps,
  // An app extension starts in Foundation's `NSExtensionMain`, as Xcode links it, which
  // sets the extension up and then runs the WidgetBundle's `main`. Started at `main`
  // itself, the extension quit before chronod could ask it for its widgets, so the
  // gallery never listed them (LESSONS, *A widget the system lists is not a widget it
  // shows*).
  '-Xlinker', '-e', '-Xlinker', '_NSExtensionMain',
  '-o', join(appex, 'MacOS', 'LexiWidget'),
  ...widgetSources,
], { stdio: 'inherit' });
// The entry point must be the NSExtensionMain stub, not the binary's own `main`.
{
  const bin = join(appex, 'MacOS', 'LexiWidget');
  const entry = Number(out(`otool -l "${bin}"`).match(/cmd LC_MAIN[\s\S]*?entryoff (\d+)/)?.[1] ?? NaN);
  const main = parseInt(out(`nm -U "${bin}"`).match(/^([0-9a-f]+) T _main$/m)?.[1] ?? '0', 16) - 0x100000000;
  if (!Number.isFinite(entry) || entry === main) {
    throw new Error('The widget extension starts at main, not NSExtensionMain: macOS would never list its widgets.');
  }
}
writeFileSync(join(work, 'sources.txt'), widgetSources.join('\n'));
writeFileSync(join(work, 'constvalues.txt'), constValues);
execFileSync('xcrun', [
  'appintentsmetadataprocessor',
  '--toolchain-dir', join(out('xcrun --find swiftc'), '..', '..'),
  '--sdk-root', out('xcrun --show-sdk-path'),
  '--xcode-version', out('xcodebuild -version').match(/Build version (\S+)/)?.[1] ?? '0',
  '--module-name', 'LexiWidget', '--bundle-identifier', WIDGET_ID,
  '--platform-family', 'macOS', '--deployment-target', WIDGET_MIN_OS, '--target-triple', triple,
  '--source-file-list', join(work, 'sources.txt'), '--swift-const-vals-list', join(work, 'constvalues.txt'),
  '--dependency-file', linkDeps, '--stringsdata-file', join(work, 'LexiWidget.stringsdata'),
  '--compile-time-extraction', '--deployment-aware-processing',
  '--output', join(appex, 'Resources'),
], { stdio: 'ignore' });
if (!existsSync(join(appex, 'Resources', 'Metadata.appintents', 'extract.actionsdata'))) {
  throw new Error('The widgets have no App Intents metadata: their buttons would do nothing.');
}
for (const f of readdirSync(join(root, 'src', 'fonts')).filter((f) => f.endsWith('.woff2'))) {
  cpSync(join(root, 'src', 'fonts', f), join(appex, 'Resources', 'Fonts', f));
}
writeFileSync(join(appex, 'Info.plist'), widgetPlist({ version, build }));
execFileSync('plutil', ['-lint', join(appex, 'Info.plist')], { stdio: 'ignore' });
const entitlements = join(work, 'widget.entitlements');
writeFileSync(entitlements, widgetEntitlements());

console.log('› copying the web build');
cpSync(dist, join(resources, 'web'), { recursive: true });
cpSync(join(root, 'mac', 'Resources', 'shell.js'), join(resources, 'shell.js'));
for (const f of ['LICENSE', 'LICENSE-DATA.md', 'ATTRIBUTIONS.md']) cpSync(join(root, f), join(resources, f));

console.log('› drawing the icon');
const iconset = join(tmpdir(), `lexi-${process.pid}.iconset`);
rmSync(iconset, { recursive: true, force: true });
mkdirSync(iconset);
const master = join(iconset, 'master.png');
writeFileSync(master, encodePng(macIcon(), CANVAS, false));
for (const size of [16, 32, 128, 256, 512]) {
  for (const scale of [1, 2]) {
    const px = size * scale;
    const name = `icon_${size}x${size}${scale === 2 ? '@2x' : ''}.png`;
    execFileSync('sips', ['-z', String(px), String(px), master, '--out', join(iconset, name)], { stdio: 'ignore' });
  }
}
rmSync(master);
execFileSync('iconutil', ['-c', 'icns', iconset, '-o', join(resources, 'Lexi.icns')]);
rmSync(iconset, { recursive: true, force: true });

writeFileSync(join(contents, 'Info.plist'), infoPlist({ version, build, sha, csp: productionCsp() }));
execFileSync('plutil', ['-lint', join(contents, 'Info.plist')], { stdio: 'ignore' });

console.log('› signing (ad hoc, for this Mac)');
// Inside out: the extension with its sandbox, then the app that seals it.
execFileSync('codesign', ['--force', '--options', 'runtime', '--sign', '-', '--entitlements', entitlements,
  join(contents, 'PlugIns', 'LexiWidget.appex')], { stdio: 'inherit' });
execFileSync('codesign', ['--force', '--options', 'runtime', '--sign', '-', app], { stdio: 'inherit' });
rmSync(work, { recursive: true, force: true });

const size = out(`du -sh "${app}"`).split(/\s/)[0];
console.log(`✓ ${app} · ${size} · ${version} (${sha}) · ${BUNDLE_ID}`);

// 3. Install, where Spotlight and Launchpad find it.
if (args.has('--install')) {
  const bundleId = (p: string) => { try { return out(`defaults read "${join(p, 'Contents', 'Info')}" CFBundleIdentifier`); } catch { return null; } };
  const candidates = ['/Applications', join(homedir(), 'Applications')];
  let target = '';
  for (const dir of candidates) {
    const dest = join(dir, 'Lexi.app');
    // Never replace somebody else's app that happens to be called Lexi.
    if (existsSync(dest) && bundleId(dest) !== BUNDLE_ID) continue;
    try {
      mkdirSync(dir, { recursive: true });
      if (existsSync(dest)) {
        // A running copy would keep its old code; ask it to quit (it backs up first).
        try { execSync(`osascript -e 'tell application id "${BUNDLE_ID}" to quit'`, { stdio: 'ignore' }); } catch { /* not running */ }
        // Its last backup can take a few seconds; `open` would otherwise find the old one.
        for (let i = 0; i < 40; i++) {
          try { execFileSync('pgrep', ['-f', `${dest}/Contents/MacOS/Lexi`], { stdio: 'ignore' }); } catch { break; }
          execFileSync('sleep', ['0.25']);
        }
        rmSync(dest, { recursive: true, force: true });
      }
      cpSync(app, dest, { recursive: true, verbatimSymlinks: true });
      target = dest;
      break;
    } catch { /* not writable: try the next */ }
  }
  if (!target) throw new Error('Could not install: neither /Applications nor ~/Applications took it.');
  const lsregister = '/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister';
  try { execFileSync(lsregister, ['-f', target], { stdio: 'ignore' }); } catch { /* registered on first open anyway */ }
  try { execFileSync('/System/Library/CoreServices/pbs', ['-update'], { stdio: 'ignore' }); } catch { /* Services refresh at next login */ }
  // The widgets: LaunchServices alone left them out of the gallery until this ran.
  try { execFileSync('pluginkit', ['-a', join(target, 'Contents', 'PlugIns', 'LexiWidget.appex')], { stdio: 'ignore' }); } catch { /* found at next login */ }
  console.log(`✓ installed: ${target}`);
  if (args.has('--open')) execFileSync('open', [target]);
} else if (args.has('--open')) {
  execFileSync('open', [app]);
}

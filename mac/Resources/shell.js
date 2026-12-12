// Injected by the Mac app before any page script runs (mac/Sources/MainWindow.swift).
//
// It defines the one global the web build looks for, `window.__lexiShell`
// (src/lib/platform.ts), and nothing else of the page's. `post` reaches the native
// side and resolves with its reply. `register` takes the page's answer to what the
// native side asks (src/lib/shell.ts); until the page registers, the native side
// waits for its `ready` and asks nothing.
//
// It also reports the page's paper colour, so the title bar above the page is the
// same sheet: das Heft has no grey strip across its top.
(() => {
  if (window.__lexiShell) return;
  let handler = null;
  const shell = {
    platform: 'macos',
    version: '__LEXI_SHELL_VERSION__',
    post(msg) { return window.webkit.messageHandlers.lexi.postMessage(msg); },
    register(fn) { handler = typeof fn === 'function' ? fn : null; },
    handle(cmd) {
      return handler ? Promise.resolve(handler(cmd)) : Promise.resolve({ ok: false, error: 'not ready' });
    },
  };
  Object.defineProperty(window, '__lexiShell', { value: Object.freeze(shell) });

  let last = '';
  const report = () => {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim();
    if (bg && bg !== last) {
      last = bg;
      shell.post({ kind: 'theme', bg }).catch(() => {});
    }
  };
  const watch = () => {
    report();
    new MutationObserver(report).observe(document.documentElement, {
      attributes: true, attributeFilter: ['class', 'style', 'data-theme'],
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch, { once: true });
  else watch();
})();

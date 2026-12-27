// Where a build lives. The app and the word pages are built by two scripts and have to
// agree, or every word page links to an app that is not there.

/** `LEXI_BASE` when it is set (`/german/`), `/` on Vercel, and `/lexi/` otherwise. */
export function siteBase(env: Record<string, string | undefined>): string {
  const asked = env.LEXI_BASE?.trim();
  if (!asked) return env.VERCEL ? '/' : '/lexi/';
  // One leading and one closing slash, whatever was typed: Vite joins file names onto it.
  const path = asked.replace(/^\/|\/$/g, '');
  const base = path ? `/${path}/` : '/';
  if (!/^\/([\w.~-]+\/)*$/.test(base)) throw new Error(`LEXI_BASE must be a path such as /german/, not ${asked}`);
  return base;
}

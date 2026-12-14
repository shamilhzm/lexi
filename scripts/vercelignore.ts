// What `vercel --prod` leaves behind: `.vercelignore`, read as the CLI reads it.
//
// There used to be two of these. `vercelignore.test.ts` had a gitignore-style matcher
// over relative paths; `costs.ts` §5 had its own, over bare names and without
// negation, so `scripts/*` and its exceptions ignored nothing and §5 reported the
// corpus dumps as uploaded (1,767.2 MB on 2026-12-11). A model of a matcher is a
// second matcher (LESSONS), so there is one, and both ask it.
//
// gitignore semantics, reduced to what the file uses: `name` (at any depth),
// `dir/*`, `!path`, `*.ext` and exact paths. The last matching rule wins. A rule
// matches a path or anything under it, so `docs` ignores `docs/x.md`.
import { readFileSync } from 'node:fs';

export function vercelIgnore(text = readFileSync('.vercelignore', 'utf8')): (path: string) => boolean {
  const rules = text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((raw) => {
    const neg = raw.startsWith('!');
    const r = neg ? raw.slice(1) : raw;
    const re = new RegExp('^' + r.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '(/.*)?$');
    return { neg, re, anywhere: !r.includes('/') };
  });
  return (path) => {
    let out = false;
    const base = path.split('/').pop()!;
    for (const { neg, re, anywhere } of rules) if (re.test(path) || (anywhere && re.test(base))) out = !neg;
    return out;
  };
}

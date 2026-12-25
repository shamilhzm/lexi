// A unit's practice sheet, one chunk a level, fetched when a unit page opens, exactly
// as its chapter is (`stories/load.ts`).
import { useCallback, useEffect, useState } from 'react';
import type { CEFR } from '../../types.ts';
import { parseSheets, type Sheet } from '../../lib/uebung.ts';

const LOAD: Record<CEFR, () => Promise<{ default: string }>> = {
  A1: () => import('./a1.ts'), A2: () => import('./a2.ts'), B1: () => import('./b1.ts'),
  B2: () => import('./b2.ts'), C1: () => import('./c1.ts'), C2: () => import('./c2.ts'),
};

const loaded = new Map<string, Sheet>();
const pending = new Map<CEFR, Promise<void>>();

export function loadSheets(level: CEFR): Promise<void> {
  let p = pending.get(level);
  if (!p) {
    p = LOAD[level]().then((m) => { for (const s of parseSheets(m.default)) loaded.set(s.unit, s); });
    pending.set(level, p);
    p.catch(() => pending.delete(level));
  }
  return p;
}

export function useSheet(unit: string, level: CEFR): { sheet?: Sheet; failed: boolean; retry: () => void } {
  const [, bump] = useState(0);
  const [failed, setFailed] = useState(false);
  const go = useCallback(() => {
    setFailed(false);
    loadSheets(level).then(() => bump((n) => n + 1), () => setFailed(true));
  }, [level]);
  useEffect(() => { let live = true; loadSheets(level).then(() => { if (live) bump((n) => n + 1); }, () => { if (live) setFailed(true); }); return () => { live = false; }; }, [level]);
  return { sheet: loaded.get(unit), failed, retry: go };
}

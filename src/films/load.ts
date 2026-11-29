// The films' beats, one chunk, loaded when a film is about to play (2026-11-29).
//
// The course draws its units from `FILM_INDEX` (data/course-index.ts) and never needs
// a beat to do it. Imported whole, the beats rode in the Kurs chunk, which Heute's
// Kurs band also loads (see stories/load.ts for the same split of the serial).
import { useCallback, useEffect, useState } from 'react';
import type { Film } from './types.ts';

let films: ReadonlyMap<string, Film> | undefined;
let pending: Promise<void> | undefined;

/** Fetch the films once. A failed fetch is forgotten, so the next open tries again. */
export function loadFilms(): Promise<void> {
  if (!pending) {
    pending = import('./films.ts').then((m) => { films = m.FILM_BY_ID; });
    pending.catch(() => { pending = undefined; });
  }
  return pending;
}

/** A film by id, fetching the films on first use: `film` is undefined until they
 *  arrive, `failed` says they did not, and `retry` asks again (see useChapter). */
export function useFilm(id: string | undefined): { film?: Film; failed: boolean; retry: () => void } {
  const [, bump] = useState(0);
  const [failed, setFailed] = useState(false);
  const retry = useCallback(() => {
    setFailed(false);
    loadFilms().then(() => bump((n) => n + 1), () => setFailed(true));
  }, []);
  useEffect(() => { if (id && !films) retry(); }, [id, retry]);
  return { film: id ? films?.get(id) : undefined, failed, retry };
}

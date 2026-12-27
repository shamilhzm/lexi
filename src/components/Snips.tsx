// Render it inside the thing that was right, and it throws once, when it mounts
// (lib/lively.ts). `delay` lets a stamp land first.
import { useEffect, useRef } from 'react';
import { throwSnips, type SnipOptions } from '../lib/lively.ts';

export default function Snips({ delay = 0, n, reach, pen }: SnipOptions & { delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t = window.setTimeout(() => {
      const from = ref.current?.parentElement;
      if (from) throwSnips(from, { n, reach, pen });
    }, delay);
    return () => window.clearTimeout(t);
    // Once per mount: an answer is right once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span ref={ref} hidden aria-hidden />;
}

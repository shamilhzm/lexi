// Gans, fetched apart from the boot and allowed to be missing. She is decoration at a
// finish: offline without her file, the result stands alone rather than turning into the
// page's error view, which is what a failed `lazy` import becomes.
import { lazy, Suspense, type ComponentType } from 'react';

type Walk = { default: ComponentType<{ size?: number }> };
let file: Promise<Walk> | undefined;
/** Asked for once (main.tsx, after the first word) and remembered, found or not. */
export const loadGans = (): Promise<Walk> => (file ??= import('./GansWalk.tsx').catch(() => ({ default: () => null })));

const GansWalk = lazy(loadGans);

export default function Gans({ size }: { size?: number }) {
  return <Suspense fallback={null}><GansWalk size={size} /></Suspense>;
}

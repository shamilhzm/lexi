// Gans walks in at a finish *(2026-12-27)*: a session done, a test passed, a level found.
//
// Finishes and nowhere else, which is the panel's answer in VISION's open decision 3c.
// She waddles in on her own two quotation marks, hops, flaps and honks without a sound.
// Rendered through `Gans.tsx`. She keeps the refusals in design/mascot/README.md: she says nothing, grades nothing and
// never looks sad. Decorative, so hidden from a screen reader, and under reduced motion
// she is simply standing there.
import { gans } from '../lib/gans.ts';
import './gans-walk.css';

const MARKUP = { __html: gans({ talk: true, shadow: false }) };

export default function GansWalk({ size = 92 }: { size?: number }) {
  return (
    <span aria-hidden className="gans-walk" style={{ width: size, height: size * (236 / 240) }}
      // Our own constant markup, drawn by a pure function with no input.
      dangerouslySetInnerHTML={MARKUP} />
  );
}

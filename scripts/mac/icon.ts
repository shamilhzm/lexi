// The Mac app's icon, from the same mark as every other icon (`public/icon.svg`).
//
// macOS draws no mask of its own: an app icon is a rounded tile with margins,
// 824 px of a 1024 canvas, and a soft shadow under it. So the mark is rendered with
// its own rounded corners (`bleed: false`, the one variant no other platform uses),
// inset, and given the shadow. Pure, so the test can check the margins.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseMark, render } from '../icons/raster.ts';

export const CANVAS = 1024;
export const TILE = 824;
const INSET = (CANVAS - TILE) / 2;

/** One pass of a box blur over an alpha plane, horizontal or vertical. */
function boxBlur(src: Float32Array, n: number, r: number, horizontal: boolean): Float32Array {
  const out = new Float32Array(n * n);
  const w = 2 * r + 1;
  for (let a = 0; a < n; a++) {
    let sum = 0;
    const at = (b: number) => {
      const c = Math.min(n - 1, Math.max(0, b));
      return horizontal ? src[a * n + c] : src[c * n + a];
    };
    for (let b = -r; b <= r; b++) sum += at(b);
    for (let b = 0; b < n; b++) {
      if (horizontal) out[a * n + b] = sum / w; else out[b * n + a] = sum / w;
      sum += at(b + r + 1) - at(b - r);
    }
  }
  return out;
}

/** The 1024 px icon as straight RGBA. */
export function macIcon(svg = readFileSync(join(import.meta.dirname, '..', '..', 'public', 'icon.svg'), 'utf8')): Uint8Array {
  const tile = render(parseMark(svg), { px: TILE, bleed: false, opaque: false });
  const out = new Uint8Array(CANVAS * CANVAS * 4);

  // The shadow: the tile's alpha, dropped 12 px, blurred, at 30%.
  let shadow = new Float32Array(CANVAS * CANVAS);
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) {
      const sy = y + INSET + 12;
      if (sy < CANVAS) shadow[sy * CANVAS + x + INSET] = tile[(y * TILE + x) * 4 + 3] / 255;
    }
  }
  for (let pass = 0; pass < 3; pass++) {
    shadow = boxBlur(boxBlur(shadow, CANVAS, 9, true), CANVAS, 9, false);
  }
  for (let i = 0; i < CANVAS * CANVAS; i++) out[i * 4 + 3] = Math.round(shadow[i] * 0.3 * 255);

  // The tile over it: straight-alpha "over", the shadow being black.
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) {
      const s = (y * TILE + x) * 4;
      const d = ((y + INSET) * CANVAS + x + INSET) * 4;
      const a = tile[s + 3] / 255;
      if (a === 0) continue;
      const below = out[d + 3] / 255;
      const outA = a + below * (1 - a);
      for (let c = 0; c < 3; c++) out[d + c] = Math.round((tile[s + c] * a) / outA);
      out[d + 3] = Math.round(outA * 255);
    }
  }
  return out;
}

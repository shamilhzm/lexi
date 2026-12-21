import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { PENCILS, HEFT_MAX_BYTES, validateHeft, inspectHeft, heftDocument } from './heft.ts';

const C = PENCILS;
// The smallest picture there is: one pencil layer, one ink layer.
const OK = `<g><rect x="80" y="60" width="80" height="80" fill="${C.camel}"/></g><g><rect x="80" y="60" width="80" height="80" rx="4"/></g>`;
const ink = (inner: string) => `<g>${inner}</g>`;
const bad = (inner: string) => expect(validateHeft(inner), inner).not.toEqual([]);

describe('the pencil box', () => {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const dist = (a: string, b: string) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));

  it('holds twelve pencils, four of them skin', () => {
    expect(Object.keys(C)).toHaveLength(12);
    expect(Object.keys(C).filter((k) => k.startsWith('skin'))).toHaveLength(4);
  });

  it('never holds an article highlighter or the key yellow, nor anything near one', () => {
    // der, die, das (the genus highlighters) and the key: a pencil that close to one
    // would teach an article the picture never meant (docs/PICTOGRAMS.md, Part II).
    for (const reserved of ['#bfe0ff', '#ffc8de', '#bdeccd', '#ffe45e']) {
      for (const [name, hex] of Object.entries(C)) expect(dist(hex, reserved), `${name} vs ${reserved}`).toBeGreaterThan(45);
    }
  });
});

describe('the Heftskizze validator', () => {
  it('passes a plain picture and reports its layers', () => {
    expect(validateHeft(OK)).toEqual([]);
    const r = inspectHeft(OK);
    expect(r.layers).toEqual(['pencil', 'ink']);
    expect(r.pencils).toEqual([C.camel]);
  });

  it('is the security boundary: nothing but plain shapes survives', () => {
    bad('<script>alert(1)</script>');
    bad(ink('<path d="M10 10 H20" onload="x()"/>'));
    bad(ink('<image href="x.png" x="10" y="10" width="9" height="9"/>'));
    bad(ink('<text x="20" y="20">Hund</text>'));
    bad(ink('<a href="https://example.com"><path d="M10 10 H20"/></a>'));
    bad(ink('<use href="#hs-ink"/>'));
    bad(ink('<foreignObject width="9" height="9"></foreignObject>'));
    bad(ink('<path d="M10 10 H20" id="x"/>'));
    bad(ink('<path d="M10 10 H20" style="fill:red"/>'));
    bad(ink('<path d="M10 10 H20" class="x"/>'));
    bad(ink('<path d="M10 10 H20" filter="url(#x)"/>'));
    bad(ink('<path d="M10 10 H20" clip-path="url(#x)"/>'));
    bad(ink('<!-- a comment --><path d="M10 10 H20"/>'));
    bad(ink('<path d="M10 10 H20"/>&amp;'));
    bad(`${ink('<path d="M10 10 H20"/>')} `);
    bad('<path d="M10 10 H20"/>');                    // a picture is a list of layers
    bad(ink('<g><path d="M10 10 H20"/>'));            // unbalanced
    bad(ink('<path d="M10 10 H20">'));                // must close itself
    bad(ink('<path d="M10 10 H20" d="M0 0 H9"/>'));   // repeated attribute
    bad(`<g><path d="M10 10 H20"/></g><g>ü</g>`);     // printable ASCII only
  });

  it('allows only a translate, and only on a group', () => {
    expect(validateHeft(`<g transform="translate(4 -6)"><path d="M10 20 H30 V30"/></g>`)).toEqual([]);
    bad('<g transform="rotate(30)"><path d="M10 20 H30"/></g>');
    bad('<g transform="scale(2)"><path d="M10 20 H30"/></g>');
    bad('<g transform="matrix(1 0 0 1 0 0)"><path d="M10 20 H30"/></g>');
    bad(ink('<path d="M10 20 H30" transform="translate(1 1)"/>'));
  });

  it('keeps colour in the box: pencils, paper, none, and the ink left to the host', () => {
    bad(`<g><rect x="10" y="10" width="9" height="9" fill="#ff0000"/></g>`);
    bad(`<g><rect x="10" y="10" width="9" height="9" fill="${C.camel}" stroke="#000000"/></g>`);
    bad(ink('<path d="M10 10 H20" stroke="currentColor"/>'));
    bad(ink('<path d="M10 10 H20" stroke="#2b3ea6"/>'));
    bad(ink('<path d="M10 10 H20" fill="url(#g)"/>'));
    bad(ink(`<path d="M10 10 H20 V20 Z" fill="${C.sky}"/><path d="M10 10 H20" fill="#bfe0ff"/>`));
    expect(validateHeft(ink('<path d="M10 10 H20 V20 Z" fill="paper"/><path d="M10 10 H20" stroke="none" fill="paper"/>'))).toEqual([]);
    // A pencil shape with no pencil would paint black.
    bad(`<g><rect x="10" y="10" width="9" height="9" fill="${C.camel}"/><rect x="30" y="10" width="9" height="9"/></g>`);
    bad(`<g><path d="M10 10 H40" fill="none" stroke="${C.sky}" stroke-width="6"/><path d="M10 30 H40" fill="none"/></g>`);
  });

  it('caps a picture at three pencils', () => {
    const four = [C.camel, C.coral, C.sky, C.leaf].map((c, i) => `<rect x="${20 + i * 30}" y="20" width="20" height="20" fill="${c}"/>`).join('');
    expect(validateHeft(`<g>${four}</g>`).some((e) => e.includes('pencils'))).toBe(true);
  });

  it('holds the geometry: one decimal, absolute commands, no arcs, inside the board', () => {
    expect(validateHeft(ink('<path d="M10.5 10.5 C12 14 16 14 18.5 10.5 S30 8 40 10 Q50 20 60 10 T80 10 L90 90 Z"/>'))).toEqual([]);
    bad(ink('<path d="M10.25 10 H20"/>'));
    bad(ink('<path d="M10 10 h20"/>'));
    bad(ink('<path d="M10 10 A5 5 0 0 1 20 20"/>'));
    bad(ink('<path d="M1e2 10 H20"/>'));
    bad(ink('<path d="H20"/>'));
    bad(ink('<path d="M2 10 H20"/>'));                // the margin is 4
    bad(ink('<path d="M10 10 C10 -2 20 -2 20 10"/>')); // a control point off the board
    bad(ink('<circle cx="120" cy="100" r="99"/>'));
    bad(ink('<rect x="10" y="10" width="0" height="9"/>'));
    bad(ink('<rect x="10" y="10" width="9" height="9" rx="6"/>'));
    bad(ink('<path d="M10 10 H20" stroke-width="7"/>'));   // ink: 1.3 to 5.5
    bad(ink('<path d="M10 10 H20" stroke-width="1"/>'));
    // The pencil slips by (2, 2): a fill that fits with no slip may still leave.
    expect(validateHeft(ink('<rect x="200" y="160" width="35" height="35"/>'))).toEqual([]);
    bad(`<g><rect x="200" y="160" width="35" height="35" fill="${C.camel}"/></g>`);
    // A translate moves the box, and the check follows it.
    bad('<g transform="translate(200 0)"><path d="M10 20 H60"/></g>');
    // A layer that is one straight line has a box with no width, and the filter draws nothing.
    bad(ink('<path d="M156 68 V88"/>'));
    bad(ink('<path d="M20 40 H90 M100 40 H120"/>'));
    expect(validateHeft(ink('<path d="M156 68 V88 M150 90 H170"/>'))).toEqual([]);
  });

  it('caps size, layers, nodes and depth', () => {
    bad(ink(`<path d="M10 10 ${'L20 20 '.repeat(1400)}"/>`));
    expect(HEFT_MAX_BYTES).toBe(8192);
    bad(Array.from({ length: 9 }, () => ink('<path d="M10 10 H20"/>')).join(''));
    bad(ink('<path d="M10 10 H20"/>'.repeat(201)));
    bad('<g><g><g><g><g><path d="M10 10 H20"/></g></g></g></g></g>');
  });
});

describe('the renderer', () => {
  it('wraps each layer in the shared filters, in the ink it is given', () => {
    const doc = heftDocument(OK, { ink: '#aebbff', paper: '#16181d', ground: 'none' });
    expect(doc).toContain('<filter id="hs-ink"');
    expect(doc).toContain('<filter id="hs-pencil"');
    expect(doc).toContain('filter="url(#hs-pencil)" transform="translate(2 2)"');
    expect(doc).toContain('filter="url(#hs-ink)" fill="none" stroke="#aebbff"');
    expect(doc).toContain('<rect width="240" height="200" fill="none"/>'); // the app's: no ground
  });

  it('swaps the paper token for the host surface', () => {
    const doc = heftDocument(ink('<path d="M10 10 H20 V20 Z" fill="paper"/>'), { paper: '#252830', ground: 'none' });
    expect(doc).toContain('style="fill:#252830"');
    expect(doc).not.toContain('fill="paper"');
  });
});

describe('the shipped pictures', () => {
  const dir = join(process.cwd(), 'public/data/heft');
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^[A-C][12]\.json$/.test(f)) : [];
  it('every picture in public/data/heft passes the validator, filed under its level', () => {
    for (const f of files) {
      const data = JSON.parse(readFileSync(join(dir, f), 'utf8')) as Record<string, string>;
      const level = f.slice(0, 2);
      for (const [id, inner] of Object.entries(data)) {
        expect(id.startsWith(`voc:${level}:`), id).toBe(true);
        expect(validateHeft(inner), id).toEqual([]);
      }
    }
  });
});

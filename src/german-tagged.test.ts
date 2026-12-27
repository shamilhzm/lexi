// Every German line in the interface says that it is German (WCAG 3.1.2).
//
// `docs/DESIGN.md` §10 had this rule and called it enforced. Nothing enforced it, and on
// 2026-12-26 most of the exam room was untagged: whole reading texts, tasks and model
// answers that a screen reader pronounces with English rules. The linter can check
// that a `lang` is valid and cannot know that a string is German. This reads the JSX.
//
// It judges text written in the source, and only text that is German on its own. A door's
// name inside an English sentence (*Save it and Üben teaches it next*) is a proper name
// and passes. German that arrives in a variable is out of its reach.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const GERMAN = /[äöüßÄÖÜ]|(?<!\p{L})(der|die|das|und|ist|nicht|ein|eine|Sie|ich|wir|Themen|Kurs|Weiter|Fertig|Karte|Lesen|Schreiben|Sprechen|Punkte|Aufgabe|bestanden|beantwortet|Redemittel|Konnektoren)(?!\p{L})/u;
const ENGLISH = /(?<!\p{L})(the|a|an|and|is|are|to|of|for|in|it|them|you|your|only|back|save|saved|worth|points|this|that|when|not|until|from|setup)(?!\p{L})/iu;

const files = readdirSync(join(process.cwd(), 'src'), { recursive: true, encoding: 'utf8' })
  .filter((f) => f.endsWith('.tsx') && !f.includes('.test.'));

/** Does an element around `node` name a language, or spread `DE`? */
function tagged(node: ts.Node, src: ts.SourceFile): boolean {
  for (let p = node.parent; p; p = p.parent) {
    if (!ts.isJsxElement(p)) continue;
    for (const a of p.openingElement.attributes.properties) {
      const text = a.getText(src);
      if (/^lang=/.test(text) || /^\{\.\.\..*\b(DE|langOf)\b/.test(text)) return !/^lang="en"/.test(text);
    }
  }
  return false;
}

export function untagged(name: string, code: string): string[] {
  const src = ts.createSourceFile(name, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: string[] = [];
  const visit = (n: ts.Node) => {
    if (ts.isJsxText(n) && GERMAN.test(n.text) && !ENGLISH.test(n.text) && !tagged(n, src)) {
      out.push(`${name}:${src.getLineAndCharacterOfPosition(n.getStart()).line + 1} ${n.text.trim().replace(/\s+/g, ' ')}`);
    }
    ts.forEachChild(n, visit);
  };
  visit(src);
  return out;
}

describe('German in the interface is tagged as German', () => {
  it('sees an untagged line, and lets a tagged one and a door’s name pass', () => {
    expect(untagged('x.tsx', 'const a = <p>Schreiben Sie etwas.</p>;')).toHaveLength(1);
    expect(untagged('x.tsx', 'const a = <p lang="de">Schreiben Sie etwas.</p>;')).toEqual([]);
    expect(untagged('x.tsx', 'const a = <p {...DE}><b>Schreiben Sie etwas.</b></p>;')).toEqual([]);
    expect(untagged('x.tsx', 'const a = <p>Save it and Üben teaches it.</p>;')).toEqual([]);
  });
  it('holds in every view and component', () => {
    expect(files.length).toBeGreaterThan(50);
    expect(files.flatMap((f) => untagged(f, readFileSync(join(process.cwd(), 'src', f), 'utf8')))).toEqual([]);
  });
});

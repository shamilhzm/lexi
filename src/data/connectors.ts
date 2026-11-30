// Konnektoren — the words that join one clause to another, as one set (2026-11-30).
//
// Which place a connector asks of the verb is a property of the word, not a rule a
// drill would test: *weil* sends the verb to the end of its clause, *deshalb* takes
// first place itself so the verb follows it, and *und* leaves the order alone. So the
// set is sorted by that property, and the same sentence is shown three ways to make
// the difference visible. Nothing here grades; studying the set is an ordinary Üben
// session over its cards.
//
// Hand-sorted, so it belongs to the German school (BOARD.md). Only clauses with a
// finite verb are claimed: *anstatt* and *statt* take *zu* + infinitive, and
// *es sei denn* and *vorausgesetzt* go either way, so they are left out rather than
// filed where they are sometimes wrong. *nämlich* never stands first and is left out
// for the same reason. `connectors.test.ts` holds every term to a card.

export interface ConnectorGroup {
  id: 'und' | 'weil' | 'deshalb' | 'paar';
  /** What the group does, as the heading says it. */
  en: string;
  /** One sentence that shows it, with the finite verb to mark. */
  example: { de: string; en: string; verb: string };
  /** Card terms, in the order a learner meets them. */
  terms: string[];
}

export const CONNECTORS: ConnectorGroup[] = [
  {
    id: 'weil',
    en: 'Send the verb to the end of the clause',
    example: { de: 'Ich bleibe zu Hause, weil ich krank bin.', en: 'I’m staying at home because I’m ill.', verb: 'bin' },
    terms: ['weil', 'wenn', 'dass', 'ob', 'als', 'da', 'obwohl', 'bevor', 'nachdem', 'während', 'seitdem',
      'sobald', 'damit', 'sodass', 'falls', 'indem', 'soweit', 'als ob', 'je nachdem', 'sofern', 'zumal',
      'ohne dass', 'außer wenn', 'wohingegen'],
  },
  {
    id: 'deshalb',
    en: 'Take first place, so the verb comes straight after',
    example: { de: 'Ich bin krank. Deshalb bleibe ich zu Hause.', en: 'I’m ill. That’s why I’m staying at home.', verb: 'bleibe' },
    terms: ['dann', 'also', 'zuerst', 'danach', 'anschließend', 'deshalb', 'deswegen', 'trotzdem', 'außerdem',
      'zudem', 'sonst', 'somit', 'dagegen', 'schließlich', 'darum', 'daher', 'allerdings', 'jedoch',
      'einerseits', 'andererseits', 'erstens', 'zweitens', 'zwar', 'dennoch', 'stattdessen', 'folglich',
      'hingegen', 'währenddessen', 'andernfalls', 'infolgedessen'],
  },
  {
    id: 'und',
    en: 'Leave the order alone: the verb stays second',
    example: { de: 'Ich bleibe zu Hause, denn ich bin krank.', en: 'I’m staying at home, because I’m ill.', verb: 'bin' },
    terms: ['und', 'aber', 'oder', 'denn', 'sondern', 'sowie', 'beziehungsweise'],
  },
  {
    id: 'paar',
    en: 'Come in two parts: entweder … oder, weder … noch, sowohl … als auch, je … desto',
    example: { de: 'Ich trinke weder Kaffee noch Tee.', en: 'I drink neither coffee nor tea.', verb: 'trinke' },
    terms: ['entweder', 'weder', 'sowohl', 'desto', 'umso'],
  },
];

/** Every term in the set, once. */
export const CONNECTOR_TERMS: string[] = CONNECTORS.flatMap((g) => g.terms);

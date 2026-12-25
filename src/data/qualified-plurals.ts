// Plurals that exist and are not taught: regional, rare, technical, or the plural of
// another noun spelled the same. The plural drill builds its wrong options from the
// singular (`pluralNearMisses`), so without this list it tells a learner that *die
// Saisonen* is not German, when it is Austrian German.
//
// Every form was read on the noun's de.wiktionary page by the plural rulings of
// 2026-09-25 (`scripts/authoring/batches/plural-lookup-07.json`, whose `src` says what
// qualifies it) or of 2026-12-14. A form nobody has looked up does not belong here: the rest of the
// corpus needs the gate to store what a page lists (BACKLOG).
export const QUALIFIED_PLURALS: Record<string, readonly string[]> = {
  'das Eigenkapital': ['Eigenkapitalien'],
  'das Heck': ['Hecke'],
  'das Interieur': ['Interieure'],
  'das Kiesbett': ['Kiesbette'],
  'das Kommando': ['Kommanden', 'Kommanda'],
  'das Lager': ['Läger'],
  'das Limit': ['Limite'],
  'das Misstrauensvotum': ['Misstrauensvota'],
  'das Reglement': ['Reglemente'],
  'das Schema': ['Schemen'],
  'das Tablett': ['Tablette'],
  'das Vorwort': ['Vorwörter'],
  'das Wrack': ['Wracke'],
  'der Abdruck': ['Abdrucke'],
  'der Admiral': ['Admiräle'],
  'der Akt': ['Akten'],
  'der Bug': ['Büge'],
  'der Dorn': ['Dorne'],
  'der Fund': ['Funds'],
  'der Hammer': ['Hammer'],
  'der Keks': ['Keks'],
  'der Kran': ['Krane', 'Kranen'],
  'der Nazi': ['Nazi'],
  'der Pastor': ['Pastore', 'Pastöre'],
  'der Sack': ['Sacks'],
  'der Schluck': ['Schlücke', 'Schluck'],
  'der Schock': ['Schocke'],
  'der Star': ['Stare'],
  'der Streik': ['Streike'],
  'der Streifenwagen': ['Streifenwägen'],
  'der Sturz': ['Sturze'],
  'der Ton': ['Tone'],
  'der Verlag': ['Verläge'],
  'der Warnstreik': ['Warnstreike'],
  'der Zins': ['Zinse'],
  'die Pasta': ['Pasten'],
  'die Saison': ['Saisonen'],
  'die Sau': ['Sauen'],
  'die Schnur': ['Schnuren'],
  'die Tram': ['Trame', 'Träme'],
};

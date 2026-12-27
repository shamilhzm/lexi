// Which language a string is in, for the `lang` attribute.
//
// `lang="de"` on every German string is DESIGN §10's first rule: without it a screen
// reader reads the German in an English voice. The exam room was written after the
// rule and mostly without it (2026-12-26), so the two halves of the fix live here:
// the pair of attributes, short enough to spread, and a detector for the authored
// exam notes, which are German on some papers and English on others in one field.

/** Spread onto the element whose text is German: `<p {...DE}>`. */
export const DE = { lang: 'de', translate: 'no' } as const;

const GERMAN = /(?<!\p{L})(der|die|das|und|ist|nicht|ein|eine|einen|mit|auf|für|von|zu|sie|ich|wir|im|dem|den|es|sich|oder|aber|statt|ohne|man|am|zum)(?!\p{L})/giu;
const ENGLISH = /(?<!\p{L})(the|and|of|with|your|you|is|to|this|a|not|it|that|for|but|are|on|what|one|at)(?!\p{L})/giu;

/** Whether a sentence of authored prose is German. Quoted German inside an English
 *  explanation is not: the function words are counted, and the majority decides. */
export function isGerman(text: string): boolean {
  const de = text.match(GERMAN)?.length ?? 0;
  const en = text.match(ENGLISH)?.length ?? 0;
  return de > en;
}

/** `DE` when the prose is German, and nothing when it is English. */
export const langOf = (text: string) => (isGerman(text) ? DE : {});

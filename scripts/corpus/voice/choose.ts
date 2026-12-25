// Which recording says this card's word, the way the card writes it? Pure, so it is tested.
import type { Word } from '../../../src/types.ts';
import { spokenForm, type CommonsFile } from './lib.ts';
import type { Section, Take } from './pages.ts';

/** One speaker recorded nearly every word of the first level. Where they said a word, theirs
 *  is the one, so a level sounds like one teacher and not like twenty rooms. Everyone else
 *  fills what they did not record. */
export const TEACHER = 'Jeuwre';

/** Who is credited: the author the page names, or the uploader where it names none.
 *  Commons fills the field with templates, and some of them wrap a name. */
export function credit(f: Pick<CommonsFile, 'artist' | 'uploader'>): string {
  const uploader = f.uploader.replace(/~commonswiki$/, '');
  const a = f.artist
    .replace(/^No machine-readable author provided\.\s*(.+?) assumed.*$/i, '$1')
    .replace(/^Speaker:\s*(.+?)\s+Recorder:.*$/i, '$1')
    .replace(/^User:/i, '').replace(/~commonswiki$/, '').trim();
  if (!a || /^(?:own work|myself|self|me)$/i.test(a)) return uploader;
  return a.toLowerCase() === uploader.toLowerCase() ? uploader : a;
}

/** The word a file name says it holds: `De-Haus2.ogg`, `De-at-Haus.ogg`,
 *  `LL-Q188 (deu)-Someone-Haus.wav`. A page can list its other forms on the same line, and
 *  the page for *du* lists *dir* and *euch*. */
export const fileWord = (file: string): string => file.normalize('NFC')
  .replace(/\.\w+$/, '')
  .replace(/^LL-Q188 \(deu\)-[^-]+-/i, '').replace(/^CPIDL German - /i, '').replace(/^De-(?:at-|ch-)?/i, '')
  .replace(/\s*\([^)]*\)$/, '').replace(/[-_ ]?\d+$/, '').trim();

const LOOSER: ((s: string) => string)[] = [
  (s) => s,
  (s) => s.replace(/ː/gu, ''),
  (s) => s.replace(/[ːˈ]/gu, ''),
];
/** One way of writing a sound, so two transcriptions that differ in notation alone are equal.
 *  Primary stress and length stay: they are all that tells *wiederholen*, to repeat, from
 *  *wiederholen*, to fetch back. */
export const plainIpa = (ipa: string): string => ipa.normalize('NFC')
  .replace(/^(?:deːɐ̯|diː|das)\s+/u, '')
  .replace(/ɐ̯/gu, 'ʁ').replace(/i̯/gu, 'j')
  .replace(/[()/[\]ˌ.ˑʔʰ‿‑\s-]/gu, '')
  .normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/gu, '')
  .replace(/ɑ/gu, 'a').replace(/ɡ/gu, 'g').replace(/[rʀɹɾ]/gu, 'ʁ').replace(/ɔ[ʏy]/gu, 'ɔɪ').replace(/χ/gu, 'x').replace(/ʋ/gu, 'v')
  .replace(/əʁ(?![aeiouyɛɔœɪʊʏøə])/gu, 'ɐ').replace(/ə(?=[nml](?![aeiouyɛɔœɪʊʏøəɐ]))/gu, '');

const POS: Record<string, RegExp> = {
  noun: /Substantiv|Eigenname|Toponym|Abkürzung/, verb: /Verb/, adjective: /Adjektiv|Partizip/, adverb: /Adverb|Adjektiv/,
};
const GENUS: Record<string, string> = { der: 'm', die: 'f', das: 'n', m: 'm', f: 'f', n: 'n' };

export interface Choice {
  take: Take | null;
  /** What the page says this recording sounds like, when it lists more than one way. */
  sounds: string[];
  /** Which of `sounds` the card has. */
  at: number;
  /** Why a person should look: the pairing was inferred, or could not be. */
  doubt: string;
}

/** `usable` answers who is credited for a file, or null when it may not be used at all. */
export function choose(card: Pick<Word, 'term' | 'ipa' | 'pos' | 'gender'>, page: Section[], usable: (file: string) => string | null): Choice {
  const none = (doubt: string): Choice => ({ take: null, sounds: [], at: -1, doubt });
  const spoken = spokenForm(card.term)?.toLocaleLowerCase('de');
  const heard = page.map((s) => ({ ...s, takes: s.takes.filter((t) => fileWord(t.file).toLocaleLowerCase('de') === spoken && usable(t.file)) })).filter((s) => s.takes.length);
  if (!heard.length) return none(page.some((s) => s.takes.length) ? 'no usable recording' : 'no recording');

  const pos = POS[card.pos ?? '']; const genus = card.gender ? GENUS[card.gender] : undefined;
  const right = heard.filter((s) => (!pos || s.pos.some((p) => pos.test(p))) && (!genus || !s.gender.length || s.gender.includes(genus)));
  const own = right.length ? right : heard;

  // The section and the pronunciation the card has, by the strictest reading that finds one.
  let found: { s: (typeof own)[number]; sounds: string[]; at: number } | null = null;
  for (const looser of LOOSER) {
    const same = (x: string) => looser(plainIpa(x));
    for (const s of own) {
      const sounds = [...new Map(s.ipas.map((i) => [plainIpa(i.ipa), i.ipa])).values()];
      const at = card.ipa ? sounds.findIndex((x) => same(x) === same(card.ipa!)) : -1;
      if (at >= 0) { found = { s, sounds, at }; break; }
      if (card.ipa && s.takes.some((t) => t.ipa && same(t.ipa) === same(card.ipa!))) { found = { s, sounds: sounds.length ? sounds : [card.ipa], at: 0 }; break; }
    }
    if (found) break;
  }
  let doubt = '';
  if (!found) {
    const sounds = [...new Set(own.flatMap((s) => s.ipas.map((i) => plainIpa(i.ipa))))];
    if (own.length > 1 && sounds.length !== 1) return none(`card says ${card.ipa ?? 'nothing'}, page has ${sounds.join(', ') || 'no transcription'}`);
    found = { s: own[0], sounds: own[0].ipas.map((i) => i.ipa), at: 0 };
    doubt = `card says ${card.ipa ?? 'nothing'}, page says ${found.sounds.join(', ') || 'nothing'}`;
  }

  const { s, sounds, at } = found;
  const fits = (t: Take) => !!t.ipa && !!card.ipa && LOOSER[1](plainIpa(t.ipa)) === LOOSER[1](plainIpa(card.ipa));
  const local = s.takes.filter((t) => !t.region);
  const open = (local.length ? local : s.takes).filter((t) => !t.ipa || fits(t));
  const said = open.filter(fits);
  const pool = said.length ? said : open;
  if (!pool.length) return none(`card says ${card.ipa}, recordings say ${s.takes.map((t) => t.ipa).join(', ')}`);
  const teacher = pool.filter((t) => usable(t.file) === TEACHER);
  const by = teacher.length ? teacher : pool;
  // Told by the page: one pronunciation, or the pronunciation written beside the recording.
  if (said.length || sounds.length <= 1) return { take: by[0], sounds, at, doubt };
  // Told by the order: the speaker's first take is the first pronunciation, and so on.
  if (teacher.length > 1) return teacher[at] ? { take: teacher[at], sounds, at, doubt } : none(`${teacher.length} takes for ${sounds.join(', ')}`);
  return { take: by[0], sounds, at, doubt: doubt || (by.length > 1 ? 'several speakers, several pronunciations' : 'one take, several pronunciations') };
}

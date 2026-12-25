// Shared by the voice scripts (pick, fetch, build, check): where things live, the
// licences a recording may carry, and the row a chosen recording is kept as.
//
// The recordings are people on Wikimedia Commons saying one word (VISION, *A human voice
// for single words*). `rows/<level>.json` is the committed record of every choice:
// which file, by whom, under which licence, and the hash of the bytes that were
// reviewed. The originals are cached under `scripts/corpus/data/` (git-ignored) and
// never redistributed; the clips built from them are what ships.
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { PATHS } from '../config.ts';
import { said } from '../../../src/lib/slug.ts';
import { commonsPage, type VoiceFile } from '../../../src/lib/voice.ts';
import type { Word } from '../../../src/types.ts';

/** `--name=value` and `--name`, as the other corpus scripts read them. */
export function opt(name: string): string | undefined { return process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3); }
export const flag = (name: string): boolean => process.argv.includes(`--${name}`);

export const VOICE = {
  /** Committed: one file per level, the choice and its credit. */
  rows: (level: string) => join(PATHS.corpusDir, 'voice', 'rows', `${level}.json`),
  /** Git-ignored: the originals as Commons serves them. */
  originals: join(PATHS.corpusDir, 'data', 'voice', 'originals'),
  /** Git-ignored: what Commons said about every candidate, so a re-run asks for nothing twice. */
  meta: join(PATHS.corpusDir, 'data', 'voice', 'commons.json'),
  /** What ships. */
  out: join(PATHS.repoRoot, 'public', 'data', 'voice'),
};

/** One script, one request at a time. Wikimedia asks automated clients to say whom to
 *  contact, and serves the ones that do much faster. This names the job and nobody, because
 *  a contact is somebody's to give: `--contact=<web page or e-mail address>` adds one, and
 *  Wikimedia then sees it with every request. */
export function userAgent(contact = ''): string {
  if (contact && !/^(?:https:\/\/[^\s()]+\.[^\s()]+|[^\s()@]+@[^\s()@]+\.[^\s()@]+)$/.test(contact)) throw new Error(`--contact takes a web page or an e-mail address, not "${contact}"`);
  return `pronunciation-clips/1.0 (${contact ? `${contact}; ` : ''}one-off build script; one request at a time)`;
}
export const CONTACT = opt('contact') ?? '';
export const USER_AGENT = userAgent(CONTACT);

/** What Commons says about one file. */
export interface CommonsFile {
  title: string;
  /** False when Commons has no such file. */
  exists: boolean;
  url: string;
  page: string;
  sha1: string;
  bytes: number;
  seconds: number;
  mime: string;
  uploader: string;
  uploaded: string;
  /** The author as credited on the page, as text. */
  artist: string;
  /** Set when the page asks for particular wording. */
  attribution: string;
  licence: string;
  licenceUrl: string;
}

/** The recording chosen for one card. */
export interface VoiceRow {
  /** The Commons file title, without `File:`. */
  file: string;
  /** Who is credited. */
  by: string;
  licence: string;
  sha1: string;
  bytes: number;
  /** The other ways the page says the word is pronounced, for check.ts to compare with. */
  others?: string[];
  /** The same speaker's other recordings of the word. check.ts asks whether one of them says
   *  the card's pronunciation better, because the page's order is not always right. */
  rivals?: { file: string; sha1: string; bytes: number }[];
}

/** The licences a recording may carry, and where each one is written. An allow-list, as
 *  `sources/tatoeba-audio.ts` had: anything unrecognised, NonCommercial, NoDerivatives or
 *  GFDL-only is null and dropped, because being too strict costs a card one recording and
 *  being too loose ships someone's voice against their terms. */
export function licenceUrl(name: string): string | null {
  if (/^Public domain$/i.test(name)) return '';
  if (/^CC0(?: 1\.0)?$/i.test(name)) return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const m = /^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/i.exec(name);
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? `${m[3].toLowerCase()}/` : ''}` : null;
}
export const licenceAllowed = (name: string): boolean => licenceUrl(name.trim()) !== null;

/** Where Commons serves the original: two folders named by the hash of the title. */
export function originalUrl(file: string): string {
  const name = file.replace(/ /g, '_');
  const h = createHash('md5').update(name).digest('hex');
  return `https://upload.wikimedia.org/wikipedia/commons/${h[0]}/${h.slice(0, 2)}/${encodeURIComponent(name)}`;
}

/** The words to look for a recording of, or null for a card that is two alternatives
 *  (`gern — lieber`), which no single recording says. Closing punctuation goes, as a page
 *  title has none; the rest is the app's own `said`, so the label and the clip agree. */
export function spokenForm(term: string): string | null {
  const t = said(term).replace(/[.!?]+$/u, '').trim();
  return !t || /—|\//u.test(t) ? null : t;
}

/** A clip's file name: the card's term, in letters any host and any disk agree on.
 *  Lower case, because `Weg.mp3` and `weg.mp3` are one file on a Mac. */
export const clipName = (term: string): string => term.normalize('NFC').toLocaleLowerCase('de')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Everyone's credit, for a person to read. It ships beside the clips, because the licences
 *  ask for the name, the licence, the original and what was changed. */
export function creditsText(levels: Record<string, VoiceFile>): string {
  const licences = new Map(Object.values(levels).flatMap((f) => f.licences));
  const lines = Object.entries(levels).flatMap(([level, f]) => Object.entries(f.clips).map(([id, [name, who, under, file]]) =>
    [`${level}/${name}.mp3`, spokenForm(id.split(':').slice(2).join(':')), f.speakers[who], f.licences[under][0], commonsPage(file)].join('\t')));
  return `Lexi word recordings: public/data/voice/<level>/*.mp3
=====================================================

People said these words and published the recordings on Wikimedia Commons, for Wiktionary.
Each clip is under the licence its speaker chose, named on its line. It is not relicensed
with the rest of public/data/.

Changed by Lexi: silence trimmed, low rumble filtered, loudness evened, converted to mono
MP3 (scripts/corpus/voice/). The voices are not altered.

Licences:
${[...licences].map(([n, u]) => `  ${n}${u ? `  ${u}` : ''}`).join('\n')}

file\tword\tspeaker\tlicence\toriginal
${lines.join('\n')}
`;
}

/** The cards a level can be heard for: its word cards, not the grammar rows. */
export const wordCards = (all: Word[], level: string): Word[] =>
  all.filter((w) => w.level === level && w.kind !== 'grammar');

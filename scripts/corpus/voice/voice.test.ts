// The choices the recordings are made by: which licence may ship, which recording says the
// card's word the way the card writes it, and who is credited. The fixtures are the lines of
// real pages, shortened. Nothing here reads the git-ignored caches, so it runs in CI.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Word } from '../../../src/types.ts';
import { VOICE_LEVELS, type VoiceFile } from '../../../src/lib/voice.ts';
import { PATHS } from '../config.ts';
import { LEAD, PEAK, RATE, TAIL, TARGET_RMS, cut, findSpeech, levels, pitch } from './audio.ts';
import { features, listen, otherVoices, phones } from './check.ts';
import { TEACHER, choose, credit, fileWord, plainIpa } from './choose.ts';
import { VOICE, clipName, creditsText, licenceAllowed, licenceUrl, originalUrl, spokenForm, userAgent, wordCards, type VoiceRow } from './lib.ts';
import { sections } from './pages.ts';
import { rulings } from './pick.ts';

const page = (heading: string, ipa: string, audio: string) =>
  `== Wort ({{Sprache|Deutsch}}) ==\n=== ${heading} ===\n\n{{Aussprache}}\n:{{IPA}} ${ipa}\n:{{Hörbeispiele}} ${audio}\n:{{Reime}} {{Reim|x|Deutsch}}\n`;
const L = (ipa: string) => `{{Lautschrift|${ipa}}}`;
const A = (file: string, rest = '') => `{{Audio|${file}${rest}}}`;
const everyone = (f: string) => (/Someone/.test(f) ? 'Someone' : TEACHER);
const card = (term: string, ipa: string | null, pos = 'noun', gender: string | null = null) => ({ term, ipa, pos, gender }) as Word;

describe('licences', () => {
  it('lets through what may be shared with credit, and nothing else', () => {
    for (const ok of ['CC BY-SA 4.0', 'CC BY-SA 3.0', 'CC BY-SA 2.5', 'CC BY 3.0 us', 'CC BY 4.0', 'CC0', 'Public domain']) expect(licenceAllowed(ok), ok).toBe(true);
    for (const no of ['GFDL', 'CC BY-NC 4.0', 'CC BY-NC-SA 3.0', 'CC BY-ND 4.0', 'CC BY-SA', 'Copyrighted free use', 'See below', '']) expect(licenceAllowed(no), no).toBe(false);
  });
  it('points at the licence itself, in the version and country the speaker chose', () => {
    expect(licenceUrl('CC BY-SA 4.0')).toBe('https://creativecommons.org/licenses/by-sa/4.0/');
    expect(licenceUrl('CC BY 3.0 us')).toBe('https://creativecommons.org/licenses/by/3.0/us/');
    expect(licenceUrl('Public domain')).toBe('');
  });
});

describe('who is credited', () => {
  const by = (artist: string, uploader = 'Uploader') => credit({ artist, uploader });
  it('is the author the page names, freed of its template', () => {
    expect(by('Jeuwre')).toBe('Jeuwre');
    expect(by('User:Jeuwre')).toBe('Jeuwre');
    expect(by('Speaker: Katrin Boxberger Recorder: Bernadette Perrin-Riou')).toBe('Katrin Boxberger');
    expect(by('No machine-readable author provided. Sicherlich assumed (based on copyright claims).')).toBe('Sicherlich');
  });
  it('is the uploader where the page names nobody', () => {
    expect(by('')).toBe('Uploader');
    expect(by('Own work', 'Dinock90')).toBe('Dinock90');
  });
});

describe('a file name', () => {
  it('says which word it holds', () => {
    expect(fileWord('De-Haus2.ogg')).toBe('Haus');
    expect(fileWord('De-at-Haus.ogg')).toBe('Haus');
    expect(fileWord('LL-Q188 (deu)-Sebastian Wallroth-Balkone.wav')).toBe('Balkone');
    expect(fileWord('CPIDL German - Hallo.ogg')).toBe('Hallo');
    expect(fileWord('De-guten Tag2.ogg')).toBe('guten Tag');
  });
  it('has an address Commons would give it', () => {
    // As Commons' own API gave them, 2026-12-22.
    expect(originalUrl('De-Orange4.ogg')).toBe('https://upload.wikimedia.org/wikipedia/commons/c/c4/De-Orange4.ogg');
    expect(originalUrl('De-schön.ogg')).toBe('https://upload.wikimedia.org/wikipedia/commons/6/63/De-sch%C3%B6n.ogg');
  });
});

describe('two transcriptions', () => {
  it('are one when only the notation differs', () => {
    expect(plainIpa('ˈkuːxən')).toBe(plainIpa('ˈkuːxn̩'));
    expect(plainIpa('ˈʃtʁaːsə')).toBe(plainIpa('ˈʃtraːsə'));
    expect(plainIpa('hɔɪ̯tə')).toBe(plainIpa('hɔʏ̯tə'));
  });
  it('are two when the stress moves', () => {
    expect(plainIpa('ˌviːdɐˈhoːlən')).not.toBe(plainIpa('ˈviːdɐˌhoːlən'));
  });
});

describe('the recording for a card', () => {
  const pick = (c: Word, wt: string, usable: (f: string) => string | null = everyone) => choose(c, sections(wt), usable);

  it('is the one whose pronunciation the card has, when a speaker gave both', () => {
    const billig = page('{{Wortart|Adjektiv|Deutsch}}', `${L('ˈbɪlɪç')}, ${L('ˈbɪlɪk')}`, `${A('De-billig.ogg')}, ${A('De-billig2.ogg')}`);
    expect(pick(card('billig', 'ˈbɪlɪç', 'adjective'), billig).take?.file).toBe('De-billig.ogg');
    expect(pick(card('billig', 'ˈbɪlɪk', 'adjective'), billig).take?.file).toBe('De-billig2.ogg');
  });

  it('keeps the same speaker’s other takes to compare it with, and nobody else’s', () => {
    const rivals = (ipa: string, audio: string) => pick(card('billig', 'ˈbɪlɪç', 'adjective'), page('{{Wortart|Adjektiv|Deutsch}}', ipa, audio)).rivals.map((t) => t.file);
    const both = `${L('ˈbɪlɪç')}, ${L('ˈbɪlɪk')}`;
    expect(rivals(both, `${A('De-billig.ogg')}, ${A('De-billig2.ogg')}, ${A('LL-Q188 (deu)-Someone-billig.wav')}, ${A('De-at-billig.ogg', '|spr=at')}`)).toEqual(['De-billig2.ogg']);
    // Written beside the recording, a pronunciation can still be the wrong one (*Cent*).
    expect(rivals(both, `${A('De-billig.ogg', '|[ˈbɪlɪç]')}, ${A('De-billig2.ogg', '|[ˈbɪlɪk]')}`)).toEqual(['De-billig2.ogg']);
    // One pronunciation leaves nothing to tell two takes apart by.
    expect(rivals(L('ˈbɪlɪç'), `${A('De-billig.ogg')}, ${A('De-billig2.ogg')}`)).toEqual([]);
  });

  it('is reported when the card and the page differ by a length or a stress alone', () => {
    const nachbar = page('{{Wortart|Substantiv|Deutsch}}, {{m}}', L('ˈnaxˌbaːɐ̯'), A('De-Nachbar.ogg'));
    expect(pick(card('der Nachbar', 'ˈnaːxbaːɐ̯', 'noun', 'der'), nachbar)).toMatchObject({ take: { file: 'De-Nachbar.ogg' }, doubt: expect.stringContaining('a length differs') });
    expect(pick(card('der Nachbar', 'naxˈbaːɐ̯', 'noun', 'der'), nachbar).doubt).toContain('the stress differs');
    expect(pick(card('der Nachbar', 'ˈnaxˌbaːɐ̯', 'noun', 'der'), nachbar).doubt).toBe('');
  });

  it('follows the pronunciation written beside the recording, whatever the order', () => {
    const balkon = page('{{Wortart|Substantiv|Deutsch}}, {{m}}', `${L('balˈkɔ̃ː')}, ${L('balˈkɔŋ')}, ${L('balˈkoːn')}`,
      `${A('De-Balkon.ogg', '|[balˈkɔŋ]')}, ${A('De-Balkon2.ogg', '|[balˈkɔ̃ː]')}`);
    expect(pick(card('der Balkon', 'balˈkɔŋ', 'noun', 'der'), balkon).take?.file).toBe('De-Balkon.ogg');
    // Nobody recorded the southern way of saying it, so the card stays without a voice.
    expect(pick(card('der Balkon', 'balˈkoːn', 'noun', 'der'), balkon).take).toBeNull();
  });

  it('reads a regional line under the main one, and does not take it for the standard', () => {
    const china = `== China ({{Sprache|Deutsch}}) ==\n=== {{Wortart|Substantiv|Deutsch}}, {{n}} ===\n:{{IPA}} ${L('ˈçiːna')}\n::''regional auch:'' ${L('ˈʃiːna')}\n:{{Hörbeispiele}}\n:: ${A('De-China2.ogg')}\n::''regional auch:'' ${A('De-China.ogg')}\n::''Österreich:'' ${A('De-at-China.ogg', '|spr=at')}\n:{{Reime}} x\n`;
    expect(sections(china)[0].takes.map((t) => [t.file, t.region])).toEqual([['De-China2.ogg', false], ['De-China.ogg', false], ['De-at-China.ogg', true]]);
    expect(pick(card('China', 'ˈçiːna'), china).take?.file).toBe('De-China2.ogg');
  });

  it('comes from the section that is the card: the verb that means to repeat, the right noun', () => {
    const wiederholen = page("{{Wortart|Verb|Deutsch}}, ''untrennbar''", L('ˌviːdɐˈhoːlən'), A('De-wiederholen.ogg'))
      + page("{{Wortart|Verb|Deutsch}}, ''trennbar''", L('ˈviːdɐˌhoːlən'), A('De-wiederholen3.ogg')).replace(/^==.*\n/, '');
    expect(pick(card('wiederholen', 'ˌviːdɐˈhoːlən', 'verb'), wiederholen).take?.file).toBe('De-wiederholen.ogg');
    expect(pick(card('wiederholen', 'ˈviːdɐˌhoːlən', 'verb'), wiederholen).take?.file).toBe('De-wiederholen3.ogg');
  });

  it('is never another form of the word, nor one that may not be used', () => {
    const du = page('{{Wortart|Pronomen|Deutsch}}', L('duː'), `${A('De-dir.ogg')}, ${A('De-du.ogg')}`);
    expect(pick(card('du', 'duː', 'pronoun'), du).take?.file).toBe('De-du.ogg');
    expect(pick(card('du', 'duː', 'pronoun'), du, () => null).take).toBeNull();
  });

  it('is the main speaker’s where there is a choice', () => {
    const haus = page('{{Wortart|Substantiv|Deutsch}}, {{n}}', L('haʊ̯s'), `${A('LL-Q188 (deu)-Someone-Haus.wav')}, ${A('De-Haus.ogg')}`);
    expect(pick(card('das Haus', 'haʊ̯s', 'noun', 'das'), haus).take?.file).toBe('De-Haus.ogg');
  });

  it('is never a child’s, wherever the page says so, and the card stays silent if there is no other', () => {
    const child = A('De-Zirkus.ogg', '|Zirkus (kindliche Stimme)');
    const zirkus = (audio: string) => pick(card('der Zirkus', 'ˈt͡sɪʁkʊs', 'noun', 'der'), page('{{Wortart|Substantiv|Deutsch}}, {{m}}', L('ˈt͡sɪʁkʊs'), audio));
    expect(zirkus(`${child}, ${A('De-Zirkus2.ogg')}`).take?.file).toBe('De-Zirkus2.ogg');
    expect(zirkus(`${child}, ${A('De-Zirkus.ogg')}`)).toMatchObject({ take: null, doubt: expect.stringContaining('child') });
    // A grown-up's is said the same way on the page, and is no reason to leave a word out.
    expect(zirkus(A('De-Zirkus.ogg', '|Zirkus (männliche Stimme)')).take?.file).toBe('De-Zirkus.ogg');
  });

  it('names the recordings it passes over: a second pronunciation with a line of its own', () => {
    const teddy = page('{{Wortart|Substantiv|Deutsch}}, {{m}}', L('ˈtɛdiˌbɛːɐ̯'), '{{Audio}}').replace(/\n$/, `\n:{{IPA}} ${L('ˈtɛdiˌbeːɐ̯')}\n:{{Hörbeispiele}} ${A('De-Teddybär.ogg', '|Teddybär (Kinderstimme)')}, ${A('De-Teddybär2.ogg')}\n`);
    expect(sections(teddy)[0]).toMatchObject({ takes: [], unread: ['De-Teddybär.ogg', 'De-Teddybär2.ogg'] });
    expect(pick(card('der Teddybär', 'ˈtɛdiˌbɛːɐ̯', 'noun', 'der'), teddy).take).toBeNull();
    expect(sections(page('{{Wortart|Verb|Deutsch}}', L('duː'), A('De-du.ogg')))[0].unread).toEqual([]);
  });

  it('ignores the marks a file name can carry unseen', () => {
    const tuer = page('{{Wortart|Substantiv|Deutsch}}, {{f}}', L('tyːɐ̯'), A('De-Tür.ogg\u200e'));
    expect(sections(tuer)[0].takes[0].file).toBe('De-Tür.ogg');
  });
});

describe('a request', () => {
  it('names nobody unless a contact is given, and then takes only a page or an address', () => {
    expect(userAgent()).toBe('pronunciation-clips/1.0 (one-off build script; one request at a time)');
    expect(userAgent('https://example.org/words')).toContain('(https://example.org/words; ');
    expect(userAgent('someone@example.org')).toContain('(someone@example.org; ');
    for (const no of ['http://example.org', 'Someone', 'https://', 'a) Mozilla/5.0 (b']) expect(() => userAgent(no), no).toThrow('--contact');
  });
});

describe('a cut', () => {
  // A room, a voice and a stop's burst, made of the same steady wave at different levels.
  const at = (ms: number) => Math.round((ms / 1000) * RATE);
  const take = (...parts: [ms: number, level: number][]) => {
    const s = new Float32Array(parts.reduce((t, [ms]) => t + at(ms), 0)); let i = 0;
    for (const [ms, level] of parts) for (const end = i + at(ms); i < end; i++) s[i] = level * Math.sin((2 * Math.PI * 150 * i) / RATE) + 1e-5 * Math.sin(i);
    return s;
  };
  const ROOM = 0; const VOICE = 0.3; const BURST = 0.03; const LIPS = 0.004;
  const cutOf = (s: Float32Array) => { const { from, to } = findSpeech(s); return [from * 10, (to + 1) * 10]; };

  it('keeps the burst after a last closure, however short it is', () => {
    expect(cutOf(take([400, ROOM], [300, VOICE], [100, ROOM], [20, BURST], [400, ROOM]))).toEqual([400, 820]);
  });
  it('leaves out lips parting before the word, and a key pressed long after it', () => {
    expect(cutOf(take([300, ROOM], [10, LIPS], [90, ROOM], [300, VOICE], [600, ROOM], [20, BURST], [300, ROOM]))).toEqual([400, 700]);
  });
  it('cuts a breath that runs into the word, and not a weak first sound', () => {
    expect(cutOf(take([400, ROOM], [250, LIPS], [300, VOICE], [400, ROOM]))).toEqual([560, 950]);
    expect(cutOf(take([400, ROOM], [80, LIPS], [300, VOICE], [400, ROOM]))).toEqual([400, 780]);
  });
  it('keeps what a word can start with: a burst, a weak sound right before the vowel, a first syllable', () => {
    expect(cutOf(take([400, ROOM], [20, BURST], [70, ROOM], [300, VOICE], [400, ROOM]))).toEqual([400, 790]);
    expect(cutOf(take([400, ROOM], [30, LIPS], [40, ROOM], [300, VOICE], [400, ROOM]))).toEqual([400, 770]);
    expect(cutOf(take([400, ROOM], [80, VOICE], [100, ROOM], [20, LIPS], [80, ROOM], [300, VOICE], [400, ROOM]))).toEqual([400, 980]);
  });
  it('brings a loud take and a quiet one to one level, with room at the top and the quiet ends faded', () => {
    for (const level of [0.9, 0.3, 0.03]) {
      const c = cut(take([400, ROOM], [500, level], [400, ROOM]));
      expect(c.samples.length).toBe(at(500) + Math.round(LEAD * RATE) + Math.round(TAIL * RATE));
      expect(c.rms).toBeCloseTo(TARGET_RMS, 2);
      expect(Math.max(...c.samples.map(Math.abs))).toBeLessThanOrEqual(PEAK + 1e-6);
      expect([c.samples[0], c.samples.at(-1)]).toEqual([0, 0].map((z) => expect.closeTo(z, 6)));
      const word = levels(c.samples).filter((v) => v > -30);
      expect(Math.max(...word) - Math.min(...word), 'a fade reached into the word').toBeLessThan(1);
    }
  });
});

describe('the check', () => {
  // Every sound is a steady pattern of its own here, so a clip is exactly what it is said to be.
  const DIM = features(new Float32Array(RATE)).at(0)!.length;
  const pattern = (sound: string, d: number) => { let h = d + 1; for (const c of sound) h = (h * 31 + c.codePointAt(0)!) % 9973; return ((h * 7919) % 201) / 50 - 2; };
  const clip = (ipa: string, take = 0) => ['', ...phones(ipa), ''].flatMap((p, i) => Array.from({ length: 9 }, (_, t) => Float64Array.from({ length: DIM }, (_, d) => pattern(p, d) + 0.1 * pattern(`${take}.${i}.${t}`, d))));
  const words = ['bɪlɪç', 'bɪlɪk', 'haʊ̯s', 'tyːɐ̯', 'kuːxən', 'ʃøːn', 'ziːbən', 'maxən', 'ʃtaʊ̯p', 'fʏnf', 'bɔʏ̯tə', 'ɡʁyːn', 'noːtə', 'lɪçt', 'kaːləndɐ', 'bʊxən', 'tsaɪ̯t', 'hɛmt', 'ʃuːlə', 'viːzə'];
  const items = [0, 1, 2, 3].flatMap((take) => words.map((ipa) => ({ id: `${ipa} ${take}`, term: ipa, ph: phones(ipa), f: clip(ipa, take) })));

  it('finds a clip’s own word first, and a clip of another word far down', () => {
    expect(listen(items, items).filter((h) => h.place !== 1).map((h) => h.term)).toEqual([]);
    const wrong = items.map((x) => (x.id === 'haʊ̯s 0' ? { ...x, f: clip('ʃuːlə') } : x));
    const haus = listen(wrong, wrong).find((h) => h.id === 'haʊ̯s 0')!;
    expect(haus.place).toBeGreaterThan(1);
    expect(haus.like).toBe('ʃuːlə');
  });

  it('tells a speaker’s two takes apart, and says when the page has them the wrong way round', () => {
    const takes = (...said: string[]) => listen(items.map((x) => (x.id === 'bɪlɪç 0'
      ? { ...x, others: [{ ipa: 'bɪlɪk', ph: phones('bɪlɪk') }], takes: said.map((ipa) => ({ file: ipa, f: clip(ipa) })) } : x)), items).find((h) => h.id === 'bɪlɪç 0')!.takes;
    const right = takes('bɪlɪç', 'bɪlɪk');
    expect(right[0].by).toBeGreaterThan(0);
    expect(right[1].by).toBeLessThan(0);
    const swapped = takes('bɪlɪk', 'bɪlɪç');
    expect(swapped[1].by).toBeGreaterThan(swapped[0].by);
  });
});

describe('whose voice it is', () => {
  // A voice is a pulse and its overtones, each weaker than the one below.
  const voice = (hz: number) => Float32Array.from({ length: RATE / 2 }, (_, i) => [1, 2, 3, 4].reduce((t, h) => t + (0.3 / h) * Math.sin((2 * Math.PI * hz * h * i) / RATE + h), 0));
  it('is measured by its pitch, a grown-up’s and a child’s', () => {
    for (const hz of [85, 107, 150, 240, 316]) expect(Math.abs(pitch(voice(hz)) - hz) / hz, `${hz} Hz`).toBeLessThan(0.03);
    expect(pitch(new Float32Array(RATE))).toBe(0);
  });
  it('is asked of each clip beside its own speaker’s others, never beside another speaker’s', () => {
    const clips = [100, 107, 110, 240].map((hz) => ({ by: 'A', hz })).concat([210, 215].map((hz) => ({ by: 'B', hz })), { by: 'C', hz: 300 });
    expect(otherVoices(clips)).toEqual([{ by: 'A', hz: 240, usual: 110 }]);
  });
});

describe('names', () => {
  it('gives a clip a name any disk can hold beside the others', () => {
    expect(clipName('der Weg')).toBe('der-weg');
    expect(clipName('weg')).toBe('weg');
    expect(clipName('die Großmutter')).toBe('die-grossmutter');
    expect(clipName('Wie geht es Ihnen?')).toBe('wie-geht-es-ihnen');
  });
  it('looks for the words a person would say', () => {
    expect(spokenForm('Wie bitte?')).toBe('Wie bitte');
    expect(spokenForm('sich kümmern')).toBe('kümmern');
    expect(spokenForm('gern — lieber')).toBeNull();
  });
});

describe.each(VOICE_LEVELS)('the committed choice for %s', (level) => {
  const rows = JSON.parse(readFileSync(VOICE.rows(level), 'utf8')) as Record<string, VoiceRow>;
  const cards = new Map(wordCards(JSON.parse(readFileSync(PATHS.vocab, 'utf8')) as Word[], level).map((c) => [c.id, c]));

  it('is a card of the level each time, with a speaker, an allowed licence and the bytes that were reviewed', () => {
    const bytes = (r: { sha1: string; bytes: number }) => /^[0-9a-f]{40}$/.test(r.sha1) && r.bytes > 0;
    const bad = Object.entries(rows).filter(([id, r]) => !cards.has(id) || !r.by.trim() || !licenceAllowed(r.licence) || !bytes(r) || !(r.rivals ?? []).every(bytes));
    expect(bad).toEqual([]);
  });

  it('holds a recording of the word on the card, and compares it with others of the same word', () => {
    const plain = (s: string) => s.toLocaleLowerCase('de').replace(/[’']/g, '');
    const off = Object.entries(rows).flatMap(([id, r]) => [r, ...(r.rivals ?? [])].filter((x) => plain(fileWord(x.file)) !== plain(spokenForm(cards.get(id)!.term) ?? '')).map((x) => `${id}: ${x.file}`));
    expect(off).toEqual([]);
  });

  it('gives every clip its own name', () => {
    const names = Object.keys(rows).map((id) => clipName(cards.get(id)!.term));
    expect(new Set(names).size).toBe(names.length);
  });

  it('follows every ruling, and every ruling gives its reason', () => {
    const ruled = rulings(readFileSync(join(PATHS.corpusDir, 'voice', 'rulings.tsv'), 'utf8'));
    expect(ruled.size).toBeGreaterThan(0);
    for (const [id, r] of ruled) if (id.startsWith(`voc:${level}:`)) expect(rows[id]?.file ?? null, id).toBe(r.file);
    expect(() => rulings('voc:A1:Haus\tDe-Haus.ogg\n')).toThrow(/no reason/);
  });
});

it('writes one credit a clip, with the original’s address', () => {
  const f: VoiceFile = { speakers: ['Jeuwre'], licences: [['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']], clips: { 'voc:A1:der Weg': ['der-weg', 0, 0, 'De-Weg.ogg'] } };
  const text = creditsText({ A1: f });
  expect(text).toContain('A1/der-weg.mp3\tWeg\tJeuwre\tCC BY-SA 4.0\thttps://commons.wikimedia.org/wiki/File:De-Weg.ogg');
  expect(text).toContain('  CC BY-SA 4.0  https://creativecommons.org/licenses/by-sa/4.0/');
});

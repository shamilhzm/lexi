// Jetzt — the learner's own moment, in German *(2026-11-27)*.
//
// Lexi taught every word for the time of day and never once said what time it
// was. The clock on the device is the one piece of context every learner carries,
// it never leaves the device, and the German for it is the first real sentence a
// course teaches: *Es ist halb acht.* So the feed can say the moment the learner
// is actually in — the time as a German says it, the day as one compound, the
// date as it is spoken — and offer the words people use at that hour.
//
// Everything here is the German school's: number words, the half-hour that counts
// towards the next hour, which article a compound takes. A trust file must not
// learn it (BOARD, *Trust and school*). Every term named below is a card, and
// `jetzt.test.ts` holds the lists to the corpus.

// The part of the day and the greeting live in `gruss.ts`, which the feed's welcome
// needs before first paint; everything else here loads with the Jetzt slot.
import { tageszeit, type Tageszeit } from './gruss.ts';
export { tageszeit, gruss, type Tageszeit } from './gruss.ts';
export type Jahreszeit = 'frühling' | 'sommer' | 'herbst' | 'winter';

/** The card each part of the day is. */
export const TAGESZEIT_TERM: Record<Tageszeit, string> = {
  morgen: 'der Morgen', vormittag: 'der Vormittag', mittag: 'der Mittag',
  nachmittag: 'der Nachmittag', abend: 'der Abend', nacht: 'die Nacht',
};

const TAGESZEIT_EN: Record<Tageszeit, string> = {
  morgen: 'morning', vormittag: 'late morning', mittag: 'lunchtime',
  nachmittag: 'afternoon', abend: 'evening', nacht: 'night',
};

/** What to call the hour in English, for "Words for …". */
export const FOR_THE_HOUR: Record<Tageszeit, string> = {
  morgen: 'this morning', vormittag: 'this morning', mittag: 'lunchtime',
  nachmittag: 'this afternoon', abend: 'this evening', nacht: 'tonight',
};

// ---- numbers ----------------------------------------------------------------

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun',
  'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig'];

/** 0–59 as a word. The ones come first, joined by *und*: 21 is *einundzwanzig*. */
export function zahl(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 59) throw new RangeError(`zahl(${n})`);
  if (n < 20) return ONES[n];
  const o = n % 10;
  const t = TENS[Math.floor(n / 10)];
  return o === 0 ? t : `${o === 1 ? 'ein' : ONES[o]}und${t}`;
}

/** The ordinal a date is spoken with, after *der*: *der sechsundzwanzigste*.
 *  Up to 19 it is *-te*, from 20 *-ste*; four of the first eight are irregular. */
export function ordinal(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 31) throw new RangeError(`ordinal(${n})`);
  const odd: Record<number, string> = { 1: 'erste', 3: 'dritte', 7: 'siebte', 8: 'achte' };
  if (n < 20) return odd[n] ?? `${zahl(n)}te`;
  return `${zahl(n)}ste`;
}

// ---- the clock ----------------------------------------------------------------

const EN_HOURS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const h12 = (h: number) => (h % 12) || 12;
/** The hour as it is said after *nach*, *vor* and *halb*: *halb eins*, not *halb ein*. */
const stunde = (h: number) => zahl(h12(h));
/** The full hour: *ein Uhr*, where every other hour keeps its own word. */
const uhr = (h: number) => `${h12(h) === 1 ? 'ein' : zahl(h12(h))} Uhr`;
const enHour = (h: number) => EN_HOURS[h12(h)];

export interface Uhrzeit {
  /** The sentence: *Es ist kurz nach halb acht.* */
  de: string;
  en: string;
  /** The half hour it names, if it names one: the reading a learner gets an hour
   *  wrong (*halb acht* is 7:30, not 8:30). */
  halb: { de: string; clock: string } | null;
}

/** The time as people say it, on the twelve-hour clock, the half counted towards
 *  the *next* hour. Within three minutes of the hour or the half it is *kurz nach*
 *  or *kurz vor* (*kurz nach zwei* at 14:03, which nobody calls *fünf nach*);
 *  otherwise the nearest five minutes. *Kurz* never rounds a quarter or a twenty:
 *  nobody says *kurz nach zwanzig nach sieben*. Twenty past is *zwanzig nach*
 *  (*zehn vor halb* is regional, and a first reading should be the one understood
 *  everywhere). */
export function uhrzeit(h: number, m: number): Uhrzeit {
  const next = h + 1;
  const anchor = m <= 15 ? 0 : m <= 45 ? 30 : 60;
  const d = m - anchor;
  let de: string;
  let en: string;
  if (d !== 0 && Math.abs(d) <= 3) {
    const after = d > 0;
    if (anchor === 0) { de = `kurz nach ${stunde(h)}`; en = `just after ${enHour(h)}`; }
    else if (anchor === 60) { de = `kurz vor ${stunde(next)}`; en = `just before ${enHour(next)}`; }
    else {
      de = `kurz ${after ? 'nach' : 'vor'} halb ${stunde(next)}`;
      en = `just ${after ? 'after' : 'before'} half past ${enHour(h)}`;
    }
  } else {
    switch (Math.round(m / 5) * 5) {
      case 0: de = uhr(h); en = `${enHour(h)} o’clock`; break;
      case 5: de = `fünf nach ${stunde(h)}`; en = `five past ${enHour(h)}`; break;
      case 10: de = `zehn nach ${stunde(h)}`; en = `ten past ${enHour(h)}`; break;
      case 15: de = `Viertel nach ${stunde(h)}`; en = `quarter past ${enHour(h)}`; break;
      case 20: de = `zwanzig nach ${stunde(h)}`; en = `twenty past ${enHour(h)}`; break;
      case 25: de = `fünf vor halb ${stunde(next)}`; en = `twenty-five past ${enHour(h)}`; break;
      case 30: de = `halb ${stunde(next)}`; en = `half past ${enHour(h)}`; break;
      case 35: de = `fünf nach halb ${stunde(next)}`; en = `twenty-five to ${enHour(next)}`; break;
      case 40: de = `zwanzig vor ${stunde(next)}`; en = `twenty to ${enHour(next)}`; break;
      case 45: de = `Viertel vor ${stunde(next)}`; en = `quarter to ${enHour(next)}`; break;
      case 50: de = `zehn vor ${stunde(next)}`; en = `ten to ${enHour(next)}`; break;
      default: de = `fünf vor ${stunde(next)}`; en = `five to ${enHour(next)}`;
    }
  }
  const halb = de.includes('halb') ? { de: `halb ${stunde(next)}`, clock: `${h12(h)}:30` } : null;
  return { de: `Es ist ${de}.`, en: `It’s ${en}.`, halb };
}

/** The time as a timetable or the radio says it: twenty-four hours, every minute. */
export function uhrzeitFormal(h: number, m: number): string {
  const hour = h === 1 ? 'ein' : zahl(h);
  return m === 0 ? `${hour} Uhr` : `${hour} Uhr ${zahl(m)}`;
}

// ---- the day ------------------------------------------------------------------

/** By `Date.getDay()`: Sunday first. */
export const WOCHENTAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const WOCHENTAG_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August',
  'September', 'Oktober', 'November', 'Dezember'];

export interface Kompositum {
  /** The two cards it is made of: *der Donnerstag*, *der Abend*. */
  parts: [string, string];
  /** *der Donnerstagabend* — the last part's article, always. */
  term: string;
  gender: 'der' | 'die';
  en: string;
  /** The first part's article differs from the compound's: the case that shows
   *  the rule rather than just obeying it (*der Donnerstag* → *die Donnerstagnacht*). */
  turns: boolean;
}

/** The day and the part of it as one word. Written together since the 1996
 *  reform; the compound takes the article of its last part. `null` between
 *  midnight and five, when the night still belongs to yesterday and naming
 *  today's weekday would be wrong. */
export function kompositum(day: number, h: number): Kompositum | null {
  if (h < 5) return null;
  const tz = tageszeit(h);
  const last = TAGESZEIT_TERM[tz];
  const gender = last.startsWith('die ') ? 'die' : 'der';
  return {
    parts: [`der ${WOCHENTAG[day]}`, last],
    term: `${gender} ${WOCHENTAG[day]}${tz}`,
    gender,
    en: `${WOCHENTAG_EN[day]} ${TAGESZEIT_EN[tz]}`,
    turns: gender !== 'der',
  };
}

/** Meteorological seasons, three months each. */
export function jahreszeit(month: number, southern = false): Jahreszeit {
  const north: Jahreszeit[] = ['winter', 'winter', 'frühling', 'frühling', 'frühling', 'sommer',
    'sommer', 'sommer', 'herbst', 'herbst', 'herbst', 'winter'];
  const s = north[month];
  if (!southern) return s;
  const flip: Record<Jahreszeit, Jahreszeit> = { winter: 'sommer', sommer: 'winter', frühling: 'herbst', herbst: 'frühling' };
  return flip[s];
}

export const JAHRESZEIT_TERM: Record<Jahreszeit, string> = {
  frühling: 'der Frühling', sommer: 'der Sommer', herbst: 'der Herbst', winter: 'der Winter',
};

/** A guess at the hemisphere from the time zone the device reports — the only
 *  location Lexi reads, and it never leaves the device. A learner in Sydney is in
 *  summer at Christmas. */
const SOUTH = /^(Australia|Antarctica)\/|^Pacific\/(Auckland|Chatham)$|^America\/(Argentina\/|Santiago$|Montevideo$|Sao_Paulo$|Punta_Arenas$)|^Africa\/(Johannesburg|Maputo|Windhoek|Gaborone|Maseru|Mbabane)$/;
export function southern(timeZone: string | undefined): boolean {
  return !!timeZone && SOUTH.test(timeZone);
}

export interface Moment {
  h: number; m: number;
  /** `Date.getDay()` */
  day: number;
  date: number;
  month: number;
  tageszeit: Tageszeit;
  jahreszeit: Jahreszeit;
  /** Saturday, Sunday, and Friday from the evening on. */
  weekend: boolean;
}

export function momentOf(d: Date, timeZone?: string): Moment {
  const h = d.getHours();
  const day = d.getDay();
  return {
    h, m: d.getMinutes(), day, date: d.getDate(), month: d.getMonth(),
    tageszeit: tageszeit(h),
    jahreszeit: jahreszeit(d.getMonth(), southern(timeZone)),
    weekend: day === 6 || day === 0 || (day === 5 && h >= 18),
  };
}

/** *Heute ist der 26. November.* In Austria, *Heute ist der 3. Jänner.* */
export function datum(mo: Moment, r: Region | null = null): { de: string; spoken: string } {
  return { de: `Heute ist der ${mo.date}. ${monat(mo.month, r)}.`, spoken: `der ${ordinal(mo.date)}` };
}

// ---- regional German *(2026-11-30)* ---------------------------------------------
//
// Everything above is the standard, because the standard is understood everywhere.
// A learner who says where they hear German (Settings) also gets what is said there,
// beside the standard and never instead of it: a regional form is a second reading
// of the same clock, not a correction of the first.
//
// **Switzerland** *(2026-12-01)* has what de.wiktionary attests and nothing more:
// *grüezi* ("in Teilen der deutschsprachigen Schweiz", to people one calls *Sie*)
// and *salü* (Schweizer Hochdeutsch, colloquial; hello and goodbye). No source
// consulted marks a Swiss way of telling the time, so the Swiss clock is the
// standard one, and never the south's *viertel drei*, which is not Swiss.

export type Region = 'nord' | 'sued' | 'ost' | 'at' | 'ch';
export const REGIONS: readonly { id: Region; label: string; where: string; in: string }[] = [
  { id: 'nord', label: 'Northern Germany', where: 'Hamburg, Bremen, Kiel', in: 'In northern Germany' },
  { id: 'ost', label: 'Eastern Germany', where: 'Leipzig, Dresden, Erfurt', in: 'In eastern Germany' },
  { id: 'sued', label: 'Southern Germany', where: 'Munich, Stuttgart, Nuremberg', in: 'In southern Germany' },
  { id: 'at', label: 'Austria', where: 'Vienna, Graz, Salzburg', in: 'In Austria' },
  { id: 'ch', label: 'Switzerland', where: 'Zürich, Bern, Basel', in: 'In Switzerland' },
];

/** The quarter counted towards the next hour, as *halb* is: *viertel drei* is 2:15
 *  and *dreiviertel drei* 2:45 in the east, much of the south and Austria, where
 *  the north says *Viertel nach zwei*. The same trap as *halb*, one quarter over.
 *  Null where the region does not say it, or the clock is not on a quarter. */
export function viertelFor(h: number, m: number, r: Region | null): { de: string; clock: string; standard: string } | null {
  if (r !== 'sued' && r !== 'ost' && r !== 'at') return null;
  const t = uhrzeit(h, m).de;
  const next = stunde(h + 1);
  if (t.startsWith('Es ist Viertel nach')) return { de: `viertel ${next}`, clock: `${h12(h)}:15`, standard: `Viertel nach ${stunde(h)}` };
  if (t.startsWith('Es ist Viertel vor')) return { de: `dreiviertel ${next}`, clock: `${h12(h)}:45`, standard: `Viertel vor ${next}` };
  return null;
}

/** The month as the region writes it: *Jänner* is Austria's standard January, on
 *  forms and in the news, not a dialect word. */
export function monat(month: number, r: Region | null = null): string {
  return r === 'at' && month === 0 ? 'Jänner' : MONAT[month];
}

/** The hellos a region says that the standard does not, as card terms, the polite
 *  one first: *Moin* in the north at any hour, *Grüß Gott* in the south and in
 *  Austria, *Servus* there among friends. The east says *Guten Tag* like the
 *  standard. */
export const REGION_GRUSS: Record<Region, readonly string[]> = {
  nord: ['moin'], sued: ['Grüß Gott', 'servus'], ost: [], at: ['Grüß Gott', 'servus'],
  ch: ['grüezi', 'salü'],
};

// ---- words for the hour -------------------------------------------------------
//
// What people do, eat and say at this hour — A1 first, a few higher up so a B2
// learner is not handed only words they had in their first week. Order matters
// only as a tie-break; the slot prefers what the learner does not know yet.

export const FOR_NOW: Record<Tageszeit, string[]> = {
  morgen: ['aufstehen', 'das Frühstück', 'der Kaffee', 'das Brötchen', 'duschen', 'der Wecker',
    'aufwachen', 'pünktlich', 'sich beeilen', 'die Zeitung', 'pendeln', 'der Pendler', 'munter', 'der Tau'],
  vormittag: ['die Arbeit', 'arbeiten', 'das Büro', 'der Termin', 'die Besprechung', 'die Schule',
    'die Pause', 'der Kalender', 'der Alltag', 'die Frist', 'die Gewohnheit', 'die Routine'],
  mittag: ['das Mittagessen', 'die Mittagspause', 'der Hunger', 'hungrig', 'essen', 'die Kantine',
    'der Imbiss', 'das Nickerchen', 'die Pause'],
  nachmittag: ['der Kuchen', 'die Tasse', 'einkaufen', 'der Supermarkt', 'der Spaziergang', 'der Stau',
    'die Verspätung', 'müde', 'der Feierabend', 'die Laune', 'das Nickerchen', 'erschöpft'],
  abend: ['das Abendessen', 'kochen', 'der Feierabend', 'fernsehen', 'gemütlich', 'die Serie', 'das Sofa',
    'entspannen', 'müde', 'die Dämmerung', 'der Sonnenuntergang', 'abschalten', 'erschöpft', 'die Sendung'],
  nacht: ['schlafen', 'das Bett', 'müde', 'wach', 'träumen', 'der Traum', 'der Mond', 'der Stern', 'dunkel',
    'das Kissen', 'der Schlafanzug', 'die Mitternacht', 'der Schlaf', 'schlaflos', 'die Schlaflosigkeit', 'die Nachtschicht'],
};

/** The weekend's hours, where they differ. Night is night either way. */
export const WEEKEND: Partial<Record<Tageszeit, string[]>> = {
  morgen: ['das Wochenende', 'der Langschläfer', 'frühstücken', 'das Brötchen', 'die Bäckerei', 'die Freizeit'],
  vormittag: ['das Wochenende', 'der Markt', 'frühstücken', 'die Freizeit', 'aufräumen', 'die Wäsche'],
  mittag: ['das Wochenende', 'der Ausflug', 'die Freizeit', 'sich ausruhen'],
  nachmittag: ['der Ausflug', 'wandern', 'die Wanderung', 'der Spaziergang', 'der Kuchen', 'sich ausruhen', 'entspannen'],
  abend: ['ausgehen', 'die Party', 'feiern', 'das Kino', 'der Film', 'die Kneipe', 'der Wein', 'das Bier'],
};

export const SEASON: Record<Jahreszeit, string[]> = {
  frühling: ['der Frühling', 'die Blume', 'blühen', 'der Garten', 'der Vogel', 'sonnig', 'der Schauer', 'der Regenschirm'],
  sommer: ['der Sommer', 'heiß', 'die Hitze', 'schwül', 'das Gewitter', 'der Strand', 'das Eis', 'schwimmen',
    'das Freibad', 'der Biergarten', 'grillen', 'der Urlaub'],
  herbst: ['der Herbst', 'der Nebel', 'neblig', 'das Blatt', 'das Laub', 'der Wind', 'der Sturm', 'regnerisch',
    'der Regenschirm', 'der Mantel', 'die Ernte', 'der Drachen', 'bewölkt'],
  winter: ['der Winter', 'der Schnee', 'kalt', 'die Kälte', 'die Heizung', 'der Schal', 'die Mütze', 'der Handschuh',
    'der Frost', 'die Erkältung', 'die Kerze', 'gemütlich', 'der Kamin', 'die Decke'],
};

/** A month's own words, wherever the learner is: Christmas is in December in
 *  Sydney too. By `Date.getMonth()`. */
export const MONTH_EXTRA: Partial<Record<number, string[]>> = {
  1: ['der Karneval', 'der Fasching'],
  2: ['Ostern'],
  3: ['Ostern'],
  11: ['Weihnachten', 'der Weihnachtsmarkt', 'die Kerze'],
};

// ---- the calendar ---------------------------------------------------------------
//
// The month knows Advent and Ostern; the day knows *Nikolaus* *(2026-11-30)*. A
// named day is the most memorable date in a year, and German says it bare:
// *Heute ist Nikolaus*, *Morgen ist Heiligabend*, with the article only where the
// name carries one (*der Tag der Arbeit*, *der erste Advent*). Every name is a card
// (`jetzt.test.ts`), and Easter, with the eight days hung on it, is computed.

/** A day German names: its card, how it stands after *ist*, and what it is. */
export interface Festtag { term: string; name: string; en: string }

const at = (y: number, m: number, d: number) => new Date(y, m, d);
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Easter Sunday, by the Gregorian computus (Meeus/Jones/Butcher). */
export function ostersonntag(y: number): Date {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return at(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** A year's named days. Where two fall together the earlier entry wins:
 *  *Nikolaus* over the second Advent, *Heiligabend* over the fourth.
 *
 *  **Switzerland's own** *(2026-12-12)*, for a learner who chose it in Settings.
 *  Ascension is *Auffahrt* there (de.wiktionary, *Auffahrt* [5]: "schweizerisch für
 *  Christi Himmelfahrt"), and 1 August is *Bundesfeiertag*, said bare as the Federal
 *  Constitution says it: "Der 1. August ist Bundesfeiertag" (Art. 110). Germany's
 *  custom on Ascension, *Vatertag*, is not Switzerland's, so there the Swiss name
 *  comes first and Germany's name for the day stands beside it in the line. */
export function festtage(y: number, r: Region | null = null): { date: Date; tag: Festtag }[] {
  const e = ostersonntag(y);
  const easter = (n: number) => at(y, e.getMonth(), e.getDate() + n);
  // The fourth Advent is the last Sunday before the 25th; the others step back a week.
  const fourth = 25 - (at(y, 11, 25).getDay() || 7);
  const advent = (k: number, word: string) => ({
    date: at(y, 11, fourth - 7 * (4 - k)),
    tag: { term: 'der Advent', name: `der ${word} Advent`, en: `the ${['first', 'second', 'third', 'fourth'][k - 1]} Sunday of Advent` },
  });
  const firstMaySunday = 1 + ((7 - at(y, 4, 1).getDay()) % 7);
  const swiss = r !== 'ch' ? [] : [
    { date: at(y, 7, 1), tag: { term: 'der Bundesfeiertag', name: 'Bundesfeiertag', en: 'Swiss National Day' } },
    { date: easter(39), tag: { term: 'die Auffahrt', name: 'Auffahrt', en: 'Ascension Day, Christi Himmelfahrt in Germany' } },
  ];
  return [
    ...swiss,
    { date: at(y, 0, 1), tag: { term: 'das Neujahr', name: 'Neujahr', en: 'New Year’s Day' } },
    { date: at(y, 1, 14), tag: { term: 'der Valentinstag', name: 'Valentinstag', en: 'Valentine’s Day' } },
    { date: at(y, 4, 1), tag: { term: 'der Tag der Arbeit', name: 'der Tag der Arbeit', en: 'Labour Day' } },
    { date: at(y, 9, 3), tag: { term: 'der Tag der Deutschen Einheit', name: 'der Tag der Deutschen Einheit', en: 'the Day of German Unity' } },
    { date: at(y, 9, 31), tag: { term: 'der Reformationstag', name: 'Reformationstag', en: 'Reformation Day' } },
    { date: at(y, 10, 11), tag: { term: 'der Martinstag', name: 'Martinstag', en: 'St Martin’s Day, with lantern walks after dark' } },
    { date: at(y, 11, 6), tag: { term: 'der Nikolaus', name: 'Nikolaus', en: 'St Nicholas’ Day: boots by the door the night before' } },
    { date: at(y, 11, 24), tag: { term: 'der Heiligabend', name: 'Heiligabend', en: 'Christmas Eve, when Germans give their presents' } },
    { date: at(y, 11, 25), tag: { term: 'Weihnachten', name: 'Weihnachten', en: 'Christmas Day' } },
    { date: at(y, 11, 26), tag: { term: 'Weihnachten', name: 'noch Weihnachten', en: 'still Christmas' } },
    { date: at(y, 11, 31), tag: { term: 'das Silvester', name: 'Silvester', en: 'New Year’s Eve' } },
    { date: easter(-48), tag: { term: 'der Rosenmontag', name: 'Rosenmontag', en: 'Rose Monday, carnival’s big day' } },
    { date: easter(-46), tag: { term: 'der Aschermittwoch', name: 'Aschermittwoch', en: 'Ash Wednesday: carnival is over' } },
    { date: easter(-2), tag: { term: 'der Karfreitag', name: 'Karfreitag', en: 'Good Friday' } },
    { date: easter(0), tag: { term: 'Ostern', name: 'Ostern', en: 'Easter Sunday' } },
    { date: easter(1), tag: { term: 'der Ostermontag', name: 'Ostermontag', en: 'Easter Monday' } },
    { date: easter(39), tag: { term: 'der Vatertag', name: 'Vatertag', en: 'Father’s Day, on Ascension Day' } },
    { date: easter(50), tag: { term: 'der Pfingstmontag', name: 'Pfingstmontag', en: 'Whit Monday' } },
    { date: at(y, 4, firstMaySunday + 7), tag: { term: 'der Muttertag', name: 'Muttertag', en: 'Mother’s Day' } },
    advent(1, 'erste'), advent(2, 'zweite'), advent(3, 'dritte'), advent(4, 'vierte'),
  ];
}

/** Today's named day, or else tomorrow's: *Heute ist Nikolaus.* / *Morgen ist Nikolaus.* */
export function festtagFor(d: Date, r: Region | null = null): (Festtag & { de: string; line: string }) | null {
  const tomorrow = at(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  for (const [day, when, en] of [[d, 'Heute', 'Today'], [tomorrow, 'Morgen', 'Tomorrow']] as const) {
    const hit = festtage(day.getFullYear(), r).find((f) => sameDay(f.date, day));
    if (hit) return { ...hit.tag, de: `${when} ist ${hit.tag.name}.`, line: `${en} is ${hit.tag.en}.` };
  }
  return null;
}

/** Every term the moment can name: the lists, the parts of the day, the weekdays,
 *  the months, the seasons, the named days and the greetings' words. `jetzt.test.ts`
 *  holds each to a card. */
export function allJetztTerms(): string[] {
  return [...new Set([
    ...festtage(2026, 'ch').map((f) => f.tag.term),
    ...Object.values(REGION_GRUSS).flat(), 'der Jänner',
    ...Object.values(FOR_NOW).flat(),
    ...Object.values(WEEKEND).flatMap((x) => x ?? []),
    ...Object.values(SEASON).flat(),
    ...Object.values(MONTH_EXTRA).flatMap((x) => x ?? []),
    ...Object.values(TAGESZEIT_TERM),
    ...Object.values(JAHRESZEIT_TERM),
    ...WOCHENTAG.map((d) => `der ${d}`),
    ...MONAT.map((m) => `der ${m}`),
    'der Tag', 'wach', 'halb', 'das Viertel', 'die Uhr', 'jetzt', 'heute',
  ])];
}

/** The candidates for the moment, nearest first: the weekend's version of the
 *  hour, then the hour, then the season and the month. */
export function nowTerms(mo: Moment): { hour: string[]; season: string[] } {
  const hour = [...(mo.weekend ? WEEKEND[mo.tageszeit] ?? [] : []), ...FOR_NOW[mo.tageszeit]];
  const season = [...(MONTH_EXTRA[mo.month] ?? []), ...SEASON[mo.jahreszeit]];
  return { hour: [...new Set(hour)], season: [...new Set(season)].filter((t) => !hour.includes(t)) };
}

/** A small seeded shuffle, so the picks hold still for the whole part of the day
 *  and change with the next one — the same words every time the feed opens this
 *  evening, other words tomorrow morning. */
export function seededOrder<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rnd = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

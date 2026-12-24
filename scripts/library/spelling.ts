// Before 1996 German wrote ß at the end of a syllable whatever the vowel before it
// (daß, Schluß, mußte). Today ß stands only after a long vowel or a diphthong, and ss
// after a short one. A learner who read *daß* for a year would write it, so the shelf
// sets the ß to today's rule and changes nothing else.
//
// A list of stems, not a guess at vowel length: German spelling does not mark the length
// (*Fuß* is long and *Fluß* short), so the short ones are named. `build.ts` prints every
// word it changed and every ß it left, and both lists were read by eye.
//
// Case decides three of them: *schoß, floß, sproß* are verbs (short: schoss), while
// *der Schoß* and *das Floß* are long and keep the ß.

const SHORT: RegExp[] = [
  /(?<!\p{L})([Dd]a)ß(?!\p{L})/gu,
  /((?<!\p{L})\p{L}*?(?:[Mm][uü]|[Ww][uü]|[Ll][aä]|[Kk][uü]|[Ff]l[uü]|[Ss]chl[uüo]|[Nn][uü]|[Gg][uü]|[Ss]ch[uü]|[Bb]l[aä]|[Hh][aä]|(?<![Ss]ch)[Nn][aä]|[Pp][aä]|[Gg]ewi|[Mm]i|[Vv]ergi|[Rr]i|[Bb]i|[Pp]re|[Zz]e|[Gg]re|[Vv]erdr[uo]|[Gg]en[uo]|[Gg]o|[Ss]pr[oö]|[Vv]erge|[Bb]esche))ß/gu,
  /((?<![Gg]e)(?<!\p{L})\p{L}*?[Ff][aä])ß/gu,
  /((?<!\p{L})[Ff]r?[iea])ß(?=t(?!\p{L}))/gu,
  /((?<!\p{L})[IiEe])ß(?=(?:t(?!\p{L})|bar|zimmer|tisch|lust|löffel))/gu,
  /((?<!\p{L})(?:\p{Ll}*?(?:sch|f?fl)o))ß/gu,
  /((?<!\p{L})R[oö])ß/gu,
  /((?<=\p{L}[^gG])ro)ß(?!\p{L})/gu,
  /([Aa]dre|[Aa]mbo|[Uu]nerme|[Nn]arzi|[Ff]ürba|[Gg]ehi|[Gg]escho|[Dd]ru)ß/gu,
  /((?<!\p{L})[Ww]i|[Gg]rä)ß(?=t(?!\p{L})|lich)/gu,
  /((?<!\p{L})[Gg]ä|(?<!\p{L})[Kk]i)ß(?=chen)/gu,
  /((?<!\p{L})[Mm]e)ß(?=app|ger|gew|zahl|bar)/gu,
  /((?<!\p{L})[Ii])ß(?!\p{L})/gu,
  /((?<!\p{L})[Ee])ß(?=saal)/gu,
];

/** Stems the rules above would catch by accident: long vowels, so the ß stays. */
const LONG = /(?:Gefäß|gefäß|Muße|müßig|Müßig|Fuß|fuß|Füß|füß|Gruß|gruß|Grüß|grüß|Buß|büß|(?<!\p{L})[Rr]uß|Maß|maß|mäß|Mäß|Schoß|Floß|Spaß|spaß|späß|Späß|groß|Groß|größ|Größ|heiß|weiß|ließ|hieß|stieß|spieß|gieß|schließ|genieß|verdrieß|sprieß|fließ|Grieß|Rieß|grieß|außer|Preuß|Strauß|Straße|straße|vergaß|saß|fraß|Fraß|süß|Süß|bloß|Bloß|stoß|Stoß|Kloß|reiß|beiß|Geiß|geiß|Fleiß|fleiß|Schweiß|schweiß)/u;

/** Two slips in the source files, one country the soot (*Ruß*) in `LONG` would protect,
 *  and four surnames the rules would respell. */
const FIX: Record<string, string> = { Rußland: 'Russland', Rußlands: 'Russlands', Großmuttter: 'Großmutter', Einunddreißgstes: 'Einunddreißigstes' };
const NAME = new Set(['Laßmann', 'Niß', 'Jeß', 'Saßnitz']);

export function modern(text: string, log?: Map<string, string>): string {
  return text.replace(/\p{L}*ß\p{L}*/gu, (w) => {
    if (NAME.has(w)) return w;
    if (FIX[w]) { log?.set(w, FIX[w]); return FIX[w]; }
    let out = w;
    // A compound can hold both (*Großschloß*): protect the long stem, fix the rest.
    const keep: string[] = [];
    let masked = w.replace(new RegExp(LONG, 'gu'), (m) => { keep.push(m); return m.replace(/ß/g, '\u0001'); });
    for (const re of SHORT) masked = masked.replace(re, (_m, a: string) => `${a}ss`);
    out = masked.replace(/\u0001/g, 'ß');
    if (out !== w) log?.set(w, out); else log?.set(w, w);
    return out;
  });
}

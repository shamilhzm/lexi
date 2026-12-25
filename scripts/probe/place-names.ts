// Which German place names does the matcher read as a compound of two cards?
//
//   node scripts/probe/place-names.ts
//
// Every line it prints is a name read as something it is not (*Dortmund* as *der
// Mund*) or a landscape a reader can take apart (*Bodensee*). The first kind goes
// into `PLACE_NAMES` in `src/lib/matcher.ts`. Run it after a corpus batch: a new
// card can turn a name into a compound that it was not before.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildMatcher } from '../../src/lib/matcher.ts';
import type { Word } from '../../src/types.ts';

const read = (p: string) => JSON.parse(readFileSync(join(process.cwd(), 'public', 'data', p), 'utf8'));
const words = (read('cards.json') as Word[]).filter((w) => w.kind === 'word');
const m = buildMatcher(words, read('inflections.json'));
const NAMES = `
Magdeburg Salzburg Regensburg Augsburg Freiburg Heidelberg Wolfsburg Neustadt Darmstadt
Ingolstadt Oldenburg Würzburg Nürnberg Bamberg Königsberg Düsseldorf Frankfurt Hamburg Duisburg
Marburg Limburg Flensburg Lüneburg Ravensburg Offenburg Coburg Merseburg Brandenburg Mecklenburg
Luxemburg Straßburg Petersburg Rosenheim Mannheim Pforzheim Hildesheim Ludwigshafen
Friedrichshafen Bremerhaven Cuxhaven Wilhelmshaven Saarbrücken Osnabrück Innsbruck Eisenach
Eisenstadt Bielefeld Krefeld Wiesbaden Kaiserslautern Gelsenkirchen Neunkirchen Zweibrücken
Paderborn Heilbronn Schwarzwald Bayreuth Erlangen Göttingen Tübingen Reutlingen Solingen
Leverkusen Oberhausen Mülheim Recklinghausen Remscheid Bergheim Bochum Gera Jena Zwickau
Chemnitz Cottbus Potsdam Rostock Schwerin Stralsund Greifswald Lübeck Neumünster Delmenhorst
Salzgitter Wolfenbüttel Goslar Hameln Gütersloh Siegen Neuss Mönchengladbach Schaffhausen
Winterthur Steiermark Vorarlberg Dänemark Niedersachsen Rheinland Saarland Griechenland Finnland
Russland Deutschland England Schottland Irland Holland Thailand Neuseeland Grönland Dortmund
Travemünde Warnemünde Weimar Dresden Leipzig München Ulm Trier Koblenz Mainz Kassel Fulda Gießen
Hanau Offenbach Bottrop Herne Moers Lünen Kempten Landshut Passau Aschaffenburg Schweinfurt
Konstanz Ravensberg Tuttlingen Sindelfingen Böblingen Esslingen Göppingen Aalen Heidenheim
Schwäbisch Bruchsal Speyer Worms Neuwied Hagen Iserlohn Lüdenscheid Arnsberg Paderborn Detmold
Minden Herford Nauheim Homburg Wetzlar Suhl Gotha Nordhausen Halberstadt Quedlinburg Wittenberg
Dessau Görlitz Bautzen Plauen Freiberg Meißen Wismar Güstrow Naumburg Eberswalde Frankreich
Österreich Schönbrunn Feldkirch Bregenz Dornbirn Klagenfurt Villach Steyr Wels Traunstein
Rosenberg Bernkastel Lichtenberg Kreuzberg Neukölln Charlottenburg Schöneberg Friedrichshain
Tempelhof Spandau Reinickendorf Pankow Wannsee Bodensee Chiemsee Ostsee Nordsee Altona
Blankenese Nürburgring Schalke Hoffenheim Sauerland Emsland Allgäu Erzgebirge Spreewald
Bundesland Oberbayern Niederbayern Unterfranken Wilmersdorf Zehlendorf Steglitz Hohenzollern
Lichtenstein Liechtenstein Schweiz Dreiländereck Schönefeld Sonneberg Sonnenberg Zürich Bern
Basel Luzern Genf Rapperswil Neuenburg Freudenstadt Karlsruhe Karlstadt Rothenburg Nördlingen
Helmstedt Altenburg Eisleben Nordstrand Wangerooge Norderney Helgoland Fehmarn Sylt Rügen Usedom
Hiddensee
`.trim().split(/\s+/);
for (const name of new Set(NAMES)) {
  const seg = m.annotate(`Er wohnt in ${name}`).filter((g) => g.isWord).at(-1);
  if (seg?.word && seg.viaCompound) console.log(`${name.padEnd(16)} ${seg.word.term}`);
}

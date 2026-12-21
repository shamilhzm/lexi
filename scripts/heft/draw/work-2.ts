// Work 02: the jobs a picture can name by their tools, pupils on their way to school, the
// exam and the meeting. A job a picture can't tell from another (an engineer from an
// architect, a programmer from anyone at a computer) is skipped, and so is a relation
// (a colleague is one only beside another).
import { P, d, path, circle, ellipse, rect, pen, pencil, picture, ground, person, child, layers3, counter, roundRect } from '../kit.ts';
import type { Pt, Person, FrontPose } from '../kit.ts';
import type { Skip } from '../chunks.ts';

export const drawings: Record<string, string> = {};
export const skips: Record<string, Skip> = {};
export const notes: Record<string, string> = {};
const draw = (word: string, inner: string) => { drawings[`voc:A1:${word}`] = inner; };
const skip = (code: Skip['code'], why: string, ...words: string[]) => {
  for (const w of words) skips[`voc:A1:${w}`] = { code, why };
};

// ====================================================================================
// Jobs.

{
  // The farmer: straw hat, overalls, the pitchfork, a bale of hay.
  const f = person(96, { skin: P.skin2, hair: 'none', top: P.sky, trousers: P.sky }, { right: [[118, 92], [126, 76]], hands: { right: true } });
  const CROWN = 'M82 36 C82 20 110 20 110 36 Z';
  const BALE = 'M148 132 H214 V176 H148 Z';
  draw('der Bauer', picture(
    pencil(path(BALE, { fill: P.ochre })),
    pen(path(BALE, { fill: 'none' }), path('M154 142 H208 M154 154 H208 M154 166 H208 M170 132 V176 M192 132 V176', { 'stroke-width': 1.3 }), f.back),
    pencil(f.fill, path(CROWN, { fill: P.ochre }), ellipse(96, 36, 30, 6, { fill: P.ochre })),
    pen(f.front, path('M86 64 V80 M106 64 V80 M86 80 H106', { 'stroke-width': 1.8 }), ellipse(96, 36, 30, 6, { fill: 'none' }), path(CROWN, { fill: 'none' }), path('M84 30 H108', { 'stroke-width': 1.6 }),
      path('M126 22 V176', { 'stroke-width': 3 }), path('M114 22 C114 12 116 8 116 4 M126 22 V4 M138 22 C138 12 136 8 136 4 M114 22 H138', { 'stroke-width': 2.2 }), ground(30, 222)),
  ));
}

{
  // The baker: in white, a loaf on the peel going into the oven.
  const f = person(78, { skin: P.skin1, hair: 'short' }, { right: [[100, 100], [122, 110]], left: [[58, 100], [66, 112]], hands: { right: true } });
  const OVEN = 'M150 176 V96 C150 60 230 60 230 96 V176 Z';
  const MOUTH = 'M162 140 C162 102 218 102 218 140 Z';
  const PEEL = 'M164 112 H210 V118 H164 Z';
  const LOAVES = 'M168 112 C168 101 206 101 206 112 Z';
  const CAP = roundRect(64, 26, 28, 12, 4);
  draw('der Bäcker', picture(
    pencil(path(OVEN, { fill: P.brick })),
    pen(path(OVEN, { fill: 'none' }), path(MOUTH, { fill: 'paper' }), path('M150 90 H230 M150 120 H162 M218 120 H230 M150 150 H230 M176 60 V90 M204 64 V90 M164 150 V176 M196 150 V176', { 'stroke-width': 1.3 }),
      f.back),
    pencil(f.fill, path(LOAVES, { fill: P.camel }), path(PEEL, { fill: P.camel })),
    pen(f.front, path(CAP, { fill: 'paper' }), path('M72 102 H86 V128 C84 132 74 132 72 128 Z', { 'stroke-width': 1.8 }), path('M122 110 L166 115', { 'stroke-width': 3 }), path(PEEL, { fill: 'none' }), path(LOAVES, { fill: 'none' }),
      path('M176 109 L181 104 M185 109 L190 104 M194 109 L199 104', { 'stroke-width': 1.6 }), ground(20, 230)),
  ));
}

{
  // The waitress: the tray held high with the drinks on it, a cloth over her arm.
  const f = person(106, { skin: P.skin4, hair: 'bun', garment: 'dress', top: P.coral }, { right: [[136, 86], [144, 62]], left: [[86, 94], [98, 106]], hands: { right: true } });
  const BEER = 'M132 56 V36 H146 V56 Z';
  const APRON = 'M94 104 H118 V140 C112 144 100 144 94 140 Z';
  draw('die Kellnerin', picture(
    pen(f.back), pencil(f.fill, path(BEER, { fill: P.ochre })),
    pen(f.front, path(APRON, { fill: 'paper' }), path('M94 104 C100 100 112 100 118 104', { 'stroke-width': 1.6 }), path('M90 104 L104 106 L102 126 L92 124 Z', { fill: 'paper', 'stroke-width': 1.8 }),
      ellipse(146, 58, 26, 4, { fill: 'paper' }), path(BEER, { fill: 'none' }), path('M146 42 C152 42 152 52 146 52', { 'stroke-width': 2 }), path('M132 40 C136 36 142 36 146 40', { 'stroke-width': 1.6 }),
      path('M158 30 C150 42 152 50 160 52 C168 50 170 42 162 30 Z M160 52 V56', { fill: 'paper', 'stroke-width': 2 }), ground(60, 180)),
  ));
}

{
  // The cashier: at the till behind the counter, an item in hand.
  const f = person(84, { skin: P.skin3, hair: 'curly', top: P.sky }, { dy: 4, right: [[108, 104], [130, 110]], hands: { right: true } });
  const cnt = counter(18, 222, 124, P.graphite);
  const TILL = 'M150 98 H210 V124 H150 Z';
  const SCREEN = 'M176 60 H214 V82 H176 Z';
  draw('der Kassierer', picture(
    pen(f.back), pencil(f.fill), pen(f.front),
    pen(cnt.mask, path('M194 82 V98 M180 98 V124', { 'stroke-width': 3 })),
    pencil(cnt.fill, path(TILL, { fill: P.graphite }), path(SCREEN, { fill: P.sky }), path('M124 100 H140 V114 H124 Z', { fill: P.sky })),
    pen(cnt.ink, path(TILL, { fill: 'none' }), path('M156 104 H164 M168 104 H176 M156 112 H164 M168 112 H176 M184 104 H204 V118 H184 Z', { 'stroke-width': 1.6 }), path(SCREEN, { fill: 'none' }),
      path('M124 100 H140 V114 H124 Z', { 'stroke-width': 2 }), circle(130, 110, 4.5, { fill: 'paper', 'stroke-width': 2 }), path('M140 108 L150 114 M140 112 L150 118', { 'stroke-width': 1.3 })),
  ));
}

{
  // The schoolboy and the schoolgirl: at the school desk with a hand up, the book open,
  // the satchel on the floor.
  const pupil = (who: Person, arm: 'left' | 'right', bag: string) => {
    const pose: FrontPose = arm === 'right' ? { right: [[142, 52], [144, 36]], hands: { right: true } } : { left: [[98, 52], [96, 36]], hands: { left: true } };
    const k = child(120, who, pose, 1.3);
    const TOP = 'M64 118 H176 L186 132 H54 Z';
    const FRONT = 'M58 132 H182 V176 H58 Z';
    const BOOK = 'M98 128 L104 120 H119 L120 128 Z M120 128 L121 120 H136 L142 128 Z';
    const BAG = roundRect(190, 136, 36, 40, 6);
    return picture(
      ...layers3(k),
      pen(path(FRONT, { fill: 'paper' }), path(TOP, { fill: 'paper' }), path(BOOK, { fill: 'paper', 'stroke-width': 1.8 }), path('M106 124 H116 M124 124 H134', { 'stroke-width': 1.3 }), path(BAG, { fill: 'paper' })),
      pencil(path(BAG, { fill: bag })),
      pen(path(BAG, { fill: 'none' }), path('M190 150 C200 156 216 156 226 150', { 'stroke-width': 2 }), path('M208 154 V162', { 'stroke-width': 3 }), path('M198 136 C198 128 218 128 218 136', { 'stroke-width': 2.4 }), ground(30, 232)),
    );
  };
  draw('der Schüler', pupil({ skin: P.skin2, hair: 'short', hairPencil: P.brown, top: P.coral }, 'right', P.coral));
  draw('die Schülerin', pupil({ skin: P.skin1, hair: 'long', hairPencil: P.ochre, garment: 'dress', top: P.leaf }, 'left', P.leaf));
}

{
  // The king: crown, red robe with its white fur collar, the sceptre.
  const f = person(112, { skin: P.skin3, hair: 'short', garment: 'coat', top: P.coral }, { right: [[134, 96], [146, 104]], hands: { right: true } });
  const CROWN = 'M96 36 L98 18 L105 27 L112 14 L119 27 L126 18 L128 36 Z';
  const COLLAR = 'M94 62 C102 72 122 72 130 62 L132 72 C122 82 102 82 92 72 Z';
  draw('der König', picture(
    pen(f.back), pencil(f.fill, path(CROWN, { fill: P.ochre }), circle(146, 40, 6, { fill: P.ochre })),
    pen(f.front, path(CROWN, { fill: 'none' }), circle(112, 30, 2.2, { 'stroke-width': 1.6 }), path(COLLAR, { fill: 'paper' }), path('M100 72 L101 74 M110 76 L111 78 M120 76 L121 78 M126 72 L127 74', { 'stroke-width': 1.8 }),
      path('M146 46 V160', { 'stroke-width': 3 }), circle(146, 40, 6, { fill: 'none' }), path('M146 30 V34 M142 32 H150', { 'stroke-width': 1.8 }), path('M112 76 V146', { 'stroke-width': 1.6 }), ground(60, 180)),
  ));
}

// ====================================================================================
// School and the office.

{
  // The exam: two pupils at their desks, heads down, writing; the clock on the wall.
  const desk = (x: number) => ({ top: d`M${x - 40} 130 H${x + 40} L${x + 48} 144 H${x - 48} Z`, front: d`M${x - 44} 144 H${x + 44} V176 H${x - 44} Z`, sheet: d`M${x - 16} 132 H${x + 14} L${x + 18} 142 H${x - 20} Z` });
  const legs = (x: number) => ({ leftLeg: [[x - 7.5, 150], [x - 8, 160]] as [Pt, Pt], rightLeg: [[x + 7.5, 150], [x + 8, 160]] as [Pt, Pt] });
  const a = person(64, { skin: P.skin1, hair: 'long', top: P.sky }, { dy: 34, left: [[44, 126], [56, 136]], right: [[84, 126], [72, 138]], hands: { right: true }, ...legs(64) });
  const b = person(176, { skin: P.skin4, hair: 'short', top: P.sky }, { dy: 34, left: [[156, 126], [168, 138]], right: [[196, 126], [184, 136]], hands: { left: true }, ...legs(176) });
  const A = desk(64); const B = desk(176);
  draw('die Prüfung', picture(
    pen(circle(120, 40, 18, { fill: 'paper' }), path('M120 40 V28 M120 40 L128 44', { 'stroke-width': 2.2 }), path('M120 24 V26 M136 40 H134 M120 56 V54 M104 40 H106', { 'stroke-width': 1.6 })),
    pen(a.back, b.back), pencil(a.fill, b.fill), pen(a.front, b.front),
    pen(path(`${A.front} ${B.front}`, { fill: 'paper' }), path(`${A.top} ${B.top}`, { fill: 'paper' }), path(`${A.sheet} ${B.sheet}`, { fill: 'paper', 'stroke-width': 1.6 }),
      path('M52 135 H56 M52 139 H56 M164 135 H168 M164 139 H168 M60 136 H74 M172 136 H186', { 'stroke-width': 1.3 }), path('M72 138 L80 128 M184 138 L176 128', { 'stroke-width': 2 })),
  ));
}

{
  // The meeting: three round a table with their papers and coffee, one of them talking.
  const legs = (x: number) => ({ leftLeg: [[x - 7.5, 150], [x - 8, 160]] as [Pt, Pt], rightLeg: [[x + 7.5, 150], [x + 8, 160]] as [Pt, Pt] });
  const ppl = [
    person(66, { skin: P.skin1, hair: 'bun', top: P.sky }, { dy: 30, left: [[46, 118], [56, 132]], right: [[86, 118], [80, 132]], ...legs(66) }),
    person(120, { skin: P.skin3, hair: 'short', top: P.sky }, { dy: 30, left: [[96, 112], [90, 96]], right: [[140, 118], [132, 132]], hands: { left: true }, ...legs(120) }),
    person(174, { skin: P.skin1, hair: 'curly', top: P.sky }, { dy: 30, left: [[154, 118], [162, 132]], right: [[194, 118], [186, 132]], ...legs(174) }),
  ];
  const TABLE = 'M20 132 H220 L228 146 H12 Z';
  draw('das Meeting', picture(
    pen(...ppl.map((f) => f.back)), pencil(...ppl.map((f) => f.fill)), pen(...ppl.map((f) => f.front)),
    pen(path('M18 146 H222 V176 H18 Z', { fill: 'paper', stroke: 'none' }), path(TABLE, { fill: 'paper' }), path('M24 146 V176 M216 146 V176', { 'stroke-width': 3 })),
    pencil(path('M150 134 H166 V140 H150 Z', { fill: P.skin3 })),
    pen(path('M46 136 L70 134 L74 142 L48 144 Z M100 136 L124 134 L128 142 L102 144 Z', { fill: 'paper', 'stroke-width': 1.6 }), path('M150 134 H166 V140 H150 Z', { fill: 'none', 'stroke-width': 1.8 }),
      path('M188 130 H200 C200 140 196 142 194 142 C192 142 188 140 188 130 Z', { fill: 'paper', 'stroke-width': 1.8 }), path('M156 108 H186 L184 132 H158 Z', { fill: 'paper', 'stroke-width': 2 }), path('M152 134 H190', { 'stroke-width': 2.6 })),
  ));
}

{
  // Garden furniture: the table under its sunshade, two folding chairs, on the lawn.
  const SHADE = 'M48 66 C70 34 170 34 192 66 Z';
  const stripes = 'M48 66 C56 52 66 44 78 40 L96 66 Z M120 34 L144 66 H120 Z M162 40 C176 46 186 54 192 66 L168 66 Z';
  const CHAIRS = 'M34 104 H46 L52 148 H40 Z M40 148 H76 V154 H40 Z M206 104 H194 L188 148 H200 Z M164 148 H200 V154 H164 Z';
  draw('die Gartenmöbel', picture(
    pencil(path(stripes, { fill: P.coral }), path('M8 176 C40 168 200 168 232 176 V190 H8 Z', { fill: P.leaf })),
    pen(path(SHADE, { fill: 'none' }), path('M48 66 C60 72 72 72 84 66 C96 72 108 72 120 66 C132 72 144 72 156 66 C168 72 180 72 192 66', { 'stroke-width': 1.8 }), path('M120 36 V176', { 'stroke-width': 3 }),
      ellipse(120, 132, 46, 7, { fill: 'paper' }), path('M100 138 L94 176 M140 138 L146 176', { 'stroke-width': 3 })),
    pencil(path(CHAIRS, { fill: P.camel })),
    pen(path(CHAIRS, { fill: 'none', 'stroke-width': 2.2 }), path('M38 116 H48 M40 130 H50 M192 116 H202 M190 130 H200', { 'stroke-width': 1.3 }), path('M44 154 L40 174 M72 154 L76 174 M196 154 L200 174 M168 154 L164 174', { 'stroke-width': 2.6 }), path('M8 176 C40 168 200 168 232 176', { 'stroke-width': 1.8 })),
  ));
}

// ====================================================================================
// Skipped, and why.

skip('RELATION', 'A colleague, a boss, an employee or an owner is one only beside the others.', 'der Kollege', 'der Chef', 'der Mitarbeiter', 'der Inhaber');
skip('RELATION', 'A girlfriend is one only beside her partner.', 'die Freundin');
skip('DOUBT', 'A company is an office building, which a tester names as an office: das Büro.', 'die Firma');
skip('DOUBT', 'A test is the exam: die Prüfung.', 'der Test');
skip('DOUBT', 'A meeting, again: das Meeting.', 'die Besprechung');
skip('DOUBT', 'Teaching is the teacher at the board: der Lehrer.', 'unterrichten');
skip('TEXT', 'A mark is a figure on a page.', 'die Note');
skip('ABSTRACT', 'No thing to draw.', 'die Aufgabe', 'die Übung', 'der Fehler', 'das Zeitmanagement', 'der Job', 'die Stelle', 'das Praktikum', 'jobben', 'arbeitslos', 'der Arbeitsplatz', 'die Arbeit', 'verdienen',
  'das Studienfach', 'das Stipendium', 'das Studium', 'das Beispiel', 'die Situation', 'die Regel', 'die Verabredung', 'absagen', 'die Entschuldigung', 'die Kinderbetreuung');
skip('DOUBT', 'A break is a coffee cup or a bench, which a tester names instead.', 'die Pause', 'der Feierabend');
skip('DOUBT', 'A course and lessons are a classroom, which a tester names as a class.', 'der Kurs', 'der Unterricht', 'die Klasse', 'die Sprachschule', 'der Intensivkurs', 'die Vorlesung (Uni)', 'der Schwimmkurs');
skip('DOUBT', 'A pen or a pencil: der Kugelschreiber, der Bleistift.', 'der Stift');
skip('DOUBT', 'A salesperson behind a counter is named by the shop, not the job.', 'der Verkäufer', 'die Verkäuferin');
skip('DOUBT', 'Someone at a computer is named as working; nothing tells this job from another.', 'der Programmierer', 'der Webentwickler', 'der Informatiker');
skip('DOUBT', 'A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.', 'der Jurist', 'der Architekt', 'die Architektin', 'der Ingenieur', 'die Ingenieurin', 'der Chemiker');
skip('DOUBT', 'A landlord is a barman, which a tester names as a bar.', 'der Wirt');
skip('DOUBT', 'An actor is a stage, which a tester names as the theatre: das Theater.', 'der Schauspieler (Beruf)');
skip('DOUBT', 'A student at university looks like a pupil: der Schüler.', 'der Student', 'die Studentin', 'studieren');
skip('DOUBT', 'A professor is a lecturer at a board, which a tester names as a teacher.', 'der Professor', 'die Professorin');
skip('DOUBT', 'A university is a big building, which a tester names as a museum or a school.', 'die Universität', 'die Mensa', 'das Studierendenwohnheim', 'der Hochschulsport');
skip('TEXT', 'A timetable is a grid of writing.', 'der Stundenplan');
skip('TEXT', 'Mathematics is figures and signs.', 'die Mathematik');
skip('TEXT', 'A lunch menu is writing.', 'das Mittagsmenü');
skip('DOUBT', 'Homework is a child at a desk, which a tester names as studying: lernen.', 'die Hausaufgabe');
skip('DOUBT', 'A kindergarten is a playground, which a tester names instead.', 'der Kindergarten');
skip('DOUBT', 'A babysitter, a temp and a beginner are someone with a child or at work, which a tester names as the child or the work.', 'der Babysitter', 'die Aushilfe', 'der Anfänger');
skip('DOUBT', 'A garden table is the garden furniture: die Gartenmöbel.', 'der Gartentisch');
skip('DOUBT', 'A person is anyone: der Mann, die Frau.', 'die Person');
skip('DOUBT', 'The world is a globe, which a tester names as the earth: die Erde.', 'die Welt');
skip('DOUBT', 'A teenager is a young person, which a tester names as a boy or a girl.', 'der/die Jugendliche');

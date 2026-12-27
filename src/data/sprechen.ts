// Something to say aloud, for each day of the week, at each level (2026-12-25).
//
// Lexi speaks no sentence and never listens (VISION, *A closed voice*), so speaking happens away
// from it: to a tandem partner, a teacher, a phone recording, or the kitchen. What the
// plan can give is the task. The rule is the same at every level and comes from Paul
// Nation's fluency strand: say it three times, each time faster, with nothing new in it.
//
// Written for Lexi, in the course's own situations. Nothing here is graded or stored.
import type { CEFR } from '../types.ts';

export interface Task { de: string; en: string }

export const SPRECHEN: Record<CEFR, readonly Task[]> = {
  A1: [
    { de: 'Stell dich vor: Name, Land, Stadt, Arbeit.', en: 'Introduce yourself: name, country, city, work.' },
    { de: 'Was ist auf deinem Tisch? Nenne zehn Dinge mit Artikel.', en: 'What is on your table? Name ten things with their article.' },
    { de: 'Du bist im Café. Bestelle und bezahle.', en: 'You are in a café. Order and pay.' },
    { de: 'Beschreibe deinen Tag, von morgens bis abends.', en: 'Describe your day, from morning to evening.' },
    { de: 'Wer gehört zu deiner Familie?', en: 'Who is in your family?' },
    { de: 'Was isst du gern, und was isst du nicht gern?', en: 'What do you like to eat, and what don’t you like?' },
    { de: 'Was machst du am Wochenende?', en: 'What are you doing at the weekend?' },
  ],
  A2: [
    { de: 'Was hast du gestern gemacht? Erzähle im Perfekt.', en: 'What did you do yesterday? Tell it in the Perfekt.' },
    { de: 'Beschreibe den Weg von deiner Wohnung zum Bahnhof.', en: 'Describe the way from your flat to the station.' },
    { de: 'Du bist krank. Ruf in der Praxis an und bitte um einen Termin.', en: 'You are ill. Call the surgery and ask for an appointment.' },
    { de: 'Vergleiche zwei Städte, die du kennst.', en: 'Compare two cities you know.' },
    { de: 'Warum lernst du Deutsch? Nenne drei Gründe mit „weil“.', en: 'Why are you learning German? Give three reasons with weil.' },
    { de: 'Lade eine Freundin zum Essen ein und erkläre, was es gibt.', en: 'Invite a friend to dinner and explain what there will be.' },
    { de: 'Erzähle von deiner letzten Reise.', en: 'Talk about your last trip.' },
  ],
  B1: [
    { de: 'Erzähle einen Film oder eine Serie nach.', en: 'Retell a film or a series.' },
    { de: 'Beschwere dich höflich über eine falsche Lieferung.', en: 'Complain politely about a wrong delivery.' },
    { de: 'Sollten Städte autofrei sein? Nenne zwei Argumente dafür und eines dagegen.', en: 'Should cities be car-free? Two arguments for, one against.' },
    { de: 'Was würdest du tun, wenn du ein Jahr frei hättest?', en: 'What would you do if you had a year off?' },
    { de: 'Erkläre jemandem Schritt für Schritt dein Lieblingsrezept.', en: 'Explain your favourite recipe, step by step.' },
    { de: 'Beschreibe deine Arbeit so, dass ein Kind sie versteht.', en: 'Describe your work so that a child understands it.' },
    { de: 'Was hat sich in deinem Leben in den letzten fünf Jahren verändert?', en: 'What has changed in your life in the last five years?' },
  ],
  B2: [
    { de: 'Fasse einen Artikel, den du heute gelesen hast, in zwei Minuten zusammen.', en: 'Sum up an article you read today in two minutes.' },
    { de: 'Vertritt eine Meinung, die nicht deine ist.', en: 'Argue for an opinion that is not yours.' },
    { de: 'Beschreibe ein Diagramm aus der Zeitung.', en: 'Describe a chart from the newspaper.' },
    { de: 'Bereite ein Gehaltsgespräch vor und sprich beide Rollen.', en: 'Prepare a salary negotiation and play both parts.' },
    { de: 'Welche Vor- und Nachteile hat das Homeoffice?', en: 'What speaks for and against working from home?' },
    { de: 'Erkläre ein Problem in deinem Land und was dagegen unternommen wird.', en: 'Explain a problem in your country and what is being done about it.' },
    { de: 'Erzähle eine Anekdote, bei der am Ende alles anders kommt.', en: 'Tell an anecdote that turns out differently at the end.' },
  ],
  C1: [
    { de: 'Halte einen Kurzvortrag über dein Fachgebiet, fünf Minuten, frei.', en: 'Give a five-minute talk on your field, without notes.' },
    { de: 'Leite eine Besprechung: Begrüßung, Tagesordnung, Ergebnis.', en: 'Chair a meeting: welcome, agenda, outcome.' },
    { de: 'Widersprich einer These aus einem Podcast, sachlich und mit Belegen.', en: 'Contradict a claim from a podcast, factually and with evidence.' },
    { de: 'Fasse zusammen, was die beiden Seiten einer Debatte trennt.', en: 'Sum up what divides the two sides of a debate.' },
    { de: 'Schildere einen Interessenkonflikt und schlage einen Kompromiss vor.', en: 'Set out a conflict of interests and propose a compromise.' },
    { de: 'Erkläre einen Begriff, für den es in deiner Sprache kein Wort gibt.', en: 'Explain a concept your language has no word for.' },
    { de: 'Gib eine Seite aus deinem Buch in eigenen Worten wieder.', en: 'Retell a page of your book in your own words.' },
  ],
  C2: [
    { de: 'Erzähle dieselbe Geschichte einmal einem Kind und einmal einem Gericht.', en: 'Tell the same story once to a child and once to a court.' },
    { de: 'Halte eine Trauerrede auf ein Ding, das dir fehlt.', en: 'Give a eulogy for a thing you miss.' },
    { de: 'Kritisiere etwas, ohne ein einziges kritisches Wort zu benutzen.', en: 'Criticise something without using one critical word.' },
    { de: 'Improvisiere eine Rede zu einem Wort, das du heute gelernt hast.', en: 'Improvise a speech on a word you learned today.' },
    { de: 'Erkläre einen Witz, der sich nicht übersetzen lässt.', en: 'Explain a joke that cannot be translated.' },
    { de: 'Führe ein Streitgespräch, in dem beide Seiten recht haben.', en: 'Hold an argument in which both sides are right.' },
    { de: 'Beschreibe ein Bild so genau, dass man es danach zeichnen könnte.', en: 'Describe a picture so exactly that somebody could draw it.' },
  ],
};

/** What to listen to at each level. Named, not linked: an address goes stale, and Lexi
 *  opens nothing on the learner's behalf. */
export const HOEREN: Record<CEFR, string> = {
  A1: 'Nicos Weg A1, Deutsche Welle’s free course on video. One episode twice: with subtitles, then without.',
  A2: 'Nicos Weg A2, or a slow podcast for learners that prints its transcript. Listen first, read second.',
  B1: 'Nicos Weg B1, then a podcast at normal speed on something you already know about.',
  B2: 'A podcast made for Germans. Once for the story, once more for the five words that got away.',
  C1: 'A radio play or feature in ARD’s free audio library, or a book from the library read aloud on LibriVox.',
  C2: 'Something live and untidy: a talk show, a Bundestag debate, a cabaret. Write down one turn of phrase.',
};

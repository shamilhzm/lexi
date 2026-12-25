// Situations: the places a life in Germany happens, as a second way into the same
// cards (BACKLOG, Track F1). The nine groups sort the corpus by what a word is about;
// somebody with an appointment on Tuesday is looking for the appointment.
//
// A situation is only a list of the corpus's own sectors, so no card is homed twice
// and a new card in a sector is in its situation at once. `situations.test.ts` holds
// every name to a sector that exists.
import type { CEFR, Word } from '../types.ts';

export interface Situation { name: string; en: string; sectors: readonly string[] }

export const SITUATIONS: readonly Situation[] = [
  { name: 'Auf dem Amt', en: 'Forms, permits and appointments',
    sectors: ['Administration', 'Migration & Integration', 'Emigration & immigration', 'Post & Communication'] },
  { name: 'Beim Arzt', en: 'Symptoms, treatment, the pharmacy',
    sectors: ['Health', 'Doctor & patient', 'Doctor & Pharmacy', 'Care & doctor', 'Ailments', 'Treatment', 'Medical Treatment', 'Body & Illness', 'Body parts', 'Healthcare System'] },
  { name: 'Eine Wohnung finden', en: 'Viewings, rent, moving in',
    sectors: ['Housing & Room Search', 'Real Estate & Moving', 'Living Together & Housing', 'Furniture', 'The Building', 'Home'] },
  { name: 'Eine Stelle finden', en: 'Applications, interviews, the contract',
    sectors: ['Applying for Jobs', 'Job Applications', 'Job Application', 'Application', 'Application & CV', 'Employment contract', 'Work & career', 'Work & profession'] },
  { name: 'Im Büro', en: 'Colleagues, meetings, emails',
    sectors: ['Work', 'Work & Colleagues', 'Office & Communication', 'Business & Workplace', 'Business Correspondence', 'Company & Departments', 'Working Life'] },
  { name: 'Kinder und Schule', en: 'Family, day care, parents’ evenings',
    sectors: ['Family', 'School', 'School & Education System', 'Education', 'Family relationships', 'Life Stages'] },
  { name: 'Einkaufen und bezahlen', en: 'Shops, the bank, complaints',
    sectors: ['Money & shopping', 'Shopping & Quantities', 'Clothes shop', 'Clothing', 'At the bank', 'Bank & Money', 'Cash Machine', 'Services & Complaints'] },
  { name: 'Unterwegs', en: 'Trains, directions, a night away',
    sectors: ['Transport & Mobility', 'Travel & Transport', 'Travel', 'Directions', 'City & Directions', 'Giving Directions', 'Around Town', 'Accommodation', 'Town & travel'] },
  { name: 'Feierabend', en: 'Eating out, sport, seeing friends',
    sectors: ['Free time', 'Social life', 'Hobbies & leisure', 'Leisure', 'Sport & leisure', 'Restaurant & Dining', 'Dining', 'Entertainment & Media', 'Weekend & Events', 'Invitations & Replies'] },
];

/** How many cards a situation's session holds. */
export const SITUATION_SIZE = 20;

/** The session a situation opens: what is due in it, longest wait first, then the
 *  easiest unseen level, commonest word first. A word already known and not due is left
 *  to its schedule. Pure, so the rule is testable without a store. */
export function situationIds(
  words: readonly Word[],
  dueAt: (id: string) => number | 'new' | null,
  order: (a: Word, b: Word) => number,
  levels: readonly CEFR[],
  size = SITUATION_SIZE,
): string[] {
  const due: { id: string; at: number }[] = [];
  const fresh: Word[] = [];
  for (const w of words) {
    const d = dueAt(w.id);
    if (d === 'new') fresh.push(w);
    else if (d !== null) due.push({ id: w.id, at: d });
  }
  due.sort((a, b) => a.at - b.at);
  fresh.sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level) || order(a, b));
  return [...due.map((d) => d.id), ...fresh.map((w) => w.id)].slice(0, size);
}

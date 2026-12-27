// Die Welt heute — the day's world brief, read with Lexi beside you (2026-12-12).
//
// It replaced the news stories and the tutor (VISION, *Die Welt heute*). One
// edition a day from German Wikipedia's *In den Nachrichten*: what happened, in
// the sentences its editors wrote, and the background to it from the articles
// those sentences link. The lead story is the day's topic, with its background
// open; the others keep theirs a tap away.
//
// The order is the lesson, and every step of it is the reader's existing parts:
//
//   words first  — the cards the edition turns on that the learner has never
//                  studied, near their level: pre-teaching, so the text is
//                  guessable before it is read
//   read         — every word tappable: a card, a compound, or a dictionary entry
//                  (WordSheet); a saved card is swashed wherever it recurs
//   background   — the linked articles' leads, each with its English name from
//                  Wikidata, and English Wikipedia's own lead on request, labelled
//                  as what it is: the same subject, not a translation
//   keep         — a saved card is an ordinary bookmark; Üben teaches it next and
//                  names this edition as the reason
//
// Nothing here grades and nothing writes FSRS. Wikipedia's text is credited
// where it is shown, and kept on this device only.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence } from 'motion/react';
import { Bookmark, Check, ChevronDown, ExternalLink, Languages, Loader2 } from 'lucide-react';
import Layer from '../Layer.tsx';
import WordSheet, { type Picked } from '../reader/WordSheet.tsx';
import { renderTokens } from '../reader/Tokens.tsx';
import { DeskAside, glossary, pickInText, useDesk } from '../reader/Desk.tsx';
import WordDetail from '../WordDetail.tsx';
import WordDrill from '../WordDrill.tsx';
import Kicker from '../ui/Kicker.tsx';
import { InkedArticle } from '../Reveal.tsx';
import { coverageOf, type Coverage } from '../../lib/coverage.ts';
import { stateOf } from '../../lib/learnerState.ts';
import { namesIn } from '../../lib/reader/names.ts';
import { sentenceSpanAt, wordCount } from '../../lib/reader/text.ts';
import { isRead, markRead, saveFromArticle } from '../../lib/reader/library.ts';
import { cleanPaste } from '../../lib/matcher.ts';
import { briefSetting, englishLead, latestKept, loadBrief, setBriefSetting } from '../../lib/brief/brief.ts';
import { articleUrl, germanDate, type Brief, type BriefTopic } from '../../lib/brief/parse.ts';
import { wordsOfTheDay } from '../../lib/brief/words.ts';
import { isSaved, studyLevel } from '../../store.ts';
import { useStore } from '../../useStore.ts';
import { fmt, haptic } from '../../lib/ui.ts';
import { WORDS } from '../../data/index.ts';
import type { Word } from '../../types.ts';

const NEWS_PAGE = 'https://de.wikipedia.org/wiki/Wikipedia:Hauptseite';
const LICENCE = 'https://creativecommons.org/licenses/by-sa/4.0/deed.de';

/** One paragraph of German on the page: a story, or an article's lead. Tokens are
 *  addressed `paragraph:token`, as in every reader. */
interface Para { text: string; story: number; topic: BriefTopic | null }

/** "12. Dezember", for the provenance a saved card carries. */
const shortDate = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
};

type State = { brief: Brief; stale: boolean } | 'loading' | 'failed';

export default function BriefLayer({ onClose, back = 'Wörter' }: { onClose: () => void; back?: string }) {
  const v = useStore();
  const [state, setState] = useState<State>('loading');
  const [names, setNames] = useState<ReadonlySet<string>>(new Set());
  /** Backgrounds the learner has flipped from how they start (the lead story's
   *  open, the others closed). Derived rather than reset in an effect. */
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set());
  const [english, setEnglish] = useState<Record<string, string | null | 'loading' | 'failed'>>({});
  const [picked, setPicked] = useState<(Picked & { key: string }) | null>(null);
  const [entry, setEntry] = useState<Word | null>(null);
  const [drill, setDrill] = useState<Word | null>(null);
  const desk = useDesk();
  const textEl = useRef<HTMLDivElement>(null);

  // Opening the brief is the press that lets Lexi fetch it: the first one turns the
  // daily slot on. A learner who turned it off in Settings and opens it from Themen
  // has asked for today's edition, not for the slot back.
  useEffect(() => {
    let live = true;
    loadBrief({ ask: true })
      .then(async (b) => {
        if (!live) return;
        if (b) {
          if (briefSetting() === null) setBriefSetting('on');
          setState({ brief: b, stale: false });
        } else {
          const kept = await latestKept();
          if (live) setState(kept ? { brief: kept, stale: true } : 'failed');
        }
      })
      .catch(async () => {
        const kept = await latestKept();
        if (live) setState(kept ? { brief: kept, stale: true } : 'failed');
      });
    return () => { live = false; };
  }, []);

  const brief = typeof state === 'object' ? state.brief : null;

  // Each article once, under the first story that links it.
  const owned = useMemo(() => {
    const seen = new Set<string>();
    return (brief?.stories ?? []).map((s) => s.topics.filter((t) => !seen.has(t.title) && !!seen.add(t.title)));
  }, [brief]);
  const paras: Para[] = useMemo(() => {
    if (!brief) return [];
    return [
      ...brief.stories.map((s, i) => ({ text: s.text, story: i, topic: null })),
      ...owned.flatMap((ts, i) => ts.map((t) => ({ text: t.extract, story: i, topic: t }))),
    ];
  }, [brief, owned]);
  const paraIndex = useMemo(() => new Map(paras.map((p, i) => [p.topic?.title ?? `story:${p.story}`, i])), [paras]);

  // The lead story's background starts open: it is the day's topic.
  const open = useMemo(() => {
    const lead = new Set((owned[0] ?? []).map((t) => t.title));
    return new Set(owned.flat().map((t) => t.title).filter((t) => lead.has(t) !== flipped.has(t)));
  }, [owned, flipped]);

  useEffect(() => {
    if (!paras.length) return;
    let live = true;
    namesIn(paras.map((p) => p.text), stateOf).then((n) => { if (live) setNames(n); }).catch(() => { /* offline: count them */ });
    return () => { live = false; };
  }, [paras]);

  const covs: Coverage[] = useMemo(
    () => paras.map((p) => coverageOf(p.text, { stateOf, names })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paras, names, v, WORDS.length],
  );
  const all: Coverage | null = useMemo(
    () => (paras.length ? coverageOf(paras.map((p) => p.text).join('\n'), { stateOf, names }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paras, names, v, WORDS.length],
  );
  const pct = all && all.counted ? Math.round((all.known / all.counted) * 100) : 0;
  const lookUp = all ? new Set(all.tokens.filter((t) => t.state === 'absent').map((t) => t.text.toLowerCase())).size : 0;
  const today = useMemo(() => (all ? wordsOfTheDay(all.unlocks, studyLevel()) : []), [all]);

  const readId = brief ? `brief:${brief.date}` : '';
  // Read from the log on every render: marking it read notifies the store.
  const done = !!readId && isRead(readId);

  const fromFor = (p: Para) => (p.topic
    ? { title: `Die Welt heute: ${p.topic.title}`, url: articleUrl(p.topic.title) }
    : { title: `Die Welt heute, ${shortDate(brief!.date)}`, url: NEWS_PAGE });

  const pickEl = (el: HTMLElement) => {
    const pi = Number(el.dataset.p), ti = Number(el.dataset.t);
    const tok = covs[pi]?.tokens[ti];
    if (!tok) return;
    const text = cleanPaste(paras[pi].text);
    const o = Number(el.dataset.o);
    const span = sentenceSpanAt(text, o);
    setPicked({ key: `${pi}:${ti}`, surface: tok.text, word: tok.word, compound: tok.state === 'compound', sentence: span.text, at: o - span.start, paragraph: text });
  };
  const onWord = (e: MouseEvent<HTMLElement>) => {
    const el = (e.target as HTMLElement).closest('[data-t]') as HTMLElement | null;
    if (el) pickEl(el);
  };
  const onKeys = (e: KeyboardEvent<HTMLElement>) => {
    const el = (e.target as HTMLElement).closest('[data-t]') as HTMLElement | null;
    if (!el) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickEl(el); return; }
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const els = [...(e.currentTarget.querySelectorAll('[data-t]') as NodeListOf<HTMLElement>)];
    const next = els[els.indexOf(el) + (e.key === 'ArrowRight' ? 1 : -1)];
    if (next) { el.tabIndex = -1; next.tabIndex = 0; next.focus(); }
  };
  // The desk's glossary lists only what is on screen: a closed background's words
  // are not in the text beside it.
  const visibleCovs = useMemo(
    () => covs.map((c, i) => (paras[i].topic && !open.has(paras[i].topic!.title) ? undefined : c)),
    [covs, paras, open],
  );
  const gloss = useMemo(() => (desk ? glossary(visibleCovs) : []), [desk, visibleCovs]);
  const pickedPara = picked ? paras[Number(picked.key.split(':')[0])] : null;
  const sheet = picked && pickedPara && (
    <WordSheet key={picked.key} picked={picked} article={fromFor(pickedPara)}
      onPractise={setDrill} onEntry={setEntry} onClose={() => setPicked(null)} />
  );

  const toggle = (title: string) => setFlipped((f) => {
    const n = new Set(f);
    if (n.has(title)) n.delete(title); else n.add(title);
    return n;
  });
  const askEnglish = async (t: BriefTopic) => {
    if (!brief) return;
    setEnglish((e) => ({ ...e, [t.title]: 'loading' }));
    try {
      const lead = await englishLead(brief, t.title);
      setEnglish((e) => ({ ...e, [t.title]: lead }));
    } catch {
      setEnglish((e) => ({ ...e, [t.title]: 'failed' }));
    }
  };
  const visibleWords = () => paras.filter((p) => !p.topic || open.has(p.topic.title)).reduce((n, p) => n + wordCount(p.text), 0);

  return (
    <>
      <Layer side="right" label="Die Welt heute" back={back} onClose={onClose} wide={desk}>
        <div className={desk ? 'desk' : undefined}>
          <article className="pb-6 min-w-0">
            {/* The masthead. A paper's, ruled off with a double line. */}
            <header className="border-b-4 border-double border-txt/70 pb-3">
              <Kicker className="block">World brief</Kicker>
              <h2 lang="de" translate="no" className="display text-4xl sm:text-5xl leading-none mt-1">Die Welt heute</h2>
              <p lang="de" translate="no" className="mt-2 text-sm font-semibold">
                {brief ? germanDate(brief.date) : ' '}
              </p>
            </header>
            <p className="mt-3 text-sm text-dim max-w-[60ch]">
              The day’s news as German Wikipedia’s editors wrote it, with the background to it.
              Tap any word to look it up or save it.
            </p>
            {typeof state === 'object' && state.stale && (
              <p className="mt-2 text-xs text-dim">Wikipedia can’t be reached, so this is the last edition on this device.</p>
            )}

            {state === 'loading' && (
              <p className="mt-6 flex items-center gap-2 text-sm text-dim"><Loader2 size={14} className="animate-spin" /> Fetching today’s brief from Wikipedia…</p>
            )}
            {state === 'failed' && (
              <p className="mt-6 text-sm text-dim">
                Couldn’t reach Wikipedia. You may be offline; the brief comes back when you are online.
              </p>
            )}

            {all && all.counted > 0 && (
              <div className="mt-5 border-y border-line py-3">
                <p className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-mono text-2xl font-bold tabular-nums">{pct}%</span>
                  <span className="text-sm">of today’s words you know in Lexi</span>
                </p>
                <p className="mt-0.5 text-2xs text-dim">
                  {fmt(all.known)} of {fmt(all.counted)}
                  {all.learning > 0 && <> · {all.learning} still learning</>}
                  {all.fresh > 0 && <> · <span className="text-accent">{all.fresh} Lexi can teach you</span></>}
                  {lookUp > 0 && <> · {lookUp} to look up</>}
                  {all.excluded.entity > 0 && <> · names not counted</>}
                </p>
              </div>
            )}

            {/* Words first. */}
            {today.length > 0 && (
              <section aria-labelledby="brief-words" className="mt-6">
                <h3 id="brief-words" lang="de" translate="no" className="text-base font-bold">Die Wörter von heute</h3>
                <p className="text-xs text-dim mt-0.5">The words today’s news turns on. Save them and Üben teaches them next, with this brief as the reason.</p>
                <ul className="mt-3 flex flex-col divide-y divide-line border-y border-line">
                  {today.map((u) => {
                    const on = isSaved(u.word.id);
                    const at = paras.findIndex((_, i) => covs[i]?.tokens.some((t) => t.word?.id === u.word.id));
                    const p = paras[Math.max(0, at)];
                    return (
                      <li key={u.word.id} className="flex items-center gap-3 py-2">
                        <span className="flex-1 min-w-0">
                          <span lang="de" translate="no" className="font-semibold">
                            <InkedArticle term={u.word.term} gender={u.word.gender} />
                          </span>
                          <span className="text-sm text-dim"> · {u.word.en}</span>
                          <span className="ml-1.5 font-mono text-2xs text-dim">{u.word.level}{u.occurrences > 1 ? ` · ×${u.occurrences}` : ''}</span>
                        </span>
                        <button onClick={() => { if (!on && p) { saveFromArticle(u.word.id, fromFor(p), ''); haptic('grade'); } }}
                          aria-pressed={on} aria-label={on ? `${u.word.term}: saved` : `Save ${u.word.term}`}
                          className={`tap-44 inline-flex items-center gap-1.5 rounded-full px-3 h-9 text-sm font-semibold transition active:scale-95
                            ${on ? 'bg-key text-key-ink' : 'glass text-accent'}`}>
                          {on ? <Check size={13} /> : <Bookmark size={13} />} {on ? 'Saved' : 'Save'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {brief && (
              // A delegation target, as in every reader: the word spans are the
              // interactive elements (role="button", roving tabindex).
              // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
              <div ref={textEl} role="group" aria-label="Today’s news" onClick={onWord} onKeyDown={onKeys} className="mt-8 flex flex-col gap-8">
                {brief.stories.map((_story, si) => {
                  const pi = paraIndex.get(`story:${si}`)!;
                  return (
                    <section key={si} aria-labelledby={`brief-s${si}`}>
                      <p id={`brief-s${si}`} className="flex items-baseline gap-2 text-2xs font-semibold uppercase tracking-widest">
                        <span className="font-mono text-accent">{si + 1}</span>
                        {si === 0 ? <span className="text-accent">Das Thema des Tages</span> : <span className="text-dim">Meldung</span>}
                      </p>
                      <p lang="de" translate="no" className={`mt-1.5 leading-[1.7] ${si === 0 ? 'headword text-2xl font-bold' : 'text-lg'}`}>
                        {renderTokens(covs[pi], pi, picked?.key, isSaved)}
                      </p>

                      {owned[si].length > 0 && (
                        <div className="mt-3">
                          <p className="text-2xs font-semibold uppercase tracking-widest text-dim" lang="de" translate="no">Hintergrund</p>
                          <ul className="mt-1.5 flex flex-wrap gap-1.5">
                            {owned[si].map((t) => {
                              const on = open.has(t.title);
                              return (
                                <li key={t.title} className="max-w-full">
                                  {/* Inline text, not a flex row: a long name wraps onto a second
                                      line like a sentence and is never cut, since names are what a
                                      reader of the news has to learn. */}
                                  <button onClick={(e) => { e.stopPropagation(); toggle(t.title); }} aria-expanded={on}
                                    className={`tap-44 inline-block max-w-full min-h-9 rounded-2xl px-3 py-1.5 text-left text-sm leading-snug transition active:scale-95
                                      ${on ? 'bg-panel2 border border-accent' : 'glass'}`}>
                                    <span lang="de" translate="no" className="font-semibold">{t.title}</span>
                                    {t.en && t.en.label.toLowerCase() !== t.title.toLowerCase() && <span className="text-dim text-xs"> · {t.en.label}</span>}
                                    <ChevronDown size={13} className={`inline-block ml-1 align-[-2px] text-dim transition-transform ${on ? 'rotate-180' : ''}`} />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                          {owned[si].filter((t) => open.has(t.title)).map((t) => {
                            const ti = paraIndex.get(t.title)!;
                            const en = english[t.title];
                            return (
                              <div key={t.title} className="mt-4 border-l-2 border-accent/40 pl-4">
                                <h4 className="flex flex-wrap items-baseline gap-x-2">
                                  <span lang="de" translate="no" className="headword text-lg font-bold">{t.title}</span>
                                  {t.en && <span className="text-sm text-dim">{t.en.label}</span>}
                                </h4>
                                {t.description && <p lang="de" translate="no" className="text-xs text-dim mt-0.5">{t.description}</p>}
                                <p lang="de" translate="no" className="mt-2 text-lg leading-[1.75]">{renderTokens(covs[ti], ti, picked?.key, isSaved)}</p>
                                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                                  {t.en?.title && en === undefined && (
                                    <button onClick={(e) => { e.stopPropagation(); void askEnglish(t); }}
                                      className="tap-44 inline-flex items-center gap-1 rounded-full glass px-3 h-9 font-semibold">
                                      <Languages size={13} className="text-accent" /> In English
                                    </button>
                                  )}
                                  {en === 'loading' && <span className="inline-flex items-center gap-1 text-dim h-9"><Loader2 size={12} className="animate-spin" /> English Wikipedia…</span>}
                                  {en === 'failed' && <span className="text-dim">Couldn’t reach English Wikipedia.</span>}
                                  <a href={articleUrl(t.title)} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 text-dim underline decoration-dotted hover:text-accent">
                                    Wikipedia: {t.title} <ExternalLink size={10} />
                                  </a>
                                </div>
                                {typeof en === 'string' && en !== 'loading' && en !== 'failed' && (
                                  <div lang="en" className="mt-3 rounded-md bg-panel2 px-3 py-2.5">
                                    <p className="text-sm leading-relaxed">{en}</p>
                                    <p className="mt-1.5 text-2xs text-dim">
                                      English Wikipedia’s own article,{' '}
                                      <a href={articleUrl(t.en!.title!, 'en')} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted hover:text-accent">{t.en!.title}</a>
                                      , on the same subject. Written separately, so it is not a translation: read it to check you followed.
                                    </p>
                                  </div>
                                )}
                                {en === null && <p className="mt-2 text-2xs text-dim">English Wikipedia has no summary for this one.</p>}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}

            {sheet && !desk && (
              <div className="sticky z-10 mt-4" style={{ bottom: '0.5rem' }}>{sheet}</div>
            )}

            {brief && (
              <>
                <div className="mt-10 flex items-center gap-3">
                  <button disabled={done}
                    onClick={() => {
                      markRead({ id: readId, title: `Die Welt heute, ${shortDate(brief.date)}`, source: 'wikipedia', url: NEWS_PAGE, words: visibleWords() });
                      haptic('grade');
                    }}
                    className="tap-44 inline-flex items-center gap-2 rounded-full glass px-4 h-11 text-sm font-semibold active:scale-95 transition disabled:opacity-70">
                    {done ? <><Check size={14} className="text-green" /> Read today’s brief</> : <>Done reading</>}
                  </button>
                </div>
                <p className="mt-6 text-2xs text-dim leading-relaxed max-w-[70ch]">
                  Text from <a href={NEWS_PAGE} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted hover:text-accent"><span lang="de" translate="no">Wikipedia, die freie Enzyklopädie</span></a>
                  {' '}(<i lang="de" translate="no">In den Nachrichten</i> and the articles linked above, by their authors), under{' '}
                  <a href={LICENCE} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted hover:text-accent">CC BY-SA 4.0</a>;
                  English names from Wikidata (CC0); an English opening, when you ask for one, from English Wikipedia under the
                  same licence. Lexi removes the formatting and cuts a long opening at a sentence; each topic links to its whole
                  article. Your browser loads it from Wikipedia; Lexi keeps the last fourteen editions on this device and nowhere else.
                </p>
              </>
            )}
          </article>
          {desk && brief && (
            <DeskAside sheet={sheet} sheetKey={picked?.key} rows={gloss} current={picked?.word?.id}
              onPick={(r) => pickInText(textEl.current, r, pickEl)} />
          )}
        </div>
      </Layer>
      <AnimatePresence>
        {entry && <WordDetail key="entry" word={entry} onClose={() => setEntry(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {drill && <WordDrill key="drill" word={drill} onClose={() => setDrill(null)} />}
      </AnimatePresence>
    </>
  );
}

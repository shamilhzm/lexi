# Lexi in the app stores — the plan, the listing, and what the owner has to do

*Written 2026-09-26 from the panel review (09 · app stores, rounds 1–3). A **plan**, not
a shipped state: nothing here has been submitted. Every number was measured in this
session. Where a number is an estimate, it says so.*

## Contents

- [The decision, and the order](#the-decision-and-the-order)
- [What is in the repo now](#what-is-in-the-repo-now)
- [macOS: the desktop app](#macos-the-desktop-app-2026-12-12)
- [What a store copy leaves out, and when it comes back](#what-a-store-copy-leaves-out-and-when-it-comes-back)
- [The listing](#the-listing)
- [Privacy labels (store copies)](#privacy-labels-store-copies)
- [Android — the TWA, step by step (owner)](#android--the-twa-step-by-step-owner)
- [iOS — conditions before starting (owner + engineering)](#ios--conditions-before-starting-owner--engineering)
- [Costs and time](#costs-and-time)
- [Refused, from this seat](#refused-from-this-seat)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

---

## The decision, and the order

**Web first. The stores come second, and Android comes before iOS.**

1. **Before any store:** settle the domain and the name. IndexedDB belongs to an
   origin, and so do a TWA's `assetlinks.json`, the privacy-policy URL and the
   support URL. Packaging `lexi-eosin.vercel.app` and moving later would strand every
   learner's progress. The data-loss fixes and the legal page are already merged.
2. **Google Play, as a Trusted Web Activity** (Bubblewrap). A TWA *is* the website:
   same deploy, same origin, same Chrome storage. A learner who used Lexi in Chrome
   keeps their words, and every Vercel deploy updates the app. Estimate: about a
   day of work, plus Play's 14-day closed test (below).
3. **iOS, as a Capacitor app with the bundle inside it.** Do this only when the
   conditions under *iOS* are met. A shell that loads the website instead of
   bundling it is the classic Guideline 4.2 rejection ("a repackaged website"). The
   bundled data is the strongest answer to 4.2: every word and every dictionary
   entry works in airplane mode.

**Why bother at all.** Reach is not the reason; the reasons are the two things the
web cannot do for a local-first app. Storage in an app container is not subject to
Safari's eviction of script-writable storage. And a native local notification fires
with the app closed and needs no server, which dissolves the collision BACKLOG
describes between reminders and "no backend".

---

## What is in the repo now

| Piece | Where | Checked by |
|---|---|---|
| One mark. Every PNG is rendered from `public/icon.svg` by `npm run icons`: full-bleed opaque apple-touch-icon (180), `any` 192/512, maskable 192/512, and an opaque 1024 App Store icon | `scripts/icons/`, `public/icon-*.png`, `public/icons/` | `scripts/icons/raster.test.ts`: pixels match a fresh render; maskable mark inside the 80% safe zone; 1024 has no alpha |
| A complete manifest: `id` pinned to the identity existing installs already have, `purpose` on every icon, three labelled narrow screenshots (720×1298), and a **Start a walk** shortcut to `/?walk` | `public/manifest.webmanifest`, `public/screenshots/` | `scripts/icons/manifest.test.ts` |
| A store-build switch: `VITE_STORE_BUILD=1 npm run build` uses relative asset URLs for a native shell and turns off what store copies may not carry yet. A Play TWA is recognised at runtime by its `android-app://` referrer | `vite.config.ts`, `src/lib/platform.ts` | `src/lib/platform.test.ts` |
| Listing text for both stores | `store/listing.json` | `store/listing.test.ts`: limits, keywords, banned names, no news/stories/tutor, no "offline" on Play, every number ≤ the corpus |

**Measured today.** The corpus in this tree teaches **10,078** words (`cards.json`
without the `kind: 'grammar'` rows) and answers **93,046** dictionary entries (232
shards). A store build is **40.4 MB** on disk (`du`, vocab.json excluded as the
normal build excludes it), of which the dictionary shards are 29 MB. Its
`index.html` references `./assets/…`, as a native shell needs.

**Screenshots in the manifest are for Chrome's install sheet, not for the stores.**
They were cropped from the panel's iPhone 17 Pro simulator shots (dev build, seeded
learners, 2026-09-25), with Safari's chrome removed. Recapture them when the surfaces
change.

---

## macOS: the desktop app *(2026-12-12)*

**Built and running on the owner's Mac; not notarised, not in any store.** The web build,
wrapped and never forked: `mac/Sources` is a Swift shell around a `WKWebView` that serves
`dist/` from `lexi://app`, so the page is the same page and the store is the same store
(`lib/shell.ts` is the bridge). Build and install it with:

```bash
npm run mac
```

It builds the web for `/`, compiles the shell and both widgets, signs them, installs the
app in `/Applications`, registers the widgets and opens it. `npm run mac:build` builds
without installing; `--skip-web` reuses a `dist/` built for `/`; `--widget-preview` renders
the widgets' faces to PNGs in `build/mac/widget-preview`. The app is 83 MB, signed ad hoc for this Mac, bundle id `app.lexi.desktop`, and runs
on macOS 13.3 or later (the widgets need 14).

**What the desktop gives a local-first app**, each a door into the same app:

| | What | Where |
|---|---|---|
| Storage nothing evicts | The app's own web storage, plus a backup file every 15 minutes and on quit, in `~/Library/Application Support/Lexi/Backups` (two days of every copy, the newest a day for ninety days, the newest a month after that). An empty store offers the newest one back. | `Backups.swift` |
| The OS's own surfaces | *Look Up in Lexi* and *Scan Text with Lexi* in every app's Services menu; ⌃⌥L from anywhere; text files dropped on the window or the Dock; every card in Spotlight, choosing one opens the word. | `AppDelegate.swift`, `HotKey.swift`, `Spotlight.swift` |
| Two widgets | *Wort der Stunde*, a word an hour from the ones not yet met, saved words first; *der, die, das?*, an article to pick. | `mac/Widget` |
| The learner's reminder, with Lexi closed | The time set on the reminder card, as a silent notification, a week ahead at most, skipped once the day's reviews are done. | `Reminders.swift` |
| The wide screen | At 1280 px and wider, a story or chapter reads beside the word you picked and the words new to you in it; the word map shows the picked word's full entry beside the map. The web gets the same at that width. | `components/reader/Desk.tsx`, `views/Wortkarte.tsx` |

**The board's rulings** (Head of Trust and School for the store, the commitment-3
governor for the reminder, the Lexicographer for Spotlight):
- **The quiz widget does not grade.** Whether a door's answer may write FSRS is one of the
  five open Türsteher decisions (BACKLOG). The widget cannot reach the page's store, and
  VISION allows no second one, so it asks, shows the answer, and opens the word in Lexi.
- **The reminder is the learner's own and stops by itself.** VISION lets a wrapper add "a
  notification that fires with no server". It fires only at the time the learner chose,
  only after they allowed it on the reminder card, with no sound (a reminder is not a word somebody pressed), and no
  more than a week past the last time Lexi was opened. Push from a server stays undecided.
- **Spotlight holds cards, never dictionary entries, and nothing about the learner.** An
  entry is an unverified gloss and must not look like a card (DICTIONARY.md). What is
  saved, due or known stays in the app.

**Reserved, and held:** a Developer ID and notarisation (the US$99 programme above) before
anyone but the owner installs it; and the Mac App Store, which would need the app
sandboxed. The web build it wraps went live as `3a20f51` on 2026-12-12.

## What a store copy leaves out, and when it comes back

`lib/platform.ts` decides this: `briefAvailable()` at the brief's three doors (the
feed's slot, the Themen row and the Settings card) and `supportLinkShown()` at
Profile's support link. The web app and the Mac app lose nothing, and nothing touches a
learner's stored choices.

| Off in store copies | Why | Comes back when |
|---|---|---|
| **Die Welt heute**, the daily world brief *(2026-12-12)* | Not a permission question: its text is Wikipedia's under CC BY-SA, which is the permission 5.2.2 asks for. A rating question: it carries the day's news, wars and deaths included, and the 4+ / Everyone estimate below assumed a store copy carries no news | The owner answers the App Store and IARC questionnaires with the brief in (expect a rating above 4+, and re-read Play's news declaration), then changes `briefAvailable()` |
| ~~**Stories**~~ and ~~**the tutor**~~ | *Removed from every copy on 2026-12-12* (VISION, *Die Welt heute*). Stories were out of store copies for 5.2.2, publishers' text without written permission, and the tutor with them | — |
| **"Support Lexi's development"** | A heart asking for support reads as a donation ask outside in-app purchase (3.1.1) | A non-store copy only, or a US-storefront-only build if external links are wanted |

In a bundled build, `VITE_STORE_BUILD` is a literal, so no launch-time signal can turn
the brief on. Its *code* still ships in that bundle, unreachable, because the checks
are function calls the minifier does not inline (LESSONS, 2026-09-26).

---

## The listing

The text lives in `store/listing.json`; the test there holds it to the limits.

- **Name** (26/30): `Lexi Deutsch: German Words`. The bare name "Lexi" is taken in
  this category: a search of apps.apple.com on 2026-09-25 found two vocabulary apps
  already called Lexi. *Lexi Deutsch* is the marketing panelist's naming system, with
  *Lexi Español* later. **Owner decision**: if the name changes, change it here.
- **Subtitle** (30/30): `Learn German vocabulary, A1–C2`.
- **Keywords.** en-US and en-GB each get their own 100-character field. Neither
  repeats a word from the name or subtitle, since Apple already indexes those.
  - *der, die, das* are what learners type.
  - *wortschatz, vokabeln, artikel, wörterbuch* catch the German-language searches.
  - *srs, spaced, repetition, flashcards* catch the method.
  - **Never** a competitor or an exam brand. *Goethe* and *telc* would breach 2.3.7
    and promise what VISION §10 refuses to answer.
- **Categories.** App Store: Education, with Reference secondary (the dictionary is
  real, and that shelf is less crowded). Play: Education.
- **Locales first:** en-US and en-GB, then en-AU and en-CA as further keyword fields.
  No de-DE listing: German-locale users are not the audience.
- **Age rating** (estimate): 4+ / IARC Everyone, because store copies carry no news
  (the brief is off in them, `briefAvailable`) and no AI-written text. Turning the
  brief on in a store copy changes the answer. **Answer the questionnaires; don't copy
  this.**

### Screenshot storyboard — six frames

Shoot on the **iPhone 17 Pro Max simulator** (Apple requires 6.9": 1320×2868 or
1290×2796), in standalone mode, never in Safari. Use seeded learners on the dev server
(`?seed=b1`). Play takes the same frames at 9:16, plus a 1024×500 feature graphic
built from the Fortschritt sky.

1. **Feed word**, a B1 noun in its gender colour: *"One German word at a time."*
2. **Üben, answer side**, with the FSRS intervals on the grade buttons: *"Save it.
   Lexi brings it back before you forget."* Shoot this after the round-3 card
   rebuild.
3. **A gender or plural drill**: *"der, die, das — drilled, not guessed."*
4. **Search, two layers** ("Lexi teaches" above "From the dictionary"):
   *"10,000 words to learn. 90,000 to look up."*
5. **Fortschritt sky**: *"See every word you know."*
6. **The welcome slot**: *"No account. No ads. Your progress stays on your phone."*

No story frames, because store copies carry none. No publisher mastheads anywhere.

---

## Privacy labels (store copies)

- **Expected: "Data Not Collected"** on the App Store, and "no data collected or
  shared" on Play. A store copy sends nothing a learner writes anywhere; there is no
  tutor in any copy since 2026-12-12. With the brief on, a copy would also fetch the
  day's news from Wikimedia, which sees an IP address and nothing about the learner. Two things to confirm at submission:
  - *Sag es* speech recognition: in a browser it runs on Apple's or Google's
    servers, and it is disclosed in the app before the mic opens.
  - Tatoeba recordings, fetched on first play: these expose an IP address to
    Tatoeba, not to the developer.
- **Privacy-policy URL:** `<origin>/legal.html`, the static page that loads without
  JavaScript (from the legal panelist). It goes in `store/listing.json` once the
  origin is final.
- ~~If the tutor ever ships in a store copy~~: moot since 2026-12-12, when the tutor
  went from every copy.

---

## Android — the TWA, step by step (owner)

1. Play Console **personal account**: US$25 once, plus identity verification.
2. `npx @bubblewrap/cli init --manifest https://<final-origin>/manifest.webmanifest`,
   run on the owner's machine; nothing is added to this repo's dependencies. Choose
   the package id once; it can never change.
3. Let **Play App Signing** hold the key. Put its SHA-256 fingerprint in
   `public/.well-known/assetlinks.json` and deploy. Without it, the TWA shows a
   browser bar and fails review.
4. **Closed test: at least 12 testers, opted in for 14 continuous days.** Personal
   accounts created after 13 Nov 2023 need this before production access, so start
   the clock the day the first build exists.
5. **Forms:**
   - Data safety (above).
   - Content rating.
   - Target audience 13+, not Families.
   - News declaration: **no**, because the TWA shows no news (the brief is off in a
     store copy, `briefAvailable`). Re-read it if the brief is turned on.
6. Afterwards, optionally add `related_applications` to the manifest, keeping
   `prefer_related_applications: false` so the web install prompt still shows.

---

## iOS — conditions before starting (owner + engineering)

1. **The origin is final.** A Capacitor app runs on its own origin
   (`capacitor://localhost`), so existing learners need an **export → import**
   handoff. Backup already exists; the first-launch screen needs to offer it.
2. *Moot since 2026-11-26: the HD voice went with every voice (VISION, refusal* A closed
   voice*).* **Vendor the HD voice.** `lib/tts.ts` imported a module from jsDelivr at runtime.
   Interpreted code consistent with the app's purpose is allowed, but a downloaded
   module is exactly what review questions, and it breaks "works offline". Bundle
   it, or hide HD voice in store builds.
3. *Moot since 2026-11-26: Sag es and the recogniser went too.* **Speech in WKWebView is
   unverified.** *Sag es* already detects capability; confirm
   it degrades cleanly, or move to on-device `SFSpeechRecognizer` through a plugin.
4. **Service workers do not run under `capacitor://`.** This is harmless: the bundle
   is the cache.
5. **iPhone only at launch.** Reviewers still open iPhone apps on iPads, so drive the
   layout there first.
6. **Legal:**
   - A custom EULA that carves out the MIT code and the CC BY-SA data, from the
     legal panelist.
   - Declare **non-trader** under the EU DSA while Lexi is free, so no address is
     published.
   - An individual account lists the owner's legal name as the seller.
7. **Background audio:** declare `UIBackgroundModes: audio` **only** in the build
   that ships walk mode's locked-screen playback. Declaring it unused is a 2.5.4
   rejection.

Build: `VITE_STORE_BUILD=1 npm run build`, then `npx cap sync ios`. The Capacitor
packages are not dependencies of this repo yet; adding them is the first commit of
the iOS project.

---

## Costs and time

| | Cost | Time |
|---|---|---|
| Apple Developer Program | US$99 a year, individual; fee waivers are for organisations | Review usually takes a day or two. Expect one rejection round on a first web-technology app (estimate) |
| Google Play | US$25 once | 14-day closed test, then review. New accounts wait longer (days) |
| Upkeep | — | About 2–4 hours a month (estimate): Play's target-API bump each August, Apple's minimum SDK each spring. Corpus updates reach the TWA on deploy but need a new iOS binary |

## Refused, from this seat

- A remote-URL wrapper for iOS.
- Review gating, or any "rate us" prompt other than `SKStoreReviewController`. Call
  it after a completed session, never after a miss.
- An analytics SDK "for ASO". The store consoles already report impressions and
  conversion.
- Streak-threat notifications.
- Competitor names in keywords.
- Screenshots of features a store copy does not carry.

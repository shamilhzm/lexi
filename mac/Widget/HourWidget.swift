// *Wort der Stunde*: a German word an hour, on the desktop (docs/STORES.md, *macOS*).
//
// The feed's promise, one word at a time: meaning present, nothing hidden, nothing
// graded (VISION, *The feed must never grade*). The words are ones the learner has
// not met, in the order the feed would give them, saved words first
// (src/lib/widget.ts). A tap opens the word's entry in Lexi, where saving it and
// practising it happen through the same store as everywhere else.
import SwiftUI
import WidgetKit

struct HourEntry: TimelineEntry {
    let date: Date
    let word: DeckWord?
    let next: [(Date, DeckWord)]
    let due: Int

    init(date: Date, word: DeckWord?, next: [(Date, DeckWord)] = [], due: Int = 0) {
        self.date = date
        self.word = word
        self.next = next
        self.due = due
    }

    init(deck: Deck, at date: Date) {
        self.init(date: date, word: deck.word(at: date), next: deck.next(after: date, count: 3), due: deck.due(at: date))
    }

    static let sample = HourEntry(date: Date(), word: Deck.sampleWord)
}

struct HourProvider: TimelineProvider {
    func placeholder(in context: Context) -> HourEntry { .sample }

    func getSnapshot(in context: Context, completion: @escaping (HourEntry) -> Void) {
        completion(Deck.load().map { HourEntry(deck: $0, at: Date()) } ?? .sample)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<HourEntry>) -> Void) {
        let now = Date()
        guard let deck = Deck.load() else {
            // Nothing written yet: say how to fill it, and look again in an hour.
            completion(Timeline(entries: [HourEntry(date: now, word: nil)], policy: .after(now.addingTimeInterval(3600))))
            return
        }
        // One entry an hour, at the hour, as far as the deck goes. The app rewrites the
        // deck as the learner works, which redraws this sooner.
        var entries = [HourEntry(deck: deck, at: now)]
        for hour in deck.hours where hour.date > now {
            entries.append(HourEntry(deck: deck, at: hour.date))
        }
        let end = (entries.last?.date ?? now).addingTimeInterval(3600)
        completion(Timeline(entries: entries, policy: .after(end)))
    }
}

struct HourWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "app.lexi.hour", provider: HourProvider()) { entry in
            HourView(entry: entry)
        }
        .configurationDisplayName("Wort der Stunde")
        .description("A German word every hour, from the ones you haven’t met yet. Saved words come first.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}

struct HourView: View {
    let entry: HourEntry
    @Environment(\.widgetFamily) private var family
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        let ink = Ink.of(scheme)
        Group {
            if let word = entry.word {
                switch family {
                case .systemSmall: HourFace(word: word, ink: ink, compact: true)
                case .systemLarge: HourLarge(entry: entry, word: word, ink: ink)
                default: HourMedium(entry: entry, word: word, ink: ink)
                }
            } else {
                EmptyDeck(ink: ink, text: "Open Lexi once, and a German word arrives here every hour.")
            }
        }
        .containerBackground(for: .widget) { ink.paper }
        .widgetURL(entry.word.map { LexiLink.word($0.id) } ?? LexiLink.home)
    }
}

/// The word itself: kicker, article, headword, plural, meaning.
struct HourFace: View {
    let word: DeckWord
    let ink: Ink
    var compact = false

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 6) {
                Kicker(text: "Wort der Stunde", ink: ink)
                Spacer(minLength: 4)
                if word.saved { Image(systemName: "bookmark.fill").font(.system(size: 9)).foregroundStyle(ink.accent) }
                Text(word.level).font(Heft.mono(9, bold: true)).foregroundStyle(ink.dim)
            }
            Spacer(minLength: 6)
            if let article = word.article {
                Swash(article: article, size: compact ? 14 : 15, ink: ink)
                    .padding(.bottom, 3)
            }
            Text(word.de)
                .font(Heft.display(compact ? 28 : 32, .heavy))
                .foregroundStyle(ink.txt)
                .lineLimit(1)
                .minimumScaleFactor(0.4)
            if let plural = word.plural {
                Text(plural).font(Heft.mono(10.5)).foregroundStyle(ink.dim).lineLimit(1).minimumScaleFactor(0.7)
                    .padding(.top, 1)
            }
            Spacer(minLength: 6)
            Text(word.en)
                .font(.system(size: compact ? 13 : 14, weight: .medium))
                .foregroundStyle(ink.txt)
                .lineLimit(compact ? 2 : 3)
                .minimumScaleFactor(0.8)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }
}

/// The word, and beside it the sentence it lives in and the way into Üben.
struct HourMedium: View {
    let entry: HourEntry
    let word: DeckWord
    let ink: Ink

    var body: some View {
        HStack(alignment: .top, spacing: 14) {
            HourFace(word: word, ink: ink)
                .frame(maxWidth: .infinity)
            Rectangle().fill(ink.line).frame(width: 1)
            VStack(alignment: .leading, spacing: 4) {
                if let ex = word.ex {
                    Text(ex.de)
                        .font(.system(size: 13, weight: .regular))
                        .foregroundStyle(ink.txt)
                        .lineLimit(4)
                        .minimumScaleFactor(0.85)
                    Text(ex.en)
                        .font(.system(size: 11))
                        .foregroundStyle(ink.dim)
                        .lineLimit(3)
                        .minimumScaleFactor(0.85)
                }
                Spacer(minLength: 6)
                UebenDoor(due: entry.due, ink: ink)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        }
    }
}

/// The medium face, and the next three hours below it.
struct HourLarge: View {
    let entry: HourEntry
    let word: DeckWord
    let ink: Ink

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HourMedium(entry: entry, word: word, ink: ink)
                .frame(maxHeight: .infinity)
            if !entry.next.isEmpty {
                VStack(alignment: .leading, spacing: 0) {
                    Kicker(text: "Next", ink: ink).padding(.bottom, 4)
                    ForEach(Array(entry.next.enumerated()), id: \.offset) { _, item in
                        Rectangle().fill(ink.line).frame(height: 1)
                        Door(url: LexiLink.word(item.1.id)) {
                            NextRow(time: item.0, word: item.1, ink: ink)
                        }
                    }
                }
            }
        }
    }
}

struct NextRow: View {
    let time: Date
    let word: DeckWord
    let ink: Ink

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            // The hour as a German says it, as the feed's Jetzt does: *15 Uhr*.
            Text("\(Calendar.current.component(.hour, from: time)) Uhr")
                .font(Heft.mono(10))
                .foregroundStyle(ink.dim)
                .lineLimit(1)
                .frame(width: 44, alignment: .leading)
            Group {
                if let article = word.article {
                    Text(article).foregroundStyle(ink.gender(article)) + Text(" ") + Text(word.de).foregroundStyle(ink.txt)
                } else {
                    Text(word.de).foregroundStyle(ink.txt)
                }
            }
            .font(Heft.display(14, .bold))
            .lineLimit(1)
            Spacer(minLength: 6)
            Text(word.en)
                .font(.system(size: 11))
                .foregroundStyle(ink.dim)
                .lineLimit(1)
        }
        .padding(.vertical, 6)
    }
}

/// The highlighter is for the one primary thing: here, the way into the day's session.
struct UebenDoor: View {
    let due: Int
    let ink: Ink

    var body: some View {
        Door(url: LexiLink.session) {
            HStack(spacing: 6) {
                Image(systemName: "graduationcap.fill").font(.system(size: 10, weight: .bold))
                Text("Üben").font(Heft.display(13, .bold))
                if due > 0 {
                    Text(due > 99 ? "99+ due" : "\(due) due").font(Heft.mono(10))
                }
            }
            .foregroundStyle(ink.keyInk)
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
            .background(Capsule().fill(ink.key))
        }
    }
}

struct EmptyDeck: View {
    let ink: Ink
    let text: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Kicker(text: "Lexi", ink: ink)
            Spacer(minLength: 0)
            Text(text)
                .font(.system(size: 13, weight: .medium))
                .foregroundStyle(ink.txt)
                .minimumScaleFactor(0.8)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }
}

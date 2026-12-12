// *der, die, das?* on the desktop (docs/STORES.md, *macOS*).
//
// **It asks, and Üben keeps the score.** Whether a widget's answer may write FSRS is
// an open decision of the owner's (BACKLOG, the gate's *answers grade FSRS*), so
// nothing here reaches the learner's store. The nouns are chosen so an answer cannot
// mislead the scheduler either (src/lib/widget.ts): unseen nouns, as a guess before
// the lesson, and met nouns whose gender drill is not due within three days.
//
// The one thing kept is the quiz's place: which noun is up and which article was
// pressed, in the widget's own sandbox.
import AppIntents
import SwiftUI
import WidgetKit

/// The quiz's place, in the widget's own defaults.
enum QuizState {
    private static var store: UserDefaults { .standard }
    private static let wordKey = "quiz.word"
    private static let chosenKey = "quiz.chosen"
    private static let indexKey = "quiz.index"

    /// The noun that is up, the article pressed for it (if any), and where it sits.
    /// The app rewrites the deck as the learner works; the noun that is up stays up
    /// while the deck still has it.
    static func current(in deck: Deck) -> (word: DeckWord, chosen: String?, index: Int)? {
        guard !deck.quiz.isEmpty else { return nil }
        var index = store.integer(forKey: indexKey)
        let pinned = store.string(forKey: wordKey)
        if let pinned, let at = deck.quiz.firstIndex(where: { $0.id == pinned }) { index = at }
        index = ((index % deck.quiz.count) + deck.quiz.count) % deck.quiz.count
        let word = deck.quiz[index]
        return (word, pinned == word.id ? store.string(forKey: chosenKey) : nil, index)
    }

    static func choose(_ article: String, for id: String) {
        guard ["der", "die", "das"].contains(article), let deck = Deck.load(),
              let now = current(in: deck), now.word.id == id, now.chosen == nil else { return }
        store.set(id, forKey: wordKey)
        store.set(article, forKey: chosenKey)
    }

    static func advance() {
        guard let deck = Deck.load(), let now = current(in: deck) else { return }
        let next = (now.index + 1) % deck.quiz.count
        store.set(next, forKey: indexKey)
        store.set(deck.quiz[next].id, forKey: wordKey)
        store.removeObject(forKey: chosenKey)
    }
}

struct ChooseArticle: AppIntent {
    static let title: LocalizedStringResource = "Choose der, die or das"
    static let isDiscoverable = false

    @Parameter(title: "Article") var article: String
    @Parameter(title: "Word") var word: String

    init() {}
    init(article: String, word: String) {
        self.article = article
        self.word = word
    }

    func perform() async throws -> some IntentResult {
        QuizState.choose(article, for: word)
        return .result()
    }
}

struct NextNoun: AppIntent {
    static let title: LocalizedStringResource = "Next noun"
    static let isDiscoverable = false

    init() {}

    func perform() async throws -> some IntentResult {
        QuizState.advance()
        return .result()
    }
}

struct QuizEntry: TimelineEntry {
    let date: Date
    let word: DeckWord?
    let chosen: String?
    let position: Int
    let total: Int

    static let sample = QuizEntry(date: Date(), word: Deck.sampleWord, chosen: nil, position: 0, total: 24)
}

struct QuizProvider: TimelineProvider {
    func placeholder(in context: Context) -> QuizEntry { .sample }

    func entry() -> QuizEntry {
        guard let deck = Deck.load(), let now = QuizState.current(in: deck) else {
            return QuizEntry(date: Date(), word: nil, chosen: nil, position: 0, total: 0)
        }
        return QuizEntry(date: Date(), word: now.word, chosen: now.chosen, position: now.index, total: deck.quiz.count)
    }

    func getSnapshot(in context: Context, completion: @escaping (QuizEntry) -> Void) {
        let e = entry()
        completion(e.word == nil ? .sample : e)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<QuizEntry>) -> Void) {
        // Nothing here changes with the clock: a press or a new deck redraws it.
        completion(Timeline(entries: [entry()], policy: .never))
    }
}

struct QuizWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "app.lexi.quiz", provider: QuizProvider()) { entry in
            QuizView(entry: entry)
        }
        .configurationDisplayName("der, die, das?")
        .description("Pick the article. A quick check that changes nothing: Üben keeps the score.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

struct QuizView: View {
    let entry: QuizEntry
    @Environment(\.widgetFamily) private var family
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        let ink = Ink.of(scheme)
        Group {
            if let word = entry.word, let article = word.article {
                if family == .systemSmall {
                    QuizFace(entry: entry, word: word, article: article, ink: ink, compact: true)
                } else {
                    HStack(alignment: .top, spacing: 14) {
                        QuizFace(entry: entry, word: word, article: article, ink: ink, compact: false)
                            .frame(maxWidth: .infinity)
                        Rectangle().fill(ink.line).frame(width: 1)
                        QuizAside(entry: entry, word: word, ink: ink)
                            .frame(maxWidth: .infinity)
                    }
                }
            } else {
                EmptyDeck(ink: ink, text: "Open Lexi once, and its nouns turn up here to guess.")
            }
        }
        .containerBackground(for: .widget) { ink.paper }
        .widgetURL(entry.word.map { LexiLink.word($0.id) } ?? LexiLink.home)
    }
}

/// The question, or its answer.
struct QuizFace: View {
    let entry: QuizEntry
    let word: DeckWord
    let article: String
    let ink: Ink
    let compact: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack {
                Kicker(text: word.met == false ? "New · guess" : "der, die, das?", ink: ink)
                Spacer(minLength: 4)
                Text("\(entry.position + 1)/\(entry.total)").font(Heft.mono(9)).foregroundStyle(ink.dim)
            }
            Spacer(minLength: 4)
            if let chosen = entry.chosen {
                Verdict(chosen: chosen, article: article, ink: ink)
                    .padding(.bottom, 4)
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    Swash(article: article, size: compact ? 14 : 15, ink: ink)
                    Text(word.de)
                        .font(Heft.display(compact ? 22 : 26, .heavy))
                        .foregroundStyle(ink.txt)
                        .lineLimit(1)
                        .minimumScaleFactor(0.4)
                }
            } else {
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    Text("___").font(Heft.display(compact ? 14 : 15, .bold)).foregroundStyle(ink.dim)
                    Text(word.de)
                        .font(Heft.display(compact ? 22 : 26, .heavy))
                        .foregroundStyle(ink.txt)
                        .lineLimit(1)
                        .minimumScaleFactor(0.4)
                }
                Text(word.en)
                    .font(.system(size: 12))
                    .foregroundStyle(ink.dim)
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
                    .padding(.top, 2)
            }
            Spacer(minLength: 6)
            if entry.chosen == nil {
                HStack(spacing: 6) {
                    ForEach(["der", "die", "das"], id: \.self) { a in
                        Button(intent: ChooseArticle(article: a, word: word.id)) {
                            Text(a)
                                .font(Heft.display(13, .bold))
                                .foregroundStyle(ink.markInk)
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 6)
                                .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(ink.mark(a)))
                        }
                        .buttonStyle(.plain)
                    }
                }
            } else {
                Button(intent: NextNoun()) {
                    HStack(spacing: 4) {
                        Text("Weiter").font(Heft.display(13, .bold))
                        Image(systemName: "arrow.right").font(.system(size: 10, weight: .bold))
                    }
                    .foregroundStyle(ink.keyInk)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 6)
                    .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(ink.key))
                }
                .buttonStyle(.plain)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }
}

/// Right, or the red pen: what was pressed, struck through, beside what it is.
struct Verdict: View {
    let chosen: String
    let article: String
    let ink: Ink

    var body: some View {
        if chosen == article {
            Text("Right").font(Heft.display(13, .bold)).foregroundStyle(ink.green)
        } else {
            (Text("Not ").foregroundStyle(ink.red)
                + Text(chosen).strikethrough(true, color: ink.red).foregroundStyle(ink.red)
                + Text(" — it’s").foregroundStyle(ink.red))
                .font(Heft.display(13, .bold))
        }
    }
}

/// The medium widget's other half: the meaning and the way to practise the word.
struct QuizAside: View {
    let entry: QuizEntry
    let word: DeckWord
    let ink: Ink

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            if entry.chosen != nil {
                Text(word.en).font(.system(size: 13, weight: .medium)).foregroundStyle(ink.txt).lineLimit(2)
                if let plural = word.plural {
                    Text(plural).font(Heft.mono(10.5)).foregroundStyle(ink.dim).lineLimit(1)
                }
                if let ex = word.ex {
                    Text(ex.de).font(.system(size: 11)).foregroundStyle(ink.dim).lineLimit(3).padding(.top, 2)
                }
            } else {
                Text("A quick check. It changes nothing in Lexi: Üben keeps the score.")
                    .font(.system(size: 11))
                    .foregroundStyle(ink.dim)
                    .lineLimit(4)
            }
            Spacer(minLength: 6)
            Door(url: LexiLink.word(word.id)) {
                HStack(spacing: 5) {
                    Image(systemName: "graduationcap.fill").font(.system(size: 10, weight: .bold))
                    Text("Practise in Lexi").font(Heft.display(12, .bold))
                }
                .foregroundStyle(ink.accent)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }
}

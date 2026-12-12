// What the widgets read, and how they look (docs/STORES.md, *macOS*).
//
// The deck is written by the app (mac/Sources/WidgetDeck.swift) from what the page
// computes (src/lib/widget.ts). The widgets only read it: nothing here writes the
// learner's store, and the one thing they keep is the quiz's place, in their own
// sandbox (QuizWidget.swift).
import CoreText
import Foundation
import SwiftUI
import WidgetKit

struct DeckWord: Codable, Hashable {
    struct Example: Codable, Hashable {
        let de: String
        let en: String
    }

    let id: String
    let de: String
    let article: String?
    let plural: String?
    let en: String
    let level: String
    let ex: Example?
    let saved: Bool
    /// Quiz words only: the learner has met it. A noun they have not is a guess.
    let met: Bool?

    /// `der Name`, or the word as it stands.
    var term: String { article.map { "\($0) \(de)" } ?? de }
}

struct DeckHour: Codable, Hashable {
    let at: Double
    let id: String

    var date: Date { Date(timeIntervalSince1970: at / 1000) }
}

struct Deck: Codable {
    let v: Int
    let made: Double
    let hours: [DeckHour]
    let words: [DeckWord]
    let quiz: [DeckWord]
    let dueNow: Int
    let dueAt: [Double]

    /// The word of the hour `date` falls in. Past the last hour the deck gives, its
    /// last word stays until the app writes a new deck.
    func word(at date: Date) -> DeckWord? {
        guard let hour = hours.last(where: { $0.date <= date }) ?? hours.first else { return nil }
        return words.first { $0.id == hour.id }
    }

    /// The words of the hours after `date`'s, with their times.
    func next(after date: Date, count: Int) -> [(Date, DeckWord)] {
        hours.filter { $0.date > date }.prefix(count).compactMap { h in
            words.first { $0.id == h.id }.map { (h.date, $0) }
        }
    }

    /// Reviews due at `date`: due when the deck was made, plus those fallen due since.
    func due(at date: Date) -> Int {
        let t = date.timeIntervalSince1970 * 1000
        return dueNow + dueAt.prefix { $0 <= t }.count
    }

    /// The deck, in the learner's real home. Sandboxed, `NSHomeDirectory()` is the
    /// widget's own container, so the path is built from the account's home; the
    /// entitlement names exactly this folder, read-only.
    static var url: URL {
        let home = getpwuid(getuid()).map { String(cString: $0.pointee.pw_dir) } ?? NSHomeDirectory()
        return URL(fileURLWithPath: home, isDirectory: true)
            .appendingPathComponent("Library/Application Support/Lexi/Widget/deck.json")
    }

    static func load(from url: URL = Deck.url) -> Deck? {
        guard let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONDecoder().decode(Deck.self, from: data)
    }

    /// For the gallery, before the app has written a deck: a real card.
    static let sampleWord = DeckWord(
        id: "voc:A1:der Name", de: "Name", article: "der", plural: "die Namen", en: "name", level: "A1",
        ex: .init(de: "Mein Name ist Anna.", en: "My name is Anna."), saved: false, met: true)
}

/// The app's own addresses (MainWindow.swift, `open(link:)`).
enum LexiLink {
    static let home = URL(string: "lexi://app/")!
    static let session = URL(string: "lexi://app/#/session")!

    /// `encodeURIComponent`'s set: a card id carries spaces, colons and umlauts.
    private static let component = CharacterSet(charactersIn:
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.!~*'()")

    /// A word's entry (src/route.ts, `wordHash`): the save and the practice are there.
    static func word(_ id: String) -> URL {
        guard let enc = id.addingPercentEncoding(withAllowedCharacters: component) else { return home }
        return URL(string: "lexi://app/#/w/" + enc) ?? home
    }
}

// MARK: - Das Heft (src/index.css), as the widget draws it

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255, opacity: 1)
    }
}

/// The tokens of `index.css`, light and dark. `palette.test.ts` pins the web's values;
/// `mac.test.ts` holds these to them.
struct Ink {
    let paper, line, txt, dim, accent, key, keyInk, markDer, markDie, markDas, markInk, der, die, das, green, red: Color

    static let light = Ink(
        paper: Color(hex: 0xF4F1E8), line: Color(hex: 0xD9D3C2), txt: Color(hex: 0x16181F), dim: Color(hex: 0x4D4F58),
        accent: Color(hex: 0x2B3EA6), key: Color(hex: 0xFFE45E), keyInk: Color(hex: 0x16181F),
        markDer: Color(hex: 0xBFE0FF), markDie: Color(hex: 0xFFC8DE), markDas: Color(hex: 0xBDECCD), markInk: Color(hex: 0x16181F),
        der: Color(hex: 0x0B5FA8), die: Color(hex: 0xB4235F), das: Color(hex: 0x0B6B58),
        green: Color(hex: 0x2F6A22), red: Color(hex: 0xB8321F))

    static let dark = Ink(
        paper: Color(hex: 0x16181D), line: Color(hex: 0x353943), txt: Color(hex: 0xEFEBE0), dim: Color(hex: 0xB0ADA5),
        accent: Color(hex: 0xAEBBFF), key: Color(hex: 0xFFDF4F), keyInk: Color(hex: 0x16181F),
        markDer: Color(hex: 0x8CCBFF), markDie: Color(hex: 0xFFA3CB), markDas: Color(hex: 0x86E3B4), markInk: Color(hex: 0x16181F),
        der: Color(hex: 0x7CC0FF), die: Color(hex: 0xFF8FBF), das: Color(hex: 0x62D6B4),
        green: Color(hex: 0x9BD57F), red: Color(hex: 0xFF9A85))

    static func of(_ scheme: ColorScheme) -> Ink { scheme == .dark ? dark : light }

    /// The highlighter a DaF classroom uses for the article.
    func mark(_ article: String?) -> Color {
        switch article {
        case "der": markDer
        case "die": markDie
        case "das": markDas
        default: key
        }
    }

    /// The same colour, deepened until it reads as text.
    func gender(_ article: String?) -> Color {
        switch article {
        case "der": der
        case "die": die
        case "das": das
        default: txt
        }
    }
}

/// The app's two faces, from the same files the web serves (src/fonts/). CoreText
/// reads woff2 as it is.
enum Heft {
    static func registerFonts() {
        for name in ["bricolage-grotesque-var", "ibm-plex-mono-400", "ibm-plex-mono-700"] {
            guard let url = Bundle.main.url(forResource: name, withExtension: "woff2", subdirectory: "Fonts") else { continue }
            CTFontManagerRegisterFontsForURL(url as CFURL, .process, nil)
        }
    }

    /// Bricolage Grotesque, by its named weights.
    static func display(_ size: CGFloat, _ weight: Font.Weight = .bold) -> Font {
        let instance: String
        switch weight {
        case .black, .heavy: instance = "ExtraBold"
        case .bold: instance = "Bold"
        case .semibold: instance = "SemiBold"
        case .medium: instance = "Medium"
        default: instance = "Regular"
        }
        return .custom("BricolageGrotesque96ptExtraBold-Regular_\(instance)", size: size)
    }

    /// IBM Plex Mono: labels and data.
    static func mono(_ size: CGFloat, bold: Bool = false) -> Font {
        .custom(bold ? "IBMPlexMono-Bold" : "IBMPlexMono-Regular", size: size)
    }
}

/// Set by mac/WidgetPreview: ImageRenderer cannot draw a `Link`, so a preview draws
/// its label instead.
enum Preview {
    static var active = false
}

/// A way into Lexi from inside a widget.
struct Door<Label: View>: View {
    let url: URL
    @ViewBuilder let label: () -> Label

    var body: some View {
        if Preview.active {
            label()
        } else {
            Link(destination: url, label: label)
        }
    }
}

/// The article as a highlighter stroke, or underlined where the desktop draws widgets
/// in one colour and a fill would swallow it.
struct Swash: View {
    let article: String
    let size: CGFloat
    let ink: Ink
    @Environment(\.widgetRenderingMode) private var mode

    var body: some View {
        if mode == .fullColor {
            Text(article)
                .font(Heft.display(size, .bold))
                .foregroundStyle(ink.markInk)
                .padding(.horizontal, size * 0.3)
                .padding(.vertical, size * 0.02)
                .background(RoundedRectangle(cornerRadius: size * 0.22, style: .continuous).fill(ink.mark(article)))
        } else {
            Text(article).font(Heft.display(size, .bold)).underline()
        }
    }
}

/// A small caps label in Plex Mono, as the app's section heads are set.
struct Kicker: View {
    let text: String
    let ink: Ink

    var body: some View {
        Text(text.uppercased())
            .font(Heft.mono(9, bold: true))
            .tracking(0.8)
            .foregroundStyle(ink.dim)
            .lineLimit(1)
    }
}

// `node scripts/mac/build.ts --widget-preview`: the widgets' faces as PNGs, light and
// dark, from the deck the app last wrote (or the sample card). WidgetKit has no
// preview outside Xcode's canvas, and the desktop is the learner's, so this is how a
// change to mac/Widget is looked at before anyone believes it works.
//
// Compiled with Deck.swift, HourWidget.swift and QuizWidget.swift; LexiWidgets.swift
// (the extension's entry point) stays out.
import AppKit
import CoreText
import SwiftUI

let args = CommandLine.arguments
let outDir = URL(fileURLWithPath: args.count > 1 ? args[1] : "build/mac/widget-preview", isDirectory: true)
let fontsDir = URL(fileURLWithPath: args.count > 2 ? args[2] : "src/fonts", isDirectory: true)

for name in ["bricolage-grotesque-var", "ibm-plex-mono-400", "ibm-plex-mono-700"] {
    CTFontManagerRegisterFontsForURL(fontsDir.appendingPathComponent("\(name).woff2") as CFURL, .process, nil)
}

/// The sizes the desktop gives each family on a 14-inch MacBook Pro, and its margins.
let small = CGSize(width: 170, height: 170)
let medium = CGSize(width: 364, height: 170)
let large = CGSize(width: 364, height: 382)
let margin: CGFloat = 16

/// A widget's face as the desktop frames it: its size, its margins, its corners.
func card<V: View>(_ view: V, size: CGSize, ink: Ink) -> some View {
    view
        .padding(margin)
        .frame(width: size.width, height: size.height)
        .background(ink.paper)
        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
}

@MainActor
func render<V: View>(_ view: V, size: CGSize, ink: Ink, scheme: ColorScheme, to name: String) {
    write(card(view, size: size, ink: ink).environment(\.colorScheme, scheme), to: name)
}

@MainActor
func write<V: View>(_ view: V, to name: String) {
    let renderer = ImageRenderer(content: view)
    renderer.scale = 2
    guard let image = renderer.cgImage,
          let dest = CGImageDestinationCreateWithURL(outDir.appendingPathComponent("\(name).png") as CFURL, "public.png" as CFString, 1, nil)
    else { print("✗ \(name)"); return }
    CGImageDestinationAddImage(dest, image, nil)
    CGImageDestinationFinalize(dest)
    print("✓ \(name).png")
}

MainActor.assumeIsolated {
    Preview.active = true
    try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
    let deck = Deck.load()
    let now = Date()
    let hour = deck.map { HourEntry(deck: $0, at: now) } ?? .sample
    let word = hour.word ?? Deck.sampleWord
    let noun = deck?.quiz.first ?? Deck.sampleWord
    let article = noun.article ?? "der"
    let wrong = article == "der" ? "die" : "der"
    let total = deck?.quiz.count ?? 24

    for (scheme, ink, tag) in [(ColorScheme.light, Ink.light, "light"), (.dark, Ink.dark, "dark")] {
        // Everything on one sheet, to look at in one go.
        let quiz = { (chosen: String?) in QuizEntry(date: now, word: noun, chosen: chosen, position: 0, total: total) }
        let quizMedium = { (chosen: String?) in
            HStack(alignment: .top, spacing: 14) {
                QuizFace(entry: quiz(chosen), word: noun, article: article, ink: ink, compact: false).frame(maxWidth: .infinity)
                Rectangle().fill(ink.line).frame(width: 1)
                QuizAside(entry: quiz(chosen), word: noun, ink: ink).frame(maxWidth: .infinity)
            }
        }
        write(VStack(alignment: .leading, spacing: 20) {
            HStack(alignment: .top, spacing: 20) {
                card(HourFace(word: word, ink: ink, compact: true), size: small, ink: ink)
                card(HourMedium(entry: hour, word: word, ink: ink), size: medium, ink: ink)
                card(HourLarge(entry: hour, word: word, ink: ink), size: large, ink: ink)
            }
            HStack(alignment: .top, spacing: 20) {
                card(QuizFace(entry: quiz(nil), word: noun, article: article, ink: ink, compact: true), size: small, ink: ink)
                card(QuizFace(entry: quiz(article), word: noun, article: article, ink: ink, compact: true), size: small, ink: ink)
                card(QuizFace(entry: quiz(wrong), word: noun, article: article, ink: ink, compact: true), size: small, ink: ink)
            }
            HStack(alignment: .top, spacing: 20) {
                card(quizMedium(nil), size: medium, ink: ink)
                card(quizMedium(article), size: medium, ink: ink)
                card(quizMedium(wrong), size: medium, ink: ink)
            }
        }
        .padding(24)
        .background(scheme == .dark ? Color(hex: 0x2A2D33) : Color(hex: 0xC9D3DE))
        .environment(\.colorScheme, scheme), to: "sheet-\(tag)")

        render(HourFace(word: word, ink: ink, compact: true), size: small, ink: ink, scheme: scheme, to: "hour-small-\(tag)")
        render(HourMedium(entry: hour, word: word, ink: ink), size: medium, ink: ink, scheme: scheme, to: "hour-medium-\(tag)")
        render(HourLarge(entry: hour, word: word, ink: ink), size: large, ink: ink, scheme: scheme, to: "hour-large-\(tag)")
        for (chosen, state) in [(String?.none, "ask"), (article, "right"), (wrong, "wrong")] {
            let e = QuizEntry(date: now, word: noun, chosen: chosen, position: 0, total: total)
            render(QuizFace(entry: e, word: noun, article: article, ink: ink, compact: true), size: small, ink: ink, scheme: scheme,
                   to: "quiz-small-\(state)-\(tag)")
            render(HStack(alignment: .top, spacing: 14) {
                QuizFace(entry: e, word: noun, article: article, ink: ink, compact: false).frame(maxWidth: .infinity)
                Rectangle().fill(ink.line).frame(width: 1)
                QuizAside(entry: e, word: noun, ink: ink).frame(maxWidth: .infinity)
            }, size: medium, ink: ink, scheme: scheme, to: "quiz-medium-\(state)-\(tag)")
        }
    }
}

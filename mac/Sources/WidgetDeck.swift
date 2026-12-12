// The desktop widgets' deck (src/lib/widget.ts, docs/STORES.md *macOS*).
//
// The page computes it, from the same store and scheduler the web uses; this writes
// it where the widget extension may read it. The extension is sandboxed, and its one
// door out is a read-only exception for exactly this folder (scripts/mac/plist.ts,
// `WIDGET_DECK_DIR`), so it reads the deck and can touch nothing else of the learner's.
import Foundation
import WidgetKit

enum WidgetDeck {
    /// `~/Library/Application Support/Lexi/Widget/`. The extension's entitlement names
    /// this path; `mac.test.ts` holds the two together.
    static let dir: URL = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("Lexi", isDirectory: true)
        .appendingPathComponent("Widget", isDirectory: true)
    static var file: URL { dir.appendingPathComponent("deck.json") }

    /// The hours the widget already shows, sent back with the next request so the word
    /// of the hour does not change under the learner.
    static func keep() -> [[String: Any]] {
        guard let data = try? Data(contentsOf: file),
              let obj = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              let hours = obj["hours"] as? [[String: Any]] else { return [] }
        return hours
    }

    /// Write the deck when it says something new, then ask WidgetKit to redraw.
    /// The deck's own clock (`made`) is not news.
    @discardableResult
    static func write(_ deck: Any) -> Bool {
        guard var obj = deck as? [String: Any], JSONSerialization.isValidJSONObject(obj),
              let data = try? JSONSerialization.data(withJSONObject: obj, options: [.sortedKeys]) else { return false }
        obj.removeValue(forKey: "made")
        if let old = try? Data(contentsOf: file),
           var was = (try? JSONSerialization.jsonObject(with: old)) as? [String: Any] {
            was.removeValue(forKey: "made")
            if NSDictionary(dictionary: was).isEqual(to: obj) { return false }
        }
        do {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            try data.write(to: file, options: [.atomic])
        } catch {
            return false
        }
        WidgetCenter.shared.reloadAllTimelines()
        return true
    }
}

// Every card in Spotlight *(2026-12-11)*: type *Schwester* or *sister* in the Mac's
// own search and the card is there, and choosing it opens the word in Lexi. One of the
// OS's own surfaces a wrapper may add (VISION, *The web is the product*), and the
// search box's promise kept outside the app (*Two layers, one search box*).
//
// **Cards only, never the dictionary.** A card is verified and studiable; an entry is
// an unverified gloss and must never wear a card's chrome (docs/DICTIONARY.md), so the
// 93,046 entries stay inside Lexi's own search.
//
// **The corpus only, never the learner.** What is saved, due or known is not indexed:
// the index holds the same rows anyone can read in `public/data`, and it stays on
// this Mac. The page sends the rows (src/lib/shell.ts, `cards`); they are indexed
// again only when they change.
import CoreSpotlight
import CryptoKit
import Foundation
import UniformTypeIdentifiers

enum Spotlight {
    static let domain = "app.lexi.desktop.cards"
    private static let versionKey = "spotlight.version"
    private static let batch = 2_000

    /// `rows` are `[id, term, gloss, level]`. Calls `done` with what happened.
    static func index(_ rows: [[Any]], done: @escaping (String) -> Void) {
        let data = (try? JSONSerialization.data(withJSONObject: rows)) ?? Data()
        let version = SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
        if UserDefaults.standard.string(forKey: versionKey) == version { done("unchanged"); return }
        let items: [CSSearchableItem] = rows.compactMap { r in
            guard r.count >= 4, let id = r[0] as? String, let term = r[1] as? String,
                  let gloss = r[2] as? String, let level = r[3] as? String else { return nil }
            let a = CSSearchableItemAttributeSet(contentType: .text)
            a.title = term
            a.displayName = term
            a.contentDescription = "\(gloss) · \(level) · Lexi"
            let bare = term.replacingOccurrences(of: #"^(der|die|das)\s+"#, with: "", options: .regularExpression)
            let glosses = gloss.split(whereSeparator: { ",;/".contains($0) }).map { $0.trimmingCharacters(in: .whitespaces) }
            a.keywords = [bare] + glosses.filter { !$0.isEmpty }
            return CSSearchableItem(uniqueIdentifier: id, domainIdentifier: domain, attributeSet: a)
        }
        let index = CSSearchableIndex.default()
        index.deleteSearchableItems(withDomainIdentifiers: [domain]) { _ in
            add(items[...], to: index) { error in
                if error == nil { UserDefaults.standard.set(version, forKey: versionKey) }
                DispatchQueue.main.async { done(error.map { "failed: \($0.localizedDescription)" } ?? "indexed \(items.count)") }
            }
        }
    }

    private static func add(_ rest: ArraySlice<CSSearchableItem>, to index: CSSearchableIndex, done: @escaping (Error?) -> Void) {
        guard !rest.isEmpty else { done(nil); return }
        let head = rest.prefix(batch)
        index.indexSearchableItems(Array(head)) { error in
            if let error { done(error); return }
            add(rest.dropFirst(batch), to: index, done: done)
        }
    }

    /// The word a Spotlight result names, as a link into the app.
    static func link(forActivity activity: NSUserActivity) -> URL? {
        guard activity.activityType == CSSearchableItemActionType,
              let id = activity.userInfo?[CSSearchableItemActivityIdentifier] as? String else { return nil }
        // `encodeURIComponent`'s set, which is what `route.ts` decodes.
        var allowed = CharacterSet.alphanumerics
        allowed.insert(charactersIn: "-_.!~*'()")
        guard let enc = id.addingPercentEncoding(withAllowedCharacters: allowed) else { return nil }
        return URL(string: "lexi://app/#/w/" + enc)
    }
}

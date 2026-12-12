// Copies of the learner's work on the Mac's own disk (docs/STORES.md, *macOS*).
//
// A local-first app holds the only copy of something a learner spent a year
// building (VISION, commitment 2). In a browser that copy lives wherever the browser
// keeps site data, and the browser may clear it. Here it lives in the app's own web
// storage, which nothing clears, and this file keeps a second copy beside it: the
// web's own backup file (`exportBackup`, the one Settings saves and restores), in
// `~/Library/Application Support/Lexi/Backups/`. Plain JSON, so any copy can be
// carried to a phone and restored in the browser.
//
// The rules, each for a way a copy could be lost:
//  - **Never a copy of nothing.** An export with no learner work in it is not
//    written (the page says so, `hasLearnerWork`). Storage that comes up empty after
//    a reinstall or a renamed bundle cannot rotate the real copies away.
//  - **Never overwrite.** Every copy is a new file; old ones go only by the
//    retention rule below, never by being written over.
//  - **Only when something changed.** The fingerprint leaves out the export's own
//    clock (`exportedAt`, the backup day), so an idle app writes nothing.
//  - **Retention:** every copy from the last two days; the newest of each day for
//    ninety days; the newest of each month after that, forever. A copy taken before
//    a restore is kept for ninety days whatever its day holds.
import CryptoKit
import Foundation

final class Backups {
    let dir: URL
    private let fm = FileManager.default
    private let defaults = UserDefaults.standard
    private let fingerprintKey = "backup.fingerprint"
    static let prefix = "lexi-backup-"

    init() {
        let support = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        dir = support.appendingPathComponent("Lexi", isDirectory: true)
            .appendingPathComponent("Backups", isDirectory: true)
    }

    struct Entry {
        let url: URL
        let date: Date
        var tagged: Bool { url.deletingPathExtension().lastPathComponent.hasSuffix("-before-restore") }
    }

    /// Every copy, newest first.
    func list() -> [Entry] {
        guard let names = try? fm.contentsOfDirectory(at: dir, includingPropertiesForKeys: [.contentModificationDateKey]) else { return [] }
        return names
            .filter { $0.lastPathComponent.hasPrefix(Self.prefix) && $0.pathExtension == "json" }
            .map { url in
                let date = (try? url.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
                return Entry(url: url, date: date)
            }
            .sorted { $0.date > $1.date }
    }

    var latest: Entry? { list().first }

    /// What the page shows on Fortschritt (lib/platform.ts, `MacBackups`).
    func info() -> [String: Any] {
        let all = list()
        var out: [String: Any] = ["dir": dir.path, "count": all.count]
        if let first = all.first { out["latest"] = ISO8601DateFormatter().string(from: first.date) }
        return out
    }

    /// The export's content without its own clock, hashed. Two exports of the same
    /// work have the same fingerprint, whenever they were taken.
    static func fingerprint(_ json: String) -> String? {
        guard let data = json.data(using: .utf8),
              var obj = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else { return nil }
        obj.removeValue(forKey: "exportedAt")
        if var settings = obj["settings"] as? [String: Any] {
            settings.removeValue(forKey: "lexi.backup.v1") // the day of the last backup
            obj["settings"] = settings
        }
        guard let canonical = try? JSONSerialization.data(withJSONObject: obj, options: [.sortedKeys]) else { return nil }
        return SHA256.hash(data: canonical).map { String(format: "%02x", $0) }.joined()
    }

    enum Outcome { case written(URL), unchanged, refused(String) }

    /// Write one copy. `tag` marks a copy taken for a reason (before a restore); a
    /// tagged copy is written even when nothing changed, because its point is to
    /// exist at that moment.
    func write(json: String, empty: Bool, tag: String? = nil) -> Outcome {
        if empty { return .refused("nothing to keep yet") }
        guard let print = Self.fingerprint(json) else { return .refused("not a backup") }
        if tag == nil && print == defaults.string(forKey: fingerprintKey) && latest != nil { return .unchanged }
        do {
            try fm.createDirectory(at: dir, withIntermediateDirectories: true)
            let stamp = Self.stamp.string(from: Date())
            var name = Self.prefix + stamp + (tag.map { "-" + $0 } ?? "")
            var url = dir.appendingPathComponent(name).appendingPathExtension("json")
            var n = 2
            while fm.fileExists(atPath: url.path) { // two in one second: never overwrite
                name = Self.prefix + stamp + "-\(n)" + (tag.map { "-" + $0 } ?? "")
                url = dir.appendingPathComponent(name).appendingPathExtension("json")
                n += 1
            }
            try Data(json.utf8).write(to: url, options: [.atomic])
            defaults.set(print, forKey: fingerprintKey)
            prune()
            return .written(url)
        } catch {
            return .refused(error.localizedDescription)
        }
    }

    /// `2026-12-11-140512`, local time: sorts by name, and no colons for Finder.
    static let stamp: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd-HHmmss"
        return f
    }()

    /// The retention rule (top of file). Pure over the list, so it can be read in one place.
    static func keep(_ entries: [Entry], now: Date = Date(), calendar: Calendar = .current) -> Set<URL> {
        var keep = Set<URL>()
        var days = Set<DateComponents>()
        var months = Set<DateComponents>()
        for e in entries.sorted(by: { $0.date > $1.date }) {
            let age = now.timeIntervalSince(e.date)
            let day = calendar.dateComponents([.year, .month, .day], from: e.date)
            let month = calendar.dateComponents([.year, .month], from: e.date)
            if age < 2 * 86_400 || (e.tagged && age < 90 * 86_400) {
                keep.insert(e.url)
            } else if age < 90 * 86_400 {
                if days.insert(day).inserted { keep.insert(e.url) }
            } else if months.insert(month).inserted {
                keep.insert(e.url)
            }
            days.insert(day)
            months.insert(month)
        }
        return keep
    }

    func prune() {
        let all = list()
        let keep = Self.keep(all)
        for e in all where !keep.contains(e.url) {
            try? fm.trashItem(at: e.url, resultingItemURL: nil)
        }
    }
}

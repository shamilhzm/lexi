// The learner's own reminder, as a notification that fires with Lexi closed
// *(2026-12-11)*. VISION (*The web is the product*) lets a wrapper add "a notification
// that fires with no server", and this is that, nothing more.
//
// The page owns the reminder (src/lib/reminder.ts): the time the learner chose in
// Settings and whether they have reviewed today. This only schedules what it says:
//  - **only once the learner turned it on**, by choosing a time and allowing
//    notifications from the reminder card, which asks the system;
//  - **a week ahead, then silence** until Lexi is opened again. A reminder the learner
//    asked for, never a nag that outlives their interest (VISION, commitment 3:
//    nothing that works by manufacturing anxiety);
//  - **not today once today's reviews are done**, as the web's reminder does;
//  - **silent**: a banner and no sound, because Lexi is silent (VISION, refusal
//    *A closed voice*). The system's sound is not a voice, but it is not Lexi's to add.
import Foundation
import UserNotifications

enum Reminders {
    static let prefix = "lexi-reminder-"
    static let days = 7

    /// The page's names for the system's answer, as `Notification.permission` has them.
    static func state(_ done: @escaping (String) -> Void) {
        UNUserNotificationCenter.current().getNotificationSettings { s in
            let state: String
            switch s.authorizationStatus {
            case .authorized, .provisional: state = "granted"
            case .denied: state = "denied"
            default: state = "default"
            }
            DispatchQueue.main.async { done(state) }
        }
    }

    /// Ask the system, from the learner's own press on the reminder card.
    static func request(_ done: @escaping (String) -> Void) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert]) { _, _ in state(done) }
    }

    /// When the next reminders fall: `time` ("HH:MM") on each of the next `days` days,
    /// from now on, skipping today when today's reviews are done. Pure, for the check.
    static func moments(time: String, reviewedToday: Bool, now: Date = Date(), calendar: Calendar = .current) -> [Date] {
        let parts = time.split(separator: ":").compactMap { Int($0) }
        guard parts.count == 2, (0..<24).contains(parts[0]), (0..<60).contains(parts[1]) else { return [] }
        var out: [Date] = []
        for offset in 0..<days {
            guard let day = calendar.date(byAdding: .day, value: offset, to: now),
                  let at = calendar.date(bySettingHour: parts[0], minute: parts[1], second: 0, of: day),
                  at > now, !(offset == 0 && reviewedToday) else { continue }
            out.append(at)
        }
        return out
    }

    /// Replace whatever Lexi had scheduled with what the page says now. `time` nil is
    /// the reminder turned off: everything is withdrawn.
    static func schedule(time: String?, reviewedToday: Bool, title: String, body: String, done: @escaping (Int) -> Void = { _ in }) {
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { pending in
            center.removePendingNotificationRequests(withIdentifiers: pending.map(\.identifier).filter { $0.hasPrefix(prefix) })
            guard let time else { DispatchQueue.main.async { done(0) }; return }
            center.getNotificationSettings { s in
                guard s.authorizationStatus == .authorized || s.authorizationStatus == .provisional else {
                    DispatchQueue.main.async { done(0) }
                    return
                }
                let moments = moments(time: time, reviewedToday: reviewedToday)
                for at in moments {
                    let content = UNMutableNotificationContent()
                    content.title = title
                    content.body = body
                    content.sound = nil
                    content.userInfo = ["link": "lexi://app/#/session"]
                    let when = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: at)
                    let id = prefix + String(Int(at.timeIntervalSince1970))
                    center.add(UNNotificationRequest(identifier: id, content: content,
                                                     trigger: UNCalendarNotificationTrigger(dateMatching: when, repeats: false)))
                }
                DispatchQueue.main.async { done(moments.count) }
            }
        }
    }
}

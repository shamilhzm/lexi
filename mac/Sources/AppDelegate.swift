// The app: its menus, its doors from the rest of the Mac, and its lifecycle.
//
// Every menu item either moves the learner to a place the web app already has
// (src/lib/shell.ts, `go`), opens its search or its text scanner, or looks after the
// copies on disk. None of them is a feature the web lacks: the menu bar is a door.
import AppKit
import UserNotifications

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, NSMenuItemValidation {
    private var main: MainWindow!
    private let backups = Backups()
    private var hotKey: HotKey?
    private var hotKeyItem: NSMenuItem?
    /// Links that arrived before the window existed (a launch by `lexi://`).
    private var early: [URL] = []

    private let hotKeyPref = "hotkey.enabled"

    func applicationWillFinishLaunching(_ notification: Notification) {
        UserDefaults.standard.register(defaults: [hotKeyPref: true])
        NSApp.mainMenu = buildMenu()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        main = MainWindow(backups: backups)
        main.show()
        open(early)
        early.removeAll()
        UNUserNotificationCenter.current().delegate = self
        NSApp.servicesProvider = ServiceProvider(owner: self)
        NSUpdateDynamicServices()
        if UserDefaults.standard.bool(forKey: hotKeyPref) { setHotKey(on: true) }
    }

    /// `lexi://` links, and files: dropped on the Dock icon or opened from Finder's
    /// *Open With* (Info.plist, `CFBundleDocumentTypes`), the same as a drop on the window.
    func application(_ application: NSApplication, open urls: [URL]) {
        guard main != nil else { early.append(contentsOf: urls); return }
        open(urls)
    }

    private func open(_ urls: [URL]) {
        for url in urls {
            if url.isFileURL { main.open(file: url) } else { main.open(link: url) }
        }
    }

    /// A card chosen in Spotlight (Spotlight.swift): the word, in Lexi.
    func application(_ application: NSApplication, continue userActivity: NSUserActivity,
                     restorationHandler: @escaping ([any NSUserActivityRestoring]) -> Void) -> Bool {
        guard let url = Spotlight.link(forActivity: userActivity) else { return false }
        if main == nil { early.append(url) } else { main.open(link: url) }
        return true
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        main.show()
        return true
    }

    func applicationShouldTerminate(_ sender: NSApplication) -> NSApplication.TerminateReply {
        guard let main else { return .terminateNow }
        main.finalBackup { NSApp.reply(toApplicationShouldTerminate: true) }
        return .terminateLater
    }

    // MARK: - Doors

    func lookUp(_ text: String) { main.command(["kind": "search", "text": text]) }
    func scan(_ text: String) { main.command(["kind": "scan", "text": text]) }

    private func setHotKey(on: Bool) {
        if on {
            let key = HotKey { [weak self] in self?.lookUp("") }
            if key.register() { hotKey = key } else { hotKey = nil }
            MainWindow.log("hot key \(HotKey.label): \(hotKey != nil ? "registered" : "taken by another app")")
        } else {
            hotKey?.unregister()
            hotKey = nil
        }
        UserDefaults.standard.set(on, forKey: hotKeyPref)
        hotKeyItem?.state = hotKey != nil ? .on : .off
    }

    // MARK: - Menu actions

    @objc func showAbout(_ sender: Any?) {
        let credits = NSAttributedString(
            string: "A German vocabulary trainer for English speakers. Free and open source: the code is MIT, the corpus carries its sources’ terms (Help ▸ Licences).\n\nYour progress stays on this Mac.",
            attributes: [.font: NSFont.systemFont(ofSize: 11), .foregroundColor: NSColor.secondaryLabelColor])
        NSApp.orderFrontStandardAboutPanel(options: [
            .applicationName: "Lexi",
            .applicationVersion: MainWindow.version,
            .credits: credits,
        ])
    }

    @objc func goTo(_ sender: NSMenuItem) {
        guard let view = sender.representedObject as? String else { return }
        main.command(["kind": "go", "view": view])
    }

    @objc func search(_ sender: Any?) { lookUp("") }
    @objc func back(_ sender: Any?) { main.webView.goBack() }
    @objc func forward(_ sender: Any?) { main.webView.goForward() }
    @objc func backUpNow(_ sender: Any?) { main.backUpNow() }
    @objc func restore(_ sender: Any?) { main.chooseRestore() }
    @objc func revealBackups(_ sender: Any?) { main.revealBackups() }
    @objc func zoomIn(_ sender: Any?) { main.zoom(by: 1) }
    @objc func zoomOut(_ sender: Any?) { main.zoom(by: -1) }
    @objc func actualSize(_ sender: Any?) { main.zoom(by: 0) }
    @objc func reload(_ sender: Any?) { main.webView.reload() }
    @objc func toggleHotKey(_ sender: Any?) { setHotKey(on: hotKey == nil) }
    @objc func showWindow(_ sender: Any?) { main.show() }

    @objc func openDoc(_ sender: NSMenuItem) {
        guard let name = sender.representedObject as? String,
              let url = Bundle.main.url(forResource: name, withExtension: nil) else { return }
        NSWorkspace.shared.open(url)
    }

    @objc func openWeb(_ sender: NSMenuItem) {
        guard let s = sender.representedObject as? String, let url = URL(string: s) else { return }
        NSWorkspace.shared.open(url)
    }

    func validateMenuItem(_ item: NSMenuItem) -> Bool {
        switch item.action {
        case #selector(back(_:)): return main?.webView.canGoBack ?? false
        case #selector(forward(_:)): return main?.webView.canGoForward ?? false
        default: return true
        }
    }

    // MARK: - The menu bar

    private func item(_ title: String, _ action: Selector?, _ key: String = "", _ mods: NSEvent.ModifierFlags = .command, target: AnyObject? = nil, object: Any? = nil) -> NSMenuItem {
        let i = NSMenuItem(title: title, action: action, keyEquivalent: key)
        i.keyEquivalentModifierMask = mods
        i.target = target
        i.representedObject = object
        return i
    }

    private func buildMenu() -> NSMenu {
        let bar = NSMenu()

        // Lexi
        let app = NSMenu(title: "Lexi")
        app.addItem(item("About Lexi", #selector(showAbout(_:)), target: self))
        app.addItem(.separator())
        app.addItem(item("Settings…", #selector(goTo(_:)), ",", target: self, object: "settings"))
        let hk = item("Look-Up Shortcut \(HotKey.label) Anywhere", #selector(toggleHotKey(_:)), target: self)
        hotKeyItem = hk
        app.addItem(hk)
        app.addItem(.separator())
        let services = NSMenu(title: "Services")
        let servicesItem = NSMenuItem(title: "Services", action: nil, keyEquivalent: "")
        servicesItem.submenu = services
        NSApp.servicesMenu = services
        app.addItem(servicesItem)
        app.addItem(.separator())
        app.addItem(item("Hide Lexi", #selector(NSApplication.hide(_:)), "h"))
        app.addItem(item("Hide Others", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option]))
        app.addItem(item("Show All", #selector(NSApplication.unhideAllApplications(_:))))
        app.addItem(.separator())
        app.addItem(item("Quit Lexi", #selector(NSApplication.terminate(_:)), "q"))
        add(app, to: bar)

        // File
        let file = NSMenu(title: "File")
        file.addItem(item("Back Up Now", #selector(backUpNow(_:)), "s", target: self))
        file.addItem(item("Restore from Backup…", #selector(restore(_:)), "o", [.command, .shift], target: self))
        file.addItem(item("Show Backups in Finder", #selector(revealBackups(_:)), target: self))
        file.addItem(.separator())
        file.addItem(item("Close Window", #selector(NSWindow.performClose(_:)), "w"))
        add(file, to: bar)

        // Edit: without it, ⌘C and ⌘V do nothing in a web view's text fields.
        let edit = NSMenu(title: "Edit")
        edit.addItem(item("Undo", Selector(("undo:")), "z"))
        edit.addItem(item("Redo", Selector(("redo:")), "z", [.command, .shift]))
        edit.addItem(.separator())
        edit.addItem(item("Cut", #selector(NSText.cut(_:)), "x"))
        edit.addItem(item("Copy", #selector(NSText.copy(_:)), "c"))
        edit.addItem(item("Paste", #selector(NSText.paste(_:)), "v"))
        edit.addItem(item("Paste and Match Style", #selector(NSTextView.pasteAsPlainText(_:)), "v", [.command, .option, .shift]))
        edit.addItem(item("Select All", #selector(NSText.selectAll(_:)), "a"))
        edit.addItem(.separator())
        edit.addItem(item("Look Up a Word…", #selector(search(_:)), "f", target: self))
        add(edit, to: bar)

        // View
        let view = NSMenu(title: "View")
        view.addItem(item("Actual Size", #selector(actualSize(_:)), "0", target: self))
        view.addItem(item("Zoom In", #selector(zoomIn(_:)), "+", target: self))
        let zoomInAlt = item("Zoom In", #selector(zoomIn(_:)), "=", target: self)
        zoomInAlt.isAlternate = true
        view.addItem(zoomInAlt)
        view.addItem(item("Zoom Out", #selector(zoomOut(_:)), "-", target: self))
        view.addItem(.separator())
        view.addItem(item("Reload Lexi", #selector(reload(_:)), "r", target: self))
        view.addItem(.separator())
        add(view, to: bar)  // AppKit appends Enter Full Screen here

        // Go: the five doors in the tab bar's order (TopBar's `NAV`), then the
        // places one tap from them.
        let go = NSMenu(title: "Go")
        let doors: [(String, String, String)] = [
            ("Wörter", "feed", "1"), ("Themen", "words", "2"), ("Üben", "session", "3"),
            ("Prüfung", "exam", "4"), ("Fortschritt", "progress", "5"),
        ]
        for (title, v, key) in doors { go.addItem(item(title, #selector(goTo(_:)), key, target: self, object: v)) }
        go.addItem(.separator())
        go.addItem(item("Kurs", #selector(goTo(_:)), "k", [.command, .shift], target: self, object: "kurs"))
        go.addItem(item("Scan a Text", #selector(goTo(_:)), "t", [.command, .shift], target: self, object: "text"))
        go.addItem(item("Profile", #selector(goTo(_:)), "p", [.command, .shift], target: self, object: "profile"))
        go.addItem(.separator())
        go.addItem(item("Back", #selector(back(_:)), "[", target: self))
        go.addItem(item("Forward", #selector(forward(_:)), "]", target: self))
        add(go, to: bar)

        // Window
        let window = NSMenu(title: "Window")
        window.addItem(item("Minimize", #selector(NSWindow.performMiniaturize(_:)), "m"))
        window.addItem(item("Zoom", #selector(NSWindow.performZoom(_:))))
        window.addItem(.separator())
        window.addItem(item("Lexi", #selector(showWindow(_:)), "l", [.command, .option], target: self))
        window.addItem(item("Bring All to Front", #selector(NSApplication.arrangeInFront(_:))))
        NSApp.windowsMenu = window
        add(window, to: bar)

        // Help: what ships inside the app, readable offline.
        let help = NSMenu(title: "Help")
        help.addItem(item("Licences", #selector(openDoc(_:)), target: self, object: "ATTRIBUTIONS.md"))
        help.addItem(item("Code Licence (MIT)", #selector(openDoc(_:)), target: self, object: "LICENSE"))
        help.addItem(item("Data Licences", #selector(openDoc(_:)), target: self, object: "LICENSE-DATA.md"))
        help.addItem(.separator())
        help.addItem(item("Lexi’s Source Code", #selector(openWeb(_:)), target: self, object: "https://github.com/shamilhzm/lexi"))
        NSApp.helpMenu = help
        add(help, to: bar)

        return bar
    }

    private func add(_ menu: NSMenu, to bar: NSMenu) {
        let holder = NSMenuItem(title: menu.title, action: nil, keyEquivalent: "")
        holder.submenu = menu
        bar.addItem(holder)
    }
}

/// The Services menu, from any app with text selected (Info.plist, `NSServices`):
/// *Look Up in Lexi* and *Scan Text with Lexi*.
@MainActor
final class ServiceProvider: NSObject {
    private weak var owner: AppDelegate?
    init(owner: AppDelegate) { self.owner = owner }

    @objc(lookUp:userData:error:)
    func lookUp(_ pboard: NSPasteboard, userData: String?, error: AutoreleasingUnsafeMutablePointer<NSString?>) {
        guard let text = pboard.string(forType: .string) else { return }
        owner?.lookUp(text)
    }

    @objc(scanText:userData:error:)
    func scanText(_ pboard: NSPasteboard, userData: String?, error: AutoreleasingUnsafeMutablePointer<NSString?>) {
        guard let text = pboard.string(forType: .string) else { return }
        owner?.scan(text)
    }
}

// The learner's reminder (Reminders.swift). Pressed, it opens Üben; while Lexi is the
// app in front, it stays quiet, because the learner is already here.
extension AppDelegate: UNUserNotificationCenterDelegate {
    nonisolated func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                            withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([])
    }

    nonisolated func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                            withCompletionHandler completionHandler: @escaping () -> Void) {
        let link = (response.notification.request.content.userInfo["link"] as? String).flatMap(URL.init(string:))
        DispatchQueue.main.async {
            MainActor.assumeIsolated {
                if let link { self.application(NSApp, open: [link]) }
            }
        }
        completionHandler()
    }
}

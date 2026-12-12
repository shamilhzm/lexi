// The one window, and the web view inside it (docs/STORES.md, *macOS*).
//
// **One window, on purpose.** The learner's store lives in the page's memory and is
// written to IndexedDB as they work (src/store.ts). Two windows would be two stores
// writing over each other, which is how a grade gets lost. So there is one: closing it
// hides it, and the Dock icon brings it back as it was.
//
// **One horizontal axis.** Two-finger back and forward swipes are off. On the feed a
// horizontal drag opens a word's entry or its practice (VISION, *The gesture
// grammar*), and a second meaning for the same motion is the thing that grammar
// refuses. Back and forward are ⌘[ and ⌘].
//
// A browser supplies a great deal a bare WKWebView does not: `confirm()`, a file
// picker, downloads, links that open elsewhere. Each is supplied here, because the
// web build already relies on all of them (a restore asks `confirm()`, a backup is a
// download, the reminder is an .ics).
import AppKit
import UniformTypeIdentifiers
import WebKit

@MainActor
final class MainWindow: NSObject, NSWindowDelegate, WKNavigationDelegate, WKUIDelegate, WKDownloadDelegate, WKScriptMessageHandlerWithReply {
    let window: NSWindow
    let webView: WKWebView
    let backups: Backups
    private let schemeHandler: SchemeHandler

    /// The page has connected (src/lib/shell.ts) and answers commands.
    private var ready = false
    /// Commands that move the learner, held until the page is ready for them.
    private var pending: [[String: Any]] = []
    private var backupTimer: Timer?
    private var lastBackup = Date.distantPast
    private var offeredRestore = false
    private var evaluated = false
    private var downloadTargets: [ObjectIdentifier: URL] = [:]
    private var opensWhenDone = Set<ObjectIdentifier>()

    /// The paper, before the page has said what it is (src/index.css, `--color-bg`).
    static let paper = NSColor(srgbRed: 0xF4 / 255, green: 0xF1 / 255, blue: 0xE8 / 255, alpha: 1)
    static let zoomSteps: [CGFloat] = [0.75, 0.85, 1.0, 1.1, 1.25, 1.5, 1.75, 2.0]
    static let debug = ProcessInfo.processInfo.environment["LEXI_DEBUG"] == "1"

    /// One line on stderr for whoever runs the binary with `LEXI_DEBUG=1`: what the
    /// shell decided, so a backup, a restore offer or a link can be checked headless.
    static func log(_ text: String) {
        guard debug else { return }
        FileHandle.standardError.write(Data("[shell] \(text)\n".utf8))
    }

    static var version: String {
        let v = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "0"
        let sha = Bundle.main.object(forInfoDictionaryKey: "LexiBuildSha") as? String ?? "dev"
        return "\(v) (\(sha))"
    }

    init(backups: Backups) {
        self.backups = backups
        let csp = Bundle.main.object(forInfoDictionaryKey: "LexiContentSecurityPolicy") as? String ?? ""
        let web = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
        schemeHandler = SchemeHandler(root: web, csp: csp)

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(schemeHandler, forURLScheme: SchemeHandler.scheme)
        config.websiteDataStore = .default()
        config.preferences.isElementFullscreenEnabled = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.applicationNameForUserAgent = "LexiMac/\(Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "0")"
        if let url = Bundle.main.url(forResource: "shell", withExtension: "js"),
           let source = try? String(contentsOf: url, encoding: .utf8) {
            let script = source.replacingOccurrences(of: "__LEXI_SHELL_VERSION__", with: Self.version)
            config.userContentController.addUserScript(
                WKUserScript(source: script, injectionTime: .atDocumentStart, forMainFrameOnly: true, in: .page))
        }
        // For whoever runs the binary from a terminal (`LEXI_DEBUG=1`): the page's
        // console and errors go to stderr, and `LEXI_EVAL` is run once the page is
        // ready, its answer printed. Nothing of it exists in a normal launch.
        if Self.debug {
            config.userContentController.addUserScript(WKUserScript(source: """
                (() => {
                  const send = (level, args) => { try { window.webkit.messageHandlers.lexi.postMessage({ kind: 'log', level, text: args.map((a) => { try { return typeof a === 'string' ? a : JSON.stringify(a); } catch { return String(a); } }).join(' ') }); } catch {} };
                  for (const level of ['log', 'warn', 'error']) { const orig = console[level].bind(console); console[level] = (...a) => { send(level, a); orig(...a); }; }
                  addEventListener('error', (e) => send('error', [String(e.message), e.filename + ':' + e.lineno]));
                  addEventListener('unhandledrejection', (e) => send('error', ['unhandled rejection', String(e.reason)]));
                  document.addEventListener('securitypolicyviolation', (e) => send('error', ['CSP', e.violatedDirective, e.blockedURI]));
                })();
                """, injectionTime: .atDocumentStart, forMainFrameOnly: true, in: .page))
        }
        webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 1280, height: 820), configuration: config)

        let autosave = "Lexi main window"
        let hadFrame = UserDefaults.standard.string(forKey: "NSWindow Frame \(autosave)") != nil
        window = NSWindow(
            contentRect: NSRect(x: 0, y: 0, width: 1280, height: 820),
            styleMask: [.titled, .closable, .miniaturizable, .resizable],
            backing: .buffered, defer: false)
        super.init()

        config.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "lexi")

        window.title = "Lexi"
        window.titleVisibility = .hidden
        window.titlebarAppearsTransparent = true
        window.backgroundColor = Self.paper
        // The phone layout still works at this width, so a narrow window beside a
        // German text is Lexi as it is on a phone.
        window.minSize = NSSize(width: 380, height: 560)
        window.tabbingMode = .disallowed
        window.collectionBehavior.insert(.fullScreenPrimary)
        window.isReleasedWhenClosed = false
        window.delegate = self
        window.contentView = webView
        window.setFrameAutosaveName(autosave)
        if !hadFrame { window.center() }

        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.allowsBackForwardNavigationGestures = false
        webView.allowsMagnification = false
        webView.isInspectable = true
        webView.setValue(false, forKey: "drawsBackground")
        webView.underPageBackgroundColor = Self.paper
        let zoom = UserDefaults.standard.double(forKey: "zoom")
        webView.pageZoom = zoom > 0 ? CGFloat(zoom) : 1
        webView.load(URLRequest(url: SchemeHandler.home))

        NotificationCenter.default.addObserver(forName: NSApplication.didResignActiveNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated {
                guard let self, Date().timeIntervalSince(self.lastBackup) > 300 else { return }
                self.backup(tag: nil) { _ in }
            }
        }
    }

    func show() {
        if window.isMiniaturized { window.deminiaturize(nil) }
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    // MARK: - Talking to the page

    /// Send a command to the page (src/lib/shell.ts, `parseCommand`). A command that
    /// moves the learner waits for the page; a question gets nil until it is ready.
    func send(_ cmd: [String: Any], reply: ((Any?) -> Void)? = nil) {
        guard ready else {
            if let reply { reply(nil) } else { pending.append(cmd) }
            return
        }
        webView.callAsyncJavaScript("return await window.__lexiShell.handle(cmd);", arguments: ["cmd": cmd], in: nil, in: .page) { result in
            switch result {
            case .success(let value): reply?(value)
            case .failure: reply?(nil)
            }
        }
    }

    /// A command the learner gave from outside the page: show the window too.
    func command(_ cmd: [String: Any]) {
        show()
        send(cmd)
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping @MainActor @Sendable (Any?, String?) -> Void) {
        // Only the app's own page, in its own frame, may ask anything of the shell.
        let origin = message.frameInfo.securityOrigin
        guard message.frameInfo.isMainFrame, origin.protocol == SchemeHandler.scheme, origin.host == SchemeHandler.host,
              let body = message.body as? [String: Any], let kind = body["kind"] as? String else {
            replyHandler(nil, "refused")
            return
        }
        switch kind {
        case "ready":
            pageReady()
            replyHandler(true, nil)
        case "log" where Self.debug:
            FileHandle.standardError.write(Data("[page \(body["level"] ?? "")] \(body["text"] ?? "")\n".utf8))
            replyHandler(true, nil)
        case "theme":
            if let hex = body["bg"] as? String, let color = NSColor(hex: hex) { setPaper(color) }
            replyHandler(true, nil)
        case "backupInfo":
            replyHandler(backups.info(), nil)
        case "backupNow":
            backup(tag: nil) { _ in replyHandler(self.backups.info(), nil) }
        case "revealBackups":
            revealBackups()
            replyHandler(true, nil)
        case "changed":
            // The learner's state moved (src/lib/shell.ts): the widgets and the
            // reminder follow.
            refreshWidget()
            refreshReminder()
            replyHandler(true, nil)
        case "notifyState":
            Reminders.state { replyHandler($0, nil) }
        case "notifyRequest":
            // From the learner's own press on the reminder card (src/lib/reminder.ts).
            Reminders.request { [weak self] state in
                replyHandler(state, nil)
                self?.refreshReminder()
            }
        default:
            replyHandler(nil, "unknown")
        }
    }

    private func pageReady() {
        ready = true
        Self.log("page ready")
        // Once a launch: a script that reloads the page (a restore) must not run again.
        if Self.debug, !evaluated, let js = ProcessInfo.processInfo.environment["LEXI_EVAL"] {
            evaluated = true
            webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { result in
                let text: String
                switch result {
                case .success(let v): text = (try? JSONSerialization.data(withJSONObject: v, options: [.fragmentsAllowed])).flatMap { String(data: $0, encoding: .utf8) } ?? "\(v)"
                case .failure(let e): text = "error: \(e)"
                }
                FileHandle.standardError.write(Data("[eval] \(text)\n".utf8))
            }
        }
        let queued = pending
        pending.removeAll()
        for cmd in queued { send(cmd) }
        backupTimer?.invalidate()
        backupTimer = Timer.scheduledTimer(withTimeInterval: 15 * 60, repeats: true) { [weak self] _ in
            MainActor.assumeIsolated {
                self?.backup(tag: nil) { _ in }
                // The hours move on even when nothing else does, and so does the week
                // of reminders.
                self?.refreshWidget()
                self?.refreshReminder()
            }
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2) { [weak self] in
            guard let self else { return }
            self.offerRestoreIfEmpty()
            self.backup(tag: nil) { _ in }
            self.refreshWidget()
            self.refreshReminder()
        }
        // The cards for Spotlight, once a launch and after the rest has settled: the
        // rows are the whole corpus, and indexed again only when they change.
        if !indexed {
            indexed = true
            DispatchQueue.main.asyncAfter(deadline: .now() + 8) { [weak self] in self?.indexSpotlight() }
        }
    }

    // MARK: - The reminder (Reminders.swift) and Spotlight (Spotlight.swift)

    private var indexed = false

    /// Ask the page for the learner's reminder and schedule the week it describes.
    func refreshReminder() {
        guard ready else { return }
        send(["kind": "reminder"]) { value in
            guard let r = value as? [String: Any], r["ok"] as? Bool == true,
                  let rem = r["reminder"] as? [String: Any] else { return }
            Reminders.schedule(time: rem["time"] as? String, reviewedToday: rem["reviewedToday"] as? Bool ?? false,
                               title: rem["title"] as? String ?? "Lexi", body: rem["body"] as? String ?? "") { n in
                Self.log("reminders scheduled: \(n)")
            }
        }
    }

    private func indexSpotlight() {
        send(["kind": "cards"]) { value in
            guard let r = value as? [String: Any], r["ok"] as? Bool == true, let rows = r["cards"] as? [[Any]] else { return }
            Spotlight.index(rows) { Self.log("spotlight: \($0)") }
        }
    }

    // MARK: - The desktop widgets (WidgetDeck.swift, src/lib/widget.ts)

    private var widgetBusy = false
    private var widgetAgain = false

    /// Ask the page for the widgets' deck and write it. One request at a time; a
    /// change that lands meanwhile asks once more when it returns.
    func refreshWidget(done: (() -> Void)? = nil) {
        guard ready else { done?(); return }
        if widgetBusy { widgetAgain = true; done?(); return }
        widgetBusy = true
        send(["kind": "deck", "keep": WidgetDeck.keep()]) { [weak self] value in
            guard let self else { return }
            if let r = value as? [String: Any], r["ok"] as? Bool == true, let deck = r["deck"] {
                Self.log("widget deck: \(WidgetDeck.write(deck) ? "written" : "unchanged")")
            }
            self.widgetBusy = false
            done?()
            if self.widgetAgain {
                self.widgetAgain = false
                self.refreshWidget()
            }
        }
    }

    private func setPaper(_ color: NSColor) {
        window.backgroundColor = color
        webView.underPageBackgroundColor = color
    }

    // MARK: - Backups (Backups.swift has the rules)

    func backup(tag: String?, done: @escaping (Backups.Outcome?) -> Void) {
        guard ready else { done(nil); return }
        lastBackup = Date()
        send(["kind": "export"]) { [weak self] value in
            guard let self, let r = value as? [String: Any], r["ok"] as? Bool == true, let json = r["json"] as? String else {
                done(nil)
                return
            }
            let outcome = self.backups.write(json: json, empty: r["empty"] as? Bool ?? true, tag: tag)
            Self.log("backup\(tag.map { " (" + $0 + ")" } ?? ""): \(outcome)")
            done(outcome)
        }
    }

    /// The last copy before the app quits, and the last grade written first. Quitting
    /// fires no `pagehide`, so the page is asked to flush (src/lib/shell.ts, `export`).
    func finalBackup(_ done: @escaping () -> Void) {
        quitting = done
        // Five seconds at most: a page that never answers must not hold the quit.
        DispatchQueue.main.asyncAfter(deadline: .now() + 5) { [weak self] in self?.quit() }
        backup(tag: nil) { [weak self] _ in
            // The widgets keep showing words while Lexi is closed: give them the last word.
            self?.refreshWidget {
                // A moment for IndexedDB to commit what the flush started.
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) { self?.quit() }
            }
        }
    }

    private var quitting: (() -> Void)?
    private func quit() {
        let done = quitting
        quitting = nil
        done?()
    }

    func backUpNow() {
        guard ready else { return }
        backup(tag: nil) { [weak self] outcome in
            guard let self else { return }
            let alert = NSAlert()
            switch outcome {
            case .written:
                alert.messageText = "Backed up"
                alert.informativeText = "Lexi copied your progress to its Backups folder on this Mac."
            case .unchanged:
                alert.messageText = "Already backed up"
                alert.informativeText = "Nothing has changed since the last copy."
            case .refused(let why) where why == "nothing to keep yet":
                alert.messageText = "Nothing to back up yet"
                alert.informativeText = "Lexi starts keeping copies once there is something of yours in it: a saved word or a first answer."
            case .refused(let why):
                alert.messageText = "The backup wasn’t written"
                alert.informativeText = why
            case .none:
                alert.messageText = "The backup wasn’t written"
                alert.informativeText = "Your progress hasn’t finished loading. Try again in a moment."
            }
            alert.addButton(withTitle: "OK")
            alert.addButton(withTitle: "Show in Finder")
            alert.beginSheetModal(for: self.window) { resp in
                if resp == .alertSecondButtonReturn { self.revealBackups() }
            }
        }
    }

    func revealBackups() {
        try? FileManager.default.createDirectory(at: backups.dir, withIntermediateDirectories: true)
        if let latest = backups.latest {
            NSWorkspace.shared.activateFileViewerSelecting([latest.url])
        } else {
            NSWorkspace.shared.open(backups.dir)
        }
    }

    static let dateLabel: DateFormatter = {
        let f = DateFormatter()
        f.dateStyle = .full
        f.timeStyle = .short
        return f
    }()

    /// Storage that comes up empty beside a copy on disk: after a reinstall, a cleared
    /// WebKit store or a renamed app. Offered once per copy, never done unasked.
    private func offerRestoreIfEmpty() {
        guard !offeredRestore, let latest = backups.latest else { return }
        offeredRestore = true
        send(["kind": "status"]) { [weak self] value in
            guard let self, let r = value as? [String: Any], r["hydrated"] as? Bool == true, r["empty"] as? Bool == true,
                  UserDefaults.standard.string(forKey: "restore.declined") != latest.url.lastPathComponent else { return }
            Self.log("storage is empty: offering \(latest.url.lastPathComponent)")
            let alert = NSAlert()
            alert.messageText = "Restore your progress?"
            alert.informativeText = "Lexi is empty on this Mac, and its Backups folder has a copy of your work from \(Self.dateLabel.string(from: latest.date)). Restoring brings back your words, their schedule and your settings."
            alert.addButton(withTitle: "Restore")
            alert.addButton(withTitle: "Not Now")
            alert.beginSheetModal(for: self.window) { resp in
                if resp == .alertFirstButtonReturn {
                    self.restore(from: latest.url, confirmed: true)
                } else {
                    UserDefaults.standard.set(latest.url.lastPathComponent, forKey: "restore.declined")
                }
            }
        }
    }

    func chooseRestore() {
        show()
        let panel = NSOpenPanel()
        panel.allowedContentTypes = [.json]
        panel.directoryURL = backups.dir
        panel.message = "Choose a Lexi backup. What is on this Mac now is copied to the Backups folder first."
        panel.prompt = "Restore"
        panel.beginSheetModal(for: window) { [weak self] resp in
            guard resp == .OK, let url = panel.url else { return }
            self?.restore(from: url, confirmed: false)
        }
    }

    func restore(from url: URL, confirmed: Bool) {
        guard let json = try? String(contentsOf: url, encoding: .utf8) else {
            alert("That file couldn’t be read. Nothing was changed.")
            return
        }
        let run = { [weak self] in
            guard let self else { return }
            Self.log("restoring \(url.lastPathComponent)")
            // What is here now goes to disk first: a wrong restore is one restore away from undone.
            self.backup(tag: "before-restore") { _ in
                self.send(["kind": "restore", "json": json]) { value in
                    let r = value as? [String: Any]
                    if r?["ok"] as? Bool == true { return } // the page reloads onto the restored work
                    self.alert(r?["error"] as? String ?? "The backup couldn’t be restored. Nothing was changed.")
                }
            }
        }
        if confirmed { run(); return }
        let alert = NSAlert()
        alert.messageText = "Restore this backup?"
        alert.informativeText = "It replaces the words, schedule and settings on this Mac with the ones in “\(url.lastPathComponent)”. What is here now is copied to the Backups folder first."
        alert.addButton(withTitle: "Restore")
        alert.addButton(withTitle: "Cancel")
        alert.beginSheetModal(for: window) { resp in
            if resp == .alertFirstButtonReturn { run() }
        }
    }

    private func alert(_ text: String) {
        let a = NSAlert()
        a.messageText = text
        a.addButton(withTitle: "OK")
        a.beginSheetModal(for: window, completionHandler: nil)
    }

    // MARK: - Doors from outside: deep links and files

    /// `lexi://app/#/kurs/a1` opens that place; `lexi://lookup?q=Fernweh` looks a word up.
    func open(link url: URL) {
        guard url.scheme == SchemeHandler.scheme else { return }
        Self.log("link \(url.absoluteString)")
        show()
        if url.host == SchemeHandler.host {
            guard let fragment = url.fragment, fragment.hasPrefix("/") else { return }
            if ready {
                webView.callAsyncJavaScript("location.hash = h;", arguments: ["h": "#" + fragment], in: nil, in: .page, completionHandler: nil)
            } else {
                webView.load(URLRequest(url: URL(string: "lexi://app/#" + fragment) ?? SchemeHandler.home))
            }
        } else if url.host == "lookup" {
            let q = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems?.first { $0.name == "q" }?.value ?? ""
            send(["kind": "search", "text": q])
        }
    }

    /// A file dropped on the window or the Dock icon, or opened with Lexi from Finder:
    /// a backup is offered for restore (never restored unasked), a text is scanned.
    func open(file url: URL) {
        Self.log("file \(url.lastPathComponent)")
        show()
        guard let type = UTType(filenameExtension: url.pathExtension.lowercased()) else { return }
        if type.conforms(to: .json) {
            restore(from: url, confirmed: false)
        } else if type.conforms(to: .plainText) {
            // The scanner reads 20,000 characters (src/lib/shell.ts, `SCAN_MAX`); a file
            // far past that is a book, and the learner is better served by a chapter.
            let size = (try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
            guard size <= 2_000_000, let data = try? Data(contentsOf: url) else {
                alert("That text is too long to scan whole. Copy the part you want to read, then choose Go ▸ Scan a Text.")
                return
            }
            // UTF-8, or the Windows encoding older German texts were saved in.
            guard let text = String(data: data, encoding: .utf8) ?? String(data: data, encoding: .windowsCP1252) else { return }
            send(["kind": "scan", "text": text])
        }
    }

    // MARK: - Zoom

    func zoom(by step: Int) {
        let steps = Self.zoomSteps
        let now = webView.pageZoom
        let i = steps.enumerated().min { abs($0.element - now) < abs($1.element - now) }?.offset ?? 2
        let next = step == 0 ? 1 : steps[max(0, min(steps.count - 1, i + step))]
        webView.pageZoom = next
        UserDefaults.standard.set(Double(next), forKey: "zoom")
    }

    // MARK: - NSWindowDelegate

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        // Hidden, not closed: the page holds the learner's store (top of file).
        window.orderOut(nil)
        return false
    }

    // MARK: - WKNavigationDelegate

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        ready = false
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // The page's process died. Its store is in IndexedDB; a reload hydrates it.
        ready = false
        webView.reload()
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping @MainActor @Sendable (WKNavigationActionPolicy) -> Void) {
        if action.shouldPerformDownload { decisionHandler(.download); return }
        guard let url = action.request.url, let scheme = url.scheme?.lowercased() else { decisionHandler(.cancel); return }
        if scheme == SchemeHandler.scheme && url.host == SchemeHandler.host { decisionHandler(.allow); return }
        if ["about", "blob", "data"].contains(scheme) { decisionHandler(.allow); return }
        if scheme == "file" { decisionHandler(.cancel); open(file: url); return }
        if action.targetFrame?.isMainFrame == false { decisionHandler(.allow); return } // the CSP governs frames
        // Anything else leaves the app: a publisher's article, the source code, a
        // Shortcuts link. It opens where the Mac opens it, and the page stays.
        decisionHandler(.cancel)
        NSWorkspace.shared.open(url)
    }

    func webView(_ webView: WKWebView, decidePolicyFor response: WKNavigationResponse, decisionHandler: @escaping @MainActor @Sendable (WKNavigationResponsePolicy) -> Void) {
        decisionHandler(response.canShowMIMEType ? .allow : .download)
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) {
        download.delegate = self
    }

    func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) {
        download.delegate = self
    }

    // MARK: - WKDownloadDelegate

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping @MainActor @Sendable (URL?) -> Void) {
        let id = ObjectIdentifier(download)
        if suggestedFilename.lowercased().hasSuffix(".ics") {
            // A reminder is for Calendar (src/lib/reminder.ts): hand it straight over.
            let dir = FileManager.default.temporaryDirectory.appendingPathComponent("Lexi", isDirectory: true)
            try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            let url = dir.appendingPathComponent(suggestedFilename)
            try? FileManager.default.removeItem(at: url)
            downloadTargets[id] = url
            opensWhenDone.insert(id)
            completionHandler(url)
            return
        }
        let panel = NSSavePanel()
        panel.nameFieldStringValue = suggestedFilename
        panel.directoryURL = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask).first
        panel.canCreateDirectories = true
        panel.beginSheetModal(for: window) { [weak self] resp in
            guard resp == .OK, let url = panel.url else { completionHandler(nil); return }
            try? FileManager.default.removeItem(at: url) // the panel has already asked to replace it
            self?.downloadTargets[id] = url
            completionHandler(url)
        }
    }

    func downloadDidFinish(_ download: WKDownload) {
        let id = ObjectIdentifier(download)
        if opensWhenDone.remove(id) != nil, let url = downloadTargets[id] { NSWorkspace.shared.open(url) }
        downloadTargets[id] = nil
    }

    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        let id = ObjectIdentifier(download)
        opensWhenDone.remove(id)
        downloadTargets[id] = nil
        alert("The file couldn’t be saved: \(error.localizedDescription)")
    }

    // MARK: - WKUIDelegate: what a browser would have done

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url, url.scheme != SchemeHandler.scheme { NSWorkspace.shared.open(url) }
        return nil
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor @Sendable () -> Void) {
        let a = NSAlert()
        a.messageText = message
        a.addButton(withTitle: "OK")
        a.beginSheetModal(for: window) { _ in completionHandler() }
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor @Sendable (Bool) -> Void) {
        let a = NSAlert()
        a.messageText = message
        a.addButton(withTitle: "OK")
        a.addButton(withTitle: "Cancel")
        a.beginSheetModal(for: window) { resp in completionHandler(resp == .alertFirstButtonReturn) }
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor @Sendable (String?) -> Void) {
        let a = NSAlert()
        a.messageText = prompt
        let field = NSTextField(frame: NSRect(x: 0, y: 0, width: 280, height: 24))
        field.stringValue = defaultText ?? ""
        a.accessoryView = field
        a.addButton(withTitle: "OK")
        a.addButton(withTitle: "Cancel")
        a.beginSheetModal(for: window) { resp in completionHandler(resp == .alertFirstButtonReturn ? field.stringValue : nil) }
    }

    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor @Sendable ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.canChooseDirectories = parameters.allowsDirectories
        panel.canChooseFiles = true
        // The page's one file input is Settings' restore, so start where the copies are.
        if FileManager.default.fileExists(atPath: backups.dir.path) { panel.directoryURL = backups.dir }
        panel.beginSheetModal(for: window) { resp in completionHandler(resp == .OK ? panel.urls : nil) }
    }
}

extension NSColor {
    /// `#f4f1e8` or `#fff`, as index.css writes its tokens.
    convenience init?(hex: String) {
        var s = hex.trimmingCharacters(in: .whitespaces)
        guard s.hasPrefix("#") else { return nil }
        s.removeFirst()
        if s.count == 3 { s = s.map { "\($0)\($0)" }.joined() }
        guard s.count == 6, let v = UInt32(s, radix: 16) else { return nil }
        self.init(srgbRed: CGFloat((v >> 16) & 0xFF) / 255, green: CGFloat((v >> 8) & 0xFF) / 255, blue: CGFloat(v & 0xFF) / 255, alpha: 1)
    }
}

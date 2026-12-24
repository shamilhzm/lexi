// Serves the bundled web build at lexi://app/ (docs/STORES.md, *macOS*).
//
// **Why a scheme of its own, not a local web server.** IndexedDB belongs to an origin,
// and an origin includes the port. A server on 127.0.0.1 needs a free port on every
// launch, and the day that port is taken the learner opens Lexi on empty storage.
// `lexi://app` is the same origin on every launch, forever, so the storage under it
// is too. It is the iOS plan's choice as well (`capacitor://localhost`, STORES.md).
//
// What it serves is `Contents/Resources/web/`, a copy of `dist/` built the way
// Vercel builds it, so the app runs the bundle production runs. The two rewrites
// Vercel applies (vercel.json) are applied here too, and every HTML page carries
// production's Content-Security-Policy, read from Info.plist, where the build
// script copied it from vercel.json.
import Foundation
import WebKit

final class SchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "lexi"
    static let host = "app"
    static let home = URL(string: "lexi://app/")!

    private let root: URL
    private let csp: String
    /// Tasks WebKit has cancelled. Answering one throws, so a late read is dropped.
    private var stopped = Set<ObjectIdentifier>()

    init(root: URL, csp: String) {
        self.root = root.standardizedFileURL
        self.csp = csp
    }

    /// The file a URL names inside the bundle, or nil. Never anything outside it.
    func file(for url: URL) -> URL? {
        guard url.scheme == Self.scheme, url.host == Self.host else { return nil }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let candidate = root.appendingPathComponent(String(path.drop(while: { $0 == "/" }))).standardizedFileURL
        guard candidate.path.hasPrefix(root.path + "/") else { return nil }
        var isDir: ObjCBool = false
        if FileManager.default.fileExists(atPath: candidate.path, isDirectory: &isDir) {
            return isDir.boolValue ? candidate.appendingPathComponent("index.html") : candidate
        }
        // vercel.json: `/wort/:slug` → `/wort/:slug.html`, `/about` → `/about.html`.
        if candidate.pathExtension.isEmpty {
            let html = candidate.appendingPathExtension("html")
            if FileManager.default.fileExists(atPath: html.path) { return html }
        }
        return nil
    }

    static func mimeType(for file: URL) -> String {
        switch file.pathExtension.lowercased() {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json", "map": return "application/json; charset=utf-8"
        case "webmanifest": return "application/manifest+json"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "gif": return "image/gif"
        case "ico": return "image/x-icon"
        case "woff2": return "font/woff2"
        case "woff": return "font/woff"
        case "ttf": return "font/ttf"
        case "otf": return "font/otf"
        case "txt", "md": return "text/plain; charset=utf-8"
        case "xml": return "application/xml"
        case "wasm": return "application/wasm"
        case "mp3": return "audio/mpeg"
        case "ics": return "text/calendar; charset=utf-8"
        default: return "application/octet-stream"
        }
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let id = ObjectIdentifier(task)
        let file = self.file(for: url)
        let csp = self.csp
        // Read off the main thread: `detail.json` and the dictionary shards are
        // megabytes, and the window should not stutter while a lookup loads.
        DispatchQueue.global(qos: .userInitiated).async {
            let data = file.flatMap { try? Data(contentsOf: $0, options: .mappedIfSafe) }
            DispatchQueue.main.async {
                if self.stopped.remove(id) != nil { return }
                var headers = [
                    "Cache-Control": "no-cache",
                    "X-Content-Type-Options": "nosniff",
                ]
                guard let file, let data else {
                    let body = Data("Not found".utf8)
                    headers["Content-Type"] = "text/plain; charset=utf-8"
                    headers["Content-Length"] = String(body.count)
                    let res = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: headers)!
                    task.didReceive(res)
                    task.didReceive(body)
                    task.didFinish()
                    return
                }
                let mime = Self.mimeType(for: file)
                headers["Content-Type"] = mime
                headers["Content-Length"] = String(data.count)
                if mime.hasPrefix("text/html") && !csp.isEmpty {
                    headers["Content-Security-Policy"] = csp
                }
                let res = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
                task.didReceive(res)
                task.didReceive(data)
                task.didFinish()
            }
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        stopped.insert(ObjectIdentifier(task))
    }
}

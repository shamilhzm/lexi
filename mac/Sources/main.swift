// Lexi for macOS: the web build in a window (docs/STORES.md, *macOS*).
//
// The web is the product (VISION, *The web is the product, and a native shell only
// wraps it*). This app serves the very bundle production serves, from inside itself,
// and adds only what a browser tab cannot do for a local-first app: storage no
// browser evicts, a copy of the learner's work on the Mac's own disk, and doors from
// the rest of the Mac (the menu bar, a look-up hotkey, the Services menu). Every door
// opens a surface of the web app; none of them grades.
import AppKit

MainActor.assumeIsolated {
    let app = NSApplication.shared
    let delegate = AppDelegate()
    app.delegate = delegate
    app.setActivationPolicy(.regular)
    app.run()
}

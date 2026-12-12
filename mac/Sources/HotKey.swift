// A system-wide shortcut that brings Lexi forward with the search sheet open:
// ⌃⌥L, from any app. Reading German in a browser or a PDF, the learner asks
// "what is this word?" without leaving it for long.
//
// Carbon's `RegisterEventHotKey` is the one system API for this that needs no
// Accessibility permission: it watches for one key combination, never for typing.
// It is switched off from the Lexi menu, and the choice is remembered.
import Carbon.HIToolbox

final class HotKey {
    private var ref: EventHotKeyRef?
    private var handler: EventHandlerRef?
    private let action: () -> Void

    /// ⌃⌥L. Unclaimed by macOS (⌃Space and ⌃⌥Space switch input sources, which a
    /// learner with a German keyboard layout uses).
    static let keyCode = UInt32(kVK_ANSI_L)
    static let modifiers = UInt32(controlKey | optionKey)
    static let label = "⌃⌥L"

    init(action: @escaping () -> Void) {
        self.action = action
    }

    func register() -> Bool {
        guard ref == nil else { return true }
        var spec = EventTypeSpec(eventClass: OSType(kEventClassKeyboard), eventKind: UInt32(kEventHotKeyPressed))
        let me = Unmanaged.passUnretained(self).toOpaque()
        let status = InstallEventHandler(GetApplicationEventTarget(), { _, _, userData in
            guard let userData else { return noErr }
            let hotKey = Unmanaged<HotKey>.fromOpaque(userData).takeUnretainedValue()
            DispatchQueue.main.async { hotKey.action() }
            return noErr
        }, 1, &spec, me, &handler)
        guard status == noErr else { return false }
        let id = EventHotKeyID(signature: OSType(0x4C455849), id: 1) // 'LEXI'
        let ok = RegisterEventHotKey(Self.keyCode, Self.modifiers, id, GetApplicationEventTarget(), 0, &ref)
        if ok != noErr { unregister(); return false }
        return true
    }

    func unregister() {
        if let ref { UnregisterEventHotKey(ref) }
        if let handler { RemoveEventHandler(handler) }
        ref = nil
        handler = nil
    }
}

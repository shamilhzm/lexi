// The desktop widgets' extension (docs/STORES.md, *macOS*): *Wort der Stunde* and
// *der, die, das?*. Built into Lexi.app/Contents/PlugIns by scripts/mac/build.ts.
import SwiftUI
import WidgetKit

@main
struct LexiWidgets: WidgetBundle {
    init() {
        Heft.registerFonts()
    }

    var body: some Widget {
        HourWidget()
        QuizWidget()
    }
}

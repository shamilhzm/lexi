---
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
---

# The interface: das Heft

The look is an exercise book. Paper ground, Königsblau ink (`accent`), the yellow
highlighter (`key`/`mark`) for the one primary thing, the article highlighters (`.swash`
with `markColor`), red pen for corrections, `.karo` squared paper for the exam room,
`.lined` for writing, `.stamp` for a result. Bricolage Grotesque for display, IBM Plex
Mono for data. `docs/DESIGN.md` is the design system. The look before it is the tag
`classic-2026-11-26`.

- **Tailwind v4 drops a theme variable it never sees spelled out.** Never build
  `var(--color-${x})` at runtime; use a literal map (`LEVEL_INK`, `markColor`).
- **`Card` has one job: the study surface.** Group everything else with
  `components/ui/Band.tsx`, full-bleed rows separated by hairlines. A card inside a page that
  is itself a surface is a box in a box.
- **Layers render into `#layer-root` inside the shell at `z-40`**, under the bars at
  `z-50`, so the chrome never disappears. `components/Layer.tsx` is the sliding panel
  every sheet uses.
- At 1280 px and wider the readers and the word map lay out flat
  (`components/reader/Desk.tsx`). Its CSS is the lazy `desk.css`, never the boot sheet.
- **A press gets a reply** (`src/lively.css`, `components/Snips.tsx`; DESIGN §7, *Reactions*).
  A new answer key takes `data-verdict="right|wrong"`, and `<Snips />` inside the one that
  was picked and right. A reaction has no `from`, never loops for ever and is not on the
  boot path.
- Drive any layout on the iPhone Simulator before believing it works (the
  `lexi-persona-drive` skill), including at an iOS accessibility text size.

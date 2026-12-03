---
name: Retro-32-Bit-Soundtrack
version: 1.0.0
theme:
  mode: dark
  palette:
    canvas: "#1a0b2e"
    surface: "rgba(0, 0, 0, 0.85)"
    surfacePanel: "rgba(0, 0, 0, 0.60)"
    borderSubtle: "#2e1a47"
    primaryAccent: "#4af626"
    accentPink: "#ff2a6d"
    accentBlue: "#05d9e8"
    accentAmber: "#ffb03a"
    textMain: "#4af626"
    textMuted: "rgba(255, 255, 255, 0.72)"
    success: "#4af626"
    danger: "#ff0000"
  lightMode:
    canvas: "#efe7ff"
    surface: "rgba(255, 255, 255, 0.92)"
    borderSubtle: "#c9b8ea"
    primaryAccent: "#1c7a10"
    textMuted: "rgba(26, 11, 46, 0.75)"
typography:
  family: "'VT323', ui-monospace, 'Courier New', monospace"
  sizes:
    display: 3rem
    heading: 1.6rem
    body: 1.4rem
    label: 1rem
    caption: 0.85rem
  numbers: tabular-nums
spacing:
  unit: 4px
  scale: [4, 8, 12, 16, 20, 24, 32, 40]
radii:
  sm: 4px
  md: 8px
  lg: 12px
---

# Design Specification — Retro-32-Bit-Soundtrack

## 1. Visual Atmosphere & Philosophy

The interface is a **CRT terminal that happens to compose chiptunes**. Every screen decision answers one
question: would this look native on a 1994 beige monitor running a tracker at 2 a.m.?

- **Dark by default, light on demand.** `data-theme="dark"` is the canonical state; the light palette
  reuses the same token names so no component needs a second stylesheet. The chosen theme persists in
  `localStorage` and is applied before first paint to avoid a flash.
- **Phosphor as hierarchy.** `#4af626` green is the primary voice. Pink (`#ff2a6d`), cyan (`#05d9e8`)
  and amber (`#ffb03a`) are reserved for *state*, never decoration: kick, bass, secondary action, warning.
- **The frame is hardware.** A 960 px bordered console with an outer glow and a 10 px radius reads as a
  physical device. Content lives inside it; nothing floats over the page background.
- **Scanlines are texture, not noise.** The `.scanlines` overlay stays under 0.2 alpha in dark and
  0.06 in light so text contrast is never sacrificed for atmosphere.
- **Motion is mechanical.** 50 ms bar transitions, 200 ms button transitions, no easing curves longer
  than a frame budget. The visualizer must stay locked to `AudioContext.currentTime`, never to rAF drift.

## 2. Component Guidelines

| Component | Rule |
| --- | --- |
| Console (`#container`) | 4 px cyan border, 20 px glow, 10 px radius, `--surface-bg` fill, max-width 960 px. |
| Control button | 1.4 rem VT323, uppercase, 2 px accent border, transparent fill; hover inverts fill and text. |
| Accent variants | `.control-pink` = generate, `.control-blue` = export/share, `.control-red` = record, `.control-small` = utility. |
| Select / text input | Monospace only, `--select-bg` background, accent border, focus visible without layout shift. |
| Panel (`details.panel`) | Collapsible; summary is the section title in uppercase with a `+`/`−` marker. No nested panels. |
| Slider strip | Channel name, value readout in `tabular-nums`, then range. Double-click resets to factory value. |
| Visualizer bar | Flex-grown, 3–24 px wide, 4 px gap, `box-shadow: 0 0 5px currentColor`; height driven by analyser data. |
| Status line | Single uppercase sentence, terminal voice ("SİSTEM HAZIR."), never a spinner. |
| Status log | `aria-live="polite"` list, newest first, capped length, monospace timestamps. |
| Panel hint | 0.85 rem `--text-dim`, one line, keyboard shortcuts only — no prose paragraphs. |

Layout rules: 4 px spacing unit; every gap is a multiple of 4; flex-wrap before any horizontal scroll;
touch targets ≥ 40 px tall; the console must remain usable at 320 px width without clipped controls.

## 3. Do's & Don'ts

**Do**

- Do express state through the four accent tokens already defined in `css/main.css`.
- Do keep one visual idea per panel: settings, mixer, presets never share a surface.
- Do use uppercase VT323 for controls and sentence case for hints.
- Do render numbers with `font-variant-numeric: tabular-nums` so meters do not jitter.
- Do preserve both themes when adding any token; dark is authored first, light is derived.
- Do keep the DOM visualizer cheap: transform/height only, no layout thrash per frame.

**Don't**

- Don't introduce a second font family, icon font, or SVG icon set — glyphs and CSS shapes only.
- Don't add gradients, glassmorphism, drop shadows on text blocks, or rounded pill buttons.
- Don't use accent colors as backgrounds for large areas; they are strokes and glows.
- Don't animate anything the audio clock does not drive, except hover/focus feedback.
- Don't hardcode hex values inside components; always consume a `--token`.
- Don't let a panel exceed one screen height without collapsing the others.

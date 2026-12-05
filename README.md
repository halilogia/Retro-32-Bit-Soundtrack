<div align="center">

# 🎹 Retro 32-Bit Soundtrack Generator

**Zero-dependency procedural retro music synthesizer running entirely in your browser.**  
Every note, bassline, drum hit, and effect is synthesized in real time from mathematical waveforms via the Web Audio API & AudioWorklet — no audio samples, no runtime dependencies, no build step required.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-success.svg?logo=github)](https://halilogia.github.io/Retro-32-Bit-Soundtrack/)
[![Version](https://img.shields.io/badge/Version-2.1.0-0ea5e9.svg)](package.json)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/Runtime%20Dependencies-0-10b981.svg)](package.json)
[![Web Audio API](https://img.shields.io/badge/Web%20Audio-AudioWorklet%20%2B%20PWA-8b5cf6.svg)](ARCHITECTURE.md)

<br>

<img src="screenshots/preview.png" alt="Retro 32-Bit Soundtrack Generator UI" width="820" />

</div>

---

## ✨ Overview & Features

- **7 Procedural Genres:** `Arcade`, `Lo-Fi`, `Dark`, `Glitch`, `Synthwave`, `Chiptune`, and `Dungeon` — each with curated tempo, synthesis character, scale, and mixer defaults.
- **Algorithmic Composer:** Generates melodies, basslines, and drum patterns on the fly with configurable `16 / 32 / 64` step lengths, note duration (`0.25 – 8` steps), arpeggio modes (`Random`, `Up`, `Down`), and `11` musical scales.
- **3-Channel Mixer + Master Bus:** Per-channel `VOL`, `PAN`, `MUTE`, `REVERB`, and `DELAY` sends (`LEAD`, `BASS`, `DRUMS`), plus Master `VOL`, `MUTE`, `CRUSH` (bitcrush + soft saturation), 2-band shelf EQ (`±12 dB`), and live VU meters.
- **Procedural Effects:**
  - **Reverb:** Procedural impulse response with `SIZE` (`0.2 – 4.0 s`), `PRE` (pre-delay `0 – 200 ms`), and `DAMP` low-pass filter.
  - **Delay:** Tempo-synced divisions (`1/16`, `1/8`, `3/16`, `1/4`) with `FEEDBK` (capped for stability) and `DAMP`.
- **AudioWorklet DSP with Automatic Fallback:** Uses `AudioWorklet` for white noise and bitcrushing over HTTP/HTTPS, and gracefully falls back to pre-generated noise buffers and a 4096-point `WaveShaper` curve on `file://`.
- **Multi-Format Export:**
  - **WAV:** Offline 44.1 kHz 16-bit stereo PCM render (`OfflineAudioContext`).
  - **MIDI:** Standard 4-track `.mid` export (480 PPQN, Lead, Bass, GM Percussion on channel 9).
  - **Audio Recording:** Live master output capture to `.webm` / `.ogg` via `MediaRecorder`.
- **Presets & Sharing:** Save/load/delete presets in `localStorage`, import/export `.json` (with drag-and-drop), generate compressed shareable URLs, and auto-restore the last session.
- **PWA & Theme Support:** Installable Progressive Web App with offline Service Worker caching and persistent Light/Dark themes.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Audio Engine** | Web Audio API, `AudioWorklet`, `OfflineAudioContext`, `ConvolverNode`, `WaveShaperNode`, `MediaRecorder` |
| **Frontend** | Vanilla ES Modules (`type: "module"`), HTML5, CSS3 (Light/Dark theming) |
| **Offline / PWA** | Web App Manifest (`manifest.webmanifest`), Service Worker (`sw.js`) |
| **Dev Tooling** | Node.js `18+` (zero-dependency scripts for standalone bundling, icon generation, and checks) |

---

## 🚀 Installation & Quick Start

No `npm install` or external packages are required.

### Option 1: Modular HTTP Mode (Recommended)

ES modules and `AudioWorklet` require an HTTP server (also enables PWA offline features):

```bash
git clone https://github.com/halilogia/retro-32-bit-soundtrack.git
cd retro-32-bit-soundtrack

# Serve with Python or Node
python -m http.server 8123
# or
npx serve .
```

Open `http://localhost:8123` in your browser.

### Option 2: Standalone Single-File Build

Bundle all CSS, JS, and AudioWorklets into a single self-contained HTML file (`dist/retro-synth-standalone.html`):

```bash
npm run build
```

You can double-click `dist/retro-synth-standalone.html` directly via `file://` (uses automatic `WaveShaper` + buffer fallback if blob worklets are blocked).

### Development & Verification Scripts

```bash
npm run check   # Syntax and unit logic checks (zero dependencies)
npm run build   # Build dist/retro-synth-standalone.html
npm run icons   # Regenerate PNG PWA icons in assets/
```

### Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `SPACE` | Play / Pause |
| `R` | Generate new song |
| `M` | Toggle master mute |
| `W` | Export `.wav` |

---

## 📁 Project Structure

```text
Retro-32-Bit-Soundtrack/
├── index.html                 # Application shell
├── manifest.webmanifest       # PWA manifest
├── sw.js                      # Offline Service Worker
├── package.json               # Zero-dependency dev scripts (build, icons, check)
├── assets/                    # Vector & PNG PWA icons
├── css/
│   └── main.css               # UI styles (light & dark themes)
├── js/
│   ├── main.js                # Bootstrap, event wiring, shortcuts, session restore
│   ├── core/                  # Theory, scales, genres, composer, mixer, instruments, effects, engine
│   ├── io/                    # Download helpers, MIDI/WAV encoders, presets, recorder, URL share
│   ├── ui/                    # Controls, visualizer, mixer UI, settings, presets UI, status log, theme
│   └── worklets/              # AudioWorklet registry, noise-processor, crush-processor
├── tools/
│   ├── build.mjs              # Single-file HTML bundler
│   ├── check.mjs              # Syntax & pure logic test suite
│   └── make-icons.mjs         # PNG icon generator
├── docs/
│   └── KNOWLEDGE.md           # DSP formulas, MIDI & architecture notes
└── screenshots/               # UI preview assets
```

---

## 📚 Documentation & License

- [ARCHITECTURE.md](ARCHITECTURE.md) — Audio graph topology & module boundaries
- [DESIGN.md](DESIGN.md) — Visual design system & component specifications
- [CHANGELOG.md](CHANGELOG.md) — Release history
- [KNOWLEDGE.md](KNOWLEDGE.md) — Engineering invariants & conventions
- [ROADMAP.md](ROADMAP.md) & [TASKS.md](TASKS.md) — Planned improvements & task tracking

Licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE) for details.

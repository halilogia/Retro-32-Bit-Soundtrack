# Knowledge Base - Engineering Invariants & Gotchas

Durable engineering memory for Retro-32-Bit-Soundtrack. This file records **how the system must be
changed**, not how the DSP math works. Musical formulas, MIDI byte layouts and synthesis constants live
in [`docs/KNOWLEDGE.md`](docs/KNOWLEDGE.md); architecture lives in [`ARCHITECTURE.md`](ARCHITECTURE.md).

## 1. Architecture Invariants

1. **Static runtime, zero dependencies.** `index.html` loads ES modules directly. Node.js exists only for
   `tools/build.mjs`, `tools/check.mjs` and `tools/make-icons.mjs`. Never add a runtime package, bundler
   or CDN script that the app needs in order to make sound.
2. **The audio graph has one definition.** `createGraph()` in `js/core/engine.js` builds the graph for
   both the live `AudioContext` and the `OfflineAudioContext` used by WAV export. A second graph builder
   is a regression.
3. **Layering is one-way.** `core/` must not import from `ui/` or `io/` and must not touch the DOM.
   `ui/` may read core state but creates no audio nodes; it calls `engine.js`. `io/` handles files,
   storage and URLs only.
4. **`AudioContext.currentTime` is the only clock.** The sequencer uses a 25 ms `setTimeout` wake-up with
   a 120 ms schedule-ahead window. `setTimeout` may wake the scheduler; it must never time a note.
5. **Normalize at every boundary.** User input, presets, URL payloads and `localStorage` all pass through
   `sanitizeSettings()`, `sanitizeMixer()` or `sanitizeSequence()` before reaching the engine. Never trust
   imported JSON.
6. **Mixer changes are smoothed.** Apply parameters with `setTargetAtTime()` (10 ms gain/pan, 20 ms
   EQ/damp/crush). Direct `.value =` assignments on live faders cause clicks.
7. **The mixer schema is frozen by range.** Three channels (`lead`, `bass`, `drums`), delay feedback is
   capped at 0.85, pre-delay at 0.2 s, EQ at ±12 dB. Extend the sanitizer and the UI together, or the
   preset round-trip breaks.
8. **Export formats are contracts.** WAV is RIFF/WAVE, 16-bit PCM, interleaved stereo, 44-byte header.
   MIDI is SMF format 1, 480 ticks per quarter note, four tracks, channels 0/1/9. Any byte-layout change
   requires updating `tools/check.mjs` and the maintainer must approve it.
9. **Worklets always have fallbacks.** `retro-noise` falls back to a looped noise `AudioBuffer`;
   `retro-crush` falls back to a 4096-point `WaveShaper`. Both paths must stay functional.
10. **State is copied, not mutated.** `patchMixer()` returns a new state; `fitSequence()` copies tracks.
    UI listeners receive snapshots and must not mutate engine arrays.
11. **Persistence has one schema.** Presets and sessions use app `retro-32-bit-soundtrack`, version `2`,
    keys `retro-32-bit-soundtrack.presets.v2` / `retro-32-bit-soundtrack.session.v2`. Maximum 40 presets,
    24-character names; re-saving a name overwrites it.
12. **Themes consume tokens only.** Colors, spacing and radii come from CSS custom properties. Every new
    token needs a `[data-theme='light']` value in `css/main.css`.

## 2. Critical Gotchas

- **`file://` disables worklets and service workers.** Blob-based `audioWorklet.addModule()` is blocked,
  so the app must keep the WaveShaper and noise-buffer paths. The status line reports the active path.
- **Autoplay policy.** `AudioContext` starts suspended until a user gesture. `ensureContext()` resumes it;
  never construct a context during module evaluation.
- **Revoke blob URLs after registration.** `registry.js` revokes each worklet URL in `finally`. Removing
  that leaks memory and can fail on repeated context rebuilds.
- **The standalone build inlines worklet source.** `build.mjs` embeds the processor text in
  `globalThis.__RETRO_WORKLETS__`; the registry must prefer that object over `fetch`.
- **Offline render tolerates missing worklets.** `renderOffline()` catches processor-load failure and
  continues with fallbacks. Do not make WAV export depend on AudioWorklet support.
- **Reverb rebuilds are debounced.** `setSize()` schedules a new impulse response after 120 ms and caches
  up to six sizes. Rebuilding on every fader input will stall the main thread.
- **Delay feedback must stay below 0.85.** Higher values self-oscillate; the sanitizer clamps both stored
  and imported values.
- **Meter buffers match `fftSize`.** Meters use `fftSize = 256` and a -54 dB floor. Do not reuse an
  `AnalyserNode` buffer of a different length.
- **Hidden tabs drift.** On `visibilitychange`, `main.js` resumes the context and calls `resync()`.
  Removing this causes burst-scheduling when the tab returns.
- **Noise hits disconnect on a timer.** Each snare/hat creates a filter and gain pair released after
  `decay + 0.15 s`. Forgetting release leaks nodes during long sessions.
- **`localStorage` can throw.** Reads and writes are guarded; preset save surfaces a quota error, session
  save fails silently. Keep that distinction.
- **Service worker cache is versioned.** Bump `CACHE` in `sw.js` and add every new runtime file to
  `PRECACHE`; otherwise installed PWAs serve stale modules. Navigation is network-first, assets are
  cache-first, only same-origin `GET` requests are handled.
- **The bundler understands static syntax only.** `build.mjs` rewrites static `import`/`export` forms and
  `import.meta.url`. Dynamic imports, bare specifiers and unsupported export syntax fail the build.
- **A share link beats the saved session.** `boot()` loads `location.hash` first, then `loadSession()`.
  Malformed hashes return `null` instead of throwing.
- **Recording taps post-effects audio.** `MediaRecorder` uses `MediaStreamAudioDestinationNode` fed by the
  compressor, so CRUSH and EQ are included. The REC button is disabled until playback and only when the
  browser reports support.

## 3. Coding Conventions

- Vanilla ES modules, kebab-case filenames, `camelCase` functions, `UPPER_SNAKE` constants.
- Keep modules near 200 lines and one responsibility; split before adding a second concern.
- UI copy is Turkish and uppercase for terminal status lines. Code comments stay short and factual.
- No sample audio, no placeholder presets and no fabricated meter readings. Every displayed value is
  generated from the current sequence or mixer state.
- New behavior needs a pure-logic assertion in `tools/check.mjs`; browser-only behavior needs a manual
  smoke test.

## 4. Lessons Learned / Known Drift

- `ROADMAP.md` is intentionally retired; the active plan lives in `CHANGELOG.md` under **Güncel Plan**.
- `docs/KNOWLEDGE.md` is the DSP and file-format reference. This root file is the engineering rulebook;
  do not duplicate formulas here.
- The module count quoted in older prose drifts as files are added. Count `js/**/*.js` instead of trusting
  the number.
- `SKILLS.md` says "Vanilla TypeScript"; the actual source is plain JavaScript ES modules. The runtime
  contract is what counts.
- `check.mjs` uses a fake `AudioContext`, so graph topology and scheduling are testable without a browser.
  It does not prove audible output; WAV/MIDI exports still need a browser smoke test.

## 5. Verification

```bash
npm run check   # syntax + 309 pure-logic assertions, including bundle integrity
npm run build   # regenerate dist/retro-synth-standalone.html
```

Then serve over HTTP (`python -m http.server 8123`) and smoke-test: generate songs in several genres,
change steps/scale/arp, exercise mixer and theme, export WAV and MIDI, save/reload a preset, open a share
link, and reload offline. Report only what was observed.

## 6. Related Documents

- [`README.md`](README.md) - usage and feature surface
- [`ARCHITECTURE.md`](ARCHITECTURE.md) - graph, modules, timing model
- [`DESIGN.md`](DESIGN.md) - tokens, visual atmosphere, component rules
- [`docs/KNOWLEDGE.md`](docs/KNOWLEDGE.md) - synthesis formulas, MIDI/WAV notes
- [`CHANGELOG.md`](CHANGELOG.md) - released versions and current plan
- [`TASKS.md`](TASKS.md) - live checklist
- [`AGENTS.md`](AGENTS.md) - agent rules and verification gate

---

## 🧠 Ek Teknik Notlar ve Bilgi Tabanı

# 🧠 Knowledge Base - Retro 32-Bit Soundtrack Generator

## 🎵 Musical Scales & Math
- **Equal Temperament Note Formula**:
  $$f = 440 \times 2^{(n - 69) / 12}$$
- **Note Name → MIDI**: `midi = pitchClass + (octave + 1) * 12`, `#` +1, `b` -1 (ör. `C4` = 60, `A4` = 69)
- **Adım uzunluğu**: `60 / bpm / 4` saniye (16'lık nota). `normalizeSteps` yalnızca 16 / 32 / 64 kabul eder.
- **Genre BPM Profiles**:
  - **Arcade**: 140 BPM, Major / Pentatonic, hızlı 16'lık arpej.
  - **Lo-Fi**: 85 BPM, Major 7th hissi, yumuşak üçgen dalga, seyrek melodi (chance 0.3).
  - **Dark**: 110 BPM, Phrygian benzeri gam, detune'li sert bas (+10 cent), agresif filtre sarmalı.
  - **Glitch**: 160 BPM, kromatik gam, kısa zarf, filtre 100 Hz'e doğru lineer düşüş, %30 ek kick/snare.
  - **Synthwave**: 100 BPM, A minör, yavaş açılan sawtooth filtresi, uzun gate'li lead, güçlü delay.
  - **Chiptune**: 150 BPM, kısa square zarf (0.14 sn), yüksek geçiren filtre, reverb gönderimi 0.
  - **Dungeon**: 80 BPM, D minör, yavaş üçgen sweep, derin reverb (3.4 sn), düşük yoğunluklu ritim.

## 🎹 Note Gate (legato) Formülü
- `gate = max(attack + 0.01, min(noteLength × stepDuration, release))`
- `noteLength` 0.25 - 8 adım arasında, tür verisinde `sounds.lead.noteLength` / `sounds.bass.noteLength` olarak
  tanımlı (şarkı ayarı bunu geçersiz kılabilir).
- Zarf: `0 → level` (attack) → `level` (gate'e kadar) → `0.01` (gate + tail) → `0`; `tail = max(0.02, gate × 0.2)`.
  Osilatör `gate + tail` anında durur.

## 🥁 Drum Synthesis Formulas
- **Kick**: Sine wave starting at 150 Hz (Dark: 180 Hz) sweeping to 0.01 Hz in 500 ms via `exponentialRampToValueAtTime`.
- **Snare**: White noise (worklet veya hazır buffer) through a band-pass filter (1000 Hz, Lo-Fi: 800 Hz),
  200 ms decay, level 0.7 × genre drum level.
- **Hi-Hat**: White noise through a 5000 Hz high-pass, 50 ms decay, level 0.3 × genre drum level.
- **Drum level**: Lo-Fi 0.6, diğerleri 1.0.
- Gürültü vuruş başına yeniden üretilmez; paylaşımlı kaynak + vuruşa özel zarf kullanılır ve zincir
  `gate + 0.15 sn` sonrasında ayrıştırılır (grafik sızıntısı yok).

## 🌊 Effect Formulas
- **Reverb impulse response**: stereo buffer, `sample[i] = (random * 2 - 1) * exp(-4.5 * i / length)`,
  length = `size` saniye (0.2 - 4.0), 120 ms debounce ile yenilenir.
- **Pre-delay**: giriş ile convolver arasında `DelayNode`, 0 - 200 ms.
- **Damping**: `cutoff = 20000 * (700 / 20000) ^ damp`, `damp` 0 (açık) - 1 (koyu).
- **Delay**: `time = division * 60 / bpm`, bölümler 1/16, 1/8, 3/16, 1/4; geri besleme üst sınırı 0.85.
- **CRUSH knob (0 - 1)**: `bits = 16 - 12 * x`, `drive = 1 + 2.5 * x`, `wet = min(1, 1.6 * x)`.
  - Worklet yolu: `tanh(x * drive) / tanh(drive)` sonra `round(y * 2^bits) / 2^bits`.
  - WaveShaper yedeği: 4096 noktalı eğri, `curve[i] = round(tanh(input * drive) / tanh(drive) * 2^bits) / 2^bits`
    (`oversample = 'none'`, kuru/yaş `GainNode` çifti ile karıştırılır).
- **Master EQ**: 220 Hz `lowshelf` ve 3600 Hz `highshelf`, ±12 dB, `setTargetAtTime` ile 20 ms.

## 🎼 Scales & Arpeggiator
- Gamlar yarım ton aralıklarıyla tanımlanır: major/minor pentatonik, dorian, phrygian dominant, doğal minör,
  harmonik minör, lydian, mixolydian, blues, kromatik (+ türün kendi gamı).
- Kök nota türün melodi gamının ilk notasından gelir (`rootOf`), 2 oktav (4 ve 5) üretilir.
- Bas için kök bir oktav altı + beşli kullanılır: `[root-24, root-12, root-5]`.
- **Arpej**: `up`/`down` modlarında her adıma nota düşer, imleç gam dizisi üzerinde yönlü olarak ilerler;
  `random` modunda türün `melodyChance` olasılığı kullanılır.

## 🎼 MIDI File Format Notes (SMF)
- Chunk yapısı: `MThd` (6 bayt: format, parça sayısı, bölme) ve tek parça başına `MTrk`.
  **Chunk uzunlukları 4 baytlık sabit sayıdır**, değişken uzunluk (VLQ) yalnızca delta zamanlarındadır.
- Meta olay biçimi: `FF <tip> <uzunluk VLQ> <veri>`; `FF 2F 00` = End of Track.
- Tempo `FF 51 03 <mikrosaniye>`; ölçü imzası `FF 58 04 <pay> <üs payı> 24 8`; tonalite `FF 59 02 00 00`.
- Bu proje: 480 tick/ölçü, 16'lık = 120 tick, format 1, 4 parça
  (tempo/meta, lead kanal 0, bas kanal 1, GM perküsyon kanal 9). Döngü uzunluğu dizinin adım sayısından gelir.
- GM perküsyon eşlemesi: kick = 36, snare = 38, hi-hat = 42.

## 💾 WAV Notes
- `RIFF` / `WAVE` / `fmt ` (16 bayt, PCM=1) / `data` başlıkları, 44 bayt toplam.
- 16-bit örnekler `sample < 0 ? sample * 0x8000 : sample * 0x7fff` ile yazılır, kanallar örtüşür (interleaved).
- Ses `OfflineAudioContext` içinde 44.1 kHz stereo render edilir, iki döngü + 2.5 sn kuyruk payı planlanır.

## 🧩 Mimari Notlar
- `AudioContext.currentTime` tek zaman kaynağıdır; 25 ms bakış pencereli `setTimeout` zamanlayıcısı
  120 ms ileriye notaları planlar.
- Görselleştirici olayları zaman damgalı kuyrukta tutulur ve `requestAnimationFrame` içinde eşleştiğinde oynatılır.
- Ses düğümleri fader değişimlerinde `setTargetAtTime` ile yumuşatılır (tıkırtı önleme).
- AudioWorklet kaynakları `Blob` URL olarak `addModule` ile yüklenir; modüler sürümde dosya ayrıca `fetch` edilmez,
  paketlenmiş sürümde kaynak metin olarak gömülüdür.
- `file://` üzerinde blob tabanlı `addModule` engellendiği için gürültü hazır buffer'a, CRUSH ise `WaveShaper`'a
  düşer; arayüz bunu `İŞLEMCİ: WAVESHAPER · GÜRÜLTÜ: BUFFER` satırıyla bildirir.
- Tema, `<head>` içindeki küçük bir betikle açılışta belirlenir (yanlış tema flaşı olmaz) ve
  `localStorage` anahtarında saklanır.

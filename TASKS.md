# TASKS — Retro-32-Bit-Soundtrack

Live checklist. One line per task, `- [ ]` / `- [x]`, no prose. Session detail lives in `brain/tasks.md`.

## Now

- [ ] Verify `npm run check` passes on a clean clone (no cached worklet bundles).
- [ ] Audit mixer strip keyboard access: every slider reachable by Tab, arrows adjust by 1 unit.
- [ ] Confirm light theme contrast on `.panel-hint` and `.status-log` (target ≥ 4.5:1).

## Next

- [ ] Add a regression test for preset URL-hash round-trip (`share.js` encode → decode → deep equal).
- [ ] Measure offline render time for a 2-minute song at 44.1 kHz; log in `brain/knowledge.md`.
- [ ] Document genre parameter ranges in `docs/KNOWLEDGE.md` (currently only in `core/genres.js`).

## Later

- [ ] Optional: second visualizer mode driven by the master analyser instead of per-step notes.
- [ ] Optional: MIDI import so an existing melody can seed the procedural composer.

## Done

- [x] Split engine into 25 ES modules with a zero-dependency bundler (`tools/build.mjs`).
- [x] Bitcrush AudioWorklet with WaveShaper fallback for browsers without worklet support.
- [x] Reverb and delay buses shared by all channel strips.
- [x] WAV (16-bit PCM) and MIDI (SMF) export.
- [x] Preset save/load, JSON import/export, base64url share links.
- [x] PWA manifest, service worker cache, procedural icons.
- [x] Dark/light theme with pre-paint restore.

## Rules

- A task moves to Done only after `npm run check` and a manual browser smoke test.
- No task may add a runtime dependency; the app ships as static files.
- If a task grows past one module, split it before starting.

## 📋 Ek Görevler (Önceki Notlardan)

- [ ] Melodi editörü (piyano klavyesi + adım ızgarası)
- [ ] Akor ilerlemesi ve akor kurucu
- [ ] Çoklu desen / zincirleme (A-B-C bölümleri)
- [ ] Davul deseni editörü
- [ ] MIDI içe aktarım (ayrıştırıcı)
- [ ] Kanal solo, stem export, PNG görselleştirme dışa aktarımı
- [ ] GitHub Actions (check + build) ve sürüm paketleri
- [ ] Test kapsamı: DOM taklidi ile arayüz testleri
- [ ] WAV dışa aktarım seçeneği
- [ ] Özel ölçek seçici (Dorian, Phrygian Dominant, Pentatonic)
- [ ] GitHub Actions ile otomatik `check` + `build`

## ✅ Tamamlanan Arşiv Maddeleri

- [x] Şarkı ayarları: 16/32/64 adım, nota uzunluğu, arpej yönü, 11 ölçek
- [x] Yeni türler: Synthwave, Chiptune, Dungeon Synth + tür başına mixer varsayılanları
- [x] Kanal PAN, master EQ (2 bant), reverb pre-delay
- [x] WaveShaper tabanlı CRUSH yedeği (`file://` dahil her ortamda çalışır)
- [x] WAV dışa aktarım (OfflineAudioContext, 16-bit stereo)
- [x] Paylaşım bağlantısı, preset sürükle-bırak, açık/koyu tema, durum geçmişi
- [x] Sürgü çift tıklama geri bildirimi, `W` kısayolu, klavyeyle mixer gezinme stili
- [x] Testler: 309 birim kontrolü + 3 tarayıcı senaryosunda 56 kontrol
- [x] MIDI export (`.mid`, 480 tpq, 4 tracks, GM percussion) - v2.0.0
- [x] Preset save/load with localStorage + JSON import/export - v2.0.0
- [x] Session restore on page load - v2.0.0
- [x] Mixer: per-channel volume, mute, reverb send, delay send - v2.0.0
- [x] Master chain: volume, mute, CRUSH (bitcrush AudioWorklet) - v2.0.0
- [x] Reverb (procedural impulse) and tempo-synced delay buses - v2.0.0
- [x] VU meters per channel and master - v2.0.0
- [x] AudioWorklet noise source (replaces per-hit buffer allocation) - v2.0.0
- [x] Split `index.html` into 17 ES modules + `css/main.css` - v2.0.0
- [x] PWA: manifest, service worker, procedurally generated PNG icons - v2.0.0
- [x] Zero-dependency single-file bundler (`tools/build.mjs`) - v2.0.0
- [x] Zero-dependency test harness (`tools/check.mjs`, ~190 checks) - v2.0.0
- [x] Responsive layout (640px breakpoint) - v2.0.0
- [x] Web Audio API procedural synthesis engine with 4 genres (Arcade, Lo-Fi, Dark, Glitch).
- [x] Real-time audio visualizer.
- [x] Direct browser recording with MediaRecorder.
- [x] GPL-3.0 License setup.
- [x] v2.0.0: index.html 17 ES modülüne bölündü
- [x] v2.0.0: Mixer (vol/mute + reverb/delay gönderimleri) ve master CRUSH
- [x] v2.0.0: MIDI dışa aktarımı
- [x] v2.0.0: Preset kaydet/yükle + JSON paylaşımı + oturum geri yükleme
- [x] v2.0.0: AudioWorklet (gürültü + bitcrush) ve yedek kaynak
- [x] v2.0.0: PWA (manifest, service worker, ikonlar)
- [x] v2.0.0: Tek dosya paket üreticisi ve test paketi
- [x] Mobil uyumluluk iyileştirmeleri
- [x] Yeni müzik türü ekleme altyapısı (veri tabanlı)
- [x] Proje yapısı oluşturuldu
- [x] 4 farklı müzik türü implementasyonu
- [x] Görselleştirici eklendi
- [x] Ses kayıt özelliği eklendi
- [x] Dokümantasyon tamamlandı

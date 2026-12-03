# Walkthrough

## Proje Kurulumu

**Modüler sürüm (geliştirme):**

1. Klasörde bir statik sunucu başlatın: `python -m http.server 8123`
2. Tarayıcıda `http://localhost:8123` adresini açın
3. Service worker etkinse uygulama çevrimdışı da çalışır

**Tek dosya sürümü (dağıtım):**

1. Gerekirse `npm run build` çalıştırın
2. `dist/retro-synth-standalone.html` dosyasını çift tıklayıp açın

## Önemli Dosyalar

- `index.html` - Uygulama iskeleti
- `js/main.js` - Önyükleme ve olay bağlama
- `js/core/engine.js` - `createGraph()`, transport, zamanlayıcı, çevrimdışı render
- `js/core/genres.js` - Tür verileri (ses + mixer varsayılanları)
- `js/core/scales.js` - Gam tanımları
- `js/core/composer.js` - Prosedürel beste üretimi ve dizi döşeme
- `js/core/song-settings.js` - Şarkı ayarları şeması
- `js/core/mixer-state.js` - Mixer şeması
- `js/core/effects.js` - Reverb (pre-delay), delay ve master EQ
- `js/core/crush.js` - CRUSH işleyicisi (worklet + WaveShaper yedeği)
- `js/worklets/` - AudioWorklet işlemcileri
- `js/io/midi.js` - MIDI dosya üretimi
- `js/io/wav.js` - WAV kodlayıcı
- `js/io/share.js` - Paylaşım bağlantısı
- `js/io/presets.js` - Preset deposu
- `tools/check.mjs` - Test paketi
- `tools/build.mjs` - Tek dosya paket üreticisi
- `sw.js` - Service worker (PRECACHE listesini güncelleyin!)
- `docs/KNOWLEDGE.md` - Formüller ve dosya formatı notları

## Nasıl Çalışır

### Ses Sentezi

1. `SequencerEngine` ilk `play()` çağrısında `AudioContext`'i ve `createGraph()` ile node grafiğini kurar
2. Üç kanal şeridi (LEAD, BASS, DRUMS) gain → panner üzerinden master'a, gönderimleri reverb/delay bus'larına bağlar
3. Master zinciri: mix → master gain → CRUSH (worklet/WaveShaper) → EQ → kompresör → çıkış + kayıt hattı
4. 25 ms'lik zamanlayıcı 120 ms ileriye notaları planlar, `AudioContext.currentTime` saat kaynağıdır
5. WAV dışa aktarımı aynı `createGraph()` ile `OfflineAudioContext` içinde iki döngü render eder

### Mixer Davranışı

- Fader, pan ve mute değişiklikleri 10 ms'lik `setTargetAtTime` ile uygulanır (tıkırtı yok)
- Gönderimler post-fader'dır: susturulmuş kanal efektlere de sinyal göndermez
- Fader çift tıklaması fabrika değerine döner ve etikette yanıp sönen ↺ işareti gösterir
- Preset yüklendiğinde tüm kontroller güncellenir; tür değişimi türün mixer varsayılanlarını yükler

### Müzik Türleri

| Tür | BPM | Melodi Dalga | Filtre (baş → son) | Bas Dalga |
| --- | --- | --- | --- | --- |
| Arcade | 140 | Sawtooth | 800 → 3000 Hz | Square |
| Lo-Fi | 85 | Triangle | 400 → 1200 Hz | Sine |
| Dark | 110 | Sawtooth | 200 → 4000 Hz (+10 cent detune) | Sawtooth |
| Glitch | 160 | Square | 2000 → 500 → 100 Hz (lineer) | Triangle |
| Synthwave | 100 | Sawtooth | 500 → 4200 → 1400 Hz | Sawtooth |
| Chiptune | 150 | Square | 8000 → 6500 → 6000 Hz | Triangle |
| Dungeon | 80 | Triangle | 700 → 1600 → 500 Hz | Sine |

### Preset Formatı

```json
{
  "app": "retro-32-bit-soundtrack",
  "version": 2,
  "name": "NEON DRIVE",
  "createdAt": "2026-09-27T...",
  "genre": "arcade",
  "settings": { "steps": 32, "noteLength": 4, "arp": "random", "scaleId": "genre" },
  "mixer": { "master": {}, "channels": {}, "reverb": {}, "delay": {}, "eq": {} },
  "sequence": { "melody": [], "bass": [], "drums": [] }
}
```

## Notlar

- Kulaklık kullanımı önerilir
- Chrome/Edge/Firefox desteklenir; Safari'de AudioWorklet desteği tarayıcı sürümüne bağlıdır
- `file://` üzerinde AudioWorklet yüklenemez: gürültü hazır buffer'a, CRUSH WaveShaper'a düşer
- Kayıt için tarayıcı izni gerekebilir

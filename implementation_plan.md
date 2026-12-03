# Uygulama Planı

## Mevcut Durum

v2.0.0 yayında: modüler mimari, mixer + efektler, MIDI dışa aktarımı, preset sistemi, PWA.

## Hedefler

1. Melodi editörü (piyano klavyesi + adım ızgara)
2. Akor ilerlemesi ve desen zincirleme
3. MIDI içe aktarım
4. Otomatik yayın (GitHub Actions)

## Teknik Kararlar

| Karar | Seçim | Gerekçe |
| --- | --- | --- |
| Ses Motoru | Web Audio API + AudioWorklet | Tarayıcı tabanlı, bağımlılık yok, gerçek zamanlı kontrol |
| Framework | Vanilla JS (ES modülleri) | Sıfır bağımlılık, doğrudan denetlenebilir |
| Derleme | Yok (paketleyici hariç) | `npm` olmadan çalışır; paket isteğe bağlı |
| Paketleme | `tools/build.mjs` (kendi yazdığımız) | Sıfır bağımlılık, ES modüllerini tek dosyaya gömer |
| Kayıt Formatı | WebM/Opus (MediaRecorder) | Tarayıcı desteği geniş, gerçek zamanlı |
| Reverb | ConvolverNode + üretilen IR | Doğal yankı, prosedürel, ayar aralığı geniş |
| Delay | DelayNode + geri besleme + alçak geçiren | Ucuz, tempoya senkron, sönümlenebilir |
| Bitcrush | AudioWorklet + WaveShaper yedeği | İş parçacığını meşgul etmez; worklet yoksa da CRUSH çalışır |
| Konum | StereoPannerNode | Kanal bazlı pan, merkez detent |
| Master ton | İki bantlı shelf EQ | Bas/treble için ±12 dB |
| Dışa aktarım | OfflineAudioContext → WAV | Gerçek zamanlı kayıt gerekmez, tam dijital doğruluk |
| Gürültü | AudioWorklet veya hazır buffer | Vuruş başına buffer tahsisi yerine paylaşımlı kaynak |
| Preset | localStorage + JSON dosya | Kalıcı, paylaşılabilir, sunucu gerektirmez |
| Font | VT323 (CDN, engelleyici değil) | Retro görünüm; çevrimdışıyken monospace'e düşer |
| PWA | Service worker + manifest | Çevrimdışı çalışma, kurulabilirlik |

## Sonraki Adımlar

1. `file://` için WaveShaper tabanlı CRUSH yedeği
2. WAV dışa aktarım (OfflineAudioContext ile çevrimdışı render)
3. Nota uzunluğu / legato ve arpej yönü parametreleri
4. Melodi editörü (piyano klavyesi + adım ızgarası)
5. GitHub Actions iş akışı (`check` + `build`), sürüm paketleri, GitHub Pages

# 🎬 Miriadion - Video Converter

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-prototype-yellow.svg)]()

## ✅ FULLY FUNCTIONAL - TAM FONKSİYONEL

**Bu uygulama artık gerçek video dönüştürme yapabiliyor!**  
FFmpeg.wasm entegrasyonu ile tarayıcıda gerçek video dönüştürme işlemleri yapılabilir.

## 📖 Açıklama

Miriadion, tarayıcı tabanlı bir video dönüştürme aracı olarak tasarlanmıştır. Modern ve kullanıcı dostu bir arayüz sunar.

## ✨ Özellikler

- 🎥 **Gerçek Video Dönüştürme**: FFmpeg.wasm ile tarayıcıda çalışır
- 🎨 Modern ve responsive tasarım
- 📱 Mobil uyumlu arayüz
- 🖱️ Sürükle-bırak (drag & drop) desteği
- 🎯 Format seçimi (MP4, WebM, AVI, MOV)
- 📊 Kalite seçenekleri (720p, 1080p, 1440p, 2160p)
- 📁 Dosya bilgilerini görüntüleme
- 🔔 Bildirim sistemi
- 🔒 XSS koruması ile güvenli
- 📦 Modüler kod yapısı (ayrı CSS/JS dosyaları)
- ✅ Unit testler

## 🚧 Geliştirilmekte Olan Özellikler

- ⏳ Batch işleme (çoklu dosya)
- ⏳ Video düzenleme özellikleri
- ⏳ Progressive Web App (PWA) desteği
- ⏳ Çoklu dil desteği

## 🚀 Kurulum ve Kullanım

### Hızlı Başlangıç

1. **Projeyi klonlayın:**
```bash
git clone https://github.com/yourusername/miriadion.git
cd miriadion
```

2. **Bağımlılıkları yükleyin (opsiyonel - testler için):**
```bash
npm install
```

3. **Yerel sunucu başlatın:**
```bash
# npm ile
npm start

# veya Python ile
python -m http.server 8000

# veya npx ile
npx serve .
```

4. **Tarayıcıda açın:**
- `http://localhost:3000` (npm start)
- `http://localhost:8000` (Python)

### Testleri Çalıştırma

```bash
# Tüm testleri çalıştır
npm test

# Test coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

### Desteklenen Tarayıcılar

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📋 Sistem Gereksinimleri

- Modern web tarayıcısı
- JavaScript etkin olmalı
- İnternet bağlantısı (gelecekte offline desteği planlanıyor)

## ⚠️ Sınırlamalar

- **Maksimum dosya boyutu:** 500MB
- **Desteklenen formatlar:** Sadece video dosyaları (video/*)
- **İşlevsellik:** Gerçek dönüştürme henüz mevcut değil

## 🛠️ Geliştirme

### Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'i push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

### Geliştirme Öncelikleri

1. **Tamamlandı:** ✅ FFmpeg.wasm entegrasyonu ile gerçek dönüştürme
2. **Tamamlandı:** ✅ Güvenlik iyileştirmeleri (XSS koruması)
3. **Tamamlandı:** ✅ Unit test coverage
4. **Tamamlandı:** ✅ Modüler kod yapısı
5. **Devam Ediyor:** ⏳ PWA dönüşümü
6. **Planlanan:** 📋 Batch işleme

## 📚 Dokümantasyon

Detaylı teknik analiz ve iyileştirme önerileri için [PROJE_ANALIZ_RAPORU.md](PROJE_ANALIZ_RAPORU.md) dosyasına bakın.

## 📁 Proje Yapısı

```
miriadion-main/
├── css/
│   └── styles.css          # Tüm stiller
├── js/
│   ├── app.js              # Ana uygulama mantığı
│   └── converter.js        # FFmpeg.wasm entegrasyonu
├── tests/
│   └── app.test.js         # Unit testler
├── index.html              # Ana HTML dosyası
├── package.json            # NPM yapılandırması
├── README.md               # Bu dosya
├── LICENSE                 # Apache 2.0 lisansı
├── .gitignore             # Git ignore kuralları
└── PROJE_ANALIZ_RAPORU.md # Detaylı teknik analiz
```

## 🐛 Bilinen Sorunlar

- Büyük dosyalar (>200MB) yavaş işlenebilir
- Safari'de bazı video codec'leri desteklenmeyebilir
- Mobile cihazlarda bellek sınırlamaları olabilir

## 📝 Lisans

Bu proje Apache License 2.0 ile lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🤝 Destek

- **Issues:** [GitHub Issues](https://github.com/yourusername/miriadion/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/miriadion/discussions)

## 🔮 Gelecek Planları

- [x] FFmpeg.wasm entegrasyonu ✅
- [x] Gerçek video dönüştürme ✅
- [x] Modüler kod yapısı ✅
- [x] Unit testler ✅
- [x] XSS koruması ✅
- [ ] Batch işleme (çoklu dosya)
- [ ] Video düzenleme özellikleri
- [ ] PWA desteği
- [ ] Çoklu dil desteği
- [ ] Backend API (büyük dosyalar için)
- [ ] Video önizleme
- [ ] Subtitle desteği

---

**Not:** Bu proje aktif geliştirme aşamasındadır. Feedback ve katkılarınızı bekliyoruz!
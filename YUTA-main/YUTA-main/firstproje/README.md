# YuTa Restaurant Web — İlk Prototip (firstproje)

QR menü platformunun **ilk prototipi**. Tek bir `App.tsx` bileşeni üzerinde, restoranlar için hazırlanmış **menü tasarım galerisini** ve **anlık QR kod üretimini** sergiler. Daha sonra geliştirilen [WebSitesi (QR Menu Studio)](../../../WebSitesi-main/WebSitesi-main) platformunun temelini oluşturur.

## 🍽️ Proje Hakkında

`yuta-restaurant-web`, farklı menü tasarımlarının (Modern Minimalist, Vintage Klasik vb.) kategorilere ayrılarak sunulduğu tek sayfalık bir vitrindir. Kullanıcı tasarımları inceleyebilir, popüler olanları görebilir ve `qrcode` kütüphanesi ile oluşturulan QR kodları görüntüleyebilir.

<p align="center">
  <img src="./public/logo512.png" alt="Yuta Restaurant Logo" width="120" />
</p>

## ✨ Özellikler

- **Menü Tasarım Galerisi** — kategorilere göre filtrelenebilen tasarım kartları
- **Anlık QR Kod Üretimi** — `qrcode` ile dinamik QR oluşturma
- **Bölüm Navigasyonu** — ana sayfa, tasarımlar ve iletişim bölümleri arası geçiş
- **Animasyonlar** — Framer Motion ile akıcı geçişler
- **Responsive Tasarım** — mobil ve masaüstü uyumlu

## 🚀 Teknolojiler

- React 19 + TypeScript
- Create React App (react-scripts)
- Framer Motion (animasyonlar)
- Lucide React (ikonlar)
- qrcode (QR kod üretimi)

## 🗂️ Proje Yapısı

```
firstproje/
├── public/            # Statik dosyalar (favicon, manifest, logolar)
└── src/
    ├── App.tsx        # Tüm uygulama mantığı ve menü galerisi
    ├── index.tsx      # Giriş noktası
    └── *.css          # Stiller
```

## 🛠️ Kurulum

**Gereksinim:** Node.js >= 18

```bash
npm install
npm start          # http://localhost:3000
```

## 📜 Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm start` | Geliştirme modunda çalıştırır |
| `npm test` | Testleri interaktif watch modunda başlatır |
| `npm run build` | Production derlemesi (`build/`) oluşturur |

## 📌 Not

Bu, projenin erken aşama prototipidir. Güncel ve kapsamlı sürüm için **WebSitesi (Yuta Restaurant QR Menu Studio)** projesine bakın.

---

*YuTa Restaurant QR menü ekosisteminin bir parçasıdır.*

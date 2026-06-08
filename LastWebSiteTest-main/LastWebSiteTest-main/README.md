# QR Menü Web Sitesi

Restoranlar için **çok dilli, tek sayfalık QR menü vitrini**. Müşteriye yönelik bu site; karşılama bölümü, menü listesi ve QR kod erişim alanından oluşur. Vite ile hızlı geliştirme ve i18next ile çoklu dil desteği sunar.

## 🍽️ Proje Hakkında

`qrmenuwebsite`, masaya yerleştirilen QR kodun yönlendirdiği müşteri arayüzüdür. Tek sayfa üzerinde restoranın menüsünü modern ve mobil uyumlu bir şekilde sergiler. i18next sayesinde ziyaretçinin diline göre içerik otomatik uyarlanabilir.

## 🖼️ QR Görselleri

<p align="center">
  <img src="./src/images/qrtahta.png" alt="Ahşap temalı QR" width="220" />
  <img src="./src/images/qrmetal.png" alt="Metal temalı QR" width="220" />
</p>

## ✨ Özellikler

- **Tek Sayfa Tasarım** — Header, Hero, Menü ve QR bölümleri
- **Çoklu Dil Desteği** — i18next + tarayıcı dil algılama
- **Mobil Öncelikli** — telefon ekranları için optimize edilmiş düzen
- **QR Bölümü** — menüye erişim için QR kod görselleri (`qrmetal`, `qrtahta`)
- **Hızlı Geliştirme** — Vite ile anlık HMR (Hot Module Replacement)

## 🚀 Teknolojiler

- React 19
- Vite 7
- Tailwind CSS 4
- i18next + react-i18next + browser-languagedetector
- ESLint

## 🗂️ Proje Yapısı

```
src/
├── App.jsx            # Bölümleri birleştiren ana bileşen
├── main.jsx           # Giriş noktası
├── jsx/               # Header, hero, menu, qrsection bileşenleri
├── css/               # Bölümlere ait stiller (header, hero, menu, qrsection)
└── images/            # QR görselleri (qrmetal.png, qrtahta.png)
```

## 🛠️ Kurulum

**Gereksinim:** Node.js >= 18

```bash
npm install
npm run dev          # Geliştirme sunucusu (genellikle http://localhost:5173)
```

## 📜 Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Vite geliştirme sunucusunu başlatır |
| `npm run build` | Production derlemesi (`dist/`) oluşturur |
| `npm run preview` | Derlenmiş çıktıyı yerel olarak önizler |
| `npm run lint` | ESLint ile kod kontrolü yapar |

---

*YuTa Restaurant QR menü ekosisteminin bir parçasıdır.*

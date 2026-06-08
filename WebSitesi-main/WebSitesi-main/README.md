# Yuta Restaurant QR Menu Studio

Restoranlar için profesyonel **QR menü tasarım ve yönetim platformu**. Bu proje, frontend (React + TypeScript) ve backend (Node.js + Express) bileşenlerinden oluşan tam kapsamlı bir web uygulamasıdır.

## 🍽️ Proje Hakkında

Yuta Restaurant QR Menu Studio, restoran işletmelerine modern, mobil uyumlu ve kullanıcı dostu QR menü çözümleri sunar. İşletmeler kendi dijital menülerini oluşturabilir, portföy üzerinden örnek tasarımları inceleyebilir ve admin paneli üzerinden içeriklerini yönetebilir.

<p align="center">
  <img src="./public/logo512.png" alt="Yuta Restaurant Studio Logo" width="120" />
</p>

## 🖼️ Önizleme — Demo Menü Kataloglar

<p align="center">
  <img src="./public/images/menu/burger.svg" alt="Burger House menü" width="240" />
  <img src="./public/images/menu/kebap.svg" alt="Kebap Evi menü" width="240" />
  <img src="./public/images/menu/pizza.svg" alt="Pizzeria menü" width="240" />
</p>

## ✨ Özellikler

- **Açılış Sayfası (Landing Page)** — hero, portföy, hizmetler ve iletişim bölümleri
- **Portföy Vitrini** — örnek menü tasarımlarının sergilendiği bölüm
- **Kimlik Doğrulama** — JWT tabanlı giriş/kayıt sistemi (`AuthModal`)
- **Admin Paneli** — içerik ve portföy yönetimi (`AdminPanel`)
- **Demo Kataloglar** — Burger House, Kebap Evi, Pizzeria örnek menüleri (`public/katalog`)
- **Güvenli Backend** — helmet, rate limiting, bcrypt parola şifreleme, girdi doğrulama
- **Responsive Tasarım** — tüm cihazlarda sorunsuz çalışır

## 🚀 Teknolojiler

**Frontend**
- React 19 + TypeScript
- Create React App (react-scripts)
- Framer Motion (animasyonlar)
- Lucide React (ikonlar)
- qrcode (QR kod üretimi)

**Backend**
- Node.js + Express
- JWT (`jsonwebtoken`) — oturum yönetimi
- bcryptjs — parola hashleme
- helmet — güvenlik başlıkları
- express-rate-limit — istek sınırlama
- express-validator — girdi doğrulama

## 🗂️ Proje Yapısı

```
WebSitesi-main/
├── backend/                  # Express API sunucusu
│   └── src/server.js
├── public/
│   ├── katalog/              # Demo restoran menüleri (burgerhouse, kebapevi, pizzeria)
│   └── images/menu/          # Menü görselleri
├── src/
│   ├── components/           # Header, Hero, Portfolio, Services, Contact
│   │   ├── Modals/           # AuthModal
│   │   └── Pages/            # LandingPage
│   ├── contexts/             # AuthContext, AdminContext
│   └── types/
├── INSTALLATION-GUIDE.md     # Detaylı kurulum rehberi
└── BACKEND-SECURITY-REPORT.md
```

## 🛠️ Kurulum

> Daha ayrıntılı adımlar için [`INSTALLATION-GUIDE.md`](./INSTALLATION-GUIDE.md) dosyasına bakın.

**Gereksinim:** Node.js >= 18

### Frontend

```bash
npm install
npm start        # http://localhost:3000
```

### Backend

```bash
cd backend
npm install
npm start        # API sunucusunu başlatır
```

## 📜 Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm start` | Geliştirme modunda çalıştırır (http://localhost:3000) |
| `npm test` | Testleri interaktif watch modunda başlatır |
| `npm run build` | Production derlemesi (`build/`) oluşturur |

## 🔐 Güvenlik

Backend güvenlik önlemleri ve denetim notları [`BACKEND-SECURITY-REPORT.md`](./BACKEND-SECURITY-REPORT.md) dosyasında belgelenmiştir.

## 📊 Durum

**Platform Durumu:** Beta · **Sürüm:** 0.1.0-beta

## 📞 İletişim

- **Email:** info@yutarestaurant.com
- **Website:** https://yutarestaurant.com
- **Destek:** destek@yutarestaurant.com

---

**Yuta Restaurant QR Menu Studio** — Dijital menü deneyiminin geleceği 🚀

# YuTa Restaurant — QR Menü Projeleri

Bu depo, restoranlar için geliştirilen **dijital QR menü** ekosistemine ait üç ayrı projeyi bir arada barındırır. Projeler bir fikrin prototipten üretime doğru evrimini gösterir: basit bir menü vitrininden, backend destekli tam bir QR menü tasarım platformuna.

<p align="center">
  <img src="./WebSitesi-main/WebSitesi-main/public/logo512.png" alt="Yuta Restaurant Studio" width="130" />
</p>

<p align="center">
  <img src="./WebSitesi-main/WebSitesi-main/public/images/menu/burger.svg" alt="Burger House" width="200" />
  <img src="./WebSitesi-main/WebSitesi-main/public/images/menu/kebap.svg" alt="Kebap Evi" width="200" />
  <img src="./WebSitesi-main/WebSitesi-main/public/images/menu/pizza.svg" alt="Pizzeria" width="200" />
</p>

## 📦 Projeler

| Proje | Açıklama | Teknoloji | Durum |
|-------|----------|-----------|-------|
| [**WebSitesi**](./WebSitesi-main/WebSitesi-main) | Backend destekli QR menü tasarım & yönetim platformu (admin paneli, kimlik doğrulama, portföy) | React 19 + TypeScript + Express | Beta |
| [**LastWebSiteTest**](./LastWebSiteTest-main/LastWebSiteTest-main) | Müşteriye yönelik, çok dilli tek sayfa QR menü vitrini | React 19 + Vite + Tailwind + i18next | Geliştirme |
| [**YUTA / firstproje**](./YUTA-main/YUTA-main/firstproje) | İlk prototip — menü tasarım galerisi ve QR kod üretimi | React 19 + TypeScript (CRA) | Prototip |

## 🎯 Genel Amaç

Restoran işletmelerinin fiziksel menü yerine **mobil uyumlu, hızlı erişilebilen dijital QR menüler** kullanmasını sağlamak. Müşteri telefonuyla masadaki QR kodu okutur, menüye anında erişir; işletme ise menüyü tek panelden yönetir.

## 🗂️ Depo Yapısı

```
GitHubWebSites/
├── WebSitesi-main/            # Tam platform (frontend + backend)
├── LastWebSiteTest-main/      # Çok dilli QR menü vitrini (Vite)
└── YUTA-main/                 # İlk prototip (firstproje)
```

Her projenin kendi klasöründe detaylı bir `README.md` dosyası bulunur.

## 🚀 Hızlı Başlangıç

Her proje bağımsız olarak çalıştırılır. İlgili klasöre girip bağımlılıkları kurun:

```bash
cd <proje-klasoru>
npm install
npm start      # CRA projeleri için (WebSitesi, YUTA)
npm run dev    # Vite projesi için (LastWebSiteTest)
```

Ayrıntılar için her projenin kendi README dosyasına bakın.

## 🛠️ Ortak Teknolojiler

- **React 19** — arayüz kütüphanesi
- **TypeScript** — tip güvenliği (WebSitesi & YUTA)
- **Framer Motion** — animasyonlar
- **Lucide React** — ikon seti
- **qrcode** — QR kod üretimi

## 📄 Lisans

Aksi belirtilmedikçe bu depodaki projeler kişisel/eğitim amaçlıdır. Backend `MIT` lisansı altındadır.

---

*YuTa Restaurant Studio tarafından geliştirilmektedir.*

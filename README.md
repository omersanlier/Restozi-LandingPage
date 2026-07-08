# Restozi Landing Page

Restozi'nin pazarlama sitesi ve self-service abonelik kayıt akışı.
[Restozi-Frontend](../Restozi-Frontend) ile aynı altyapıyı kullanır:
Vite 8 · React 19 · TypeScript · Tailwind CSS v4 (CSS-first) · shadcn/ui (new-york, zinc)
· **React Router v7 framework mode (SSG/prerender)**.

## Geliştirme

```bash
npm install
npm run dev        # http://localhost:5174
npm run build      # tsc -b && react-router build → build/client/ (statik çıktı)
npm run preview    # build/client'ı http://localhost:4173 üzerinden sunar
npm run typecheck
npm run lint
```

## SEO mimarisi

Sunucu çalışmaz: `react-router.config.ts` içinde `ssr: false` + `prerender`
listesiyle **tüm sayfalar build sırasında gerçek HTML'e dökülür** (25 sayfa).
Arama motorları ve sosyal medya botları (WhatsApp/Facebook/X önizlemeleri)
JS çalıştırmadan tam içeriği görür.

- **Sayfa başına meta:** her `src/routes/*` modülü `meta` export'uyla title,
  description, canonical, Open Graph ve Twitter kartını tanımlar
  (yardımcı: `src/seo/meta.ts`).
- **Yapılandırılmış veri:** ana sayfada Organization + SoftwareApplication,
  `/sss`'de FAQPage JSON-LD şeması (`src/seo/JsonLd.tsx`).
- **sitemap.xml:** `src/routes/sitemap.ts` resource route'u build'de statik
  dosyaya dökülür; rota listesi içerik dosyalarından türetildiği için yeni
  özellik/işletme sayfaları otomatik eklenir.
- **robots.txt:** `public/robots.txt`.
- **og.png:** `public/og.png` (1200×630 sosyal medya kartı).
- `SITE_URL` (`src/content/site.ts`) yer tutucudur — alan adı netleşince
  güncelleyin (canonical, OG, sitemap ve robots.txt bundan türetilir).

Yeni sayfa eklerken: `src/routes/` altına modül + `src/routes.ts`'e kayıt +
`react-router.config.ts` prerender listesine yol ekleyin (dinamik slug'lar
içerik dosyalarından otomatik gelir).

**Barındırma notu:** çıktı tamamen statik dosyadır. Sunucu, `/fiyatlar` gibi
yollar için `fiyatlar/index.html` dosyasını sunmalı (çoğu statik host bunu
otomatik yapar); bilinmeyen yollar için `__spa-fallback.html`'e yönlendirme
tanımlanırsa 404 sayfası client'ta çalışır.

## Ortam değişkenleri

`.env.example` dosyasına bakın:

- `VITE_API_BASE_URL` — boşsa dev'de Vite proxy'si (`/api` → `localhost:5202`) kullanılır; prod'da mutlak origin verin.
- `VITE_APP_URL` — yönetim paneli adresi ("Giriş Yap" hedefi ve kayıt sonrası yönlendirme).

## Yapı

```
src/
  root.tsx            # HTML iskeleti + sağlayıcılar (framework mode kökü)
  routes.ts           # Rota tanımları
  routes/             # Rota modülleri: sayfa + meta (+ JSON-LD, sitemap)
  content/            # Tüm pazarlama içeriği (metin, fiyat, SSS...) — kod değişmeden düzenlenir
  components/
    ui/               # shadcn primitifleri (Restozi-Frontend ile ortak)
    layout/           # SiteHeader, SiteFooter
    sections/         # Ana sayfa bölümleri (Hero, Fiyatlar, SSS...)
    receipt/          # Adisyon fişi motifi (hero + kayıt özeti)
  features/signup/    # /kayit — 3 adımlı abonelik kayıt akışı
  seo/                # pageMeta yardımcısı + JsonLd bileşeni
  lib/api/            # axios client + subscriptions API modülü
  pages/              # Sayfa bileşenleri (route modülleri tarafından sarılır)
```

## Abonelik altyapısı

`/kayit` sayfası firma bilgisi → paket seçimi → hesap oluşturma adımlarıyla
`POST /onboarding/subscriptions` ucuna istek atar (`src/lib/api/subscriptions.ts`).
Backend hazır olduğunda `SubscriptionRequest`/`SubscriptionResponse` sözleşmesine
uyan uçların açılması yeterlidir; ayrıca `POST /onboarding/callbacks`
"Sizi Arayalım" taleplerini alır. Backend yokken formlar hatayı kullanıcıya
Türkçe toast ile bildirir.

## İçerik güncelleme

Fiyatlar `src/content/pricing.ts`, SSS `src/content/faq.ts`, iletişim bilgileri
`src/content/site.ts` içindedir. Telefon/adres/istatistik değerleri ve `SITE_URL`
şu an yer tutucudur — yayına almadan önce gerçekleriyle değiştirin.

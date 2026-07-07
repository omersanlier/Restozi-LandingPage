# Restozi Landing Page

Restozi'nin pazarlama sitesi ve self-service abonelik kayıt akışı.
[Restozi-Frontend](../Restozi-Frontend) ile aynı altyapıyı kullanır:
Vite 8 · React 19 · TypeScript · Tailwind CSS v4 (CSS-first) · shadcn/ui (new-york, zinc).

## Geliştirme

```bash
npm install
npm run dev        # http://localhost:5174
npm run build      # tsc -b && vite build
npm run typecheck
npm run lint
```

## Ortam değişkenleri

`.env.example` dosyasına bakın:

- `VITE_API_BASE_URL` — boşsa dev'de Vite proxy'si (`/api` → `localhost:5202`) kullanılır; prod'da mutlak origin verin.
- `VITE_APP_URL` — yönetim paneli adresi ("Giriş Yap" hedefi ve kayıt sonrası yönlendirme).

## Yapı

```
src/
  content/            # Tüm pazarlama içeriği (metin, fiyat, SSS...) — kod değişmeden düzenlenir
  components/
    ui/               # shadcn primitifleri (Restozi-Frontend ile ortak)
    layout/           # SiteHeader, SiteFooter, SiteLayout
    sections/         # Ana sayfa bölümleri (Hero, Fiyatlar, SSS...)
    receipt/          # Adisyon fişi motifi (hero + kayıt özeti)
  features/signup/    # /kayit — 3 adımlı abonelik kayıt akışı
  lib/api/            # axios client + subscriptions API modülü
  pages/              # Rota sayfaları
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
`src/content/site.ts` içindedir. Telefon/adres/istatistik değerleri şu an
yer tutucudur — yayına almadan önce gerçekleriyle değiştirin.

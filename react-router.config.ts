import type { Config } from "@react-router/dev/config"

import { businessTypes } from "./src/content/business-types"
import { features } from "./src/content/features"

/**
 * SSG (prerender) yapılandırması: sunucu çalıştırmıyoruz (ssr: false),
 * tüm sayfalar build sırasında gerçek HTML olarak üretilir. Böylece arama
 * motorları ve sosyal medya botları JS çalıştırmadan tam içeriği görür.
 */
export default {
  appDirectory: "src",
  ssr: false,
  prerender: [
    "/",
    "/fiyatlar",
    "/hakkimizda",
    "/iletisim",
    "/sss",
    "/kayit",
    "/sitemap.xml",
    ...businessTypes.map((b) => `/isletmeler/${b.slug}`),
    ...features.map((f) => `/ozellikler/${f.slug}`),
  ],
} satisfies Config

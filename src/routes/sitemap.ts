import { businessTypes } from "@/content/business-types"
import { features } from "@/content/features"
import { SITE_URL } from "@/content/site"

/**
 * Build sırasında prerender edilen sitemap (resource route).
 * Rota listesi react-router.config.ts'deki prerender listesiyle aynı
 * içerik dosyalarından türetilir; yeni sayfa eklendiğinde ikisi de
 * otomatik güncellenir.
 */
export function loader() {
  const paths = [
    "/",
    "/fiyatlar",
    "/hakkimizda",
    "/iletisim",
    "/sss",
    "/kayit",
    ...businessTypes.map((b) => `/isletmeler/${b.slug}`),
    ...features.map((f) => `/ozellikler/${f.slug}`),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p === "/" ? "" : p}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>
`

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  })
}

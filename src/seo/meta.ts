import { SITE_NAME, SITE_URL } from "@/content/site"

interface PageMetaOptions {
  title: string
  description: string
  /** "/" ile başlayan rota yolu; canonical ve og:url için kullanılır */
  path: string
  /** Arama sonuçlarından gizlenecek sayfalar için (ör. 404) */
  noIndex?: boolean
}

type MetaDescriptor = Record<string, unknown>

/**
 * Her rota için tam meta seti üretir: title, description, canonical,
 * Open Graph ve Twitter kartı. react-router route modüllerinin `meta`
 * export'undan çağrılır; prerender sayesinde etiketler statik HTML'e gömülür.
 */
export function pageMeta({
  title,
  description,
  path,
  noIndex = false,
}: PageMetaOptions): MetaDescriptor[] {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`
  const url = `${SITE_URL}${path === "/" ? "" : path}`

  return [
    { title: fullTitle },
    { name: "description", content: description },
    ...(noIndex ? [{ name: "robots", content: "noindex" }] : []),
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "tr_TR" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${SITE_URL}/og.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: `${SITE_URL}/og.png` },
  ]
}

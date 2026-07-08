/** JSON-LD yapılandırılmış verisini sayfaya gömer (prerender ile statik HTML'e yazılır). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

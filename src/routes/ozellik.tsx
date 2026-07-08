import type { MetaArgs } from "react-router"

import { features } from "@/content/features"
import { FeaturePage } from "@/pages/FeaturePage"
import { pageMeta } from "@/seo/meta"

export function meta({ params }: MetaArgs) {
  const feature = features.find((f) => f.slug === params.slug)
  if (!feature) {
    return pageMeta({
      title: "Sayfa bulunamadı",
      description: "Aradığınız sayfa bulunamadı.",
      path: "/",
      noIndex: true,
    })
  }
  return pageMeta({
    title: `${feature.title} — Restoran POS Özelliği`,
    description: feature.description,
    path: `/ozellikler/${feature.slug}`,
  })
}

export default FeaturePage

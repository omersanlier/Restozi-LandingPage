import type { MetaArgs } from "react-router"

import { businessTypes } from "@/content/business-types"
import { BusinessTypePage } from "@/pages/BusinessTypePage"
import { pageMeta } from "@/seo/meta"

export function meta({ params }: MetaArgs) {
  const type = businessTypes.find((b) => b.slug === params.slug)
  if (!type) {
    return pageMeta({
      title: "Sayfa bulunamadı",
      description: "Aradığınız sayfa bulunamadı.",
      path: "/",
      noIndex: true,
    })
  }
  return pageMeta({
    title: `${type.name} için POS ve Adisyon Sistemi`,
    description: type.description,
    path: `/isletmeler/${type.slug}`,
  })
}

export default BusinessTypePage

import { AboutPage } from "@/pages/AboutPage"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Hakkımızda",
    description:
      "Restozi, restoran operasyonunun içinden gelen bir ekip tarafından geliştirilen bulut tabanlı POS sistemidir. Binlerce işletmenin günlük operasyonunu yönetiyoruz.",
    path: "/hakkimizda",
  })
}

export default AboutPage

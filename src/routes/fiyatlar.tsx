import { PricingPage } from "@/pages/PricingPage"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Fiyatlar — Restoran POS Paketleri",
    description:
      "Restozi POS paketleri aylık ₺990'dan başlar. 15 gün ücretsiz deneme, taahhütsüz aylık ödeme, ücretsiz kurulum ve eğitim. İşletmenize uygun paketi seçin.",
    path: "/fiyatlar",
  })
}

export default PricingPage

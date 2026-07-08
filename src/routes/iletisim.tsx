import { ContactPage } from "@/pages/ContactPage"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "İletişim — Sizi Arayalım",
    description:
      "Restozi satış ve destek ekibine ulaşın: telefon, WhatsApp veya arama talebi formu. Sorularınızı yanıtlayalım, işletmenize uygun çözümü birlikte seçelim.",
    path: "/iletisim",
  })
}

export default ContactPage

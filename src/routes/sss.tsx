import { faqItems } from "@/content/faq"
import { FaqPage } from "@/pages/FaqPage"
import { JsonLd } from "@/seo/JsonLd"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Sıkça Sorulan Sorular",
    description:
      "Restozi POS hakkında merak edilenler: kurulum, cihaz uyumluluğu, online sipariş entegrasyonları, deneme süresi ve veri güvenliği sorularının yanıtları.",
    path: "/sss",
  })
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
}

export default function Sss() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <FaqPage />
    </>
  )
}

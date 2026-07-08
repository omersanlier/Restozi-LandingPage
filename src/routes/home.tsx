import { CONTACT, SITE_URL, SOCIALS } from "@/content/site"
import { HomePage } from "@/pages/HomePage"
import { JsonLd } from "@/seo/JsonLd"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Restozi — Restoran ve Cafe'ler için Bulut POS ve Adisyon Sistemi",
    description:
      "Sipariş, ödeme, mutfak ve stok tek platformda. Kurulum gerektirmeyen bulut tabanlı POS ile dakikalar içinde satışa başlayın. 15 gün ücretsiz deneyin.",
    path: "/",
  })
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Restozi",
  url: SITE_URL,
  logo: `${SITE_URL}/restozilogo.png`,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address,
    addressCountry: "TR",
  },
  sameAs: SOCIALS.map((s) => s.href),
}

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Restozi",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Android, Windows",
  description:
    "Restoran, cafe ve zincir işletmeler için bulut tabanlı POS ve adisyon sistemi.",
  offers: {
    "@type": "Offer",
    price: "990",
    priceCurrency: "TRY",
  },
}

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={softwareSchema} />
      <HomePage />
    </>
  )
}

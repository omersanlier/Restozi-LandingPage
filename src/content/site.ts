/** Site geneli sabitler: iletişim, sosyal medya, panel adresi. */

export const APP_URL: string =
  import.meta.env.VITE_APP_URL?.trim() || "https://app.restozi.com"

/** Canonical/OG/sitemap URL'lerinde kullanılan yayın adresi (yer tutucu — alan adı netleşince güncelleyin). */
export const SITE_URL = "https://www.restozi.com"

export const SITE_NAME = "Restozi"

export const CONTACT = {
  phone: "+90 (212) 000 00 00",
  phoneHref: "tel:+902120000000",
  whatsappHref: "https://wa.me/902120000000",
  email: "destek@restozi.com",
  address: "Maslak Mah. Büyükdere Cd. No:255 Sarıyer/İstanbul",
}

export const SOCIALS = [
  { name: "Instagram", href: "https://instagram.com/restozi" },
  { name: "X", href: "https://x.com/restozi" },
  { name: "LinkedIn", href: "https://linkedin.com/company/restozi" },
  { name: "YouTube", href: "https://youtube.com/@restozi" },
]

export const STATS = {
  customers: "2.500+",
  orders: "40 milyon+",
  uptime: "%99,9",
}

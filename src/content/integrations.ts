export interface Integration {
  name: string
  category: "Online Sipariş" | "Ödeme" | "Muhasebe" | "Otel" | "Diğer"
}

/**
 * Entegrasyon vitrini. Logo anlaşmaları netleşene kadar isim rozetleriyle
 * gösterilir; logolar public/integrations/ altına eklenip buradan bağlanabilir.
 */
export const integrations: Integration[] = [
  { name: "Yemeksepeti", category: "Online Sipariş" },
  { name: "Getir Yemek", category: "Online Sipariş" },
  { name: "Trendyol Yemek", category: "Online Sipariş" },
  { name: "Migros Yemek", category: "Online Sipariş" },
  { name: "Banka POS Cihazları", category: "Ödeme" },
  { name: "Yazar Kasa (ÖKC)", category: "Ödeme" },
  { name: "e-Fatura / e-Arşiv", category: "Muhasebe" },
  { name: "Ön Muhasebe Aktarımı", category: "Muhasebe" },
  { name: "Otel Yönetim Sistemleri (PMS)", category: "Otel" },
  { name: "Arayan Numara Tanıma", category: "Diğer" },
  { name: "Kurye Takip Sistemleri", category: "Diğer" },
  { name: "Açık API", category: "Diğer" },
]

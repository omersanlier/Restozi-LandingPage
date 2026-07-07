export interface Plan {
  id: string
  name: string
  audience: string
  monthlyPrice: number
  /** Yıllık ödemede aylık karşılığı */
  yearlyMonthlyPrice: number
  yearlyPrice: number
  popular: boolean
  /** Bir önceki paketin üzerine eklenenler */
  inheritsFrom?: string
  features: string[]
}

export const plans: Plan[] = [
  {
    id: "baslangic",
    name: "Başlangıç",
    audience: "Tek şube, 1-3 personel",
    monthlyPrice: 990,
    yearlyMonthlyPrice: 825,
    yearlyPrice: 9900,
    popular: false,
    features: [
      "Adisyon ve masa yönetimi",
      "Hızlı satış ekranı",
      "Sınırsız yazıcı bağlantısı",
      "Temel raporlama",
      "Patron ve garson uygulaması",
    ],
  },
  {
    id: "standart",
    name: "Standart",
    audience: "Tek şube, 4-8 personel",
    monthlyPrice: 1490,
    yearlyMonthlyPrice: 1240,
    yearlyPrice: 14900,
    popular: true,
    inheritsFrom: "Başlangıç",
    features: [
      "Mutfak ekranı modülü",
      "Stok ve reçete modülü",
      "Paket sipariş ve kurye takibi",
      "Cari müşteri yönetimi",
      "Gelişmiş raporlama",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    audience: "Şubeli ve büyüyen işletmeler",
    monthlyPrice: 2190,
    yearlyMonthlyPrice: 1825,
    yearlyPrice: 21900,
    popular: false,
    inheritsFrom: "Standart",
    features: [
      "Zincir / çoklu şube yönetimi",
      "Müşteri sadakat modülü",
      "Maliyet ve kârlılık analizi",
      "Rapor sihirbazı",
      "Öncelikli destek",
    ],
  },
]

export const allPlansInclude = [
  "15 gün ücretsiz deneme",
  "Online kurulum ve eğitim",
  "Telefon ve canlı destek",
  "Ücretsiz güncellemeler",
  "Taahhütsüz aylık ödeme",
]

export interface AddOn {
  name: string
  monthlyPrice: number | null
  note?: string
}

export const addOns: AddOn[] = [
  { name: "Paket Sipariş Entegrasyonları", monthlyPrice: 250 },
  { name: "QR Menü ve Masadan Sipariş", monthlyPrice: 490 },
  { name: "Yazar Kasa (ÖKC) Entegrasyonu", monthlyPrice: 550 },
  { name: "E-Dönüşüm Entegrasyonu", monthlyPrice: null, note: "Teklif alın" },
  { name: "Otel (PMS) Entegrasyonu", monthlyPrice: 450 },
  { name: "Veri Aktarımı ve API", monthlyPrice: 550 },
]

export interface BlogPost {
  slug: string
  title: string
  category: string
  excerpt: string
  readingMinutes: number
}

/** Blog altyapısı hazır; yazılar CMS'e taşınana kadar burada tutulur. */
export const blogPosts: BlogPost[] = [
  {
    slug: "pos-sistemi-nedir",
    title: "POS Sistemi Nedir? Restoran ve Cafe'ler için Kapsamlı Rehber",
    category: "Restoran Yönetimi",
    excerpt:
      "Adisyon defterinden bulut POS'a: sipariş, ödeme ve raporlama süreçlerini tek sistemde toplamak işletmenize ne kazandırır?",
    readingMinutes: 8,
  },
  {
    slug: "stok-maliyet-kontrolu",
    title: "Restoranlarda Stok ve Maliyet Kontrolü: Fire Nereden Çıkıyor?",
    category: "Maliyet Yönetimi",
    excerpt:
      "Reçete bazlı stok takibi kurmayan işletmelerde kâr, mutfaktan sessizce sızar. Fireyi görünür yapmanın pratik adımları.",
    readingMinutes: 6,
  },
  {
    slug: "sube-acmadan-once",
    title: "İkinci Şubeyi Açmadan Önce Cevaplamanız Gereken 5 Soru",
    category: "Büyüme",
    excerpt:
      "Şubeleşme cirodan önce operasyonu büyütür. Menü standardizasyonundan merkezi raporlamaya, hazırlık listesi.",
    readingMinutes: 7,
  },
]

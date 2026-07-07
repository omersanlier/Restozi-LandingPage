import {
  Bike,
  Boxes,
  ChartColumnBig,
  Contact,
  FileCheck2,
  Monitor,
  Network,
  Plug,
  QrCode,
  Soup,
  type LucideIcon,
} from "lucide-react"

export interface Feature {
  slug: string
  title: string
  icon: LucideIcon
  /** Kart üstünde görünen tek cümlelik özet */
  short: string
  /** Detay sayfası giriş paragrafı */
  description: string
  bullets: string[]
  /** Ana sayfadaki "öne çıkan 6" listesinde yer alır */
  featured: boolean
}

export const features: Feature[] = [
  {
    slug: "dijital-menu",
    title: "Dijital Menü",
    icon: QrCode,
    short: "QR menü ile temassız sipariş; menü değişikliği anında yayında.",
    description:
      "Masadaki QR koddan açılan menü her zaman günceldir: fiyat değiştirdiğinizde baskı beklemezsiniz. Müşteri dilerse masadan sipariş verir, sipariş doğrudan mutfağa düşer.",
    bullets: [
      "Sınırsız kategori ve ürün görseli",
      "Anlık fiyat ve stok güncellemesi",
      "Masadan self sipariş (opsiyonel)",
      "Çoklu dil desteği",
    ],
    featured: true,
  },
  {
    slug: "stok-maliyet",
    title: "Stok ve Maliyet Yönetimi",
    icon: Boxes,
    short: "Reçete bazlı otomatik stok düşümü, gerçek zamanlı maliyet.",
    description:
      "Her satış, reçetesindeki malzemeleri stoktan otomatik düşer. Alış fiyatı değiştiğinde ürün maliyeti ve kâr marjı anında yeniden hesaplanır; fire ve zayi kayıt altındadır.",
    bullets: [
      "Reçete ve yarı mamul yönetimi",
      "Kritik stok uyarıları",
      "Tedarikçi ve alış faturası takibi",
      "Fire, zayi ve sayım farkı raporları",
    ],
    featured: true,
  },
  {
    slug: "mutfak-yonetimi",
    title: "Mutfak Yönetimi",
    icon: Soup,
    short: "Siparişler mutfak ekranına anında düşer, hazırlık süreleri ölçülür.",
    description:
      "Kâğıt fiş karmaşası yerine mutfak ekranı: siparişler istasyona göre ayrışır, geciken sipariş renkle uyarır, ortalama hazırlama süreniz raporlanır.",
    bullets: [
      "İstasyon bazlı sipariş yönlendirme",
      "Gecikme uyarıları ve öncelik sırası",
      "Hazırlama süresi analizi",
      "Yazıcı ve ekran birlikte kullanım",
    ],
    featured: true,
  },
  {
    slug: "entegrasyonlar",
    title: "Gelişmiş Entegrasyonlar",
    icon: Plug,
    short: "Yemek platformları, ödeme ve muhasebe tek panelde birleşir.",
    description:
      "Online sipariş platformlarından gelen siparişler otomatik olarak panele ve mutfağa düşer; menü ve stok tüm kanallarda eşitlenir. Ödeme cihazları ve ön muhasebe araçlarıyla uçtan uca bağlantı kurulur.",
    bullets: [
      "Pazaryeri siparişlerinin otomatik alınması",
      "Kanal bazlı menü ve fiyat eşitleme",
      "Banka POS ve ödeme entegrasyonları",
      "Ön muhasebe aktarımları",
    ],
    featured: true,
  },
  {
    slug: "e-donusum",
    title: "E-Dönüşüm Entegrasyonu",
    icon: FileCheck2,
    short: "e-Fatura, e-Arşiv ve ÖKC süreçleri satış akışının içinde.",
    description:
      "Satış kapanırken yasal belge otomatik oluşur: e-Fatura/e-Arşiv kesimi, yazar kasa (ÖKC) bağlantısı ve gün sonu Z raporu uyumu tek akışta tamamlanır.",
    bullets: [
      "e-Fatura / e-Arşiv otomatik kesim",
      "Yazar kasa (ÖKC) entegrasyonu",
      "Cari hesaba fatura aktarımı",
      "Z raporu ve mali uyum",
    ],
    featured: false,
  },
  {
    slug: "zincir-yonetimi",
    title: "Zincir İşletme Yönetimi",
    icon: Network,
    short: "Menü merkezden yönetilir, şubeler tek ekrandan karşılaştırılır.",
    description:
      "Yeni şube açmak menüyü kopyalamak kadar kolay. Fiyatlar bölgeye göre farklılaşabilir; ciro, ürün ve personel performansı şubeler arası kıyaslamalı raporlanır.",
    bullets: [
      "Merkezi menü, şube bazlı fiyat",
      "Karşılaştırmalı şube raporları",
      "Şubeler arası stok transferi",
      "Merkezi kullanıcı ve yetki yönetimi",
    ],
    featured: false,
  },
  {
    slug: "kurye-takip",
    title: "Kurye Takip",
    icon: Bike,
    short: "Paket siparişte kurye ataması, rota ve teslimat süresi kontrol altında.",
    description:
      "Hangi kurye hangi siparişte, ne kadar sürede döndü? Teslimat süreleri ölçülür, bölge performansı raporlanır, kurye hesabı gün sonunda otomatik kapanır.",
    bullets: [
      "Sipariş bazlı kurye atama",
      "Teslimat süresi ölçümü",
      "Bölge ve kurye performans raporu",
      "Kurye gün sonu mutabakatı",
    ],
    featured: true,
  },
  {
    slug: "cari-musteri",
    title: "Cari Müşteri Yönetimi",
    icon: Contact,
    short: "Veresiye, kurumsal cari ve müşteri bakiyeleri kayıt altında.",
    description:
      "Düzenli müşterileriniz ve kurumsal carileriniz için açık hesap yönetin: bakiye, ekstre ve tahsilat tek kartta. Telefon numarasından müşteri geçmişine anında ulaşın.",
    bullets: [
      "Açık hesap / veresiye takibi",
      "Cari ekstre ve tahsilat kaydı",
      "Arayan numaradan müşteri tanıma",
      "Müşteri bazlı sipariş geçmişi",
    ],
    featured: true,
  },
  {
    slug: "raporlama",
    title: "Raporlama ve Analiz",
    icon: ChartColumnBig,
    short: "Ciro, ürün, personel ve saat bazlı analizler; her yerden erişim.",
    description:
      "Gün sonunu beklemeden cebinizden anlık ciroyu görün. En çok satan ürünler, saatlik yoğunluk, iptal/ikram analizi ve personel performansı hazır raporlarla elinizde.",
    bullets: [
      "Anlık ciro ve gün sonu raporları",
      "Ürün ve kategori bazlı satış analizi",
      "İptal, iade ve ikram takibi",
      "Personel performans raporları",
    ],
    featured: false,
  },
  {
    slug: "donanim",
    title: "Donanım",
    icon: Monitor,
    short: "Dokunmatik POS, yazıcı ve el terminali: kurulu gelir, çalışır.",
    description:
      "Restozi ile uyumu test edilmiş donanım paketleri: dokunmatik POS cihazı, fiş yazıcısı, para çekmecesi ve garson el terminali. Mevcut donanımınız varsa büyük olasılıkla onunla da çalışır.",
    bullets: [
      "Android ve Windows POS desteği",
      "Termal fiş ve mutfak yazıcıları",
      "Garson el terminalleri",
      "Mevcut donanımla uyumluluk kontrolü",
    ],
    featured: false,
  },
]

export const featuredFeatures = features.filter((f) => f.featured)

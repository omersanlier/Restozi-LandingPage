import {
  Beef,
  Building2,
  ChefHat,
  CloudCog,
  Coffee,
  Hotel,
  Pizza,
  Sun,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"

export interface BusinessType {
  slug: string
  name: string
  icon: LucideIcon
  short: string
  description: string
  highlights: string[]
}

export const businessTypes: BusinessType[] = [
  {
    slug: "restoran",
    name: "Restoran",
    icon: UtensilsCrossed,
    short: "Masa, paket ve online siparişi tek panelde toplayın.",
    description:
      "Salon yoğunken adisyon karışmasın: masa planı, garson terminali ve mutfak ekranı aynı anda güncellenir. Hesap bölme, ikram ve iptal akışları yetki bazlıdır.",
    highlights: [
      "Görsel masa planı ve bölge yönetimi",
      "Garson el terminali ile masada sipariş",
      "Hesap bölme, birleştirme ve ikram akışları",
      "Mutfak ekranına anlık sipariş iletimi",
    ],
  },
  {
    slug: "cafe",
    name: "Cafe",
    icon: Coffee,
    short: "Tezgâhtan masaya hızlı satış, basit ekran, hızlı ödeme.",
    description:
      "Yoğun saatlerde kasada kuyruk oluşturmayan hızlı satış ekranı, ürün varyantları (süt tipi, shot, boy) ve müşteri sadakati cafe'ler için hazır gelir.",
    highlights: [
      "Hızlı satış (tezgâh) modu",
      "Varyant ve ekstra yönetimi",
      "Sadakat ve kazan-harca puanları",
      "Gün sonu raporu tek dokunuşla",
    ],
  },
  {
    slug: "zincir-isletmeler",
    name: "Şubeli Restoran & Cafe",
    icon: Building2,
    short: "Tüm şubeleri tek merkezden yönetin, tek ekrandan karşılaştırın.",
    description:
      "Menüyü merkezden güncelleyin, dakikalar içinde tüm şubelere yayınlayın. Şube bazlı fiyat, stok ve performans raporları tek panelde yan yana.",
    highlights: [
      "Merkezi menü ve fiyat yönetimi",
      "Şubeler arası karşılaştırmalı raporlar",
      "Şubeler arası stok transferi",
      "Rol ve yetki bazlı erişim",
    ],
  },
  {
    slug: "bulut-mutfak",
    name: "Bulut Mutfak",
    icon: CloudCog,
    short: "Tüm online kanalların siparişi tek mutfak ekranında.",
    description:
      "Salonsuz çalışan mutfaklar için: pazaryeri entegrasyonları, marka bazlı menü ayrımı ve kurye yönetimi tek akışta birleşir.",
    highlights: [
      "Çoklu marka / sanal restoran desteği",
      "Pazaryeri siparişlerinin otomatik düşmesi",
      "Hazırlama süresi ve SLA takibi",
      "Kurye atama ve teslimat takibi",
    ],
  },
  {
    slug: "fast-food",
    name: "Fast Food",
    icon: Beef,
    short: "Sipariş al, hazırla, teslim et — saniyeler içinde.",
    description:
      "Sıra numarası, self servis kiosk uyumu ve menü kombinleri ile yoğun trafikte hız kaybetmeyin.",
    highlights: [
      "Kombo / menü ürün kurgusu",
      "Sıra numarası ve çağrı ekranı",
      "Paket servis ve gel-al akışları",
      "Yoğun saat performans raporları",
    ],
  },
  {
    slug: "pizza",
    name: "Pizza Restoran",
    icon: Pizza,
    short: "Yarım-yarım, bol malzemeli: karmaşık ürünler sorun olmaktan çıkar.",
    description:
      "Hamur, boy, kenar ve malzeme seçimleri sipariş ekranında hatasız alınır; adres bazlı kurye bölgeleriyle teslimat gecikmez.",
    highlights: [
      "Çok seviyeli ürün seçenekleri",
      "Adres ve bölge bazlı kurye yönetimi",
      "Tahmini teslimat süresi bildirimi",
      "Malzeme bazlı reçete ve maliyet takibi",
    ],
  },
  {
    slug: "burger",
    name: "Burger Cafe & Restoran",
    icon: ChefHat,
    short: "Sos, pişirme, ekstra — özelleştirilmiş siparişler hatasız.",
    description:
      "Müşterinin her tercihi mutfak fişine net yansır; stok reçeteye göre otomatik düşer, fire kontrol altında kalır.",
    highlights: [
      "Ekstra ve çıkarılacak malzeme notları",
      "Mutfak fişinde net özelleştirme gösterimi",
      "Reçete bazlı otomatik stok düşümü",
      "Karlılık ve fire raporları",
    ],
  },
  {
    slug: "otel",
    name: "Otel Cafe & Restoran",
    icon: Hotel,
    short: "Restoran hesabı otomatik olarak oda folyosuna işlensin.",
    description:
      "Otel yönetim sistemleriyle entegre çalışır: konuk odasına yazdırma, kahvaltı kontrolü ve çoklu gelir merkezi raporlaması hazırdır.",
    highlights: [
      "PMS (otel sistemi) entegrasyonu",
      "Odaya yazdırma ve folyo aktarımı",
      "Gelir merkezi bazlı raporlar",
      "Konaklama paketi / kahvaltı kontrolü",
    ],
  },
  {
    slug: "sezonluk",
    name: "Sezonluk İşletmeler",
    icon: Sun,
    short: "Sezon açılışında kur, sezon sonunda dondur — taahhüt yok.",
    description:
      "Beach club, yayla tesisi, festival alanı: kullanmadığınız aylarda ödeme yapmazsınız, verileriniz gelecek sezona hazır bekler.",
    highlights: [
      "Aylık esnek abonelik, taahhüt yok",
      "Sezon arası veri saklama",
      "Hızlı personel eğitimi gerektirmeyen arayüz",
      "Mobil cihazlarla saha satışı",
    ],
  },
]

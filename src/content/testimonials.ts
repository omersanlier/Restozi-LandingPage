export interface Testimonial {
  company: string
  person: string
  role: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    company: "Sahil Balık Evi",
    person: "Murat Kaya",
    role: "İşletme Sahibi",
    quote:
      "Eskiden gün sonunda kasayla adisyonları elle karşılaştırırdık. Şimdi telefonu açıyorum, anlık ciroyu ve hangi masada ne olduğunu görüyorum. Sezonun en yoğun gecesinde bile tek adisyon karışmadı.",
  },
  {
    company: "Kavruk Kahve",
    person: "Elif Demirtaş",
    role: "Kurucu Ortak",
    quote:
      "Üç şubemizin menüsünü merkezden yönetiyoruz. Fiyat güncellemesi eskiden şube şube günler alırdı; şimdi dakikalar içinde hepsinde yayında. Şube karşılaştırma raporu her sabah ilk baktığım ekran.",
  },
  {
    company: "Usta Pide",
    person: "Hasan Yıldırım",
    role: "İşletme Müdürü",
    quote:
      "Paket siparişlerimizin çoğu online platformlardan geliyor. Restozi'den önce üç ayrı tablet vardı tezgâhta; şimdi hepsi tek ekranda, mutfağa otomatik düşüyor. Sipariş kaçırma derdimiz bitti.",
  },
  {
    company: "Panorama Otel",
    person: "Selin Arslan",
    role: "F&B Müdürü",
    quote:
      "Restoran hesapları artık otomatik olarak oda folyosuna işleniyor. Resepsiyonla restoran arasındaki telefon trafiği bitti, konuk çıkışında sürpriz hesap tartışması yaşamıyoruz.",
  },
  {
    company: "Doyuran Burger",
    person: "Can Özkan",
    role: "İşletme Sahibi",
    quote:
      "Reçete bazlı stok takibi fireyi görünür yaptı. İlk ayda et maliyetimizdeki kaçağı bulduk; abonelik ücretini fazlasıyla çıkardı. Destek ekibi de gerçekten telefona bakıyor, beklemiyorsunuz.",
  },
  {
    company: "Yayla Sofrası",
    person: "Fatma Şen",
    role: "İşletme Sahibi",
    quote:
      "Sezonluk çalışıyoruz; kışın sistemi donduruyoruz, ilkbaharda kaldığımız yerden açıyoruz. Taahhüt olmaması bizim için belirleyiciydi. Yeni gelen personel yarım günde ekranı öğreniyor.",
  },
]

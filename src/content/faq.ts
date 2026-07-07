export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: "Restozi nedir?",
    answer:
      "Restozi; restoran, cafe ve zincir işletmeler için bulut tabanlı bir POS ve adisyon sistemidir. Sipariş, ödeme, mutfak, stok ve raporlama süreçlerini tek platformda toplar. Tek şubeli küçük bir cafe'den çok şubeli zincirlere kadar her ölçekte kullanılabilir.",
  },
  {
    question: "Restozi'yi kullanmak için kurulum gerekir mi?",
    answer:
      "Hayır. Restozi bulut tabanlıdır; sunucu veya yazılım kurulumu gerektirmez. Hesabınızı oluşturduktan sonra ürünlerinizi tanımlayıp dakikalar içinde sipariş almaya başlayabilirsiniz. Kurulum ve geçiş sürecinde destek ekibimiz online olarak yanınızdadır.",
  },
  {
    question: "Hangi cihazlarda kullanabilirim?",
    answer:
      "İnternet bağlantısı olan tablet, akıllı telefon ve bilgisayarlarda çalışır. Android ve Windows tabanlı dokunmatik POS cihazlarıyla, termal yazıcılarla ve garson el terminalleriyle uyumludur. Mevcut donanımınız varsa büyük olasılıkla onunla da kullanabilirsiniz.",
  },
  {
    question: "Online yemek platformlarındaki siparişlerimi yönetebilir miyim?",
    answer:
      "Evet. Online sipariş platformlarından gelen siparişler otomatik olarak Restozi paneline ve mutfak ekranına düşer. Menü ve fiyatlar tüm kanallarda tek yerden yönetilir; kanal bazlı satış raporlarını tek ekrandan izlersiniz.",
  },
  {
    question: "Deneme süresi nasıl işliyor, kredi kartı gerekiyor mu?",
    answer:
      "Tüm paketlerde 15 gün ücretsiz deneme vardır ve kayıt sırasında kredi kartı istenmez. Deneme süresi sonunda dilediğiniz pakete geçebilir veya hiçbir yükümlülük olmadan bırakabilirsiniz. Verileriniz abonelik başlatırsanız aynen korunur.",
  },
  {
    question: "Restozi'nin diğer POS sistemlerinden farkı nedir?",
    answer:
      "Bulut tabanlı olduğu için kurulum ve sunucu yatırımı gerektirmez; kullandığınız kadar ödersiniz. Arayüz, personelin eğitim almadan yarım günde öğrenebileceği kadar sadedir. Ürün ekibimiz Türkiye'deki işletme pratiğine göre geliştirme yapar: veresiye, ikram, kuver gibi yerel akışlar hazırdır.",
  },
  {
    question: "İnternet kesilirse ne olur?",
    answer:
      "Satış ekranı kısa süreli kesintilerde çalışmaya devam eder; bağlantı geri geldiğinde veriler otomatik eşitlenir. Uzun süreli kesintiler için mobil veri ile çalışma önerilir — sistem tablet ve telefonlarda da aynı şekilde çalışır.",
  },
  {
    question: "Verilerim güvende mi?",
    answer:
      "Verileriniz şifreli bağlantı üzerinden taşınır ve günlük olarak yedeklenir. KVKK kapsamında kişisel veriler yalnızca hizmetin gerektirdiği ölçüde işlenir; verileriniz üçüncü taraflarla paylaşılmaz.",
  },
]

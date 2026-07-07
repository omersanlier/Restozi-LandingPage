import { CtaSection } from "@/components/sections/CtaSection"
import { Section, SectionHeading } from "@/components/sections/Section"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { STATS } from "@/content/site"

const stats = [
  { value: STATS.customers, label: "Aktif işletme" },
  { value: STATS.orders, label: "İşlenen sipariş" },
  { value: STATS.uptime, label: "Kesintisiz hizmet" },
]

export function AboutPage() {
  return (
    <>
      <Section>
        <SectionHeading
          title="Mutfağı bilen bir yazılım ekibi"
          lead="Restozi, restoran operasyonunun içinden gelen bir ekip tarafından geliştiriliyor."
        />
        <div className="mx-auto flex max-w-3xl flex-col gap-5 text-muted-foreground">
          <p>
            Restozi'yi kurarken tek bir sorudan yola çıktık: yoğun bir cuma
            akşamında, kasada kuyruk varken ve mutfak sıkışmışken yazılım
            işletmeye yardım mı ediyor, ayak bağı mı oluyor? Gördüğümüz sistemler
            ya çok pahalıydı ya da masa başında tasarlanmıştı.
          </p>
          <p>
            Bugün Restozi; tek şubeli cafe'lerden çok şubeli zincirlere kadar
            binlerce işletmenin sipariş, mutfak, stok ve raporlama süreçlerini
            yönetiyor. Ürün kararlarımızı sahadan gelen geri bildirimlerle
            veriyoruz: veresiye defterinden kuver hesabına, Türkiye'deki işletme
            pratiğine özgü akışlar üründe hazır gelir.
          </p>
          <p>
            Destek ekibimiz servis saatlerinin ne demek olduğunu bilir; akşam
            servisi ortasında yazdığınızda karşınızda kayıt cihazı değil, insan
            bulursunuz.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-6 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border bg-card p-6">
              <p className="font-mono text-3xl font-medium tabular-nums text-brand">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}

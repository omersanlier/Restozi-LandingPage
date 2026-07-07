import { MonitorSmartphone, Route, Layers } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"

const points = [
  {
    icon: Layers,
    title: "Tüm siparişler tek ekranda",
    body: "Masa, gel-al ve online platform siparişleri aynı panelde birleşir; kasa ve mutfak aynı anda güncellenir.",
  },
  {
    icon: Route,
    title: "Kesintisiz operasyon akışı",
    body: "Sipariş → mutfak → teslimat → ödeme zinciri kopmaz. Geciken adım renkle uyarır, ekipler koordineli çalışır.",
  },
  {
    icon: MonitorSmartphone,
    title: "Her yerden erişim",
    body: "Tablet, telefon ve bilgisayardan gerçek zamanlı veri. İşletmede olmasanız da anlık ciro cebinizde.",
  },
]

export function FlowSection() {
  return (
    <Section className="border-y bg-muted/40">
      <SectionHeading
        title="Sipariş Akışını Kesintisiz Yönetin"
        lead="Siparişin alındığı andan hesabın kapandığı ana kadar her adım tek sistemin içinde ilerler."
      />
      <div className="grid gap-8 md:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="flex flex-col gap-3">
            <span className="flex size-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <p.icon className="size-5" />
            </span>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

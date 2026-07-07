import { CtaSection } from "@/components/sections/CtaSection"
import { FaqSection } from "@/components/sections/FaqSection"
import { PricingSection } from "@/components/sections/PricingSection"
import { Section, SectionHeading } from "@/components/sections/Section"
import { Card, CardContent } from "@/components/ui/card"
import { addOns } from "@/content/pricing"
import { formatCurrency } from "@/lib/utils"

export function PricingPage() {
  return (
    <>
      <div className="border-b bg-gradient-to-b from-brand-soft/60 to-background py-14 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Fiyatlar
        </h1>
        <p className="mx-auto mt-3 max-w-xl px-4 text-muted-foreground">
          İşletmenizin ölçeğine göre paket seçin; büyüdükçe paketiniz sizinle
          büyüsün.
        </p>
      </div>

      <PricingSection />

      <Section className="border-t bg-muted/40">
        <SectionHeading
          title="Ek Modüller"
          lead="İhtiyacınız olan entegrasyonları pakete dilediğiniz zaman ekleyin."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addOns.map((a) => (
            <Card key={a.name}>
              <CardContent className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{a.name}</p>
                <p className="font-mono text-sm whitespace-nowrap tabular-nums text-muted-foreground">
                  {a.monthlyPrice
                    ? `+${formatCurrency(a.monthlyPrice)}/ay`
                    : (a.note ?? "—")}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <FaqSection limit={4} />
      <CtaSection />
    </>
  )
}

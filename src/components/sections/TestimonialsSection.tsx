import { Quote } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Card, CardContent } from "@/components/ui/card"
import { testimonials } from "@/content/testimonials"

export function TestimonialsSection() {
  return (
    <Section>
      <SectionHeading
        title="İşletme Sahipleri Anlatıyor"
        lead="Restozi kullanan işletmelerde sipariş akışı hızlanıyor, operasyon kontrolü artıyor. Gerisini kullananlardan dinleyin."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.company}>
            <CardContent className="flex h-full flex-col gap-4">
              <Quote className="size-5 text-brand" />
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                "{t.quote}"
              </p>
              <div>
                <p className="text-sm font-semibold">{t.person}</p>
                <p className="text-xs text-muted-foreground">
                  {t.role} · {t.company}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

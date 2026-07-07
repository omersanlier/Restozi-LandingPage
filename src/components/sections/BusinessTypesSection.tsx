import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Card, CardContent } from "@/components/ui/card"
import { businessTypes } from "@/content/business-types"

export function BusinessTypesSection() {
  return (
    <Section id="isletmeler">
      <SectionHeading
        title="İşletmenize En Uygun Kurulumu Seçin"
        lead="Her işletme türü için hazırlanmış akışlarla başlayın; kurulum sihirbazı ekranlarınızı işletmenize göre düzenler."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {businessTypes.map((b) => (
          <Link key={b.slug} to={`/isletmeler/${b.slug}`} className="group">
            <Card className="h-full transition-colors group-hover:border-brand/50">
              <CardContent className="flex h-full flex-col gap-3">
                <b.icon className="size-6 text-brand" />
                <p className="font-medium">{b.name}</p>
                <p className="flex-1 text-sm text-muted-foreground">
                  {b.short}
                </p>
                <span className="flex items-center gap-1 text-sm font-medium text-brand">
                  İncele
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  )
}

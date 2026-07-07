import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Card, CardContent } from "@/components/ui/card"
import { featuredFeatures } from "@/content/features"

export function FeaturesSection() {
  return (
    <Section id="ozellikler">
      <SectionHeading
        title="Tüm Özellikler Tek Platformda"
        lead="Günlük iş akışınızı sadeleştiren, kontrolü artıran modüller — hepsi aynı abonelikte, aynı panelde."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredFeatures.map((f) => (
          <Link key={f.slug} to={`/ozellikler/${f.slug}`} className="group">
            <Card className="h-full transition-colors group-hover:border-brand/50">
              <CardContent className="flex h-full flex-col gap-3">
                <f.icon className="size-6 text-brand" />
                <p className="font-medium">{f.title}</p>
                <p className="flex-1 text-sm text-muted-foreground">
                  {f.short}
                </p>
                <span className="flex items-center gap-1 text-sm font-medium text-brand">
                  Daha fazla bilgi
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

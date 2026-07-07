import { Link, Navigate, useParams } from "react-router-dom"
import { Check } from "lucide-react"

import { CtaSection } from "@/components/sections/CtaSection"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { Section } from "@/components/sections/Section"
import { Button } from "@/components/ui/button"
import { businessTypes } from "@/content/business-types"

export function BusinessTypePage() {
  const { slug } = useParams()
  const type = businessTypes.find((b) => b.slug === slug)

  if (!type) return <Navigate to="/" replace />

  return (
    <>
      <div className="border-b bg-gradient-to-b from-brand-soft/60 to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <type.icon className="mb-4 size-10 text-brand" />
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {type.name} için Restozi
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {type.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              asChild
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <Link to="/kayit">15 Gün Ücretsiz Deneyin</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/iletisim">Sizi Arayalım</Link>
            </Button>
          </div>
        </div>
      </div>

      <Section>
        <h2 className="mb-6 text-2xl font-bold">
          {type.name} işletmeler için öne çıkanlar
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {type.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                <Check className="size-3.5 text-brand" />
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </Section>

      <FeaturesSection />
      <CtaSection />
    </>
  )
}

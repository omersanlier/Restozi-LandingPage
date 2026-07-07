import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"

import { CtaSection } from "@/components/sections/CtaSection"
import { Section } from "@/components/sections/Section"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { features } from "@/content/features"

export function FeaturePage() {
  const { slug } = useParams()
  const feature = features.find((f) => f.slug === slug)

  if (!feature) return <Navigate to="/" replace />

  const others = features.filter((f) => f.slug !== feature.slug).slice(0, 3)

  return (
    <>
      <div className="border-b bg-gradient-to-b from-brand-soft/60 to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <feature.icon className="mb-4 size-10 text-brand" />
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {feature.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {feature.description}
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
              <Link to="/fiyatlar">Fiyatları İncele</Link>
            </Button>
          </div>
        </div>
      </div>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-bold">Neler yapabilirsiniz?</h2>
            <ul className="flex flex-col gap-4">
              {feature.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                    <Check className="size-3.5 text-brand" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-bold">Diğer özellikler</h2>
            <div className="flex flex-col gap-3">
              {others.map((f) => (
                <Link key={f.slug} to={`/ozellikler/${f.slug}`}>
                  <Card className="transition-colors hover:border-brand/50">
                    <CardContent className="flex items-center gap-4">
                      <f.icon className="size-5 shrink-0 text-brand" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{f.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {f.short}
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-muted-foreground" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <CtaSection />
    </>
  )
}

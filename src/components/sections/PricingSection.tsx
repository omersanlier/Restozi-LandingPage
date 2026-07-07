import { useState } from "react"
import { Link } from "react-router-dom"
import { Check } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { allPlansInclude, plans } from "@/content/pricing"
import { cn, formatCurrency } from "@/lib/utils"

export function PricingSection({ compact = false }: { compact?: boolean }) {
  const [yearly, setYearly] = useState(true)

  return (
    <Section id="fiyatlar" className={cn(!compact && "pt-8 sm:pt-12")}>
      <SectionHeading
        title={compact ? "Basit ve Şeffaf Fiyatlandırma" : "Paketler"}
        lead="Tüm paketlerde 15 gün ücretsiz deneme, kredi kartı gerekmez. Taahhüt yok; dilediğiniz zaman paket değiştirin."
      />

      <div className="mb-10 flex items-center justify-center gap-3 text-sm">
        <span className={cn(!yearly && "font-semibold")}>Aylık</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Yıllık ödemeye geç"
          onClick={() => setYearly((v) => !v)}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
            yearly ? "bg-brand" : "bg-input",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-5 rounded-full bg-background shadow transition-transform",
              yearly && "translate-x-5",
            )}
          />
        </button>
        <span className={cn(yearly && "font-semibold")}>
          Yıllık{" "}
          <Badge variant="secondary" className="ml-1">
            2 ay hediye
          </Badge>
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "relative",
              plan.popular && "border-brand shadow-lg shadow-brand/10",
            )}
          >
            {plan.popular ? (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-brand-foreground">
                En çok tercih edilen
              </Badge>
            ) : null}
            <CardHeader>
              <CardTitle className="font-display text-xl">
                {plan.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{plan.audience}</p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-5">
              <div>
                <span className="font-mono text-4xl font-medium tabular-nums">
                  {formatCurrency(
                    yearly ? plan.yearlyMonthlyPrice : plan.monthlyPrice,
                  )}
                </span>
                <span className="text-sm text-muted-foreground"> /ay</span>
                {yearly ? (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Yıllık {formatCurrency(plan.yearlyPrice)} olarak
                    faturalandırılır
                  </p>
                ) : null}
              </div>
              <ul className="flex flex-col gap-2 text-sm">
                {plan.inheritsFrom ? (
                  <li className="font-medium text-muted-foreground">
                    {plan.inheritsFrom} paketindeki her şey, artı:
                  </li>
                ) : null}
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                asChild
                className={cn(
                  "w-full",
                  plan.popular &&
                    "bg-brand text-brand-foreground hover:bg-brand/90",
                )}
                variant={plan.popular ? "default" : "outline"}
              >
                <Link to={`/kayit?plan=${plan.id}`}>Bu Paketle Başla</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {allPlansInclude.map((item) => (
          <span key={item} className="flex items-center gap-1.5">
            <Check className="size-3.5 text-success" />
            {item}
          </span>
        ))}
      </div>

      {compact ? (
        <div className="mt-8 text-center">
          <Button variant="outline" asChild>
            <Link to="/fiyatlar">Tüm paketleri ve ek modülleri görün</Link>
          </Button>
        </div>
      ) : null}
    </Section>
  )
}

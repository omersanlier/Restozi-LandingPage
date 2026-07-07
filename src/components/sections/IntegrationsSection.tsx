import { Section, SectionHeading } from "@/components/sections/Section"
import { Badge } from "@/components/ui/badge"
import { integrations } from "@/content/integrations"

export function IntegrationsSection() {
  return (
    <Section className="border-y bg-muted/40">
      <SectionHeading
        title="Entegrasyonlar"
        lead="Tüm sipariş ve ödeme kanallarınız tek panelde birleşir; operasyonunuz kesintiye uğramadan devam eder."
      />
      <div className="flex flex-wrap justify-center gap-3">
        {integrations.map((i) => (
          <Badge
            key={i.name}
            variant="outline"
            className="bg-background px-4 py-2 text-sm font-normal"
          >
            {i.name}
            <span className="ml-2 text-xs text-muted-foreground">
              {i.category}
            </span>
          </Badge>
        ))}
      </div>
    </Section>
  )
}

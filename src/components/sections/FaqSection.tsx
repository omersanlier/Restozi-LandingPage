import { Link } from "react-router-dom"

import { Section, SectionHeading } from "@/components/sections/Section"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { faqItems } from "@/content/faq"

export function FaqSection({ limit }: { limit?: number }) {
  const items = limit ? faqItems.slice(0, limit) : faqItems

  return (
    <Section id="sss">
      <SectionHeading
        title="Sıkça Sorulan Sorular"
        lead="Aklınıza takılan soruları cevaplamak için buradayız."
      />
      <div className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible>
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger className="text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {limit ? (
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link to="/sss">Tüm soruları görün</Link>
            </Button>
          </div>
        ) : null}
      </div>
    </Section>
  )
}

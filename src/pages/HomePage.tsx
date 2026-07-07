import { BlogSection } from "@/components/sections/BlogSection"
import { BusinessTypesSection } from "@/components/sections/BusinessTypesSection"
import { CtaSection } from "@/components/sections/CtaSection"
import { FaqSection } from "@/components/sections/FaqSection"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { FlowSection } from "@/components/sections/FlowSection"
import { HeroSection } from "@/components/sections/HeroSection"
import { IntegrationsSection } from "@/components/sections/IntegrationsSection"
import { PricingSection } from "@/components/sections/PricingSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BusinessTypesSection />
      <FlowSection />
      <FeaturesSection />
      <IntegrationsSection />
      <TestimonialsSection />
      <PricingSection compact />
      <BlogSection />
      <FaqSection limit={6} />
      <CtaSection />
    </>
  )
}

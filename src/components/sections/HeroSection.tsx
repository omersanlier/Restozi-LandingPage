import { Link } from "react-router-dom"
import { PhoneCall, Star } from "lucide-react"

import { OrderTicket } from "@/components/receipt/OrderTicket"
import { Button } from "@/components/ui/button"
import { CONTACT, STATS } from "@/content/site"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-brand-soft/60 to-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            Bulut tabanlı — kurulum gerektirmez
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Restoran ve cafe'ler için{" "}
            <span className="text-brand">yeni nesil</span> POS ve adisyon
            sistemi
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Sipariş, ödeme, mutfak ve stok tek platformda. Hesabınızı oluşturun,
            ürünlerinizi tanımlayın; dakikalar içinde sipariş almaya başlayın.
          </p>

          <div className="flex flex-wrap items-center gap-3">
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

          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <PhoneCall className="size-4" />
            {CONTACT.phone}
          </a>

          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-5">
            <div className="flex items-center gap-2">
              <div className="flex text-warning">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {STATS.customers} mutlu işletme
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              {STATS.orders} işlenen sipariş
            </span>
            <span className="text-sm text-muted-foreground">
              {STATS.uptime} kesintisiz hizmet
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <OrderTicket className="rotate-1" />
        </div>
      </div>
    </section>
  )
}

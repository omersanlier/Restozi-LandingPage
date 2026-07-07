import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="bg-foreground py-16 text-background sm:py-20 dark:bg-card dark:text-card-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Bu akşamki servisi hâlâ kâğıt adisyonla mı kapatacaksınız?
        </h2>
        <p className="max-w-xl text-base opacity-80">
          Hesabınızı şimdi oluşturun; kurulum yok, kredi kartı yok. 15 gün
          boyunca tüm özellikler açık.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            asChild
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Link to="/kayit">Ücretsiz Denemeye Başla</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background dark:border-border dark:text-foreground"
          >
            <Link to="/iletisim">Satış Ekibiyle Görüşün</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

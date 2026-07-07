import { Link } from "react-router-dom"
import { Mail, MapPin, Phone } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { businessTypes } from "@/content/business-types"
import { features } from "@/content/features"
import { CONTACT, SOCIALS } from "@/content/site"

const legalLinks = [
  { name: "Kullanıcı Sözleşmesi", href: "/sozlesmeler/kullanici-sozlesmesi" },
  { name: "KVKK Aydınlatma Metni", href: "/sozlesmeler/kvkk" },
  { name: "Gizlilik Politikası", href: "/sozlesmeler/gizlilik" },
  { name: "Hizmet İptali ve İade", href: "/sozlesmeler/iptal-iade" },
]

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-brand font-display text-base font-bold text-brand-foreground">
                R
              </span>
              <span className="font-display text-lg font-bold">restozi</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Restoran, cafe ve zincir işletmeler için bulut tabanlı POS ve
              adisyon sistemi.
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {CONTACT.address}
              </span>
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Phone className="size-4 shrink-0" />
                {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Mail className="size-4 shrink-0" />
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">Özellikler</p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {features.map((f) => (
                <li key={f.slug}>
                  <Link
                    to={`/ozellikler/${f.slug}`}
                    className="hover:text-foreground"
                  >
                    {f.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">İşletme Türleri</p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {businessTypes.map((b) => (
                <li key={b.slug}>
                  <Link
                    to={`/isletmeler/${b.slug}`}
                    className="hover:text-foreground"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <p className="mb-3 text-sm font-semibold">Kurumsal</p>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/hakkimizda" className="hover:text-foreground">
                    Hakkımızda
                  </Link>
                </li>
                <li>
                  <Link to="/fiyatlar" className="hover:text-foreground">
                    Fiyatlar
                  </Link>
                </li>
                <li>
                  <Link to="/sss" className="hover:text-foreground">
                    Sıkça Sorulan Sorular
                  </Link>
                </li>
                <li>
                  <Link to="/iletisim" className="hover:text-foreground">
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold">Sözleşmeler</p>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    {/* Sözleşme sayfaları hukuk onayı sonrası eklenecek */}
                    <span className="cursor-default">{l.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Restozi. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

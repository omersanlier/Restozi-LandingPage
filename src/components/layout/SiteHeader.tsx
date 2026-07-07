import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { ChevronDown, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { businessTypes } from "@/content/business-types"
import { features } from "@/content/features"
import { APP_URL } from "@/content/site"
import { cn } from "@/lib/utils"

function BrandMark({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2", className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-display text-lg font-bold text-brand-foreground">
        R
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        restozi
      </span>
    </Link>
  )
}

function NavDropdown({
  label,
  items,
}: {
  label: string
  items: { name: string; href: string }[]
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:text-foreground">
        {label}
        <ChevronDown className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {items.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link to={item.href}>{item.name}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const businessItems = businessTypes.map((b) => ({
    name: b.name,
    href: `/isletmeler/${b.slug}`,
  }))
  const featureItems = features.map((f) => ({
    name: f.title,
    href: `/ozellikler/${f.slug}`,
  }))

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark />

        <nav className="hidden items-center lg:flex">
          <NavDropdown label="Hangi İşletmeler" items={businessItems} />
          <NavDropdown label="Özellikler" items={featureItems} />
          <NavLink
            to="/fiyatlar"
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground",
              )
            }
          >
            Fiyatlar
          </NavLink>
          <NavLink
            to="/sss"
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground",
              )
            }
          >
            SSS
          </NavLink>
          <NavLink
            to="/hakkimizda"
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground",
              )
            }
          >
            Hakkımızda
          </NavLink>
          <NavLink
            to="/iletisim"
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground",
              )
            }
          >
            İletişim
          </NavLink>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" asChild>
            <a href={APP_URL}>Giriş Yap</a>
          </Button>
          <Button
            asChild
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Link to="/kayit">Ücretsiz Deneyin</Link>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Menüyü aç">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>
                <BrandMark />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-6 px-4 pb-8">
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Hangi İşletmeler
                </p>
                {businessItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Özellikler
                </p>
                {featureItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { name: "Fiyatlar", href: "/fiyatlar" },
                  { name: "Sıkça Sorulan Sorular", href: "/sss" },
                  { name: "Hakkımızda", href: "/hakkimizda" },
                  { name: "İletişim", href: "/iletisim" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <Button
                  asChild
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <Link to="/kayit" onClick={() => setMobileOpen(false)}>
                    Ücretsiz Deneyin
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href={APP_URL}>Giriş Yap</a>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

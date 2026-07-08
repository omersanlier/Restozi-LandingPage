import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Sayfa bulunamadı",
    description: "Aradığınız sayfa bulunamadı.",
    path: "/",
    noIndex: true,
  })
}

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
      <p className="font-mono text-6xl font-medium text-brand">404</p>
      <h1 className="text-2xl font-bold">Sayfa bulunamadı</h1>
      <p className="text-muted-foreground">
        Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.
      </p>
      <Button asChild className="bg-brand text-brand-foreground hover:bg-brand/90">
        <Link to="/">Ana sayfaya dön</Link>
      </Button>
    </div>
  )
}

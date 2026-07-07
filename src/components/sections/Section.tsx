import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  )
}

export function SectionHeading({
  title,
  lead,
  align = "center",
}: {
  title: string
  lead?: string
  align?: "center" | "left"
}) {
  return (
    <div
      className={cn(
        "mb-12 flex max-w-2xl flex-col gap-3",
        align === "center" && "mx-auto text-center",
      )}
    >
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {lead ? (
        <p className="text-base text-muted-foreground sm:text-lg">{lead}</p>
      ) : null}
    </div>
  )
}

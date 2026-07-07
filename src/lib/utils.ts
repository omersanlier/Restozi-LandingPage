import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const trAmountFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** Parasal değeri Türk Lirası biçiminde döndürür: ₺1.250 (landing'de kuruş gösterilmez). */
export function formatCurrency(value: number | null | undefined): string {
  return `₺${trAmountFormatter.format(value ?? 0)}`
}

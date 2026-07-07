import { cn } from "@/lib/utils"

const lines = [
  { qty: "1×", name: "Izgara Köfte", price: "₺240" },
  { qty: "2×", name: "Mercimek Çorbası", price: "₺160" },
  { qty: "1×", name: "Karışık Salata", price: "₺95" },
  { qty: "3×", name: "Ayran", price: "₺75" },
]

/**
 * Hero'daki imza öğesi: mutfağa düşen bir adisyon fişi.
 * Satırlar termal yazıcıdan çıkıyormuş gibi gecikmeli belirir.
 */
export function OrderTicket({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-xs font-mono text-sm", className)}>
      <div className="receipt-perf-top" aria-hidden />
      <div className="receipt-paper flex flex-col gap-3 px-5 py-6">
        <div className="flex items-baseline justify-between border-b border-dashed border-receipt-foreground/25 pb-3">
          <span className="text-base font-medium tracking-wide">MASA 12</span>
          <span className="text-xs opacity-60">#4826 · 19:42</span>
        </div>

        <ul className="flex flex-col gap-2">
          {lines.map((line, i) => (
            <li
              key={line.name}
              className="flex animate-ticket-line items-baseline justify-between gap-2 opacity-0"
              style={{ animationDelay: `${0.3 + i * 0.35}s` }}
            >
              <span className="opacity-60">{line.qty}</span>
              <span className="flex-1">{line.name}</span>
              <span className="tabular-nums">{line.price}</span>
            </li>
          ))}
        </ul>

        <div
          className="flex animate-ticket-line items-baseline justify-between border-t border-dashed border-receipt-foreground/25 pt-3 font-medium opacity-0"
          style={{ animationDelay: "1.8s" }}
        >
          <span>TOPLAM</span>
          <span className="tabular-nums">₺570</span>
        </div>

        <div
          className="mt-1 animate-ticket-stamp self-center rounded border border-success px-3 py-1 text-xs font-medium tracking-widest text-success opacity-0"
          style={{ animationDelay: "2.3s" }}
        >
          MUTFAĞA İLETİLDİ
        </div>
      </div>
      <div className="receipt-perf-bottom" aria-hidden />
    </div>
  )
}

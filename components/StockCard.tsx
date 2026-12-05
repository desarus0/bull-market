import Link from "next/link";
import type { Stock } from "@/lib/stocks";

export default function StockCard({ stock }: { stock: Stock }) {
    return (
        <Link href={`/stock/${stock.symbol}`} className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:border-accent/50 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-foreground text-sm font-semibold text-background">
                    {stock.symbol.slice(0, 2)}
                </div>
                <span className="text-muted-foreground" aria-hidden="true">↗</span>
            </div>
            <div className="text-[26px] font-light">{stock.symbol}</div>
            <div className="text-sm text-muted-foreground min-h-10">{stock.name}</div>
            <span className="self-start rounded border border-white/15 px-2 py-1 text-xs uppercase tracking-wider">{stock.category}</span>
        </Link>
    );
}
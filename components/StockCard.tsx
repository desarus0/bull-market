import Link from "next/link";
import type { Stock } from "@/lib/stocks";
import StockLogo from "@/components/StockLogo";
import { MagicCard } from "@/components/ui/magic-card";

export default function StockCard({ stock }: { stock: Stock }) {
    return (
        <Link href={`/stock/${stock.symbol}`} className="block h-full rounded-2xl transition hover:-translate-y-0.5">
            {/* cyan glow that follows the mouse */}
            <MagicCard
                className="h-full rounded-2xl"
                gradientFrom="#0ce2f2"
                gradientTo="#0a7f88"
                gradientColor="#0ce2f2"
                gradientOpacity={0.12}
                gradientSize={250}
            >
                <div className="flex flex-col gap-5 p-5">
                    <div className="flex items-center justify-between">
                        <StockLogo symbol={stock.symbol} />
                        <span className="text-muted-foreground" aria-hidden="true">↗</span>
                    </div>
                    <div className="text-[26px] font-light">{stock.symbol}</div>
                    <div className="text-sm text-muted-foreground min-h-10">{stock.name}</div>
                    <span className="self-start rounded border border-white/15 px-2 py-1 text-xs uppercase tracking-wider">{stock.category}</span>
                </div>
            </MagicCard>
        </Link>
    );
}

import { Suspense } from "react";
import { getOverview, getDailyPrices, CompanyOverview } from "@/lib/alphavantage";
import { formatPrice, formatVolume, formatPercent, changeColor, displayValue, formatMarketCap, formatPriceChange } from "@/lib/format";
import { notFound } from "next/navigation";
import { STOCKS } from "@/lib/stocks";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import PriceChart from "@/components/PriceChart"
import BullLoader from "@/components/BullLoader";
import StockLogo from "@/components/StockLogo";

async function StockDetails({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol: rawSymbol } = await params;
    const symbol = rawSymbol.toUpperCase();

    // check if stock exists before using api call
    const stock = STOCKS.find((s) => s.symbol === symbol);
    if (!stock) notFound();

    // no need for a catch since error page handles it already
    // process this request first since price data is essential
    const prices = await getDailyPrices(symbol);

    // process this request second since the overview is not as essential
    let overview: CompanyOverview | null = null;
    try {
        overview = await getOverview(symbol);
    } catch {
        // fall back to N/A so page doesn't crash
    }

    const latest = prices[0]; // most recent trading day

    const previous = prices[1]
    const changeAmount = latest && previous ? latest.close - previous.close : null; // dollar change amount

    // highest and lowest close over the loaded history
    const closes = prices.map((p) => p.close);
    const high = closes.length > 0 ? Math.max(...closes) : null;
    const low = closes.length > 0 ? Math.min(...closes) : null;

    const stats = [
        { label: "Symbol", value: symbol },
        { label: "Asset type", value: displayValue(overview?.AssetType) },
        { label: "Exchange", value: displayValue(overview?.Exchange) },
        { label: "Sector", value: displayValue(overview?.Sector) },
        { label: "Industry", value: displayValue(overview?.Industry) },
        { label: "Market cap", value: formatMarketCap(overview?.MarketCapitalization) },
    ];

    // rows for the snapshot panel
    const snapshot = latest
        ? [
            { label: "Last close", value: formatPrice(latest.close) },
            { label: "Day change", value: formatPercent(latest.changePercent), color: changeColor(latest.changePercent) },
            { label: "Volume", value: formatVolume(latest.volume) },
            { label: `${prices.length}-day high`, value: high !== null ? formatPrice(high) : "N/A" },
            { label: `${prices.length}-day low`, value: low !== null ? formatPrice(low) : "N/A" },
            ]
        : [];

    return (
        <main className="mx-auto w-full max-w-300 px-6 py-10">
            {/* price + chart on the left, snapshot on the right */}
            <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
                <div className="min-w-0">
                    <div className="flex items-center gap-4">
                        <StockLogo symbol={symbol} />
                        <div>
                            <h1 className="text-3xl font-medium tracking-tight">{symbol}</h1>
                            <p className="mt-1 text-muted-foreground">{overview?.Name ?? stock.name}</p>
                        </div>
                    </div>

                    {/* latest close price */}
                    {latest && (
                        <div className="mt-6 text-5xl font-extralight tracking-tight md:text-6xl">
                            {formatPrice(latest.close)}
                        </div>
                    )}

                    {/* daily change and date */}
                    {latest && (
                        <div className="mt-2 flex gap-2 text-sm">
                            <span className={`font-semibold ${changeColor(latest.changePercent)}`}>
                                {formatPriceChange(changeAmount)} ({formatPercent(latest.changePercent)})
                            </span>
                            <span className="text-muted-foreground">Last close: {latest.date}</span>
                        </div>
                    )}

                    {prices.length > 0 && <PriceChart prices={prices} />}
                </div>

                {/* snapshot panel */}
                <aside className="rounded-xl border border-border bg-card">
                    <div className="border-b border-border px-6 py-4 font-semibold">Snapshot</div>
                    <div className="px-6 py-2">
                        {snapshot.map((row) => (
                            <div key={row.label} className="flex justify-between py-3 text-sm">
                                <span className="text-muted-foreground">{row.label}</span>
                                <span className={`font-medium tabular-nums ${row.color ?? ""}`}>{row.value}</span>
                            </div>
                        ))}
                    </div>
                </aside>
            </div>

            {/* about the company */}
            <h2 className="mt-12 border-b border-border pb-3 text-2xl font-light">About {symbol}</h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                {displayValue(overview?.Description)}
            </p>

            {/* key statistics */}
            <h2 className="mt-12 border-b border-border pb-3 text-2xl font-light">{symbol} Key Statistics</h2>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
                {stats.map((s) => (
                    <div key={s.label}>
                        <div className="text-sm font-semibold">{s.label}</div>
                        <div className="mt-1 text-sm text-muted-foreground">{s.value}</div>
                    </div>
                ))}
            </div>

            {/* price history */}
            <h2 className="mt-12 border-b border-border pb-3 text-2xl font-light">{symbol} Price History</h2>

            {/* no history or brand new listing */}
            {prices.length === 0 ? (
                <p className="mt-6 text-muted-foreground">No price history available.</p>
            ) : (
                <Table className="mt-4 tabular-nums">
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Date</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground text-right">Close</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground text-right">Volume</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground text-right">Change</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {prices.map((price) => (
                            <TableRow key={price.date}>
                                <TableCell>{price.date}</TableCell>
                                <TableCell className="text-right">{formatPrice(price.close)}</TableCell>
                                <TableCell className="text-right">{formatVolume(price.volume)}</TableCell>
                                <TableCell className={`text-right ${changeColor(price.changePercent)}`}>
                                    {formatPercent(price.changePercent)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </main>
    );
}

export default function StockPage({ params }: { params: Promise<{ symbol: string }> }) {
    return (
        <Suspense fallback={<BullLoader />}>
            <StockDetails params={params} />            
        </Suspense>
    );
}
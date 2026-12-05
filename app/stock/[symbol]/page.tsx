import { Suspense } from "react";
import { getOverview, getDailyPrices, CompanyOverview } from "@/lib/alphavantage";
import { formatPrice, formatVolume, formatPercent, changeColor, displayValue, formatMarketCap } from "@/lib/format";
import { notFound } from "next/navigation";
import { STOCKS } from "@/lib/stocks";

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

    return (
        <main className="mx-auto w-full max-w-300 px-6 py-10">
            <h1 className="text-3xl font-medium tracking-tight">{symbol}</h1>
            <p className="mt-1 text-muted-foreground">{overview?.Name ?? stock.name}</p>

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
                        {formatPercent(latest.changePercent)}
                    </span>
                    <span className="text-muted-foreground">Last close: {latest.date}</span>
                </div>
            )}

            <p>Asset Type: {displayValue(overview?.AssetType)}</p>
            <p>Exchange: {displayValue(overview?.Exchange)}</p>
            <p>Sector: {displayValue(overview?.Sector)}</p>
            <p>Industry: {displayValue(overview?.Industry)}</p>
            <p>Market Cap: {formatMarketCap(overview?.MarketCapitalization)}</p>
            <p>Description: {displayValue(overview?.Description)}</p>
            {/* no history or brand new listing */}
            {prices.length === 0 ? (
                <p>No price history available.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Close</th>
                            <th>Volume</th>
                            <th>Change</th>
                        </tr>
                    </thead>
                    <tbody>
                        {prices.map((price) => (
                            <tr key={price.date}>
                                <td>{price.date}</td>
                                <td>{formatPrice(price.close)}</td>
                                <td>{formatVolume(price.volume)}</td>
                                <td className={changeColor(price.changePercent)}>
                                    {formatPercent(price.changePercent)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
}

export default function StockPage({ params }: { params: Promise<{ symbol: string }> }) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <StockDetails params={params} />            
        </Suspense>
    );
}
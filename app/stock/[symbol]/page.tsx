import { Suspense } from "react";
import { getOverview, getDailyPrices } from "@/lib/alphavantage";
import { formatPrice, formatVolume, formatPercent, changeColor } from "@/lib/format";
import { notFound } from "next/navigation";
import { STOCKS } from "@/lib/stocks";

async function StockDetails({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol: rawSymbol } = await params;
    const symbol = rawSymbol.toUpperCase();

    // check if stock exists before using api call
    const stock = STOCKS.find((s) => s.symbol === symbol);
    if (!stock) notFound();

    // const overview = await getOverview(symbol);
    const prices = await getDailyPrices(symbol);
    return (
        <main>
            <h1>Stock Details for {symbol}</h1>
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
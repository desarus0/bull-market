import { Suspense } from "react";
import { getOverview, getDailyPrices } from "@/lib/alphavantage";

async function StockDetails({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol } = await params;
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
                            <td>{price.close}</td>
                            <td>{price.volume}</td>
                            <td>{price.changePercent}</td>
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
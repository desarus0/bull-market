import { Suspense } from "react";
import { getOverview } from "@/lib/alphavantage";

async function StockDetails({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol } = await params;
    // const overview = await getOverview(symbol);
    return (
        <main>
            <h1>Stock Details for {symbol}</h1>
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
import { Suspense } from "react";

async function StockDetails({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol } = await params;
    return <h1>Details for {symbol}</h1>;
}

export default function StockPage({ params }: { params: Promise<{ symbol: string }> }) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <StockDetails params={params} />
        </Suspense>
    );
}
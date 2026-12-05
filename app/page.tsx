import { STOCKS } from "@/lib/stocks";
import StockCard from "@/components/StockCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-300 px-6">
      <section className="py-16 md:py-24">
        <h1 className="text-5xl md:text-7xl font-extralight tracking-tight leading-none">Watch the <span className="text-primary">bulls</span> (and the bears).</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Daily prices and company details from Alpha Vantage. Pick a ticker to see its last 100 trading days.</p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-24">
        {STOCKS.map((stock) => (
          <StockCard key={stock.symbol} stock={stock}/>
        ))}
      </div>
    </main>
  );
}

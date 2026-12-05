import { STOCKS } from "@/lib/stocks";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      <section className="py-16 md:py-24">
        <h1 className="text-5xl md:text-7xl font-extralight tracking-tight leading-none">Watch the <span className="text-accent">bulls</span> (and the bears).</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">Daily prices and company details from Alpha Vantage. Pick a ticker to see its last 100 trading days.</p>
      </section>
      <ul>
        {STOCKS.map((stock) => (
          <li key={stock.symbol}>
            <Link href={`/stock/${stock.symbol}`}>
              {stock.name} ({stock.symbol}) - {stock.category}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

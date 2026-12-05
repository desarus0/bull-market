import { STOCKS } from "@/lib/stocks";
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="font-heading text-3xl font-bold">Market Flux</h1>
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

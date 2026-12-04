import { STOCKS } from "@/lib/stocks";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Market Flux</h1>
      <ul>
        {STOCKS.map((stock) => (
          <li key={stock.symbol}>
            {stock.name} ({stock.symbol}) - {stock.category}
          </li>
        ))}
      </ul>
    </main>
  );
}

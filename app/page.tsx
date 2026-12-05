import StockBrowser from "@/components/StockBrowser";
import { Marquee } from "@/components/ui/marquee";
import { STOCKS } from "@/lib/stocks";
import Threads from "@/components/Threads";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-300 px-6">
      <section className="relative isolate py-16 md:py-24">
        {/* flowing chart-like threads on the right side, faded out at the edges */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-3/5 [mask-image:radial-gradient(ellipse_55%_58%_at_55%_55%,black_25%,transparent_100%)]"
          aria-hidden="true"
        >
          <Threads color="#0ce2f2" accentColor="#0a7f88" amplitude={1.4} opacity={0.8} speed={0.5} />
        </div>

        <h1 className="text-5xl md:text-7xl font-extralight tracking-tight leading-none">Watch the <span className="text-primary">bulls</span> (and the bears).</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Daily prices and company details from Alpha Vantage. Pick a ticker to see its last 100 trading days.</p>
      </section>
      {/* scrolling ticker strip */}
      <Marquee pauseOnHover className="mb-10 border-y border-border py-4 [--duration:45s]">
        {STOCKS.map((s) => (
          <span key={s.symbol} className="flex items-center gap-2 px-6 text-sm font-medium tracking-wider">
            <span className="size-1.5 rounded-full bg-primary" />
            {s.symbol}
            <span className="text-muted-foreground">{s.category}</span>
          </span>
        ))}
      </Marquee>
      <StockBrowser />
    </main>
  );
}

<p align="center">
  <a href="https://bullmarket.justingu.me">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/images/wordmark-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/images/wordmark-light.png" />
      <img src="docs/images/wordmark-light.png" alt="bullmarket" height="72" />
    </picture>
  </a>
</p>
<p align="center">
  <a href="https://bullmarket.justingu.me"><img src="https://img.shields.io/badge/demo-bullmarket.justingu.me-0ce2f2" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/deployed%20on-Vercel-000000?logo=vercel" alt="Deployed on Vercel">
</p>

Bull Market is a stock tracker I built for the TensorWave SWE take-home. It shows
15 tech stocks, and each one has a page with its daily closing prices, volume, percent change, a
price chart and company details, all from the [Alpha Vantage](https://www.alphavantage.co) API.

## Demo

Visit [bullmarket.justingu.me](https://bullmarket.justingu.me), filter or search the list, and
pick a ticker. On a stock page, move your mouse along the chart to see the price on each day, and
switch between 1W, 1M, 3M and All.

## Features

- **Home page:** 15 stocks as cards with company logos, category filters, search, a scrolling
  ticker strip and an animated hero background.
- **Stock page:** the latest close with its dollar and percent change, a line chart that turns
  green or red with the trend, and a snapshot of last close, day change, volume and the high and
  low for the period.
- **Company details:** symbol, asset type, name, description, exchange, sector, industry and
  market cap, showing "N/A" when a field isn't available.
- **Price history:** a table of every trading day with date, close, volume and percent change
  from the previous day.
- **Loading and errors:** an animated bull loader while data loads, a retry page if the API
  fails, and a not-found page for unknown tickers.
- **Responsive:** works on phones, tablets and desktops.

## How it works

```
browser ──> Next.js server ──> "use cache: remote" ──> Alpha Vantage
            (server components)  shared cache           TIME_SERIES_DAILY
            API key stays here   prices: hours          OVERVIEW
                                 overview: days
```

The home page has no API calls, so it's built ahead of time and loads instantly. Stock pages
fetch on the server, so the API key never reaches the browser, and stream in behind the loader.
Responses are kept in a shared cache on Vercel, so each stock costs about one request per cache
period no matter how many people visit.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. UI pieces come from
shadcn/ui, Magic UI and React Bits, charts from Recharts, and the rolling price digits from
NumberFlow.

## Limitations

- Alpha Vantage no longer supports the overview endpoint for non-premium keys;
  therefore, overview data as required by the assignment will show up as N/A.
- Alpha Vantage's free tier allows 25 requests a day and about 1 per second, shared by every
  visitor. If the limit is reached, stock pages show a retry message until it resets.
- Prices are daily closes, not real-time, and cover the last 100 trading days.

## Running locally

```bash
git clone https://github.com/desarus0/bull-market.git
cd bull-market
npm install
cp .env.example .env.local   # then add your key
npm run dev
```

Get a free API key at [alphavantage.co/support](https://www.alphavantage.co/support/#api-key)
and set it as `ALPHAVANTAGE_API_KEY` in `.env.local`. The app runs at http://localhost:3000.

## Credits

Market data from [Alpha Vantage](https://www.alphavantage.co).
<a href="https://www.flaticon.com/free-icons/bull" title="bull icons">Bull icons created by Magnific - Flaticon</a>.
Company logos from [Simple Icons](https://simpleicons.org) (CC0) and
[Wikimedia Commons](https://commons.wikimedia.org); all logos are trademarks of their owners.
Components from [shadcn/ui](https://ui.shadcn.com), [Magic UI](https://magicui.design) (Magic
Card, Marquee) and [React Bits](https://reactbits.dev) (Threads, Specular Button), with
[NumberFlow](https://number-flow.barvian.me), [Recharts](https://recharts.org),
[Lucide](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons).

Built by [Justin Gu](https://www.linkedin.com/in/justinguu).

import { cacheLife } from 'next/cache';

export type CompanyOverview = {
    Symbol: string;
    AssetType: string;
    Name: string;
    Description: string;
    Exchange: string;
    Sector: string;
    Industry: string;
    MarketCapitalization: string;
};

export type DailyPrice = {
    date: string;
    close: number;
    volume: number;
    changePercent: number | null;
};

export async function getOverview(symbol: string): Promise<CompanyOverview> {
    // cache results
    "use cache: remote"; // shared cache across all servers (vercel), so fewer api calls
    cacheLife("days");

    const apiKey = process.env.ALPHAVANTAGE_API_KEY;
    const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${apiKey}`;
    const res = await fetch(url);

    if (!res.ok){
        throw new Error(`Failed to fetch company overview for ${symbol}`);
    }

    const data = await res.json();

    if (data.Information || data.Note || data["Error Message"]){
        throw new Error(`Failed to fetch company overview for ${symbol}: ${data.Information || data.Note || data["Error Message"]}`);
    }

    return data;
}

export async function getDailyPrices(symbol: string): Promise<DailyPrice[]> {
    // cache results
    "use cache: remote"; // shared cache across all servers (vercel), so fewer api calls
    cacheLife("hours");

    const apiKey = process.env.ALPHAVANTAGE_API_KEY;
    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;
    const res = await fetch(url);

    if (!res.ok){
        throw new Error(`Failed to fetch daily prices for ${symbol}`);
    }

    const data = await res.json();

    if (data.Information || data.Note || data["Error Message"]){
        throw new Error(`Failed to fetch daily prices for ${symbol}: ${data.Information || data.Note || data["Error Message"]}`);
    }

    // pull out time series and skip meta data
    // each date points to an object of 5 fields (open, high, low, close, volume), and all values are numbers stored as strings
    const series: Record<string, Record<string, string>> = data["Time Series (Daily)"];

    // turn date objects into [date, day] pairs so we can map over it,
    // then build one { date, close, volume } object per day
    const prices = Object.entries(series).map(([date, day]) => ({
        date,
        close: Number(day["4. close"]),
        volume: Number(day["5. volume"])
    }));

    return prices.map((price, i) => {
        const prev = prices[i + 1];
        const changePercent = prev ? ((price.close - prev.close)/prev.close) * 100 : null;
        return { ...price, changePercent };
    });
}



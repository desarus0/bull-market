"use client";

import { STOCKS } from "@/lib/stocks";
import StockCard from "@/components/StockCard";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function StockBrowser() {
    const [query, setQuery] = useState("");

    // query is case insensitive and matches either the stock symbol or name
    const q = query.trim().toLowerCase();
    const filtered = STOCKS.filter(
        (s) => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
    );

    return (
        <div>
            <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search symbol or company"
                className="mb-6 h-10 max-w-sm"
                aria-label="Search stocks"
            />
            {filtered.length === 0 ? (
                <p className="py-16 text-center text-muted-foreground">
                    No stocks match “{query}”.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-24">
                    {filtered.map((stock) => (
                        <StockCard key={stock.symbol} stock={stock}/>
                    ))}
                </div>
            )}
        </div>
    );
}
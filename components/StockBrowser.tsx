"use client";

import { STOCKS } from "@/lib/stocks";
import StockCard from "@/components/StockCard";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Search } from "lucide-react";

// unique categories from the stock list, with "All" first
const categories = ["All", ...new Set(STOCKS.map((s) => s.category))];

export default function StockBrowser() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All"); // selected filter, starts on all

    // query is case insensitive and matches either the stock symbol or name
    const q = query.trim().toLowerCase();
    const filtered = STOCKS.filter(
        (s) => 
            (category === "All" || s.category === category) &&  // filter by category first
            (s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) // filter by query second
    );

    return (
        <div>
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                {/* category filter buttons */}
                <ToggleGroup
                    value={[category]} // toggle group uses an array, so wrap the one selected category
                    onValueChange={(value) => {
                        // ignore clicking the selected button again so one is always selected
                        if (value.length > 0) setCategory(value[0]);
                    }}
                    variant="outline"
                    className="flex-wrap"
                >
                    {categories.map((c) => (
                        <ToggleGroupItem
                            key={c}
                            value={c}
                            className="rounded-full px-4 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-foreground" // cyan when selected
                        >
                            {c}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
                
                <div className="relative w-full md:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search symbol or company"
                        className="h-10 rounded-full pl-9"
                        aria-label="Search stocks"
                    />
                </div>
            </div>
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
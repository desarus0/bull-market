"use client";

import { useState } from "react";
import NumberFlow from "@number-flow/react";
import PriceChart from "@/components/PriceChart";
import type { DailyPrice } from "@/lib/alphavantage";
import { formatPercent, formatPriceChange, changeColor } from "@/lib/format";

// big price + change line + chart, so hovering the chart can update the price
export default function PriceSection({ prices }: { prices: DailyPrice[] }) {
    const [hovered, setHovered] = useState<DailyPrice | null>(null); // day under the mouse, null when not hovering

    const shown = hovered ?? prices[0]; // hovered day, otherwise the latest close
    const previous = prices[prices.indexOf(shown) + 1]; // day before the shown day (prices are newest first)
    const changeAmount = previous ? shown.close - previous.close : null; // dollar change

    return (
        <>
            {/* price for the shown day, digits roll to the new value */}
            <div className="mt-6 text-5xl font-extralight tracking-tight tabular-nums md:text-6xl">
                <NumberFlow value={shown.close} format={{ style: "currency", currency: "USD" }} />
            </div>

            {/* daily change and date */}
            <div className="mt-2 flex gap-2 text-sm">
                <span className={`font-semibold ${changeColor(shown.changePercent)}`}>
                    {formatPriceChange(changeAmount)} ({formatPercent(shown.changePercent)})
                </span>
                <span className="text-muted-foreground">
                    {hovered ? shown.date : `Last close: ${shown.date}`}
                </span>
            </div>

            <PriceChart prices={prices} onHover={setHovered} />
        </>
    );
}

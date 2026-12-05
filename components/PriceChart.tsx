"use client";

import { Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart";
import type { DailyPrice } from "@/lib/alphavantage";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// how many trading days each range shows
const RANGES = { "1W": 5, "1M": 21, "3M": 63, "All": Infinity };
type Range = keyof typeof RANGES;

export default function PriceChart({
    prices,
    onHover,
}: {
    prices: DailyPrice[];
    onHover: (day: DailyPrice | null) => void; // tells the parent which day the mouse is on (null = not hovering)
}) {
    const [range, setRange] = useState<Range>("3M"); // selected range, starts on 3 months

    // oldest first for the chart, then keep only the last N days for the selected range
    const data = [...prices].reverse().slice(-RANGES[range]);

    const up = data[data.length - 1].close >= data[0].close; // did it rise over the period?

    // tells the chart wrapper what each line is called and its color
    const chartConfig = {
        close: { label: "Close", color: up ? "var(--chart-2)" : "var(--chart-3)" },
    } satisfies ChartConfig;

    return (
        <div className="mt-6">
            <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
                <LineChart
                    data={data}
                    onMouseMove={(state) => {
                        const i = state.activeTooltipIndex; // index of the point under the mouse
                        onHover(i == null ? null : data[Number(i)]);
                    }}
                    onMouseLeave={() => onHover(null)} // back to the latest price
                >
                    <XAxis dataKey="date" hide />
                    <YAxis domain={["dataMin", "dataMax"]} hide />
                    <Line dataKey="close" stroke="var(--color-close)" strokeWidth={2} dot={false} />
                    {/* just the vertical guide line, the big price shows the value */}
                    <ChartTooltip cursor content={() => null} />
                </LineChart>
            </ChartContainer>

            {/* range buttons under the chart */}
            <ToggleGroup
                value={[range]}
                onValueChange={(value) => {
                    if (value.length > 0) setRange(value[0] as Range);
                }}
                className="mt-3 gap-1 border-b border-border"
            >
                {Object.keys(RANGES).map((r) => (
                    <ToggleGroupItem
                        key={r}
                        value={r}
                        className="rounded-none border-b-2 border-transparent px-3 text-xs font-bold tracking-widest text-muted-foreground hover:bg-transparent aria-pressed:border-primary aria-pressed:bg-transparent aria-pressed:text-foreground"
                    >
                        {r}
                    </ToggleGroupItem>
                ))}
            </ToggleGroup>
        </div>
    );
}
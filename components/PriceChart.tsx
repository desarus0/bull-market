"use client";

import { Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { DailyPrice } from "@/lib/alphavantage";

export default function PriceChart({ prices }: { prices: DailyPrice[] }) {
  // prices come newest first, charts read left to right, so flip to oldest first
  const data = [...prices].reverse();

  const up = data[data.length - 1].close >= data[0].close; // did it rise over the period?

  // tells the chart wrapper what each line is called and its color
    const chartConfig = {
        close: { label: "Close", color: up ? "var(--chart-2)" : "var(--chart-3)" },
    } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
      <LineChart data={data}>
        <XAxis dataKey="date" hide />
        <YAxis domain={["dataMin", "dataMax"]} hide />
        <Line dataKey="close" stroke="var(--color-close)" strokeWidth={2} dot={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
      </LineChart>
    </ChartContainer>
  );
}
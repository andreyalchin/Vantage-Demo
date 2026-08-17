"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { TimeSeriesPoint } from "@/types";
import { formatDateShort } from "@/lib/format";

const chartConfig = {
  count: {
    label: "Detected uses",
    color: "var(--color-brand)",
  },
} satisfies ChartConfig;

export function ThreatsOverTimeChart({ data }: { data: TimeSeriesPoint[] }) {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
      <AreaChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillCount" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-count)" stopOpacity={0.28} />
            <stop offset="100%" stopColor="var(--color-count)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--color-border-subtle)" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          minTickGap={28}
          tickFormatter={formatDateShort}
          stroke="var(--color-ink-muted)"
          fontSize={11}
        />
        <ChartTooltip
          cursor={{ stroke: "var(--color-border-strong)", strokeDasharray: "3 3" }}
          content={
            <ChartTooltipContent
              labelFormatter={(value) => formatDateShort(value as string)}
              indicator="line"
            />
          }
        />
        <Area
          dataKey="count"
          type="monotone"
          stroke="var(--color-count)"
          strokeWidth={2}
          fill="url(#fillCount)"
        />
      </AreaChart>
    </ChartContainer>
  );
}

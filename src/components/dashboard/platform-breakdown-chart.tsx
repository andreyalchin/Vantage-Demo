"use client";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { PlatformBreakdown } from "@/types";

const chartConfig = {
  count: {
    label: "Detected uses",
    color: "var(--color-brand)",
  },
} satisfies ChartConfig;

export function PlatformBreakdownChart({ data }: { data: PlatformBreakdown[] }) {
  const sorted = [...data].sort((a, b) => b.count - a.count);

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
      <BarChart
        data={sorted}
        layout="vertical"
        margin={{ left: 8, right: 24, top: 4, bottom: 4 }}
      >
        <CartesianGrid horizontal={false} stroke="var(--color-border-subtle)" />
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="platform"
          tickLine={false}
          axisLine={false}
          width={72}
          stroke="var(--color-ink-tertiary)"
          fontSize={12}
        />
        <ChartTooltip
          cursor={{ fill: "var(--color-surface-inset)" }}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar dataKey="count" fill="var(--color-count)" radius={4} barSize={14}>
          <LabelList
            dataKey="count"
            position="right"
            className="fill-ink-tertiary font-mono text-[11px] font-tabular"
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

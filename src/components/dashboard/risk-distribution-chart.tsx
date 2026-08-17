"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { RiskDistribution } from "@/types";
import { riskLabel } from "@/lib/labels";

const chartConfig = {
  high: { label: "High risk", color: "var(--color-risk-high)" },
  medium: { label: "Medium risk", color: "var(--color-evidence)" },
  low: { label: "Low risk", color: "var(--color-risk-low)" },
} satisfies ChartConfig;

export function RiskDistributionChart({ data }: { data: RiskDistribution[] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="relative">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square h-56">
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                nameKey="level"
                formatter={(value, _name, item) => (
                  <span className="flex items-center gap-1.5">
                    <span className="text-ink">
                      {riskLabel[item.payload.level as keyof typeof riskLabel]}
                    </span>
                    <span className="font-mono text-ink-tertiary">{value}</span>
                  </span>
                )}
              />
            }
          />
          <Pie
            data={data}
            dataKey="count"
            nameKey="level"
            innerRadius={58}
            outerRadius={80}
            strokeWidth={3}
            stroke="var(--color-canvas)"
          >
            {data.map((entry) => (
              <Cell key={entry.level} fill={`var(--color-${entry.level})`} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-2xl text-ink">{total}</span>
        <span className="text-[10px] uppercase tracking-wide text-ink-tertiary">
          Total uses
        </span>
      </div>

      <ul className="mt-3 flex items-center justify-center gap-4">
        {data.map((d) => (
          <li key={d.level} className="flex items-center gap-1.5 text-xs text-ink-secondary">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: `var(--color-${d.level})` }}
            />
            {riskLabel[d.level]}
            <span className="font-mono text-ink-tertiary">{d.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

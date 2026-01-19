'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

const chartData = [
  { status: 'Reported', issues: 12 },
  { status: 'In Progress', issues: 19 },
  { status: 'Resolved', issues: 25 },
];

const chartConfig = {
  issues: {
    label: 'Issues',
  },
  Reported: {
    label: 'Reported',
    color: 'hsl(var(--chart-1))',
  },
  'In Progress': {
    label: 'In Progress',
    color: 'hsl(var(--chart-2))',
  },
  Resolved: {
    label: 'Resolved',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export function IssuesByStatusChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Issues by Status</CardTitle>
        <CardDescription>A breakdown of all issues by their current status.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <Tooltip content={<ChartTooltipContent />} />
            <Bar dataKey="issues" fill="var(--color-issues)" radius={4}>
                {chartData.map((entry) => (
                    <div key={entry.status} style={{fill: chartConfig[entry.status as keyof typeof chartConfig]?.color}}/>
                ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

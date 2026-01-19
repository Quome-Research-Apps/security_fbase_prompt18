'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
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
    { month: 'January', reported: 186, resolved: 80 },
    { month: 'February', reported: 305, resolved: 200 },
    { month: 'March', reported: 237, resolved: 120 },
    { month: 'April', reported: 73, resolved: 190 },
    { month: 'May', reported: 209, resolved: 130 },
    { month: 'June', reported: 214, resolved: 140 },
  ];

const chartConfig = {
    reported: {
      label: 'Reported',
      color: 'hsl(var(--chart-1))',
    },
    resolved: {
      label: 'Resolved',
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;
  

export function IssuesOverTimeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Issue Trends</CardTitle>
        <CardDescription>Reported vs. Resolved issues over the last 6 months.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis />
            <Tooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="reported"
              type="monotone"
              stroke="var(--color-reported)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="resolved"
              type="monotone"
              stroke="var(--color-resolved)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

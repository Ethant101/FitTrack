'use client';

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { workoutLogs } from "@/lib/data";
import { format } from "date-fns";

/**
 * Estimates the one-rep max (1RM) using the Epley formula.
 * @param {number} weight - The weight lifted.
 * @param {number} reps - The number of repetitions performed.
 * @returns {number} The estimated one-rep max.
 */
const estimateOneRepMax = (weight: number, reps: number) => {
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps / 30));
};

const benchPressData = workoutLogs
    .filter(log => log.exerciseName === 'Bench Press')
    .map(log => {
        const topSet = log.sets.reduce((max, set) => set.weight > max.weight ? set : max, { weight: 0, reps: 0 });
        return {
            date: new Date(log.date),
            oneRepMax: estimateOneRepMax(topSet.weight, topSet.reps),
        };
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime());

const chartData = benchPressData.map(d => ({
    date: format(d.date, 'MMM d'),
    oneRepMax: d.oneRepMax,
}));

const chartConfig = {
  oneRepMax: {
    label: "Est. 1RM (lbs)",
    color: "hsl(var(--primary))",
  },
};

/**
 * Renders a bar chart visualizing the user's estimated one-rep max for Bench Press over time.
 */
export function ProgressChart() {
    if (chartData.length === 0) {
        return <p className="text-muted-foreground">Not enough data to display chart. Log some workouts!</p>
    }
  return (
    <div>
        <h3 className="text-lg font-semibold mb-2">Bench Press Progress (Est. 1RM)</h3>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 6)}
                />
                 <YAxis
                    dataKey="oneRepMax"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    domain={['dataMin - 20', 'dataMax + 20']}
                />
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="oneRepMax" fill="var(--color-oneRepMax)" radius={4} />
            </BarChart>
        </ChartContainer>
    </div>
  );
}

'use client';

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressChart } from "./progress-chart";
import { BrainCircuit, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Renders the progress page, displaying workout charts and a link to the AI Coach.
 */
export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">Your Progress</h1>
        <p className="text-muted-foreground">Visualize your journey and get AI-powered insights.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-3 bg-secondary rounded-lg">
                <LineChart className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>Workout Volume</CardTitle>
                <CardDescription>Track your performance over time for key exercises.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
          <ProgressChart />
        </CardContent>
      </Card>
      
      <Card>
         <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-3 bg-secondary rounded-lg">
                <BrainCircuit className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>AI Workout Coach</CardTitle>
                <CardDescription>Get personalized suggestions based on your workout history.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Our AI Coach can analyze your workout data to provide personalized tips and suggestions.
            </p>
            <Button asChild>
                <Link href="/coach">Go to AI Coach</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}

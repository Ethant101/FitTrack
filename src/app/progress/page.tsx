import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressChart } from "./progress-chart";
import { WorkoutSuggestions } from "./workout-suggestions";
import { BrainCircuit, LineChart } from "lucide-react";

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
            <WorkoutSuggestions />
        </CardContent>
      </Card>
    </div>
  );
}

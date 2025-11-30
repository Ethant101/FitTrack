'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WorkoutSuggestions } from "@/app/progress/workout-suggestions";
import { BrainCircuit } from "lucide-react";

/**
 * Renders the AI Workout Coach page, providing personalized workout suggestions.
 */
export default function CoachPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">AI Workout Coach</h1>
        <p className="text-muted-foreground">Get personalized suggestions based on your workout history.</p>
      </div>
      
      <Card>
         <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-3 bg-secondary rounded-lg">
                <BrainCircuit className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>Personalized Suggestions</CardTitle>
                <CardDescription>Analyze your recent workout logs and receive coaching tips to optimize your training.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <WorkoutSuggestions />
        </CardContent>
      </Card>
    </div>
  );
}

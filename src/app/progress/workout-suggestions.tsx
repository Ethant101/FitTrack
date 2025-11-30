'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getPersonalizedWorkoutSuggestions, WorkoutHistory, WorkoutSuggestions } from '@/ai/flows/personalized-workout-suggestions';
import { workoutLogs } from '@/lib/data';
import { Loader2, Lightbulb } from 'lucide-react';

/**
 * A component that allows users to get personalized workout suggestions from an AI coach.
 */
export function WorkoutSuggestions() {
  const [suggestions, setSuggestions] = useState<WorkoutSuggestions | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches personalized workout suggestions from the AI flow.
   */
  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const history: WorkoutHistory = { exerciseLogs: workoutLogs };
      const result = await getPersonalizedWorkoutSuggestions(history);
      setSuggestions(result);
    } catch (e) {
      console.error(e);
      setError('Failed to get suggestions. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Click the button to analyze your recent workout logs and receive coaching tips to optimize your training.
      </p>
      <Button onClick={handleGetSuggestions} disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          'Get Personalized Suggestions'
        )}
      </Button>

      {error && <p className="text-destructive">{error}</p>}

      {suggestions && (
        <div className="grid gap-4 pt-4 sm:grid-cols-2">
          {suggestions.suggestions.map((suggestion, index) => (
            <div key={index} className="p-4 border rounded-lg bg-secondary/50">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-background rounded-full">
                  <Lightbulb className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{suggestion.exerciseName}</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    {suggestion.sets && <li><strong>Sets:</strong> {suggestion.sets}</li>}
                    {suggestion.reps && <li><strong>Reps:</strong> {suggestion.reps}</li>}
                    {suggestion.weightAdjustment && <li><strong>Weight:</strong> {suggestion.weightAdjustment}</li>}
                    {suggestion.generalTip && <li><strong>Tip:</strong> {suggestion.generalTip}</li>}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

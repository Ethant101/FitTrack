'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized workout suggestions based on the user's workout history.
 *
 * - getPersonalizedWorkoutSuggestions -  A function that retrieves personalized workout suggestions.
 * - WorkoutHistory - The input type representing the user's workout history.
 * - WorkoutSuggestions - The output type containing personalized workout suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutHistorySchema = z.object({
  exerciseLogs: z.array(
    z.object({
      exerciseName: z.string(),
      date: z.string(), // ISO date string
      sets: z.array(
        z.object({
          reps: z.number(),
          weight: z.number(),
        })
      ),
    })
  ).describe('Array of workout logs for various exercises'),
});

export type WorkoutHistory = z.infer<typeof WorkoutHistorySchema>;

const WorkoutSuggestionsSchema = z.object({
  suggestions: z.array(
    z.object({
      exerciseName: z.string(),
      sets: z.number().optional(),
      reps: z.number().optional(),
      weightAdjustment: z.string().optional(),
      generalTip: z.string().optional(),
    })
  ).describe('Personalized workout suggestions based on workout history'),
});

export type WorkoutSuggestions = z.infer<typeof WorkoutSuggestionsSchema>;

export async function getPersonalizedWorkoutSuggestions(workoutHistory: WorkoutHistory): Promise<WorkoutSuggestions> {
  return personalizedWorkoutSuggestionsFlow(workoutHistory);
}

const personalizedWorkoutSuggestionsPrompt = ai.definePrompt({
  name: 'personalizedWorkoutSuggestionsPrompt',
  input: {schema: WorkoutHistorySchema},
  output: {schema: WorkoutSuggestionsSchema},
  prompt: `Analyze the user's workout history and provide personalized suggestions for exercises, sets, reps, and weight adjustments.

Workout History:
{{#each exerciseLogs}}
  Exercise: {{exerciseName}}, Date: {{date}}
  {{#each sets}}
    Sets: Reps - {{reps}}, Weight - {{weight}}
  {{/each}}
{{/each}}

Based on this data, suggest how the user can optimize their routine and see continuous progress. Focus on suggesting specific weight adjustments, general exercise tips, and set and rep changes.

Output your reasoning, but do not include any output field called "reasoning".
`, // Added a description
});

const personalizedWorkoutSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutSuggestionsFlow',
    inputSchema: WorkoutHistorySchema,
    outputSchema: WorkoutSuggestionsSchema,
  },
  async workoutHistory => {
    const {output} = await personalizedWorkoutSuggestionsPrompt(workoutHistory);
    return output!;
  }
);

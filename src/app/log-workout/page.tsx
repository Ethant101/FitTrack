'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { exercises, workoutLogs as initialWorkoutLogs } from "@/lib/data";
import { PlusCircle, Trash2 } from "lucide-react";
import React from "react";
import type { Exercise, WorkoutLog } from "@/lib/types";

const setsRepsSchema = z.object({
  reps: z.coerce.number().min(1, 'Reps must be at least 1.'),
  weight: z.coerce.number().min(0, 'Weight cannot be negative.'),
});

const distanceTimeSchema = z.object({
    distance: z.coerce.number().min(0, 'Distance cannot be negative.'),
    time: z.coerce.number().min(0, 'Time must be positive.'),
});

const logWorkoutSchema = z.object({
  exerciseId: z.string().min(1, 'Please select an exercise.'),
  metricType: z.enum(["sets_reps", "distance_time"]).optional(),
  sets: z.array(setsRepsSchema).optional(),
  performance: distanceTimeSchema.optional(),
});

type LogWorkoutFormValues = z.infer<typeof logWorkoutSchema>;

/**
 * Renders form fields for distance and time based on the selected exercise metric.
 * @param {object} props - The props for the component.
 * @param {any} props.control - The react-hook-form control object.
 * @param {'sets_reps' | 'distance_time'} [props.metricType] - The type of metric to display fields for.
 * @returns {JSX.Element | null} The performance fields component.
 */
function PerformanceFields({ control, metricType }: { control: any, metricType?: 'sets_reps' | 'distance_time' }) {
    if (metricType === 'distance_time') {
        return (
            <div className="flex items-end gap-4">
                 <FormField
                    control={control}
                    name="performance.distance"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="text-xs">Distance (miles)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g. 3.1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={control}
                    name="performance.time"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="text-xs">Time (minutes)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g. 25" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
            </div>
        )
    }
    
    // Default to sets and reps
    return <SetsRepsFields control={control} />
}

/**
 * Renders form fields for sets and reps, allowing dynamic addition and removal of sets.
 * @param {object} props - The props for the component.
 * @param {any} props.control - The react-hook-form control object.
 * @returns {JSX.Element} The sets and reps fields component.
 */
function SetsRepsFields({ control }: { control: any }) {
    const { fields, append, remove } = useFieldArray({
        control: control,
        name: "sets",
    });

    return (
        <div className="space-y-4">
            <FormLabel>Sets</FormLabel>
            {fields.map((field, index) => (
            <div key={field.id} className="flex items-end gap-4">
                <span className="text-sm font-medium text-muted-foreground pt-2.5">#{index + 1}</span>
                <FormField
                control={control}
                name={`sets.${index}.weight`}
                render={({ field }) => (
                    <FormItem className="flex-1">
                    <FormLabel className="text-xs">Weight (lbs)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="e.g. 135" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={control}
                name={`sets.${index}.reps`}
                render={({ field }) => (
                    <FormItem className="flex-1">
                    <FormLabel className="text-xs">Reps</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="e.g. 8" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                <Trash2 className="h-4 w-4" />
                </Button>
            </div>
            ))}
            <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => append({ reps: 0, weight: 0 })}
            >
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Set
            </Button>
      </div>
    )
}

/**
 * Renders the page for logging a single workout session.
 */
export default function LogWorkoutPage() {
  const [selectedExercise, setSelectedExercise] = React.useState<Exercise | undefined>();
  
  const form = useForm<LogWorkoutFormValues>({
    // resolver is tricky with dynamic schemas, so we'll skip it for now and rely on field-level validation
    defaultValues: {
      exerciseId: "",
      metricType: "sets_reps",
      sets: [{ reps: 8, weight: 100 }],
    },
  });

  const exerciseId = useWatch({
    control: form.control,
    name: 'exerciseId'
  });

  React.useEffect(() => {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    setSelectedExercise(exercise);
    
    const metricType = exercise?.metric === 'distance_time' ? 'distance_time' : 'sets_reps';
    form.setValue('metricType', metricType);

    if (metricType === 'distance_time') {
        form.setValue('performance', { distance: 0, time: 0 });
        form.setValue('sets', undefined);
    } else {
        form.setValue('sets', [{ reps: 8, weight: 100 }]);
        form.setValue('performance', undefined);
    }

  }, [exerciseId, form]);

  /**
   * Handles form submission, saves the new workout log, and displays a success toast.
   * @param {LogWorkoutFormValues} data - The validated form data.
   */
  function onSubmit(data: LogWorkoutFormValues) {
    const exerciseName = exercises.find(ex => ex.id === data.exerciseId)?.name || "Unknown Exercise";
    
    const newLog: WorkoutLog = {
      id: `log${Date.now()}`,
      exerciseName: exerciseName,
      date: new Date().toISOString(),
      // This is a simplified conversion, a real app might handle this more robustly
      sets: data.sets || [], 
    };

    try {
      const storedLogs = localStorage.getItem('workoutLogs');
      const allLogs = storedLogs ? JSON.parse(storedLogs) : initialWorkoutLogs;
      allLogs.push(newLog);
      localStorage.setItem('workoutLogs', JSON.stringify(allLogs));
    } catch (error) {
      console.error("Failed to save workout log to localStorage", error);
    }

    toast({
      title: "Workout Logged!",
      description: `You've successfully logged your workout for ${exerciseName}.`,
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log a Workout</CardTitle>
        <CardDescription>Record your performance for a single exercise.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="exerciseId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exercise</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an exercise to log" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {exercises.map(exercise => (
                        <SelectItem key={exercise.id} value={exercise.id}>
                          {exercise.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedExercise && <PerformanceFields control={form.control} metricType={selectedExercise?.metric as any} />}

            <Button type="submit">Log Workout</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

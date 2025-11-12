'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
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
import { exercises } from "@/lib/data";
import { PlusCircle, Trash2 } from "lucide-react";

const logWorkoutSchema = z.object({
  exerciseId: z.string().min(1, 'Please select an exercise.'),
  sets: z.array(z.object({
    reps: z.coerce.number().min(1, 'Reps must be at least 1.'),
    weight: z.coerce.number().min(0, 'Weight cannot be negative.'),
  })).min(1, 'Add at least one set.'),
});

type LogWorkoutFormValues = z.infer<typeof logWorkoutSchema>;

export default function LogWorkoutPage() {
  const form = useForm<LogWorkoutFormValues>({
    resolver: zodResolver(logWorkoutSchema),
    defaultValues: {
      exerciseId: "",
      sets: [{ reps: 8, weight: 100 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "sets",
  });

  function onSubmit(data: LogWorkoutFormValues) {
    const exerciseName = exercises.find(ex => ex.id === data.exerciseId)?.name || "Unknown Exercise";
    toast({
      title: "Workout Logged!",
      description: `You've successfully logged your sets for ${exerciseName}.`,
    });
    console.log(data);
    // In a real app, you'd send this data to your server.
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

            <div className="space-y-4">
              <FormLabel>Sets</FormLabel>
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-4">
                  <span className="text-sm font-medium text-muted-foreground pt-2.5">#{index + 1}</span>
                  <FormField
                    control={form.control}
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
                    control={form.control}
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

            <Button type="submit">Log Workout</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

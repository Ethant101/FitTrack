'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Exercise, MetricType } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const exerciseSchema = z.object({
  name: z.string().min(2, 'Exercise name must be at least 2 characters.'),
  target: z.string().min(1, 'Please select a target muscle group.'),
  metric: z.enum(['sets_reps', 'distance_time', 'time', 'other']),
});

type ExerciseFormValues = z.infer<typeof exerciseSchema>;

interface AddExerciseDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onExerciseAdd: (newExercise: Exercise) => void;
}

const targetMuscleGroups = [
    'Chest',
    'Back',
    'Legs',
    'Shoulders',
    'Arms',
    'Core',
    'Cardio',
    'Other'
];

const metricOptions: { value: MetricType, label: string }[] = [
    { value: 'sets_reps', label: 'Sets & Reps' },
    { value: 'distance_time', label: 'Distance & Time' },
    { value: 'time', label: 'Time only' },
    { value: 'other', label: 'Other' },
];

/**
 * A dialog component for adding a new custom exercise.
 * @param {AddExerciseDialogProps} props - The props for the component.
 */
export function AddExerciseDialog({ open, setOpen, onExerciseAdd }: AddExerciseDialogProps) {
  const form = useForm<ExerciseFormValues>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: {
      name: '',
      target: '',
      metric: 'sets_reps',
    },
  });

  /**
   * Handles form submission, creates a new exercise object, and calls the onExerciseAdd callback.
   * @param {ExerciseFormValues} data - The validated form data.
   */
  const onSubmit = (data: ExerciseFormValues) => {
    const newExercise: Exercise = {
      id: `ex${Date.now()}`,
      name: data.name,
      target: data.target,
      metric: data.metric as MetricType,
    };
    onExerciseAdd(newExercise);
    setOpen(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a New Exercise</DialogTitle>
          <DialogDescription>
            Create a custom exercise that you can add to your routines.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exercise Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Incline Dumbbell Press" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="target"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Muscle Group</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a muscle group" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {targetMuscleGroups.map((group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="metric"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>How should this exercise be measured?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      {metricOptions.map(option => (
                        <FormItem key={option.value} className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option.value} />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {option.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Add Exercise</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

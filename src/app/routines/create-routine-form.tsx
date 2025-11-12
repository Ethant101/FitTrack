'use client';

import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { exercises as initialExercises } from '@/lib/data';
import { PlusCircle, Trash2 } from 'lucide-react';
import { AddExerciseDialog } from './add-exercise-dialog';
import type { Exercise } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const createRoutineSchema = z.object({
  name: z.string().min(3, 'Routine name must be at least 3 characters.'),
  description: z.string().optional(),
  days: z.array(z.string()).refine(value => value.some(day => day), {
    message: "You have to select at least one day.",
  }),
  exercises: z.array(z.object({
    exerciseId: z.string().min(1, 'Select an exercise.'),
    sets: z.coerce.number().min(1),
    reps: z.string().min(1),
  })).min(1, 'Add at least one exercise.'),
});

type CreateRoutineFormValues = z.infer<typeof createRoutineSchema>;

interface CreateRoutineFormProps {
    setOpen: (open: boolean) => void;
}

export function CreateRoutineForm({ setOpen }: CreateRoutineFormProps) {
  const [exercises, setExercises] = React.useState<Exercise[]>(initialExercises);
  const [isAddExerciseOpen, setAddExerciseOpen] = React.useState(false);

  const form = useForm<CreateRoutineFormValues>({
    resolver: zodResolver(createRoutineSchema),
    defaultValues: {
      name: '',
      description: '',
      days: [],
      exercises: [{ exerciseId: '', sets: 3, reps: '8-12' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "exercises",
  });
  
  const handleAddExercise = (newExercise: Exercise) => {
    setExercises(prev => [...prev, newExercise]);
    toast({
        title: 'Exercise Added!',
        description: `"${newExercise.name}" is now available in the list.`
    })
  };

  function onSubmit(data: CreateRoutineFormValues) {
    toast({
      title: 'Routine Created!',
      description: `Your new routine "${data.name}" has been saved.`,
    });
    console.log(data);
    setOpen(false);
    // Here you would typically call an API to save the routine
  }

  return (
    <>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4 h-full flex flex-col">
        <div className="space-y-4 flex-grow overflow-y-auto pr-4">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Routine Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Push Day" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

            <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                    <Input placeholder="A short description of your routine" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

            <FormField
            control={form.control}
            name="days"
            render={() => (
                <FormItem>
                <div className="mb-4">
                    <FormLabel>Days of the Week</FormLabel>
                </div>
                <div className="grid grid-cols-3 gap-2">
                {daysOfWeek.map((day) => (
                    <FormField
                    key={day}
                    control={form.control}
                    name="days"
                    render={({ field }) => {
                        return (
                        <FormItem
                            key={day}
                            className="flex flex-row items-start space-x-3 space-y-0"
                        >
                            <FormControl>
                            <Checkbox
                                checked={field.value?.includes(day)}
                                onCheckedChange={(checked) => {
                                return checked
                                    ? field.onChange([...field.value, day])
                                    : field.onChange(
                                        field.value?.filter(
                                        (value) => value !== day
                                        )
                                    )
                                }}
                            />
                            </FormControl>
                            <FormLabel className="font-normal">
                            {day.substring(0,3)}
                            </FormLabel>
                        </FormItem>
                        )
                    }}
                    />
                ))}
                </div>
                <FormMessage />
                </FormItem>
            )}
            />

            <div className="space-y-2">
                <FormLabel>Exercises</FormLabel>
                {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-end p-2 border rounded-lg">
                        <FormField
                            control={form.control}
                            name={`exercises.${index}.exerciseId`}
                            render={({ field }) => (
                            <FormItem className="flex-grow">
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                    <SelectValue placeholder="Exercise" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {exercises.map(ex => <SelectItem key={ex.id} value={ex.id}>{ex.name}</SelectItem>)}
                                    <Separator className="my-1" />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        className="w-full justify-start p-2 text-sm"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setAddExerciseOpen(true);
                                        }}
                                    >
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Add new exercise
                                    </Button>
                                </SelectContent>
                                </Select>
                            </FormItem>
                            )}
                        />
                        <FormField control={form.control} name={`exercises.${index}.sets`} render={({ field }) => (<FormItem><FormControl><Input type="number" placeholder="Sets" {...field} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name={`exercises.${index}.reps`} render={({ field }) => (<FormItem><FormControl><Input placeholder="Reps" {...field} /></FormControl></FormItem>)} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
                 <Button type="button" variant="outline" size="sm" onClick={() => append({ exerciseId: '', sets: 3, reps: '8-12' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Exercise
                </Button>
            </div>
        </div>
        
        <div className="pt-4 border-t">
            <Button type="submit" className="w-full">Save Routine</Button>
        </div>
      </form>
    </Form>
    <AddExerciseDialog 
        open={isAddExerciseOpen}
        setOpen={setAddExerciseOpen}
        onExerciseAdd={handleAddExercise}
    />
    </>
  );
}

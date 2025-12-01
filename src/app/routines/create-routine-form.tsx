'use client';

import React from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { exercises as initialExercises, routines as initialRoutines } from '@/lib/data';
import { PlusCircle, Trash2 } from 'lucide-react';
import { AddExerciseDialog } from './add-exercise-dialog';
import type { Exercise, Routine } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const metricSchema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("sets_reps"),
        sets: z.coerce.number().min(1, "Please enter number of sets."),
        reps: z.string().min(1, "Please enter a rep range.")
    }),
    z.object({
        type: z.literal("time"),
        duration: z.string().min(1, "Please enter a duration.")
    }),
    z.object({
        type: z.literal("distance"),
        distance: z.string().min(1, "Please enter a distance.")
    }),
    z.object({
        type: z.literal("other"),
        value: z.string().min(1, "Please enter a value.")
    })
]);

const createRoutineSchema = z.object({
  name: z.string().min(3, 'Routine name must be at least 3 characters.'),
  description: z.string().optional(),
  days: z.array(z.string()).refine(value => value.some(day => day), {
    message: "You have to select at least one day.",
  }),
  exercises: z.array(z.object({
    exerciseId: z.string().min(1, 'Select an exercise.'),
    metric: metricSchema
  })).min(1, 'Add at least one exercise.'),
});

type CreateRoutineFormValues = z.infer<typeof createRoutineSchema>;

interface CreateRoutineFormProps {
    setOpen: (open: boolean) => void;
}

const metricTypes = [
    { value: 'sets_reps', label: 'Sets x Reps' },
    { value: 'time', label: 'Time' },
    { value: 'distance', label: 'Distance' },
    { value: 'other', label: 'Other' },
];

/**
 * Renders the appropriate metric input fields based on the selected metric type.
 * @param {object} props - The props for the component.
 * @param {any} props.control - The react-hook-form control object.
 * @param {number} props.index - The index of the exercise in the form array.
 * @returns {JSX.Element | null} The metric input fields.
 */
function ExerciseFields({ control, index }: { control: any, index: number }) {
    const metricType = useWatch({
        control,
        name: `exercises.${index}.metric.type`
    });

    switch (metricType) {
        case 'sets_reps':
            return (
                <>
                    <FormField control={control} name={`exercises.${index}.metric.sets`} render={({ field }) => (<FormItem><FormControl><Input type="number" placeholder="Sets" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={control} name={`exercises.${index}.metric.reps`} render={({ field }) => (<FormItem><FormControl><Input placeholder="Reps" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </>
            );
        case 'time':
            return <FormField control={control} name={`exercises.${index}.metric.duration`} render={({ field }) => (<FormItem className="flex-grow"><FormControl><Input placeholder="e.g. 30 minutes" {...field} /></FormControl><FormMessage /></FormItem>)} />;
        case 'distance':
            return <FormField control={control} name={`exercises.${index}.metric.distance`} render={({ field }) => (<FormItem className="flex-grow"><FormControl><Input placeholder="e.g. 5 km" {...field} /></FormControl><FormMessage /></FormItem>)} />;
        case 'other':
            return <FormField control={control} name={`exercises.${index}.metric.value`} render={({ field }) => (<FormItem className="flex-grow"><FormControl><Input placeholder="Enter value" {...field} /></FormControl><FormMessage /></FormItem>)} />;
        default:
            return null;
    }
}

/**
 * A form component for creating a new workout routine.
 * @param {CreateRoutineFormProps} props - The props for the component.
 */
export function CreateRoutineForm({ setOpen }: CreateRoutineFormProps) {
  const [exercises, setExercises] = React.useState<Exercise[]>(initialExercises);
  const [isAddExerciseOpen, setAddExerciseOpen] = React.useState(false);

  const form = useForm<CreateRoutineFormValues>({
    resolver: zodResolver(createRoutineSchema),
    defaultValues: {
      name: '',
      description: '',
      days: [],
      exercises: [{ exerciseId: '', metric: { type: 'sets_reps', sets: '' as any, reps: '' } }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "exercises",
  });
  
  /**
   * Adds a new exercise to the list of available exercises.
   * @param {Exercise} newExercise - The new exercise to add.
   */
  const handleAddExercise = (newExercise: Exercise) => {
    setExercises(prev => [...prev, newExercise]);
    toast({
        title: 'Exercise Added!',
        description: `"${newExercise.name}" is now available in the list.`
    })
  };

  /**
   * Handles form submission, logs the data, and closes the form.
   * @param {CreateRoutineFormValues} data - The validated form data.
   */
  function onSubmit(data: CreateRoutineFormValues) {
    const newRoutine: Routine = {
      id: `rt${Date.now()}`,
      name: data.name,
      description: data.description || '',
      days: data.days,
      exercises: data.exercises,
      imageId: `custom-${Math.floor(Math.random() * 10)}`, // Assign a random placeholder
    };

    try {
      const storedRoutines = localStorage.getItem('routines');
      const allRoutines = storedRoutines ? JSON.parse(storedRoutines) : initialRoutines;
      allRoutines.push(newRoutine);
      localStorage.setItem('routines', JSON.stringify(allRoutines));
    } catch (error) {
      console.error("Failed to save routine to localStorage", error);
    }
    
    toast({
      title: 'Routine Created!',
      description: `Your new routine "${data.name}" has been saved.`,
    });
    setOpen(false);
    // Force a reload to show the new routine. A more advanced solution might use global state.
    window.location.reload();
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
                    <div key={field.id} className="flex flex-col gap-2 p-3 border rounded-lg">
                        <div className="flex gap-2 items-end">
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
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="flex gap-2 items-end">
                             <FormField
                                control={form.control}
                                name={`exercises.${index}.metric.type`}
                                render={({ field }) => (
                                <FormItem>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger className="w-[120px]">
                                            <SelectValue placeholder="Metric" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {metricTypes.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </FormItem>
                                )}
                            />
                            <ExerciseFields control={form.control} index={index} />
                        </div>
                    </div>
                ))}
                 <Button type="button" variant="outline" size="sm" onClick={() => append({ exerciseId: '', metric: { type: 'sets_reps', sets: '' as any, reps: '' } })}>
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

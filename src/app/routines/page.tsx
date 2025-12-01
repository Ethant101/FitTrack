'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { exercises, routines as initialRoutines } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Routine, Metric } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Dumbbell, PlusCircle, CalendarDays } from 'lucide-react';
import { CreateRoutineForm } from './create-routine-form';

/**
 * Retrieves the URL for a given placeholder image ID.
 * @param {string} imageId - The ID of the placeholder image.
 * @returns {string} The URL of the image.
 */
const getImageUrl = (imageId: string) => {
  return PlaceHolderImages.find(img => img.id === imageId)?.imageUrl || `https://picsum.photos/seed/${imageId}/400/300`;
}

/**
 * Retrieves the AI hint for a given placeholder image ID.
 * @param {string} imageId - The ID of the placeholder image.
 * @returns {string} The AI hint for the image.
 */
const getImageHint = (imageId: string) => {
  return PlaceHolderImages.find(img => img.id === imageId)?.imageHint || 'workout';
}

/**
 * Retrieves the name of an exercise by its ID.
 * @param {string} exerciseId - The ID of the exercise.
 * @returns {string} The name of the exercise or "Unknown Exercise".
 */
const getExerciseName = (exerciseId: string) => {
  return exercises.find(ex => ex.id === exerciseId)?.name || 'Unknown Exercise';
}

/**
 * Formats an exercise metric into a human-readable string.
 * @param {Metric} metric - The metric object to format.
 * @returns {string} The formatted metric string.
 */
const formatMetric = (metric: Metric) => {
  switch (metric.type) {
    case 'sets_reps':
      return `${metric.sets} x ${metric.reps}`;
    case 'time':
      return metric.duration;
    case 'distance':
      return metric.distance;
    case 'other':
      return metric.value;
    default:
      return '';
  }
};

/**
 * A dialog component that displays the details of a workout routine.
 * @param {object} props - The props for the component.
 * @param {Routine} props.routine - The routine to display details for.
 */
function RoutineDetailsDialog({ routine }: { routine: Routine }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" className="w-full">View Details</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{routine.name}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground mb-4">{routine.description}</p>
          <h4 className="font-semibold mb-2">Exercises</h4>
          <ul className="space-y-2">
            {routine.exercises.map(ex => (
              <li key={ex.exerciseId} className="flex justify-between items-center text-sm p-2 bg-secondary rounded-md">
                <span>{getExerciseName(ex.exerciseId)}</span>
                <span className="text-muted-foreground">{formatMetric(ex.metric)}</span>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Renders the page for managing and creating workout routines.
 */
export default function RoutinesPage() {
    const [openSheet, setOpenSheet] = React.useState(false);
    const [routines, setRoutines] = useState<Routine[]>([]);

    useEffect(() => {
        try {
            const storedRoutines = localStorage.getItem('routines');
            const allRoutines = storedRoutines ? JSON.parse(storedRoutines) : initialRoutines;
            setRoutines(allRoutines);
        } catch (error) {
            console.error("Failed to parse routines from localStorage", error);
            setRoutines(initialRoutines);
        }
    }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Your Routines</h1>
          <p className="text-muted-foreground">Manage your workout plans or create a new one.</p>
        </div>
        <Sheet open={openSheet} onOpenChange={setOpenSheet}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Routine
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-lg w-full">
            <SheetHeader>
              <SheetTitle>Create a New Routine</SheetTitle>
            </SheetHeader>
            <CreateRoutineForm setOpen={setOpenSheet} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {routines.map(routine => (
          <Card key={routine.id} className="flex flex-col">
            <CardHeader>
              <div className="relative aspect-video w-full mb-4">
                <Image
                  src={getImageUrl(routine.imageId)}
                  alt={routine.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="rounded-lg object-cover"
                  data-ai-hint={getImageHint(routine.imageId)}
                />
              </div>
              <CardTitle>{routine.name}</CardTitle>
              <CardDescription className="line-clamp-2">{routine.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
               <div className="flex items-center text-sm text-muted-foreground">
                    <Dumbbell className="mr-2 h-4 w-4" />
                    <span>{routine.exercises.length} exercises</span>
                </div>
                 <div className="flex items-center text-sm text-muted-foreground">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    <div className="flex flex-wrap gap-1">
                        {routine.days.map(day => (
                            <Badge key={day} variant="secondary" className="font-normal">{day}</Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
              <RoutineDetailsDialog routine={routine} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

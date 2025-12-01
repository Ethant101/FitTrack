'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { routines as initialRoutines, exercises, workoutLogs as initialWorkoutLogs } from "@/lib/data";
import type { Routine, Metric, WorkoutLog } from "@/lib/types";
import { Dumbbell } from "lucide-react";
import React, { useEffect, useState } from "react";
import { format } from "date-fns";

/**
 * Gets all workout routines scheduled for the current day from all available routines.
 * @param {Routine[]} allRoutines - An array of all routines, including custom ones.
 * @returns {Routine[]} An array of routines for today.
 */
const getTodaysRoutines = (allRoutines: Routine[]): Routine[] => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return allRoutines.filter(routine => routine.days.includes(today));
};

/**
 * Formats an exercise metric into a human-readable string.
 * @param {Metric} metric - The metric object to format.
 * @returns {string} The formatted metric string.
 */
const formatMetric = (metric: Metric) => {
  switch (metric.type) {
    case 'sets_reps':
      return `${metric.sets} sets x ${metric.reps} reps`;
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
 * Displays a single workout routine for today.
 * @param {object} props - The props for the component.
 * @param {Routine} props.routine - The routine to display.
 */
function TodaysRoutineCard({ routine }: { routine: Routine }) {
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  /**
   * Handles changes to the completed status of an exercise.
   * @param {string} exerciseId - The ID of the exercise being updated.
   * @param {boolean} checked - The new completed status.
   */
  const handleCheckChange = (exerciseId: string, checked: boolean) => {
    setCompletedExercises(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(exerciseId);
      } else {
        newSet.delete(exerciseId);
      }
      return newSet;
    });
  };

  /**
   * Retrieves the name of an exercise by its ID.
   * @param {string} exerciseId - The ID of the exercise.
   * @returns {string} The name of the exercise or "Unknown Exercise".
   */
  const getExerciseName = (exerciseId: string) => {
    return exercises.find(ex => ex.id === exerciseId)?.name || "Unknown Exercise";
  }

  const progress = routine.exercises.length > 0 ? (completedExercises.size / routine.exercises.length) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{routine.name}</CardTitle>
        <CardDescription>
          {routine.description || "Check off exercises as you complete them."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="w-full bg-secondary rounded-full h-2.5">
            <div 
              className="bg-primary h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <ul className="space-y-3">
            {routine.exercises.map((routineExercise) => (
              <li key={routineExercise.exerciseId}>
                <div
                  className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${completedExercises.has(routineExercise.exerciseId) ? 'bg-secondary' : 'bg-background'}`}
                >
                  <Checkbox
                    id={`${routine.id}-${routineExercise.exerciseId}`}
                    checked={completedExercises.has(routineExercise.exerciseId)}
                    onCheckedChange={(checked) => handleCheckChange(routineExercise.exerciseId, !!checked)}
                    aria-label={`Mark ${getExerciseName(routineExercise.exerciseId)} as complete`}
                  />
                  <label 
                    htmlFor={`${routine.id}-${routineExercise.exerciseId}`}
                    className={`flex-1 grid gap-1 cursor-pointer ${completedExercises.has(routineExercise.exerciseId) ? 'text-muted-foreground line-through' : ''}`}
                  >
                    <span className="font-medium">{getExerciseName(routineExercise.exerciseId)}</span>
                    <span className="text-sm text-muted-foreground">{formatMetric(routineExercise.metric)}</span>
                  </label>
                  <Dumbbell className="h-5 w-5 text-muted-foreground" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}


/**
 * Displays a list of the user's most recent workout logs.
 */
function RecentActivity() {
  const [recentLogs, setRecentLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    try {
      const storedLogs = localStorage.getItem('workoutLogs');
      const allLogs = storedLogs ? JSON.parse(storedLogs) : initialWorkoutLogs;
      // Sort by date descending and take the last 5
      const sorted = allLogs.sort((a: WorkoutLog, b: WorkoutLog) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setRecentLogs(sorted.slice(0, 5));
    } catch (error) {
      console.error("Failed to parse workout logs from localStorage", error);
      setRecentLogs(initialWorkoutLogs.slice(0,5));
    }
  }, []);

  if (recentLogs.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your last few logged workouts.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {recentLogs.map((log) => (
            <li key={log.id}>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                <Dumbbell className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1 grid gap-1">
                  <span className="font-medium">{log.exerciseName}</span>
                  <span className="text-sm text-muted-foreground">
                    {format(new Date(log.date), "MMMM d, yyyy")}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/**
 * Renders the main dashboard page, displaying today's routine and recent activity.
 */
export default function Home() {
  const [todaysRoutines, setTodaysRoutines] = useState<Routine[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Fetches today's routine and marks the component as client-side rendered.
    try {
        const storedRoutines = localStorage.getItem('routines');
        const allRoutines = storedRoutines ? JSON.parse(storedRoutines) : initialRoutines;
        setTodaysRoutines(getTodaysRoutines(allRoutines));
    } catch (error) {
        console.error("Failed to parse routines from localStorage", error);
        setTodaysRoutines(getTodaysRoutines(initialRoutines));
    }
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
        <div className="flex h-full w-full items-center justify-center">
            <Dumbbell className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-primary">Good Morning!</h1>
        <p className="text-muted-foreground">Here is your workout for today. Let's get it done!</p>
      </header>
      
      {todaysRoutines.length > 0 ? (
        todaysRoutines.map(routine => <TodaysRoutineCard key={routine.id} routine={routine} />)
      ) : (
        <Card>
            <CardHeader>
                <CardTitle>No Routine Today</CardTitle>
                <CardDescription>Enjoy your rest day or log a custom workout.</CardDescription>
            </CardHeader>
        </Card>
      )}

      <RecentActivity />
    </div>
  );
}

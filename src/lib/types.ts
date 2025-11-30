export type Set = {
  reps: number;
  weight: number;
};

export type MetricType = 'sets_reps' | 'time' | 'distance' | 'other';

export type Exercise = {
  id: string;
  name: string;
  target: string; // e.g., 'Chest', 'Legs', 'Back'
  metric: MetricType;
};

export type Metric = 
  | { type: 'sets_reps'; sets: number; reps: string }
  | { type: 'time'; duration: string } // e.g., '30 minutes'
  | { type: 'distance'; distance: string } // e.g., '5 km'
  | { type: 'other'; value: string };

export type RoutineExercise = {
  exerciseId: string;
  metric: Metric;
};

export type Routine = {
  id: string;
  name: string;
  description: string;
  days: string[]; // e.g., ['Monday', 'Wednesday', 'Friday']
  exercises: RoutineExercise[];
  imageId: string;
};

export type WorkoutLog = {
  id: string;
  exerciseName: string;
  date: string; // ISO date string e.g. "2024-07-29T10:00:00.000Z"
  sets: Set[];
};

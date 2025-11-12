export type Set = {
  reps: number;
  weight: number;
};

export type Exercise = {
  id: string;
  name: string;
  target: string; // e.g., 'Chest', 'Legs', 'Back'
};

export type RoutineExercise = {
  exerciseId: string;
  sets: number;
  reps: string; // e.g., '8-12' or '15'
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

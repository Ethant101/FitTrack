import type { Exercise, Routine, WorkoutLog } from './types';

export const exercises: Exercise[] = [
  { id: 'ex1', name: 'Bench Press', target: 'Chest', metric: 'sets_reps' },
  { id: 'ex2', name: 'Squat', target: 'Legs', metric: 'sets_reps' },
  { id: 'ex3', name: 'Deadlift', target: 'Back', metric: 'sets_reps' },
  { id: 'ex4', name: 'Overhead Press', target: 'Shoulders', metric: 'sets_reps' },
  { id: 'ex5', name: 'Barbell Curl', target: 'Back', metric: 'sets_reps' },
  { id: 'ex6', name: 'Pull Ups', target: 'Back', metric: 'sets_reps' },
  { id: 'ex7', name: 'Leg Press', target: 'Legs', metric: 'sets_reps' },
  { id: 'ex8', name: 'Bicep Curls', target: 'Arms', metric: 'sets_reps' },
  { id: 'ex9', name: 'Tricep Dips', target: 'Arms', metric: 'sets_reps' },
  { id: 'ex10', name: 'Treadmill Run', target: 'Cardio', metric: 'distance_time' },
];

export const routines: Routine[] = [
  {
    id: 'rt1',
    name: 'Upper Body Power',
    description: 'Focus on strength and power in your chest, back, and shoulders.',
    days: ['Monday', 'Thursday'],
    exercises: [
      { exerciseId: 'ex1', metric: { type: 'sets_reps', sets: 4, reps: '4-6' } },
      { exerciseId: 'ex4', metric: { type: 'sets_reps', sets: 3, reps: '6-8' } },
      { exerciseId: 'ex5', metric: { type: 'sets_reps', sets: 4, reps: '6-8' } },
      { exerciseId: 'ex6', metric: { type: 'sets_reps', sets: 3, reps: 'As many as possible' } },
    ],
    imageId: 'upper-body-workout',
  },
  {
    id: 'rt2',
    name: 'Lower Body Strength',
    description: 'Build a strong foundation with compound leg movements.',
    days: ['Tuesday', 'Friday'],
    exercises: [
      { exerciseId: 'ex2', metric: { type: 'sets_reps', sets: 5, reps: '5' } },
      { exerciseId: 'ex3', metric: { type: 'sets_reps', sets: 1, reps: '5' } },
      { exerciseId: 'ex7', metric: { type: 'sets_reps', sets: 3, reps: '8-12' } },
    ],
    imageId: 'lower-body-workout',
  },
  {
    id: 'rt3',
    name: 'Cardio & Core',
    description: 'Improve cardiovascular health and core stability.',
    days: ['Wednesday', 'Saturday'],
    exercises: [
        { exerciseId: 'ex10', metric: { type: 'time', duration: '30 minutes' } },
        { exerciseId: 'ex8', metric: { type: 'sets_reps', sets: 3, reps: '10-15' } },
        { exerciseId: 'ex9', metric: { type: 'sets_reps', sets: 3, reps: '10-15' } },
    ],
    imageId: 'cardio-workout',
  },
];

export const workoutLogs: WorkoutLog[] = [
  {
    id: 'log1',
    exerciseName: 'Bench Press',
    date: '2024-07-01T10:00:00.000Z',
    sets: [
      { reps: 6, weight: 200 },
      { reps: 5, weight: 200 },
      { reps: 4, weight: 200 },
    ],
  },
  {
    id: 'log2',
    exerciseName: 'Bench Press',
    date: '2024-07-08T10:00:00.000Z',
    sets: [
      { reps: 5, weight: 205 },
      { reps: 5, weight: 205 },
      { reps: 5, weight: 205 },
    ],
  },
  {
    id: 'log3',
    exerciseName: 'Bench Press',
    date: '2024-07-15T10:00:00.000Z',
    sets: [
      { reps: 6, weight: 205 },
      { reps: 5, weight: 205 },
      { reps: 5, weight: 205 },
    ],
  },
   {
    id: 'log4',
    exerciseName: 'Bench Press',
    date: '2024-07-22T10:00:00.000Z',
    sets: [
      { reps: 5, weight: 210 },
      { reps: 5, weight: 210 },
      { reps: 4, weight: 210 },
    ],
  },
  {
    id: 'log5',
    exerciseName: 'Squat',
    date: '2024-07-02T10:00:00.000Z',
    sets: [
      { reps: 5, weight: 250 },
      { reps: 5, weight: 250 },
      { reps: 5, weight: 250 },
    ],
  },
  {
    id: 'log6',
    exerciseName: 'Squat',
    date: '2024-07-09T10:00:00.000Z',
    sets: [
      { reps: 5, weight: 255 },
      { reps: 5, weight: 255 },
      { reps: 5, weight: 255 },
    ],
  },
  {
    id: 'log7',
    exerciseName: 'Deadlift',
    date: '2024-07-02T11:00:00.000Z',
    sets: [
      { reps: 5, weight: 300 },
    ],
  },
  {
    id: 'log8',
    exerciseName: 'Deadlift',
    date: '2024-07-09T11:00:00.000Z',
    sets: [
      { reps: 5, weight: 315 },
    ],
  },
];

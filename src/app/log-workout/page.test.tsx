'use client';

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import LogWorkoutPage from './page';
import { Toaster } from '@/components/ui/toaster';
import { exercises, workoutLogs } from '@/lib/data';

// Mock the toast hook
const toast = vi.fn();
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast }),
}));


describe('LogWorkoutPage', () => {
  beforeEach(() => {
    // Reset mocks and localStorage before each test
    vi.clearAllMocks();
    localStorage.clear();
    // Set initial logs for testing consistency
    localStorage.setItem('workoutLogs', JSON.stringify(workoutLogs));
  });

  it('renders the form and logs a sets/reps workout', async () => {
    render(
      <>
        <LogWorkoutPage />
        <Toaster />
      </>
    );

    const user = userEvent.setup();

    // 1. Select an exercise
    const selectTrigger = screen.getByRole('combobox', { name: 'Exercise' });
    await user.click(selectTrigger);

    const benchPressOption = await screen.findByText('Bench Press');
    await user.click(benchPressOption);

    // 2. Fill in the form
    await waitFor(async () => {
        const weightInput = screen.getByLabelText('Weight (lbs)');
        const repsInput = screen.getByLabelText('Reps');
        
        await user.clear(weightInput);
        await user.type(weightInput, '225');
        await user.clear(repsInput);
        await user.type(repsInput, '5');
    });


    // 3. Submit the form
    const submitButton = screen.getByRole('button', { name: 'Log Workout' });
    await user.click(submitButton);

    // 4. Assertions
    await waitFor(() => {
      // Check if toast was called
      expect(toast).toHaveBeenCalledWith({
        title: 'Workout Logged!',
        description: "You've successfully logged your workout for Bench Press.",
      });
    });
    
    // Check localStorage
    const storedLogs = JSON.parse(localStorage.getItem('workoutLogs') || '[]');
    const newLog = storedLogs.find((log: any) => log.exerciseName === 'Bench Press' && log.sets[0].weight === 225);

    expect(newLog).toBeDefined();
    expect(newLog.sets).toEqual([{ reps: 5, weight: 225 }]);
  });
  
  it('updates form fields for a distance/time exercise', async () => {
    render(<LogWorkoutPage />);
    const user = userEvent.setup();

    // Select a cardio exercise
    const selectTrigger = screen.getByRole('combobox', { name: 'Exercise' });
    await user.click(selectTrigger);
    
    const runningOption = await screen.findByText('Treadmill Run');
    await user.click(runningOption);

    await waitFor(async () => {
        // Assert that weight/reps fields are gone and distance/time are present
        expect(screen.queryByLabelText('Weight (lbs)')).not.toBeInTheDocument();
        expect(screen.queryByLabelText('Reps')).not.toBeInTheDocument();
        expect(screen.getByLabelText('Distance (miles)')).toBeInTheDocument();
        expect(screen.getByLabelText('Time (minutes)')).toBeInTheDocument();

        // Log the workout
        const distanceInput = screen.getByLabelText('Distance (miles)');
        const timeInput = screen.getByLabelText('Time (minutes)');

        await user.clear(distanceInput);
        await user.type(distanceInput, '3');
        await user.clear(timeInput);
        await user.type(timeInput, '30');
    });

    const submitButton = screen.getByRole('button', { name: 'Log Workout' });
    await user.click(submitButton);

     await waitFor(() => {
      // Check if toast was called
      expect(toast).toHaveBeenCalledWith({
        title: 'Workout Logged!',
        description: "You've successfully logged your workout for Treadmill Run.",
      });
    });
  });
});

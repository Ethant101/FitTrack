import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import RoutinesPage from './page';
import { Toaster } from '@/components/ui/toaster';

// Mock the toast hook
const toast = vi.fn();
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast }),
}));

// Mock console.log to check form data
const consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

describe('RoutinesPage and CreateRoutineForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('successfully creates and submits a new routine', async () => {
    render(
      <>
        <RoutinesPage />
        <Toaster />
      </>
    );
    const user = userEvent.setup();

    // 1. Open the creation form
    const createButton = screen.getByRole('button', { name: /Create Routine/i });
    await user.click(createButton);

    // Wait for the form to appear
    const routineNameInput = await screen.findByLabelText('Routine Name');

    // 2. Fill out the form
    await user.type(routineNameInput, 'Full Body Blast');
    await user.type(screen.getByLabelText('Description'), 'A complete workout for the entire body.');

    // Select days
    await user.click(screen.getByRole('checkbox', { name: 'Mon' }));
    await user.click(screen.getByRole('checkbox', { name: 'Wed' }));
    await user.click(screen.getByRole('checkbox', { name: 'Fri' }));
    
    // Select an exercise
    const exerciseSelect = screen.getAllByRole('combobox')[0]; // First combobox is for exercises
    await user.click(exerciseSelect);
    const squatOption = await screen.findByText('Squat');
    await user.click(squatOption);
    
    // Fill in metrics for the exercise
    await waitFor(async () => {
      const setsInput = screen.getByPlaceholderText('Sets');
      const repsInput = screen.getByPlaceholderText('Reps');
      await user.type(setsInput, '3');
      await user.type(repsInput, '8-12');
    });


    // 3. Submit the form
    const saveButton = screen.getByRole('button', { name: 'Save Routine' });
    await user.click(saveButton);

    // 4. Assertions
    await waitFor(() => {
      // Check if toast was called with success message
      expect(toast).toHaveBeenCalledWith({
        title: 'Routine Created!',
        description: 'Your new routine "Full Body Blast" has been saved.',
      });
    });

    // Check if the form data was logged (since it's not saved anywhere else)
    expect(consoleLogSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Full Body Blast',
        description: 'A complete workout for the entire body.',
        days: ['Monday', 'Wednesday', 'Friday'],
        exercises: expect.arrayContaining([
          expect.objectContaining({
            exerciseId: 'ex2', // Squat
            metric: { type: 'sets_reps', sets: 3, reps: '8-12' },
          }),
        ]),
      })
    );
  });
});

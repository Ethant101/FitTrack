import { render, screen } from '@testing-library/react';
import LogWorkoutPage from './page';
import { describe, it, expect } from 'vitest';

describe('LogWorkoutPage', () => {
  it('renders the main heading', () => {
    render(<LogWorkoutPage />);
    const heading = screen.getByRole('heading', { name: /Log a Workout/i });
    expect(heading).toBeInTheDocument();
  });
});

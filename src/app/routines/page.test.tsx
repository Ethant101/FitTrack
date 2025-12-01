import { render, screen } from '@testing-library/react';
import RoutinesPage from './page';
import { describe, it, expect } from 'vitest';

describe('RoutinesPage', () => {
  it('renders the main heading', () => {
    render(<RoutinesPage />);
    const heading = screen.getByRole('heading', { name: /Your Routines/i });
    expect(heading).toBeInTheDocument();
  });
});

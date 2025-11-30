import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />);
    
    // Use a regular expression to make the test case-insensitive
    const heading = screen.getByRole('heading', { name: /good morning/i });
    
    expect(heading).toBeInTheDocument();
  });
});

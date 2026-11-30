import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('App', () => {
  it('should render without crashing', () => {
    render(<App />);
    expect(screen.getByText(/Your Personal AI Advisor/i)).toBeInTheDocument();
  });

  it('should show landing page by default', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
  });
});

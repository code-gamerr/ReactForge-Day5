import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter, useNavigate } from 'react-router-dom';
import LandingPage from './LandingPage.jsx';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const renderLandingPage = () => {
  return render(
    <BrowserRouter>
      <LandingPage />
    </BrowserRouter>
  );
};

describe('LandingPage', () => {
  it('should render landing page content', () => {
    renderLandingPage();
    
    expect(screen.getByText('Your Personal AI Advisor')).toBeInTheDocument();
    expect(screen.getByText(/Experience intelligent conversations/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
  });

  it('should navigate to chat when Get Started is clicked', () => {
    const mockNavigate = vi.fn();
    useNavigate.mockReturnValue(mockNavigate);
    
    renderLandingPage();
    
    const button = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledWith('/chat');
  });

  it('should show preview messages', () => {
    renderLandingPage();
    
    expect(screen.getByText(/Hey! How can I help you today/i)).toBeInTheDocument();
    expect(screen.getByText(/Tell me something intresting/i)).toBeInTheDocument();
  });
});

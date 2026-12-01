import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import ChatBot from './pages/Chatbot.jsx';

describe('App', () => {
  it('should render without crashing', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatBot />} />
        </Routes>
      </MemoryRouter>
    );
    expect(await screen.findByText(/Your Personal AI Advisor/i)).toBeInTheDocument();
  });

  it('should show landing page by default', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatBot />} />
        </Routes>
      </MemoryRouter>
    );
    expect(await screen.findByRole('button', { name: /get started/i })).toBeInTheDocument();
  });
});

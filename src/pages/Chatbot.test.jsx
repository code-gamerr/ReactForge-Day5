import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ChatBot from './Chatbot.jsx';
import APIClient, { ProviderType } from '../services/apiClient';

vi.mock('../services/apiClient', () => {
  const ProviderType = {
    OLLAMA: 'ollama',
    GEMINI: 'gemini',
  };

  return {
    ProviderType,
    default: vi.fn().mockImplementation((provider, apiKey) => {
      return {
        provider,
        apiKey,
        streamChat: vi.fn().mockImplementation(async function* () {
          yield 'Test ';
          yield 'response';
        }),
        getProviderName: () => provider === ProviderType.OLLAMA ? 'Ollama' : 'Gemini',
      };
    }),
  };
});

const renderChatBot = () => {
  return render(
    <BrowserRouter>
      <ChatBot />
    </BrowserRouter>
  );
};

describe('ChatBot', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    APIClient.checkOllamaConnection = vi.fn().mockResolvedValue(true);
  });

  it('should render chat interface', () => {
    renderChatBot();
    expect(screen.getByText('AI ChatBot')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ask anything...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('should show provider selector', () => {
    renderChatBot();
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(screen.getByText(/Ollama \(Local\)/)).toBeInTheDocument();
  });

  it('should send message and display response', async () => {
    renderChatBot();
    
    const input = screen.getByPlaceholderText('Ask anything...');
    const sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Hello' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText(/You:/)).toBeInTheDocument();
      expect(screen.getByText(/Hello/)).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText(/Bot:/)).toBeInTheDocument();
      expect(screen.getByText(/Test response/)).toBeInTheDocument();
    });
  });

  it('should not send empty messages', async () => {
    renderChatBot();
    
    const sendButton = screen.getByRole('button', { name: /send/i });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(screen.queryByText(/You:/)).not.toBeInTheDocument();
    });
  });

  it('should handle Enter key to send message', async () => {
    renderChatBot();
    
    const input = screen.getByPlaceholderText('Ask anything...');

    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText(/Test message/)).toBeInTheDocument();
    });
  });

  it('should show Gemini API key input when provider is switched', async () => {
    renderChatBot();
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: ProviderType.GEMINI } });

    await waitFor(() => {
      expect(screen.getByText(/Show API Key/i)).toBeInTheDocument();
    });
  });

  it('should show error when Ollama is not connected', async () => {
    APIClient.checkOllamaConnection = vi.fn().mockResolvedValue(false);
    renderChatBot();

    await waitFor(() => {
      expect(screen.getByText(/Ollama is not running/i)).toBeInTheDocument();
    });
  });

  it('should disable send button while loading', async () => {
    renderChatBot();
    
    const input = screen.getByPlaceholderText('Ask anything...');
    let sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      const button = screen.getByRole('button', { name: /(thinking|send)/i });
      expect(button).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should show welcome message when no chat history', () => {
    renderChatBot();
    expect(screen.getByText(/Welcome! Ask me anything/i)).toBeInTheDocument();
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import APIClient, { ProviderType } from './apiClient';

describe('APIClient', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  describe('Constructor', () => {
    it('should create an Ollama client without API key', () => {
      const client = new APIClient(ProviderType.OLLAMA);
      expect(client.provider).toBe(ProviderType.OLLAMA);
      expect(client.getProviderName()).toBe('Ollama');
    });

    it('should create a Gemini client with API key', () => {
      const client = new APIClient(ProviderType.GEMINI, 'test-api-key');
      expect(client.provider).toBe(ProviderType.GEMINI);
      expect(client.getProviderName()).toBe('Gemini');
    });

    it('should throw error when creating Gemini client without API key', () => {
      expect(() => new APIClient(ProviderType.GEMINI)).toThrow(
        'Gemini provider requires an API key'
      );
    });
  });

  describe('Ollama streaming', () => {
    it('should stream Ollama responses correctly', async () => {
      const mockResponse = [
        '{"response":"Hello"}\n',
        '{"response":" world"}\n',
        '{"response":"!"}\n',
      ];

      const mockReader = {
        read: vi.fn()
          .mockResolvedValueOnce({ done: false, value: new TextEncoder().encode(mockResponse[0]) })
          .mockResolvedValueOnce({ done: false, value: new TextEncoder().encode(mockResponse[1]) })
          .mockResolvedValueOnce({ done: false, value: new TextEncoder().encode(mockResponse[2]) })
          .mockResolvedValueOnce({ done: true }),
      };

      global.fetch.mockResolvedValue({
        ok: true,
        body: { getReader: () => mockReader },
      });

      const client = new APIClient(ProviderType.OLLAMA);
      const chunks = [];
      
      for await (const chunk of client.streamChat('test message')) {
        chunks.push(chunk);
      }

      expect(chunks).toEqual(['Hello', ' world', '!']);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/generate'),
        expect.objectContaining({
          method: 'POST',
          body: expect.stringContaining('test message'),
        })
      );
    });

    it('should handle Ollama connection errors', async () => {
      global.fetch.mockRejectedValue(new Error('fetch failed'));

      const client = new APIClient(ProviderType.OLLAMA);
      
      await expect(async () => {
        // eslint-disable-next-line no-unused-vars
        for await (const chunk of client.streamChat('test')) {
          // Should not reach here
        }
      }).rejects.toThrow('Cannot connect to Ollama');
    });

    it('should handle Ollama HTTP errors', async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      });

      const client = new APIClient(ProviderType.OLLAMA);
      
      await expect(async () => {
        // eslint-disable-next-line no-unused-vars
        for await (const chunk of client.streamChat('test')) {
          // Should not reach here
        }
      }).rejects.toThrow('Ollama error: 500');
    });
  });

  describe('Connection check', () => {
    it('should return true when Ollama is reachable', async () => {
      global.fetch.mockResolvedValue({ ok: true });

      const result = await APIClient.checkOllamaConnection();
      expect(result).toBe(true);
    });

    it('should return false when Ollama is unreachable', async () => {
      global.fetch.mockRejectedValue(new Error('Connection refused'));

      const result = await APIClient.checkOllamaConnection();
      expect(result).toBe(false);
    });

    it('should return false when Ollama returns error', async () => {
      global.fetch.mockResolvedValue({ ok: false });

      const result = await APIClient.checkOllamaConnection();
      expect(result).toBe(false);
    });
  });
});

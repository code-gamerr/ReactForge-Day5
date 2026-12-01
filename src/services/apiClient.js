import { GoogleGenerativeAI } from '@google/generative-ai';

const OLLAMA_URL = import.meta.env.VITE_OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = import.meta.env.VITE_OLLAMA_MODEL || 'llama3';
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-1.5-flash';

export const ProviderType = {
  OLLAMA: 'ollama',
  GEMINI: 'gemini',
};

export class APIClient {
  constructor(provider = ProviderType.OLLAMA, apiKey = null) {
    this.provider = provider;
    this.apiKey = apiKey;
    
    if (provider === ProviderType.GEMINI && !apiKey) {
      throw new Error('Gemini provider requires an API key');
    }
    
    if (provider === ProviderType.GEMINI) {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: GEMINI_MODEL });
    }
  }

  async *streamChat(message) {
    if (this.provider === ProviderType.OLLAMA) {
      yield* this._streamOllama(message);
    } else if (this.provider === ProviderType.GEMINI) {
      yield* this._streamGemini(message);
    }
  }

  async *_streamOllama(message) {
    const url = `${OLLAMA_URL}/api/generate`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          prompt: message,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.status} ${response.statusText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(line => line.trim());

        for (const line of lines) {
          try {
            const data = JSON.parse(line);
            if (data.response) {
              yield data.response;
            }
          } catch (e) {
            console.warn('Failed to parse Ollama response line:', e);
          }
        }
      }
    } catch (error) {
      if (error.message.includes('fetch')) {
        throw new Error('Cannot connect to Ollama. Make sure Ollama is running at ' + OLLAMA_URL);
      }
      throw error;
    }
  }

  async *_streamGemini(message) {
    try {
      const result = await this.model.generateContentStream(message);
      
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        if (chunkText) {
          yield chunkText;
        }
      }
    } catch (error) {
      if (error.message.includes('API key')) {
        throw new Error('Invalid Gemini API key');
      }
      throw new Error('Gemini error: ' + error.message);
    }
  }

  static async checkOllamaConnection() {
    try {
      const response = await fetch(`${OLLAMA_URL}/api/tags`, {
        method: 'GET',
        signal: AbortSignal.timeout(3000),
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  getProviderName() {
    return this.provider === ProviderType.OLLAMA ? 'Ollama' : 'Gemini';
  }
}

export default APIClient;

import { useState, useEffect } from "react";
import '../App.css';
import APIClient, { ProviderType } from '../services/apiClient';

export default function ChatBot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState(ProviderType.OLLAMA);
  const [geminiKey, setGeminiKey] = useState("");
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState({ connected: false, checking: true });
  const [error, setError] = useState(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    setConnectionStatus({ connected: false, checking: true });
    const isConnected = await APIClient.checkOllamaConnection();
    setConnectionStatus({ connected: isConnected, checking: false });
  };

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    if (provider === ProviderType.OLLAMA && !connectionStatus.connected) {
      setError('Ollama is not running. Please start Ollama or switch to Gemini.');
      return;
    }

    if (provider === ProviderType.GEMINI && !geminiKey.trim()) {
      setError('Please enter a Gemini API key.');
      setShowKeyInput(true);
      return;
    }

    const userMessage = message;
    setChat(prev => [...prev, { role: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);
    setError(null);

    setChat(prev => [...prev, { role: "bot", text: "" }]);

    try {
      const client = new APIClient(
        provider,
        provider === ProviderType.GEMINI ? geminiKey : null
      );

      for await (const chunk of client.streamChat(userMessage)) {
        setChat(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            text: updated[updated.length - 1].text + chunk
          };
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
      setChat(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          text: `Error: ${err.message}`
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProviderChange = (newProvider) => {
    setProvider(newProvider);
    setError(null);
    if (newProvider === ProviderType.GEMINI && !geminiKey) {
      setShowKeyInput(true);
    }
  };

  return (
    <div className="container">
      <h2>AI ChatBot</h2>

      <div className="provider-selector">
        <label>
          Provider:
          <select 
            value={provider} 
            onChange={(e) => handleProviderChange(e.target.value)}
            disabled={loading}
          >
            <option value={ProviderType.OLLAMA}>
              Ollama (Local)
              {connectionStatus.checking ? ' - Checking...' : 
               !connectionStatus.connected ? ' - Not Connected' : ' - Connected'}
            </option>
            <option value={ProviderType.GEMINI}>Gemini (API Key Required)</option>
          </select>
        </label>

        {provider === ProviderType.OLLAMA && !connectionStatus.checking && !connectionStatus.connected && (
          <button onClick={checkConnection} className="retry-btn">
            Retry Connection
          </button>
        )}

        {provider === ProviderType.GEMINI && (
          <button onClick={() => setShowKeyInput(!showKeyInput)} className="key-toggle-btn">
            {showKeyInput ? 'Hide' : 'Show'} API Key
          </button>
        )}
      </div>

      {showKeyInput && provider === ProviderType.GEMINI && (
        <div className="key-input-area">
          <input
            type="password"
            value={geminiKey}
            onChange={(e) => setGeminiKey(e.target.value)}
            placeholder="Enter your Gemini API key"
            className="key-input"
          />
          <small>Your API key is never stored or transmitted except to Google&apos;s API.</small>
        </div>
      )}

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <div className="chat-box">
        {chat.length === 0 && (
          <div className="welcome-message">
            Welcome! Ask me anything.
            {provider === ProviderType.OLLAMA && !connectionStatus.connected && (
              <div className="setup-hint">
                💡 Ollama is not running. Start it with <code>ollama serve</code> or switch to Gemini.
              </div>
            )}
          </div>
        )}
        {chat.map((msg, i) => (
          <div key={i} className={msg.role}>
            <b>{msg.role === 'user' ? 'You' : 'Bot'}:</b> {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input 
          value={message}
          placeholder="Ask anything..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          disabled={loading}
        />

        <button onClick={sendMessage} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}
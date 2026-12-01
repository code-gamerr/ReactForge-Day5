# AI Chatbot

A modern, dual-provider AI chatbot built with React and Vite. Chat with AI using either a local Ollama instance or Google's Gemini API.

[![Deploy to GitHub Pages](https://github.com/code-gamerr/ai-chatbot/workflows/Deploy%20to%20GitHub%20Pages/badge.svg)](https://github.com/code-gamerr/ai-chatbot/actions)
[![CI](https://github.com/code-gamerr/ai-chatbot/workflows/CI/badge.svg)](https://github.com/code-gamerr/ai-chatbot/actions)

🔗 **[Live Demo](https://code-gamerr.github.io/ReactForge-Day5/)**

> **Note:** The live demo requires you to either run Ollama locally or provide your own Gemini API key.

## ✨ Features

- 🤖 **Dual Provider Support**: Choose between local Ollama or cloud-based Gemini
- 🌊 **Real-time Streaming**: See AI responses as they're generated
- 🔒 **Privacy-First**: API keys never stored, Ollama runs locally
- 🎨 **Modern UI**: Clean, responsive interface with connection status
- ⚡ **Built with Vite**: Lightning-fast development and optimized builds
- ✅ **Fully Tested**: Comprehensive test coverage with Vitest
- 🚀 **CI/CD Ready**: Automated testing, security scanning, and deployment

## 🛠️ Tech Stack

- **Frontend**: React 18 + React Router
- **Build Tool**: Vite 5
- **Testing**: Vitest + React Testing Library
- **AI Providers**:
  - [Ollama](https://ollama.com) - Local AI inference (default)
  - [Google Gemini](https://ai.google.dev/) - Cloud AI (optional)
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions (lint, test, build, security audit, CodeQL, GitLeaks)

## 📋 Prerequisites

**For local Ollama (recommended for development):**
- [Node.js](https://nodejs.org/) v20 or higher
- [Ollama](https://ollama.com) installed and running

**For Gemini only:**
- Node.js v20 or higher
- Google Gemini API key ([get one here](https://ai.google.dev/))

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/code-gamerr/ai-chatbot.git
cd ai-chatbot
npm install
```

### 2. Set Up AI Provider

#### Option A: Ollama (Local, Free)

```bash
# Install Ollama from https://ollama.com

# Pull a model
ollama pull llama3      # Best quality
# or
ollama pull phi3        # Faster, good quality
# or
ollama pull gemma:2b    # Fastest, smallest

# Start Ollama server
ollama serve
```

#### Option B: Gemini (Cloud, API Key Required)

No setup needed - just enter your API key in the app UI.

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm test             # Run tests once
npm run test:watch   # Run tests in watch mode
npm run lint         # Run ESLint
```

## ⚙️ Configuration

Create a `.env` file in the root directory (optional):

```bash
# Ollama settings (defaults shown)
VITE_OLLAMA_URL=http://localhost:11434
VITE_OLLAMA_MODEL=llama3

# Gemini settings (defaults shown)
VITE_GEMINI_MODEL=gemini-1.5-flash
```

**Note:** See `.env.example` for all available options.

## 🌐 Deployment

### GitHub Pages

This repository is configured for automatic deployment to GitHub Pages.

**Setup:**
1. Go to your repository **Settings > Pages**
2. Under **Source**, select **GitHub Actions**
3. Push to `main` branch - deployment happens automatically

The app will be available at: `https://code-gamerr.github.io/ReactForge-Day5/`

### Custom Deployment

For other hosting platforms, build the app and deploy the `dist` folder:

```bash
npm run build
# Deploy the ./dist folder
```

**Important:** Update `base` in `vite.config.js` for non-root deployments:

```js
export default defineConfig({
  base: '/your-app-path/',  // Change this
  // ...
})
```

## 🧪 Testing

The project includes comprehensive tests:

```bash
npm test                    # Run all tests
npm run test:watch          # Watch mode
```

**Test Coverage:**
- API client streaming and error handling
- Component rendering and interactions
- Message handling and state management
- Provider switching and connection status

## 🔒 Security

- ✅ No hardcoded API keys
- ✅ Automated security audits (`npm audit`)
- ✅ Secret scanning (GitLeaks)
- ✅ Code scanning (CodeQL)
- ✅ Client-side only - no backend to compromise

See [SECURITY.md](./SECURITY.md) for more details.

## 📖 Usage

### Using Ollama (Default)

1. Ensure Ollama is running (`ollama serve`)
2. The app will auto-detect the connection
3. Start chatting!

### Using Gemini

1. Click the provider dropdown and select **Gemini**
2. Click **Show API Key** and enter your key
3. Start chatting!

Your API key is stored only in memory and never transmitted except to Google's API.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Arnav Singh** ([@code-gamerr](https://github.com/code-gamerr))

## 🙏 Acknowledgments

- [Ollama](https://ollama.com) for local AI inference
- [Google Gemini](https://ai.google.dev/) for cloud AI capabilities
- [Vite](https://vitejs.dev/) for the amazing build tool
- [React](https://react.dev/) for the UI framework

## 🐛 Known Issues

- Ollama connection check may take a few seconds on first load
- Some Ollama models may require significant RAM (see model documentation)

## 📮 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/code-gamerr/ai-chatbot/issues) page
2. Create a new issue if your problem isn't already listed
3. For security concerns, see [SECURITY.md](./SECURITY.md)

---

Made with ❤️ by [Arnav Singh](https://github.com/code-gamerr)

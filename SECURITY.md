# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please email the repository owner directly at the email associated with the GitHub account @code-gamerr.

## Security Considerations

### API Keys

This application is designed to **never** store or transmit API keys except directly to the respective AI provider's API endpoints:

- **Ollama**: Communicates only with your local Ollama instance
- **Gemini**: API keys are stored only in browser memory during the session and transmitted only to Google's Gemini API

### Environment Variables

The application uses Vite environment variables:

- `VITE_OLLAMA_URL`: Local Ollama endpoint URL (default: http://localhost:11434)
- `VITE_OLLAMA_MODEL`: Ollama model name (default: llama3)
- `VITE_GEMINI_MODEL`: Gemini model name (default: gemini-1.5-flash)

**Never commit `.env` files containing sensitive information to version control.**

### No Hardcoded Credentials

This codebase has been audited to ensure no API keys or credentials are hardcoded. All authentication is handled at runtime via user input or environment variables.

### Dependency Security

We run automated security audits on dependencies via:
- `npm audit` in CI/CD pipeline
- Dependabot alerts
- Regular dependency updates

## Secure Deployment

When deploying to GitHub Pages or other static hosting:

1. The application runs entirely client-side
2. Users must provide their own Gemini API key at runtime (never baked into the build)
3. Ollama connections are to `localhost` only unless explicitly configured

## Best Practices

1. Always review dependency updates for security patches
2. Keep Node.js and npm up to date
3. Use HTTPS when deploying to production
4. Never commit `.env` files
5. Rotate any API keys that may have been accidentally exposed

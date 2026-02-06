# Gemini Hackathon - Backend

This is the backend service for the Gemini Hackathon project, built with FastAPI and integrated with Ollama.

## Features

- FastAPI-based REST API
- Ollama integration for AI capabilities
- CORS configured for web deployment
- Ready for deployment on Railway

## Environment Variables

- `OLLAMA_URL`: URL for the Ollama service (default: http://localhost:11434)

## Deployment on Railway

1. Connect your GitHub repository to Railway
2. Railway will automatically detect this as a Python application
3. Set the `OLLAMA_URL` environment variable in Railway dashboard
4. Deploy!

The application will be available on the assigned Railway domain.
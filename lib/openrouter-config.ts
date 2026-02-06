// lib/openrouter-config.ts
import OpenAI from 'openai';

// Initialize OpenRouter client
const openRouter = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY || '',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000',
    'X-Title': 'VibeReality AI'
  }
});

export default openRouter;
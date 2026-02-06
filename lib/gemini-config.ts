// lib/gemini-config.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Configure the vision model with appropriate settings for image analysis
export const visionModel = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash', // Switched to user-verified working model
});

export default genAI;
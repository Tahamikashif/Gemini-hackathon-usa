import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Log the API key to see if it's being loaded
  const apiKey = process.env.GEMINI_API_KEY;
  
  return NextResponse.json({ 
    apiKeyPresent: !!apiKey,
    apiKeyPrefix: apiKey ? apiKey.substring(0, 5) : 'NO_KEY',
    apiKeyValid: apiKey && apiKey !== 'your-gemini-api-key-here' && apiKey.startsWith('AI')
  });
}
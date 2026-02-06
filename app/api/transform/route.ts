import { NextRequest, NextResponse } from 'next/server';
import { analyzeAndTransformImage } from '../../../lib/gemini-processor';

// Mock database of transformation rules for different vibes
const vibeTransformations: Record<string, any> = {
  cozy: {
    description: (filename: string) => `Transformed your ${filename} with a cozy vibe. The AI has enhanced soft lighting, added gentle textures, and applied subtle color grading to create a comfortable and inviting atmosphere.`,
    colorPalette: ['#F5F5F5', '#E8E8E8', '#A9A9A9', '#D3D3D3', '#DCDCDC'],
    soundSuggestions: ['Soft Acoustic Guitar', 'Crackling Fireplace', 'Gentle Rain', 'Cozy Ambience']
  },
  surreal: {
    description: (filename: string) => `Transformed your ${filename} with a surreal vibe. The AI has introduced dreamlike distortions, impossible geometries, and fantastical elements to create an otherworldly experience.`,
    colorPalette: ['#9370DB', '#40E0D0', '#FF69B4', '#8A2BE2', '#00FFFF'],
    soundSuggestions: ['Ethereal Synths', 'Distorted Vocals', 'Ambient Textures', 'Surreal Soundscapes']
  },
  cyberpunk: {
    description: (filename: string) => `Transformed your ${filename} with a cyberpunk vibe. The AI has added neon lighting, digital glitches, holographic elements, and a futuristic dystopian atmosphere.`,
    colorPalette: ['#FF00FF', '#00FFFF', '#ADFF2F', '#FF4500', '#20B2AA'],
    soundSuggestions: ['Synthwave Beats', 'Electronic Ambience', 'Digital Glitches', 'Retro-Futuristic Tones']
  },
  liminal: {
    description: (filename: string) => `Transformed your ${filename} with a liminal vibe. The AI has created an in-between space with nostalgic, slightly unsettling, and mysterious qualities that evoke memories of forgotten places.`,
    colorPalette: ['#C0C0C0', '#808080', '#A9A9A9', '#D3D3D3', '#696969'],
    soundSuggestions: ['Ambient Drone', 'Distant Echoes', 'Static Noise', 'Uncanny Atmosphere']
  },
  dreamcore: {
    description: (filename: string) => `Transformed your ${filename} with a dreamcore vibe. The AI has blended whimsical elements with surreal imagery to create an ethereal, nostalgic, and slightly melancholic dreamlike experience.`,
    colorPalette: ['#FFE4E1', '#E6E6FA', '#FFF0F5', '#F0F8FF', '#F5DEB3'],
    soundSuggestions: ['Dreamy Synths', 'Childhood Melodies', 'Ethereal Vocals', 'Nostalgic Ambience']
  },
  cinematic: {
    description: (filename: string) => `Transformed your ${filename} with a cinematic vibe. The AI has applied professional color grading, dramatic lighting, and film-inspired effects to create a movie-quality visual experience.`,
    colorPalette: ['#2F4F4F', '#8B0000', '#483D8B', '#006400', '#8B4513'],
    soundSuggestions: ['Orchestral Score', 'Cinematic Strings', 'Dramatic Percussion', 'Film Ambience']
  }
};

export async function POST(request: NextRequest) {
  let file: File | null = null;
  let vibe: string | null = null;

  try {
    const formData = await request.formData();
    file = formData.get('file') as File | null;
    vibe = formData.get('vibe') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!vibe) {
      vibe = 'cozy'; // Default vibe when none is provided
    }

    // Check if we have a valid API key to use Gemini
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'your-gemini-api-key-here' || !apiKey.startsWith('AIza')) {
      // Use mock data if no valid API key is provided
      const transformation = vibeTransformations[vibe.toLowerCase()];

      if (!transformation) {
        return NextResponse.json({ error: 'Invalid vibe selected' }, { status: 400 });
      }

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));

      const result = {
        description: transformation.description(file.name),
        colorPalette: transformation.colorPalette,
        soundSuggestions: transformation.soundSuggestions,
        processedAt: new Date().toISOString(),
        originalFileName: file.name,
        fileSize: file.size,
        fileType: file.type
      };

      return NextResponse.json(result);
    }

    // Validate file type for Gemini API (only images supported in this demo)
    const validTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ];

    if (!validTypes.includes(file.type)) {
      // For now, return mock data for unsupported types
      const transformation = vibeTransformations[vibe.toLowerCase()] || vibeTransformations.cozy;

      const result = {
        description: transformation.description(file.name),
        colorPalette: transformation.colorPalette,
        soundSuggestions: transformation.soundSuggestions,
        processedAt: new Date().toISOString(),
        originalFileName: file.name,
        fileSize: file.size,
        fileType: file.type
      };

      return NextResponse.json(result);
    }

    // Convert File to ArrayBuffer and then to Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Log that we're attempting to use the real API
    console.log('Attempting to use Gemini API with key prefix:', process.env.GEMINI_API_KEY?.substring(0, 10));

    // Process the image with Gemini API
    const result = await analyzeAndTransformImage(buffer, file.name, file.size, file.type, vibe);

    // Log successful result
    console.log('Gemini API call successful');

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error processing transformation:', error);

    // Use the stored values from the beginning of the function
    const transformation = vibe && vibeTransformations[vibe.toLowerCase()]
      ? vibeTransformations[vibe.toLowerCase()]
      : vibeTransformations.cozy;

    const result = {
      description: transformation.description(file?.name || 'uploaded media'),
      colorPalette: transformation.colorPalette,
      soundSuggestions: transformation.soundSuggestions,
      processedAt: new Date().toISOString(),
      originalFileName: file?.name || 'uploaded media',
      fileSize: file?.size || 0,
      fileType: file?.type || ''
    };

    return NextResponse.json(result);
  }
}
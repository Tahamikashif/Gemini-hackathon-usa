// lib/openrouter-processor.ts
import OpenRouter from './openrouter-config';

// Function to analyze image and apply vibe transformation using OpenRouter
export const analyzeAndTransformImageWithOpenRouter = async (
  fileBuffer: Buffer, 
  fileName: string, 
  fileSize: number, 
  fileType: string, 
  vibe: string
) => {
  try {
    // Convert buffer to base64
    const base64Image = fileBuffer.toString('base64');
    
    // Create prompt based on the selected vibe
    const prompt = `Analyze this image and transform it with a ${vibe} vibe. Provide:
    1. A detailed description of how the ${vibe} vibe transforms the scene
    2. A color palette (5 hex codes) that represents the ${vibe} mood
    3. Sound suggestions that would complement this ${vibe} transformation

    Be creative and artistic in your interpretation, focusing on visual and emotional elements.`;

    // Call OpenRouter API with vision model
    const response = await OpenRouter.chat.completions.create({
      model: 'google/gemini-2.5-flash', // Using gemini-2.5-flash as requested
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${fileType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      max_tokens: 2048,
    });

    const text = response.choices[0]?.message?.content || '';

    // Parse the response to extract structured data
    const descriptionMatch = text.match(/1\.\s*(.*?)\n2\./s);
    const colorPaletteMatch = text.match(/2\.\s*(.*?)\n3\./s);
    const soundSuggestionsMatch = text.match(/3\.\s*(.*)$/s);

    return {
      description: descriptionMatch ? descriptionMatch[1].trim() : `Transformed your ${fileName} with a ${vibe} vibe.`,
      colorPalette: colorPaletteMatch
        ? colorPaletteMatch[1].match(/#[0-9A-Fa-f]{6}/g) || ['#F5F5F5', '#E8E8E8', '#A9A9A9', '#D3D3D3', '#DCDCDC']
        : ['#F5F5F5', '#E8E8E8', '#A9A9A9', '#D3D3D3', '#DCDCDC'],
      soundSuggestions: soundSuggestionsMatch
        ? soundSuggestionsMatch[1].split(',').map(s => s.trim()).filter(s => s)
          || ['Ambient Synth', 'Nature Sounds', 'Lo-fi Beats', 'Synthesized Pads']
        : ['Ambient Synth', 'Nature Sounds', 'Lo-fi Beats', 'Synthesized Pads'],
      processedAt: new Date().toISOString(),
      originalFileName: fileName,
      fileSize: fileSize,
      fileType: fileType
    };
  } catch (error) {
    console.error('Error processing image with OpenRouter:', error);
    throw error;
  }
};
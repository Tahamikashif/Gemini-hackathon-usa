// lib/gemini-processor.ts
import { visionModel } from './gemini-config';

// Function to convert buffer to base64
export const bufferToGenerativePart = (buffer: Buffer, mimeType: string) => {
  return {
    inlineData: {
      data: buffer.toString('base64'),
      mimeType: mimeType,
    },
  };
};

// Function to analyze image and apply vibe transformation
export const analyzeAndTransformImage = async (fileBuffer: Buffer, fileName: string, fileSize: number, fileType: string, vibe: string) => {
  // Check if API key is valid before attempting to use Gemini
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your-gemini-api-key-here' || !apiKey.startsWith('AIza')) {
    throw new Error('Invalid or missing Gemini API key');
  }

  // Convert buffer to generative part
  const imagePart = bufferToGenerativePart(fileBuffer, fileType);

  // Create prompt based on the selected vibe
  const prompt = `Analyze this image and transform it with a ${vibe} vibe. Provide:
  1. A detailed description of how the ${vibe} vibe transforms the scene
  2. Sound suggestions that would complement this ${vibe} transformation

  Be creative and artistic in your interpretation, focusing on visual and emotional elements.`;

  try {
    // Generate content using Gemini Pro Vision
    const result = await visionModel.generateContent([prompt, imagePart]);
    const response = await result.response;

    // Check if we got a valid response
    if (!response) {
      throw new Error('No response received from Gemini API');
    }

    const text = response.text();

    // Parse the response to extract structured data
    // This is a simplified parsing - in a real app, you'd want more robust parsing
    const descriptionMatch = text.match(/1\.\s*([\s\S]*?)\n2\./);
    const colorPaletteMatch = text.match(/2\.\s*([\s\S]*?)\n3\./);
    const soundSuggestionsMatch = text.match(/3\.\s*([\s\S]*)$/);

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
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error processing image with Gemini:', message);
    console.error('Error details:', error);

    // If Gemini fails, throw the error to trigger fallback in API route
    throw new Error(`Gemini API error: ${message || 'Unknown error'}`);
  }
};

// Function to generate a website based on text content
export interface GenerateWebsiteOptions {
  imageUrl?: string;  // URL of the image to include in the website
  imageDescription?: string;  // Description of the image
}

export const generateWebsiteFromContent = async (content: string, options?: GenerateWebsiteOptions) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your-gemini-api-key-here' || !apiKey.startsWith('AIza')) {
    throw new Error('Invalid or missing Gemini API key');
  }

  // Construct the prompt with image information if available
  let prompt = `You are Antigravity, an elite AI web developer known for creating "Lovable-style" stunning, modern websites.

  Your task is to generate a single-file React component based on this user description:
  "${content}"
  `;

  // Add image information to the prompt if available
  if (options?.imageUrl) {
    prompt += `\nInclude this image in the website: ${options.imageUrl}\n`;
    if (options.imageDescription) {
      prompt += `Image description: ${options.imageDescription}\n`;
    }
  }

  prompt += `
  ### STRICT TECHNICAL REQUIREMENTS:
  1. **Framework**: React (Functional Component).
  2. **Styling**: Tailwind CSS (Utility classes ONLY). Do NOT use CSS Modules or external stylesheets.
  3. **Icons**: Use inline SVGs for all icons. Do not import external icon libraries like 'lucide-react' as they are not available in the preview environment.
  4. **Images**:
     - When a specific image URL is provided, use it directly in an <img> tag.
     - If no specific image URL is provided, DO NOT create fictional image URLs.
     - Instead, use generic product images from pexels.com, pixabay.com, or unsplash.com with specific, real keywords related to the product.
     - For example, for "ProBook X1 Ultra laptop", use: https://images.pexels.com/photos/848263/pexels-photo-848263.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=600&w=800
     - For general tech products, you can use: https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=600&w=800
     - For headphones like "AuraPods Pro", use: https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=600&w=800
     - Always use real, existing image URLs that are known to work.
  5. **Responsiveness**: The design MUST be fully responsive (mobile-first approach).
  6. **Interactivity**: Use standard React hooks (useState, useEffect) for interactions (e.g., mobile menu, simple animations, form states).

  ### DESIGN AESTHETICS ("Zabardast" Style):
  - **Modern & Clean**: Use ample whitespace, rounded corners (rounded-xl, rounded-2xl), and subtle shadows.
  - **Color Palette**: Use beautiful gradients (bg-gradient-to-r), neutral colors (whites, grays, soft blues, muted greens), and cohesive themes. ABSOLUTELY FORBIDDEN: orange, red, yellow, amber, coral, rose, warm grays, brown, tan, gold, and any warm/hot colors. ONLY use cool/neutral tones.
  - **Typography**: Clean, readable sans-serif fonts (assume system fonts).
  - **Visuals**: If the user mentions "hero", "features", "footer", ensure these sections are visually distinct and impressive.

  ### OUTPUT FORMAT:
  Return strictly valid JSON with NO markdown formatting (no \`\`\`json\`).
  The JSON object must have exactly these keys:
  - "page": (string) The complete React component code.
  - "css": (string) Leave this as an empty string "" since we are using Tailwind utilities.

  Example Output Structure:
  {
    "page": "import React, { useState } from 'react';\n\nexport default function Page() { ... }",
    "css": ""
  }
  `;

  try {
    const result = await visionModel.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown formatting from the response
    let cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    // Fix common syntax errors in the response
    cleanedText = cleanedText.replace(/importReact/, 'import React');
    cleanedText = cleanedText.replace(/import\s+{([^}]+)}\s+from\s+'react/, "import {$1} from 'react'");
    // Fix other common syntax errors
    cleanedText = cleanedText.replace(/\n\s*\\n/g, '\\n'); // Fix double escaped newlines
    cleanedText = cleanedText.replace(/"\s*\+\s*"/g, ''); // Fix concatenated empty strings
    cleanedText = cleanedText.replace(/"""\s*"/g, '"'); // Fix triple quote issues

    // Robust JSON extraction: Find the first '{' and the last '}'
    const jsonStartIndex = cleanedText.indexOf('{');
    const jsonEndIndex = cleanedText.lastIndexOf('}');

    if (jsonStartIndex === -1 || jsonEndIndex === -1) {
       console.error("Gemini Parse Error: No JSON object found in response", text);
       throw new Error("Invalid AI Response: No JSON found");
    }

    let jsonString = cleanedText.substring(jsonStartIndex, jsonEndIndex + 1);

    // Additional JSON validation and fixing
    try {
       // Attempt to parse to validate
       JSON.parse(jsonString);
    } catch (parseError) {
       const pmsg = parseError instanceof Error ? parseError.message : String(parseError);
       // If parsing fails, try to fix common JSON issues
       console.warn("Initial JSON parsing failed, attempting to fix common issues...", pmsg);

       // Heuristic 1: If the JSON itself appears to be a JSON-string literal (double-encoded), unquote it
       const trimmed = jsonString.trim();
       if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
           try {
               const unquoted = JSON.parse(trimmed); // will unescape sequences
               jsonString = unquoted;
               console.log('Detected double-encoded JSON, unquoted inner JSON');
           } catch (e) {
               // ignore and continue to other heuristics
           }
       }

       // Heuristic 2: Replace common escaped newlines and escaped quotes that were added by code formatting
       jsonString = jsonString.replace(/\\n/g, '\n');
       jsonString = jsonString.replace(/\\"/g, '"');

       // Heuristic 3: If there are stray concatenations or code fences, strip leading/trailing garbage and re-find last balanced brace
       const firstBrace = jsonString.indexOf('{');
       const lastValidBrace = findLastBalancedBrace(jsonString);
       if (firstBrace !== -1 && lastValidBrace !== -1 && lastValidBrace > firstBrace) {
           jsonString = jsonString.substring(firstBrace, lastValidBrace + 1);
       }

       // Final fallback: try to extract "page" and "css" values manually when JSON is corrupted
       try {
           const manual = extractPageCssFromBrokenJson(jsonString);
           if (manual) {
               console.log('Used manual extraction fallback for page/css');
               return manual; // return early since we got the structured object
           }
       } catch (e) {
           // ignore; will re-throw below when JSON.parse/validation fails
       }

       // Heuristic 4: Escape raw control characters inside quoted string values and try parsing again
       try {
           const sanitized = escapeControlCharsInJsonStrings(jsonString);
           if (sanitized !== jsonString) {
               try {
                   JSON.parse(sanitized);
                   jsonString = sanitized;
                   console.log('Sanitization: escaped control characters inside string values and parsing succeeded');
               } catch (e) {
                   // still not valid
               }
           }
       } catch (e) {
           // ignore
       }
    }

    try {
       console.log("Parsing Gemini JSON response...");
       return JSON.parse(jsonString);
    } catch (parseError) {
       const pmsg2 = parseError instanceof Error ? parseError.message : String(parseError);
       console.error("Gemini JSON Parse Error:", pmsg2, "Response was:", jsonString);
       throw new Error("Failed to parse AI response");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error generating website with Gemini:', message);
    throw new Error(`Gemini Website Generation Error: ${message}`);
  }
};

// Helper function to find the last balanced brace in a potentially malformed JSON string
function findLastBalancedBrace(str: string): number {
    let braceCount = 0;
    let inString = false;
    let escapeNext = false;

    for (let i = 0; i < str.length; i++) {
        const char = str[i];

        if (escapeNext) {
            escapeNext = false;
            continue;
        }

        if (char === '\\' && inString) {
            escapeNext = true;
            continue;
        }

        if (char === '"' && !escapeNext) {
            inString = !inString;
            continue;
        }

        if (!inString) {
            if (char === '{') {
                braceCount++;
            } else if (char === '}') {
                braceCount--;
                if (braceCount === 0) {
                    return i; // Found the closing brace that balances the opening one
                }
            }
        }
    }

    return -1; // No balanced braces found
}

// Fallback: manually extract "page" and "css" string values when JSON is malformed
function extractPageCssFromBrokenJson(str: string): { page: string; css: string } | null {
    const pageKeyIndex = str.indexOf('"page"');
    if (pageKeyIndex === -1) return null;

    const colonIndex = str.indexOf(':', pageKeyIndex);
    if (colonIndex === -1) return null;

    // Find the starting quote of the page value
    let i = colonIndex + 1;
    while (i < str.length && /\s/.test(str[i])) i++;
    if (str[i] !== '"') return null; // Expect a quoted string value

    // Scan for the closing quote, honoring backslash escapes
    let j = i + 1;
    let escapeNext = false;
    for (; j < str.length; j++) {
        const ch = str[j];
        if (escapeNext) {
            escapeNext = false;
            continue;
        }
        if (ch === '\\') {
            escapeNext = true;
            continue;
        }
        if (ch === '"') {
            break; // found closing quote
        }
    }

    if (j >= str.length) return null;

    const rawPage = str.substring(i + 1, j);
    const page = rawPage.replace(/\\n/g, '\n').replace(/\\"/g, '"');

    // Attempt to find css similarly (optional)
    const cssKeyIndex = str.indexOf('"css"');
    let css = "";
    if (cssKeyIndex !== -1) {
        const cColon = str.indexOf(':', cssKeyIndex);
        if (cColon !== -1) {
            let k = cColon + 1;
            while (k < str.length && /\s/.test(str[k])) k++;
            if (str[k] === '"') {
                let l = k + 1;
                let esc = false;
                for (; l < str.length; l++) {
                    const ch2 = str[l];
                    if (esc) {
                        esc = false;
                        continue;
                    }
                    if (ch2 === '\\') {
                        esc = true;
                        continue;
                    }
                    if (ch2 === '"') break;
                }
                if (l < str.length) {
                    const rawCss = str.substring(k + 1, l);
                    css = rawCss.replace(/\\n/g, '\n').replace(/\\"/g, '"');
                }
            }
        }
    }

    return { page, css };
}

// Helper to escape control characters inside JSON string literals so JSON.parse won't fail on raw control chars
function escapeControlCharsInJsonStrings(str: string): string {
    return str.replace(/"((?:[^"\\]|\\.)*)"/g, (match, inner) => {
        const escapedInner = inner.replace(/[\u0000-\u001F]/g, (c: string) => {
            switch (c) {
                case '\b': return '\\b';
                case '\f': return '\\f';
                case '\n': return '\\n';
                case '\r': return '\\r';
                case '\t': return '\\t';
                default: return '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0');
            }
        });
        return '"' + escapedInner + '"';
    });
}
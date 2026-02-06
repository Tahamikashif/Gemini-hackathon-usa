// lib/ollama-processor.ts

// Function to analyze image and apply vibe transformation using Ollama GLM-4.6
export const analyzeAndTransformImageWithOllama = async (fileBuffer: Buffer, fileName: string, fileSize: number, fileType: string, vibe: string) => {
  // Since Ollama GLM-4.6 doesn't support image inputs directly, we'll simulate the analysis
  // In a real scenario, you might need to use a multimodal model like Llava or similar
  
  // For now, we'll return a simulated response based on the vibe
  const simulatedResponses: Record<string, any> = {
    'retro': {
      description: `Transformed your ${fileName} with a retro vibe. The scene now features classic typography, vintage design elements, and nostalgic components that evoke memories of the past.`,
      colorPalette: ['#F5F5F5', '#E8E8E8', '#A9A9A9', '#D3D3D3', '#DCDCDC'],
      soundSuggestions: ['Vinyl crackle', 'Retro synth', 'Old radio static', 'Classic jazz', 'Analog warmth']
    },
    'modern': {
      description: `Transformed your ${fileName} with a modern vibe. Clean lines, minimalist design, and contemporary aesthetics define this sleek interpretation.`,
      colorPalette: ['#2C2C2C', '#FFFFFF', '#0000FF', '#FF0000', '#00FF00'],
      soundSuggestions: ['Electronic beats', 'Synthesized tones', 'Clean digital sounds', 'Ambient textures', 'Minimal clicks']
    },
    'futuristic': {
      description: `Transformed your ${fileName} with a futuristic vibe. Sleek metallic surfaces, neon accents, and cutting-edge design elements create a vision of tomorrow.`,
      colorPalette: ['#00FFFF', '#FF00FF', '#0000FF', '#ADFF2F', '#FF4500'],
      soundSuggestions: ['Synthetic pads', 'Digital glitches', 'Robotic voices', 'Space ambience', 'Techno rhythms']
    },
    'minimalist': {
      description: `Transformed your ${fileName} with a minimalist vibe. Maximum impact with minimal elements, focusing on essential components and generous whitespace.`,
      colorPalette: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#757575'],
      soundSuggestions: ['Silent spaces', 'Soft whispers', 'Subtle textures', 'Breathing room', 'Quiet contemplation']
    },
    'vibrant': {
      description: `Transformed your ${fileName} with a vibrant vibe. Explosive colors, dynamic compositions, and energetic elements create a lively atmosphere.`,
      colorPalette: ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'],
      soundSuggestions: ['Upbeat rhythms', 'Bright melodies', 'Energetic pulses', 'Colorful harmonies', 'Dynamic layers']
    }
  };

  // Default to a random vibe if not in our simulation
  const response = simulatedResponses[vibe.toLowerCase()] || simulatedResponses['modern'];

  return {
    description: response.description,
    colorPalette: response.colorPalette,
    soundSuggestions: response.soundSuggestions,
    processedAt: new Date().toISOString(),
    originalFileName: fileName,
    fileSize: fileSize,
    fileType: fileType
  };
};

// Function to generate a website based on text content using Ollama GLM-4.6
export const generateWebsiteFromContentWithOllama = async (content: string) => {
  const prompt = `You are Antigravity, an elite AI web developer known for creating "Lovable-style" stunning, modern websites.

  Your task is to generate a single-file React component based on this user description:
  "${content}"

  ### STRICT TECHNICAL REQUIREMENTS:
  1. **Framework**: React (Functional Component).
  2. **Styling**: Tailwind CSS (Utility classes ONLY). Do NOT use CSS Modules or external stylesheets.
  3. **Icons**: Use inline SVGs for all icons. Do not import external icon libraries like 'lucide-react' as they are not available in the preview environment.
  4. **Images**: Use standard \`<img />\` tags (not next/image) for simplicity in the preview iframe, or use placeholder images (e.g., from Unsplash) if specific images aren't provided.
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
    // Call local Ollama GLM-4.6 model
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-4.6:cloud',
        messages: [
          { role: 'system', content: 'You are a helpful AI assistant that generates React components with Tailwind CSS.' },
          { role: 'user', content: prompt }
        ],
        options: {
          temperature: 0.7,
        },
        stream: false, // Using non-streaming mode as requested
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status} ${await response.text()}`);
    }

    const data = await response.json();
    let text = data.message?.content;

    if (!text) {
      throw new Error('No response from Ollama model');
    }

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
       console.error("Ollama Parse Error: No JSON object found in response", text);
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
       console.log("Parsing Ollama JSON response...");
       return JSON.parse(jsonString);
    } catch (parseError) {
       const pmsg2 = parseError instanceof Error ? parseError.message : String(parseError);
       console.error("Ollama JSON Parse Error:", pmsg2, "Response was:", jsonString);
       throw new Error("Failed to parse AI response");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error generating website with Ollama:', message);
    throw new Error(`Ollama Website Generation Error: ${message}`);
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
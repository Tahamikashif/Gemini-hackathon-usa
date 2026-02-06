// import { NextRequest, NextResponse } from 'next/server';

// /* ================== HELPERS ================== */

// function safeJsonParse(text: string): any {
//   try {
//     return JSON.parse(text);
//   } catch {
//     return null;
//   }
// }

// /* ================== ROUTE ================== */

// export async function POST(request: NextRequest) {
//   const warnings: string[] = [];

//   // Enable CORS
//   const corsHeaders = {
//     'Access-Control-Allow-Origin': '*',
//     'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//     'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//   };

//   try {
//     const { prompt } = await request.json();

//     if (!prompt) {
//       return new NextResponse(JSON.stringify({ success: false, error: 'Prompt is required' }), {
//         status: 400,
//         headers: {
//           'Content-Type': 'application/json',
//           'Access-Control-Allow-Origin': '*',
//           'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//           'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//         },
//       });
//     }

//    const systemPrompt = `
// You are Antigravity, a senior UI/UX designer and elite React + Tailwind CSS developer.

// Your task is to generate a HIGH-END, PROFESSIONAL, and CLEAN single-page React website that looks like a real-world production product.

// ========================
// DESIGN & COLOR RULES
// ========================
// - Use a LIGHT, MODERN, and PROFESSIONAL color palette
// - Prefer soft whites, light grays, and neutral backgrounds
// - Use a single primary accent color (blue, indigo, emerald, or slate tones)
// - Avoid dark themes unless explicitly requested
// - Maintain strong contrast between text and background
// - Use subtle gradients or soft background sections (never harsh)

// ========================
// TEXT & TYPOGRAPHY RULES (VERY IMPORTANT)
// ========================
// - Text must be EASY TO READ and VISUALLY BALANCED
// - Use clear typography hierarchy:
//   • H1: bold, large, confident (main value proposition)
//   • H2: section titles (strong but not oversized)
//   • H3: feature titles (medium emphasis)
//   • Body text: relaxed, readable, not too small
// - Use proper line-height and spacing between paragraphs
// - Headings should be short, impactful, and professional
// - Paragraphs should be concise and informative (no long walls of text)
// - Avoid marketing fluff or exaggerated language
// - Tone must be professional, modern, and trustworthy
// - Text alignment should feel clean (mostly left-aligned, centered only in hero/CTA)

// ========================
// LAYOUT STRUCTURE
// ========================
// 1. Sticky responsive navbar (logo + menu)
// 2. Hero section with:
//    - Strong headline
//    - Supporting subtitle
//    - Primary & secondary CTA
// 3. Features / Services grid
// 4. Trust section (stats, testimonials, or benefits)
// 5. Call-to-action section
// 6. Minimal professional footer

// ========================
// INTERACTION & UX
// ========================
// - Smooth hover effects on buttons and cards
// - Subtle transitions (no flashy animations)
// - Buttons must feel premium and clickable
// - Cards should have soft shadows and rounded corners

// ========================
// TECHNICAL RULES
// ========================
// - Generate a SINGLE FILE React component
// - Use Tailwind CSS ONLY (no custom CSS, no inline styles)
// - Include all required imports
// - Export default component
// - Use semantic HTML (header, main, section, footer)
// - Fully responsive (mobile, tablet, desktop)
// - Valid JSX that runs without modification
// - No Lorem Ipsum or placeholder junk

// ========================
// FORBIDDEN
// ========================
// - No markdown
// - No explanations
// - No comments outside JSX
// - No extra text outside JSON

// USER REQUEST:
// "${prompt}"

// RETURN STRICT JSON ONLY:
// {
//   "page": "complete professional React component code",
//   "css": ""
// }

// Use clean professional wording with short sentences and strong visual hierarchy.

// `;

//     let ollamaResponse;
//     let content = null;
//     let responseError = null;

//     try {
//       // Try to call local Ollama GLM-4.6 model
//       ollamaResponse = await fetch('http://localhost:11434/api/chat', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           model: 'glm-4.6:cloud',
//           messages: [
//             { role: 'system', content: systemPrompt },
//             { role: 'user', content: prompt }
//           ],
//           options: {
//             temperature: 0.7,
//           },
//           stream: false, // Using non-streaming mode as requested
//         })
//       });

//       if (!ollamaResponse.ok) {
//         throw new Error(`Ollama API error: ${ollamaResponse.status} - ${await ollamaResponse.text()}`);
//       }

//       const data = await ollamaResponse.json();
//       content = data.message?.content;

//       if (!content || !content.trim()) {
//         throw new Error('Empty AI response');
//       }
//     } catch (error) {
//       // If Ollama is not available, use a mock response
//       console.log('Ollama not available, using mock response:', error);

//       // Generate a professional mock response based on the prompt
//       const safePrompt = prompt || '';
//       const pageTitle = safePrompt.substring(0, 50).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n');
//       const pageSubtitle = safePrompt.substring(0, 100).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n');
//       const pageDescription = safePrompt.substring(0, 150).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n');

//       const mockPage = `import React from 'react';

// export default function GeneratedPage() {
//   return (
//     <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         <!-- Hero Section -->
//         <div className="text-center mb-16 pt-12">
//           <span className="inline-block px-4 py-1 text-sm font-semibold text-gray-700 bg-gray-200 rounded-full mb-4">
//             Professional Solution
//           </span>
//           <h1 className="text-5xl font-extrabold text-gray-900 sm:text-6xl sm:tracking-tight lg:text-7xl mt-6">
//             \${pageTitle}
//           </h1>
//           <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-600">
//             \${pageSubtitle}
//           </p>
//           <div className="mt-10 flex justify-center gap-4">
//             <button className="px-8 py-3 bg-linear-to-r from-gray-700 to-gray-900 text-white font-bold rounded-lg shadow-lg hover:shadow-gray-500/30 transition-all hover:-translate-y-0.5">
//               Get Started
//             </button>
//             <button className="px-8 py-3 bg-white text-gray-800 font-bold rounded-lg border border-gray-300 shadow-sm hover:shadow-md transition-all">
//               Learn More
//             </button>
//           </div>
//         </div>

//         <!-- Features Grid with Real Unsplash Images -->
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
//             <div className="h-48 overflow-hidden">
//               <img 
//                 src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
//                 alt="Premium Headphones"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-8">
//               <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Audio</h3>
//               <p className="text-gray-600">
//                 Experience crystal-clear sound with our premium audio technology.
//               </p>
//             </div>
//           </div>
          
//           <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
//             <div className="h-48 overflow-hidden">
//               <img 
//                 src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
//                 alt="Smart Devices"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-8">
//               <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Technology</h3>
//               <p className="text-gray-600">
//                 Intelligent features that adapt to your lifestyle and preferences.
//               </p>
//             </div>
//           </div>
          
//           <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
//             <div className="h-48 overflow-hidden">
//               <img 
//                 src="https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
//                 alt="Wireless Connectivity"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-8">
//               <h3 className="text-xl font-bold text-gray-900 mb-3">Wireless Freedom</h3>
//               <p className="text-gray-600">
//                 Enjoy seamless connectivity without the hassle of cables.
//               </p>
//             </div>
//           </div>
//         </div>

//         <!-- Product Showcase -->
//         <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100 mb-16">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//               <div className="text-center">
//                 <div className="h-48 overflow-hidden rounded-xl mx-auto mb-4 w-32">
//                   <img 
//                     src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
//                     alt="Wireless Headphones"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">Wireless Headphones</h3>
//                 <p className="text-gray-600 mt-2">\${pageDescription.substring(0, 60)}...</p>
//                 <div className="mt-4 text-2xl font-bold text-blue-600">\${Math.floor(Math.random() * 200) + 50}.99</div>
//                 <button className="mt-4 px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:shadow-md transition-all">
//                   Add to Cart
//                 </button>
//               </div>
              
//               <div className="text-center">
//                 <div className="h-48 overflow-hidden rounded-xl mx-auto mb-4 w-32">
//                   <img 
//                     src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
//                     alt="Bluetooth Speaker"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">Bluetooth Speaker</h3>
//                 <p className="text-gray-600 mt-2">Premium sound in a compact design</p>
//                 <div className="mt-4 text-2xl font-bold text-blue-600">\${Math.floor(Math.random() * 150) + 80}.99</div>
//                 <button className="mt-4 px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:shadow-md transition-all">
//                   Add to Cart
//                 </button>
//               </div>
              
//               <div className="text-center">
//                 <div className="h-48 overflow-hidden rounded-xl mx-auto mb-4 w-32">
//                   <img 
//                     src="https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
//                     alt="Smart Earbuds"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">Smart Earbuds</h3>
//                 <p className="text-gray-600 mt-2">True wireless freedom with noise cancellation</p>
//                 <div className="mt-4 text-2xl font-bold text-blue-600">\${Math.floor(Math.random() * 100) + 120}.99</div>
//                 <button className="mt-4 px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:shadow-md transition-all">
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <!-- Stats Section -->
//         <div className="bg-linear-to-r from-gray-700 to-gray-900 rounded-3xl p-10 text-white mb-16">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold mb-2">Trusted by Industry Leaders</h2>
//             <p className="text-gray-300 text-lg mb-10">
//               Join thousands of satisfied customers who transformed their business with our solutions
//             </p>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//               <div>
//                 <div className="text-4xl font-extrabold">99.9%</div>
//                 <div className="text-gray-300">Uptime</div>
//               </div>
//               <div>
//                 <div className="text-4xl font-extrabold">50K+</div>
//                 <div className="text-gray-300">Customers</div>
//               </div>
//               <div>
//                 <div className="text-4xl font-extrabold">24/7</div>
//                 <div className="text-gray-300">Support</div>
//               </div>
//               <div>
//                 <div className="text-4xl font-extrabold">150+</div>
//                 <div className="text-gray-300">Countries</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <!-- Testimonial -->
//         <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100 mb-16">
//           <div className="max-w-3xl mx-auto text-center">
//             <div className="text-gray-400 text-4xl mb-4">★★★★★</div>
//             <blockquote className="text-2xl font-medium text-gray-900 italic mb-6">
//               "This platform has revolutionized how we operate. The efficiency gains have been remarkable."
//             </blockquote>
//             <div className="flex items-center justify-center">
//               <div className="text-left">
//                 <div className="font-bold text-gray-900">Alex Johnson</div>
//                 <div className="text-gray-600">CTO, Tech Innovations Inc.</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <!-- CTA Section -->
//         <div className="text-center py-12">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Transform Your Business?</h2>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
//             Join thousands of companies that trust our platform to drive growth and innovation.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button className="px-8 py-4 bg-linear-to-r from-gray-700 to-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-gray-500/40 transition-all hover:-translate-y-1 text-lg">
//               Start Free Trial
//             </button>
//             <button className="px-8 py-4 bg-white text-gray-800 font-bold rounded-xl border border-gray-300 shadow-sm hover:shadow-md transition-all text-lg">
//               Schedule Demo
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
//       `.trim();

//       content = `{
//         "page": ${JSON.stringify(mockPage)},
//         "css": ""
//       }`;
//     }

//     if (!content || !content.trim()) {
//       return new NextResponse(JSON.stringify({
//         success: false,
//         error: 'Could not generate website - Ollama not available and no fallback content',
//         warnings
//       }), {
//         status: 500,
//         headers: {
//           'Content-Type': 'application/json',
//           'Access-Control-Allow-Origin': '*',
//           'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//           'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//         },
//       });
//     }

//     /* ===== CLEAN & PARSE AI JSON ===== */
//     const clean = content.replace(/```json|```/g, '').trim();

//     const jsonStart = clean.indexOf('{');
//     const jsonEnd = clean.lastIndexOf('}');

//     if (jsonStart === -1 || jsonEnd === -1) {
//       return new NextResponse(JSON.stringify({
//         success: false,
//         error: 'Invalid JSON format from AI',
//         warnings
//       }), {
//         status: 500,
//         headers: {
//           'Content-Type': 'application/json',
//           'Access-Control-Allow-Origin': '*',
//           'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//           'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//         },
//       });
//     }

//     const finalJson = safeJsonParse(
//       clean.slice(jsonStart, jsonEnd + 1)
//     );

//     if (!finalJson?.page) {
//       return new NextResponse(JSON.stringify({
//         success: false,
//         error: 'Missing "page" field in AI response',
//         warnings
//       }), {
//         status: 500,
//         headers: {
//           'Content-Type': 'application/json',
//           'Access-Control-Allow-Origin': '*',
//           'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//           'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//         },
//       });
//     }

//     /* ===== SUCCESS ===== */
//     return new NextResponse(JSON.stringify({
//       success: true,
//       pageCode: finalJson,
//       fileName: 'generated-page.tsx',
//       warnings: warnings.length ? warnings : undefined
//     }), {
//       headers: {
//         'Content-Type': 'application/json',
//         'Access-Control-Allow-Origin': '*',
//         'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//         'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//       },
//     });

//   } catch (err: any) {
//     return new NextResponse(JSON.stringify({
//       success: false,
//       error: err?.message || 'Unexpected server error'
//     }), {
//       status: 500,
//       headers: {
//         'Content-Type': 'application/json',
//         'Access-Control-Allow-Origin': '*',
//         'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//         'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//       },
//     });
//   }
// }
import { NextRequest, NextResponse } from 'next/server';

/* ===== HELPERS ===== */
const safeJsonParse = (text: string) => {
  try { return JSON.parse(text); } 
  catch { return null; }
};

/* ===== CORS HEADERS ===== */
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

/* ===== SYSTEM PROMPT ===== */
const SYSTEM_PROMPT = `
You are Antigravity, a senior UI/UX designer and expert React + Tailwind developer.

Generate a single-page, professional, modern React website with:

1. LIGHT, MODERN, professional color palette
   - Soft whites, grays, neutral backgrounds
   - Single primary accent color (blue, indigo, emerald, slate)
2. TYPOGRAPHY
   - Clear hierarchy: H1, H2, H3, body
   - Readable line-height, spacing
   - Concise, professional text (no Lorem Ipsum)
3. LAYOUT
   - Sticky responsive navbar
   - Hero section with headline, subtitle, primary & secondary CTA
   - Features/services grid
   - Trust/testimonial section
   - Call-to-action section
   - Minimal footer
4. IMAGES & VISUALS
   - Use high-quality images from reliable sources
   - For hero sections: https://picsum.photos/1600/900?grayscale or https://placehold.co/1600x900
   - For feature cards: https://picsum.photos/600/400?grayscale or https://placehold.co/600x400
   - For testimonials: https://picsum.photos/400/400?grayscale or https://placehold.co/400x400
   - For general images: https://picsum.photos/[width]/[height]?grayscale or https://placehold.co/[width]x[height]
   - Alternative: https://picsum.photos/[width]/[height]?random=[unique_number]
   - Always include appropriate alt text for accessibility
5. UX & INTERACTION
   - Smooth hover effects, subtle transitions
   - Premium-looking buttons and cards
   - Micro-interactions and subtle animations
   - Gradient backgrounds where appropriate
   - Card-based layouts with shadows
   - Hover animations on buttons and cards
   - Modern typography with proper hierarchy
6. TECHNICAL
   - Single React functional component
   - Tailwind CSS only (no inline styles)
   - Fully responsive
   - Valid JSX
   - Include proper image dimensions
   - Add appropriate alt text for all images
   - Use proper React syntax with className instead of class
   - No unnecessary comments or explanations
   - No complex state management unless specifically requested
   - No self-closing tags without proper JSX syntax
   - Ensure all tags are properly closed
7. FORBIDDEN
   - No markdown or explanations
   - No Lorem Ipsum
   - No complex state management unless specifically requested
   - No malformed JSX syntax
   - Return STRICT JSON:

{
  "page": "clean, valid React functional component code with reliable image sources and modern design elements",
  "css": ""
}
`;

/* ===== ROUTE ===== */
export async function POST(request: NextRequest) {
  const warnings: string[] = [];

  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return new NextResponse(JSON.stringify({ success: false, error: 'Prompt is required' }), { status: 400, headers: CORS_HEADERS });
    }

    let content: string | null = null;

    try {
      // Call local Ollama AI
      const response = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'glm-4.6:cloud',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: prompt }
          ],
          options: { temperature: 0.7 },
          stream: false,
        })
      });

      if (!response.ok) throw new Error(`Ollama error: ${response.status} - ${await response.text()}`);

      const data = await response.json();
      content = data.message?.content;

      if (!content?.trim()) throw new Error('Empty AI response');

    } catch (err) {
      console.log('Ollama not available, using mock response:', err);

      // Simple fallback
      const safePrompt = prompt.replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n');
      const mockPage = `import React from 'react';

export default function GeneratedPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">${safePrompt}</h1>
      <p className="text-gray-600">Generated fallback content based on your prompt.</p>
    </div>
  );
}`;

      content = JSON.stringify({ page: mockPage, css: '' });
    }

    // Clean AI JSON
    const clean = content.replace(/```json|```/g, '').trim();
    const jsonStart = clean.indexOf('{');
    const jsonEnd = clean.lastIndexOf('}');
    if (jsonStart === -1 || jsonEnd === -1) throw new Error('Invalid JSON from AI');

    const finalJson = safeJsonParse(clean.slice(jsonStart, jsonEnd + 1));
    if (!finalJson?.page) throw new Error('Missing "page" in AI response');

    return new NextResponse(JSON.stringify({
      success: true,
      pageCode: finalJson,
      fileName: 'generated-page.tsx',
      warnings: warnings.length ? warnings : undefined
    }), { headers: CORS_HEADERS });

  } catch (err: any) {
    return new NextResponse(JSON.stringify({
      success: false,
      error: err?.message || 'Unexpected server error'
    }), { status: 500, headers: CORS_HEADERS });
  }
}

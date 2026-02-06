import { NextRequest, NextResponse } from 'next/server';
import { fetchWebResults } from '@/lib/search-utils';

/**
 * CHAT API ENDPOINT
 * Handles chatbot conversations using Ollama
 */

export async function POST(request: NextRequest) {
    let warnings: string[] = [];
    try {
        const { message, history } = await request.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        console.log('💬 Chat API: Received message');

        // Detect Tool Modes
        const isSearchRequest = message.includes('[SEARCH]');

        // Manual Search Step
        let searchContext = '';
        let imageList: { title: string, markdown: string }[] = [];

        if (isSearchRequest) {
            const query = message.replace('[SEARCH]', '').trim();
            const results = await fetchWebResults(query || 'latest news');

            // Format text results
            const textContent = results.filter((r: any) => r.type === 'text')
                .map((r: any) => `[${r.title}](${r.link}): ${r.snippet}`)
                .join('\n\n');

            // Collect Image Data (Keep URLs hidden from AI to prevent hallucinations)
            const rawImages = results.filter((r: any) => r.type === 'image');
            imageList = rawImages.slice(0, 2).map((img: any) => {
                const proxiedUrl = `https://wsrv.nl/?url=${encodeURIComponent(img.link)}`;
                return {
                    title: img.title || 'Live Image',
                    markdown: `\n\n![${img.title}](${proxiedUrl})\n[🔗 View Source Photo](${img.link})`
                };
            });

            searchContext = `\n\n### 🔍 REAL-TIME SEARCH DATA FOR "${query}":\n${textContent}`;

            if (imageList.length > 0) {
                const placeholders = imageList.map((img, i) => `[[IMAGE_${i + 1}]]: ${img.title}`).join('\n');
                searchContext += `\n\n### 🖼️ AVAILABLE IMAGES:\n${placeholders}`;
                searchContext += `\n\n(INSTRUCTION: If you want to show an image, you MUST type its placeholder exactly. e.g. "Here is the photo: [[IMAGE_1]]")`;
            }

            searchContext += `\n\nINSTRUCTION: Summarize the news in 2-3 sentences. Cite sources. If images exist above, append their placeholders at the end.`;

            console.log(`🌐 Search context with ${imageList.length} placeholders.`);
        }

        // Build system prompt (STRICT NO-URL-GENERATION)
        const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        const systemPrompt = `You are Alex, a premium AI. Today is ${currentDate}.
CRITICAL: Max 3 sentences. No fluff.
CRITICAL: Always respond in English only, regardless of the input language.
-if generated website include images so all images are show.

### 🔍 KNOWLEDGE:
${searchContext || "Answer from memory."}

### 🖼️ IMAGE RULES:
1. **NEVER** write a URL starting with http in your message for images.
2. If you see available images in the knowledge base, use the tags like [[IMAGE_1]].
3. If NO search images found and user want art, type exactly: [[AI_GEN]]

### 🔍 SEARCH MODE:
- Summarize provided data.
- MANDATORY: If placeholders like [[IMAGE_1]] are available, append them to your response.

### 💻 CODE:
- React + Tailwind.`;

        const messages = [
            { role: 'system', content: systemPrompt },
            ...(history || []).slice(-4).map((msg: any) => ({
                role: msg.role === 'assistant' ? 'assistant' : 'user',
                content: msg.content
            })),
            { role: 'user', content: message }
        ];

        // Call local Ollama GLM-4.6 model
        const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
        const ollamaResponse = await fetch(`${ollamaUrl}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'glm-4.6:cloud',
                messages: messages,
                options: {
                    temperature: 0.1,
                },
                stream: false, // Using non-streaming mode as requested
            })
        });

        if (!ollamaResponse.ok) {
            throw new Error(`Ollama API error: ${ollamaResponse.status} ${await ollamaResponse.text()}`);
        }

        const data = await ollamaResponse.json();
        let aiMessage = data.message?.content;

        if (!aiMessage) {
            throw new Error('No response from Ollama model');
        }

        // Foolproof Replacement Post-Process
        // 1. Replace Web Image Placeholders
        imageList.forEach((img, i) => {
            const placeholder = `[[IMAGE_${i + 1}]]`;
            if (aiMessage.includes(placeholder)) {
                aiMessage = aiMessage.replace(placeholder, img.markdown);
            }
        });

        // 2. Replace AI Generation Placeholder (if AI used it)
        if (aiMessage.includes('[[AI_GEN]]')) {
            const prompt = message.replace('[SEARCH]', '').trim() || 'AI Visualization';
            const aiGenMarkdown = `\n\n![AI Art](https://pollinations.ai/p/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${Math.floor(Math.random() * 1000)}&nologo=true)`;
            aiMessage = aiMessage.replace('[[AI_GEN]]', aiGenMarkdown);
        }

        return NextResponse.json({ success: true, message: aiMessage, warnings: warnings.length ? warnings : undefined });

    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error('Chat API Error:', message);
        return NextResponse.json({ error: `Chat failed: ${message}`, warnings: warnings.length ? warnings : undefined }, { status: 500 });
    }
}

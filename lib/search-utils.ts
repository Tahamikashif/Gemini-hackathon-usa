/**
 * SEARCH UTILS
 * A helper to fetch real-time data from the web for free.
 */

// Helper to check if a URL is a real web image and not a serpapi internal link
function isValidImageUrl(url: string | undefined): boolean {
    if (!url) return false;
    // Skip internal serpapi cache links which cause 404s
    if (url.includes('serpapi.com/searches')) return false;
    // Basic check for image-like URL or common domains
    return url.startsWith('http');
}

/**
 * Search for images on the web
 * Returns array of image URLs that can be used in websites
 */
export async function fetchImageResults(query: string): Promise<string[]> {
    try {
        console.log(`🖼️ Searching images for: ${query}`);

        const apiKey = 'dff67cd82c3e1bb22d8dfb002b92136acdc56883568f270bd639bb222fc96bb1';

        const response = await fetch(`https://serpapi.com/search.json?q=${encodeURIComponent(query)}&tbm=isch&api_key=${apiKey}`);

        if (!response.ok) {
            throw new Error(`SerpApi error: ${response.status}`);
        }

        const data = await response.json();
        const imageUrls: string[] = [];

        // Extract images from results
        if (data.images_results) {
            data.images_results.forEach((img: any) => {
                if (img.original && isValidImageUrl(img.original)) {
                    imageUrls.push(img.original);
                }
            });
        }

        console.log(`✅ Found ${imageUrls.length} images for: ${query}`);
        return imageUrls.slice(0, 20); // Return top 20 images
    } catch (error) {
        console.error('❌ Error fetching images:', error);
        return [];
    }
}

export async function fetchWebResults(query: string) {
    try {
        console.log(`🔍 Searching web for: ${query}`);

        // Use the user's provided SerpAPI key directly to avoid .env.local loading issues
        const apiKey = 'dff67cd82c3e1bb22d8dfb002b92136acdc56883568f270bd639bb222fc96bb1';

        const response = await fetch(`https://serpapi.com/search.json?q=${encodeURIComponent(query)}&api_key=${apiKey}`);

        if (response.status === 429) {
            console.error('SerpApi Error: Rate limit exceeded (429)');
            return [{ type: 'text', title: "Limit Reached", snippet: "Quota exceeded." }];
        }

        if (!response.ok) {
            throw new Error(`SerpApi error: ${response.status}`);
        }

        const data = await response.json();
        const combinedResults: any[] = [];

        // 1. Extract News results + Thumbnails (Prefer real domain thumbnails)
        if (data.news_results) {
            data.news_results.slice(0, 5).forEach((n: any) => {
                combinedResults.push({ type: 'text', title: n.title, link: n.link, snippet: n.snippet });
                if (isValidImageUrl(n.thumbnail)) {
                    combinedResults.push({ type: 'image', title: n.title, link: n.thumbnail });
                }
            });
        }

        // 2. Extract Organic results + Rich Snippet thumbnails
        if (data.organic_results) {
            data.organic_results.slice(0, 3).forEach((r: any) => {
                combinedResults.push({ type: 'text', title: r.title, link: r.link, snippet: r.snippet });
                const thumb = r.thumbnail || r.rich_snippet?.top?.thumbnail || r.rich_snippet?.detected_extensions?.thumbnail;
                if (isValidImageUrl(thumb)) {
                    combinedResults.push({ type: 'image', title: r.title, link: thumb });
                }
            });
        }

        // 3. Extract Knowledge Graph images
        if (data.knowledge_graph?.header_images) {
            data.knowledge_graph.header_images.forEach((img: any) => {
                const url = img.image || img.source;
                if (isValidImageUrl(url)) {
                    combinedResults.push({ type: 'image', title: 'Knowledge Image', link: url });
                }
            });
        }

        // 4. Extract Inline Images (Carousel) - ONLY if they aren't serpapi internal links
        if (data.inline_images) {
            data.inline_images.forEach((img: any) => {
                const url = img.original || img.link || img.thumbnail;
                if (isValidImageUrl(url)) {
                    combinedResults.push({
                        type: 'image',
                        title: img.title || 'Image',
                        link: url
                    });
                }
            });
        }

        // 5. Aggressive fallback for images - Search specificly for images
        if (combinedResults.filter(r => r.type === 'image').length < 2 && (query.toLowerCase().includes('image') || query.toLowerCase().includes('photo'))) {
            console.log("📸 Not enough real images found. Fetching from Google Images...");
            const imgResponse = await fetch(`https://serpapi.com/search.json?q=${encodeURIComponent(query)}&tbm=isch&api_key=${apiKey}`);
            const imgData = await imgResponse.json();
            if (imgData.images_results) {
                imgData.images_results.slice(0, 5).forEach((img: any) => {
                    // images_results usually have 'original' and 'thumbnail'. Prefer original if not serpapi
                    const url = img.original || img.thumbnail;
                    if (isValidImageUrl(url)) {
                        combinedResults.push({ type: 'image', title: img.title || 'Live Photo', link: url });
                    }
                });
            }
        }

        return combinedResults.length > 0 ? combinedResults : [];

    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error('Search Fetch Error:', message);
        return [];
    }
}

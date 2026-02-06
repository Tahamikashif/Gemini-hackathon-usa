import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Enable CORS
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  try {
    const { content, options } = await request.json();

    if (!content) {
      return new NextResponse(JSON.stringify({ error: 'Content is required to generate a website' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }

    console.log("🔄 Forwarding request to Antigravity Proxy...");

    // Call the centralized proxy endpoint (use current host so it works across ports/environments)
    try {
      const host = request.headers.get('host') || 'localhost:3000';
      const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`;

      const proxyResponse = await fetch(`${baseUrl}/api/antigravity-proxy`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: content }),
      });

      if (!proxyResponse.ok) {
        // Parse helpful error info from proxy
        let body: any = null;
        try { body = await proxyResponse.json(); } catch (e) { try { body = await proxyResponse.text(); } catch (e) { body = null; } }
        const reason = (body && (body.error || body.message)) || body || `HTTP ${proxyResponse.status}`;
        throw new Error(reason);
      }

      const result = await proxyResponse.json();

      // Prepare the response
      const responsePayload = {
        success: true,
        pageCode: result.pageCode,
        fileName: options?.fileName || 'generated-page.tsx',
        dependencies: result.dependencies || ['next', 'react', 'react-dom']
      };

      return new NextResponse(JSON.stringify(responsePayload), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });

    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Antigravity Proxy failed:", message);
      return new NextResponse(JSON.stringify({ error: `Generation Failed: ${message}` }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }
  } catch (error) {
    console.error('Error processing request:', error);
    return new NextResponse(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }
}

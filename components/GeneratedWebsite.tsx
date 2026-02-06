'use client';

import React, { useState, useEffect } from 'react';

interface GeneratedWebsiteProps {
  content: string;
  onRegenerate: (content: string) => void;
}

const GeneratedWebsite: React.FC<GeneratedWebsiteProps> = ({ content, onRegenerate }) => {
  const [websiteCode, setWebsiteCode] = useState<{ page: string; css: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'page' | 'css'>('preview');
  const [codeTab, setCodeTab] = useState<'page' | 'css'>('page');

  // Generate website code based on content
  useEffect(() => {
    if (content) {
      try {
        // Try to parse as JSON (for template-generated content from EcommerceGenerator)
        console.log('📝 Content received:', content.substring(0, 100));
        const parsed = JSON.parse(content);
        console.log('✅ JSON parsed successfully');
        if (parsed && typeof parsed === 'object' && 'page' in parsed) {
          console.log('✅ Parsed HTML template from EcommerceGenerator, HTML length:', parsed.page.length);
          console.log('✅ First 100 chars:', parsed.page.substring(0, 100));
          setWebsiteCode(parsed);
          setLoading(false);
          setActiveTab('preview'); // Force preview tab
          console.log('✅ Set activeTab to preview');
          return;
        }
      } catch (parseError) {
        // JSON parse failed, will try API generation
        console.log('❌ JSON parse failed:', parseError);
      }
      
      // Fall back to API generation for other content types
      console.log('🔄 Falling back to API generation');
      generateWebsiteFromAPI();
    }
  }, [content]);

  const generateWebsiteFromAPI = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: content,
          options: { fileName: 'generated-content' }
        }),
      });

      if (!response.ok) {
        // Try to parse helpful error info from the server
        let body: any = null;
        try { body = await response.json(); } catch (e) { try { body = await response.text(); } catch (e) { body = null; } }
        const reason = (body && (body.error || body.message)) || body || `HTTP ${response.status}`;
        const warnings = body?.warnings || body?.warnings?.length ? body.warnings : undefined;
        const detailed = `${reason}${warnings ? '\nWarnings: ' + JSON.stringify(warnings) : ''}`;
        throw new Error(detailed);
      }

      const data = await response.json();
      
      if (data?.pageCode) {
        const generatedCode = data.pageCode;
        
        // Ensure generatedCode is a string
        const codeString = typeof generatedCode === 'string' ? generatedCode : JSON.stringify(generatedCode);
        
        // Check if response contains React code instead of HTML
        if (codeString.includes('import React') || codeString.includes('export default') || codeString.includes('useState') || codeString.includes('useEffect')) {
          console.log('⚠️ API returned React code instead of HTML');
          console.log('Attempting to convert React to HTML...');
          
          // Set error and show to user
          setError('API generated React code instead of HTML. Requesting HTML format...');
          setLoading(false);
          return;
        }
        
        setWebsiteCode({ page: codeString, css: '' });
        setActiveTab('preview');
      } else {
        const reason = data?.error || data?.message || 'Invalid response from generation API';
        const warnings = data?.warnings;
        throw new Error(`${reason}${warnings ? '\nWarnings: ' + JSON.stringify(warnings) : ''}`);
      }
    } catch (err) {
      console.error('Error generating website:', err);
      setError('Failed to generate website. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      await generateWebsiteFromAPI();
    } catch (err) {
      console.error('Error regenerating website:', err);
      setError('Failed to regenerate website. Please try again.');
    } finally {
      setIsRegenerating(false);
    }
  };

  // Create a preview of the generated page
  const generatePreviewHTML = () => {
    if (!websiteCode?.page) return '';

    const pageText = websiteCode.page.trim();

    // First priority: If it's already a complete HTML document with DOCTYPE, use it directly
    if (pageText.startsWith('<!DOCTYPE') || pageText.startsWith('<!doctype')) {
      return pageText;
    }

    // Second priority: If it starts with <html tag, it's complete HTML
    if (pageText.startsWith('<html')) {
      return pageText;
    }

    // Third priority: If it's already pure HTML fragments (div, section, header, main), wrap it
    if (pageText.startsWith('<div') || pageText.startsWith('<section') || pageText.startsWith('<header') || pageText.startsWith('<main')) {
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Generated Website Preview</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body>
${pageText}
</body>
</html>`;
      return html;
    }

    // Fallback for other content types
    try {
      // If all else fails, try to render as-is if it looks like HTML
      if (pageText.includes('<') && pageText.includes('>')) {
        const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Generated Website Preview</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body>
${pageText}
</body>
</html>`;
        return html;
      }
    } catch (err) {
      console.error('Error processing HTML:', err);
    }

    // Final fallback: Show error
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Error</title>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #fee; color: #333; }
    p { color: #d00; }
  </style>
</head>
<body>
  <p>Unable to render website preview</p>
</body>
</html>`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900">Generating Website</h3>
        </div>
        <div className="p-12 flex items-center justify-center">
          <div className="text-center">
            <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600">Generating your custom website...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900">Generated Website</h3>
        </div>
        <div className="p-12 flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 text-2xl mb-4">⚠️</div>
            <p className="text-gray-600">{error}</p>
            <button
              onClick={handleRegenerate}
              className="mt-4 px-4 py-2 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Generated Website {activeTab === 'preview' ? '(Preview)' : '(Code)'}</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'preview'
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveTab('page')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'page' || activeTab === 'css'
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Code
              </button>
              <button
                onClick={handleRegenerate}
                disabled={isRegenerating}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  isRegenerating
                    ? 'bg-gray-100 text-gray-400'
                    : 'bg-linear-to-r from-blue-600 to-indigo-700 text-white'
                }`}
              >
                {isRegenerating ? '...' : '🔄'}
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
          <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
            <strong>Debug Info:</strong> activeTab={activeTab} | websiteCode.page length={websiteCode?.page?.length || 0} | starts with DOCTYPE={websiteCode?.page?.startsWith('<!DOCTYPE') ? '✅' : '❌'}
          </div>
          {activeTab === 'preview' ? (
            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
              {websiteCode ? (
                <>
                  <div className="bg-green-50 border-b border-green-200 p-2 text-xs text-green-700">
                    ✅ Preview Tab Active - Rendering HTML in iframe
                  </div>
                  <iframe
                    srcDoc={generatePreviewHTML()}
                    title="Generated Website Preview"
                    className="w-full h-[70vh] border-0"
                    sandbox="allow-scripts"
                    style={{ display: 'block' }}
                  />
                </>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  No content to preview
                </div>
              )}
            </div>
          ) : (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="flex border-b border-gray-200 bg-gray-100">
                <button
                  className={`px-3 py-2 text-xs font-medium ${
                    codeTab === 'page'
                      ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  onClick={() => setCodeTab('page')}
                >
                  Page HTML
                </button>
                <button
                  className={`px-3 py-2 text-xs font-medium ${
                    codeTab === 'css'
                      ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  onClick={() => setCodeTab('css')}
                >
                  Styles
                </button>
              </div>
              <pre className="bg-gray-900 text-green-400 p-4 text-xs overflow-auto max-h-96 font-mono">
                <code>
                  {codeTab === 'page' 
                    ? (websiteCode?.page || 'No page code') 
                    : (websiteCode?.css || 'No CSS')}
                </code>
              </pre>
            </div>
          )}

          {content && activeTab === 'preview' && (
            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 text-sm mb-2">Content Details:</h4>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-xs">
                <p className="text-gray-600 break-all">Content: {content.substring(0, 100)}{content.length > 100 ? '...' : ''}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneratedWebsite;
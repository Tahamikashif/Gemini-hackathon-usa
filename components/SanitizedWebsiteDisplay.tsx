'use client';

import React, { useState, useEffect } from 'react';

interface SanitizedWebsiteDisplayProps {
  content: string;
  onClose: () => void;
  className?: string;
}

const SanitizedWebsiteDisplay: React.FC<SanitizedWebsiteDisplayProps> = ({ content, onClose, className = "" }) => {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Process the React component code to convert to HTML
      const processedHtml = processReactToHtml(content);
      setHtmlContent(processedHtml);
    } catch (err) {
      console.error('Error processing content:', err);
      setError('Failed to process website content');
    } finally {
      setLoading(false);
    }
  }, [content]);

  const processReactToHtml = (reactCode: string): string => {
    // Clean the React code
    let cleanedCode = reactCode;

    // Remove import statements
    cleanedCode = cleanedCode.replace(/import\s+.*?from\s+['"][^'"]*['"];?/g, '');
    
    // Remove export statements
    cleanedCode = cleanedCode.replace(/export\s+default\s+/g, '');
    
    // Remove function/class declarations but keep the JSX
    cleanedCode = cleanedCode.replace(/function\s+\w+\s*\([^)]*\)\s*{[\s\S]*?return\s*\(?/g, '');
    cleanedCode = cleanedCode.replace(/const\s+\w+\s*=\s*\(\s*\)\s*=>\s*{[\s\S]*?return\s*\(?/g, '');
    cleanedCode = cleanedCode.replace(/\)\s*};?\s*$/, '');
    cleanedCode = cleanedCode.replace(/\}\s*;?\s*$/, '');

    // Handle JSX-specific syntax conversions
    // Convert className to class
    cleanedCode = cleanedCode.replace(/className=/g, 'class=');
    
    // Convert htmlFor to for
    cleanedCode = cleanedCode.replace(/htmlFor=/g, 'for=');
    
    // Remove event handlers (on* attributes)
    cleanedCode = cleanedCode.replace(/\s+on[A-Za-z]+\s*=\s*{[^}]*}/g, '');
    
    // Remove style objects and replace with empty string
    cleanedCode = cleanedCode.replace(/\s+style\s*=\s*{[^}]*}/g, '');
    
    // Handle JSX expressions inside curly braces
    cleanedCode = cleanedCode.replace(/\{[^}]*\}/g, '');
    
    // Handle self-closing tags
    cleanedCode = cleanedCode.replace(/<(br|hr|img|input|meta|link|area|base|col|embed|source|track|wbr)([^>]*?)>/g, '<$1$2 />');
    
    // Ensure proper HTML structure
    if (!cleanedCode.trim().startsWith('<')) {
      cleanedCode = `<div class="container mx-auto p-4">${cleanedCode}</div>`;
    }

    // Wrap in complete HTML document
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Generated Website Preview</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            body { margin: 0; padding: 0; min-height: 100vh; }
            img { max-width: 100%; height: auto; }
          </style>
        </head>
        <body class="bg-white">
          <div id="content">${cleanedCode}</div>
        </body>
      </html>
    `;
  };

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${className}`}>
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-6xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900">Generated Website Preview</h3>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg text-sm font-medium bg-gray-200 text-gray-700 hover:bg-gray-300"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64 text-red-500">
              <p>{error}</p>
            </div>
          ) : (
            <iframe
              srcDoc={htmlContent}
              title="Generated Website Preview"
              className="w-full h-[70vh] border-0"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SanitizedWebsiteDisplay;
'use client';

import React, { useState, useEffect } from 'react';

interface AntiGravityWebsiteProps {
  content: string;
  onClose: () => void;
  onRegenerate: (content: string) => void;
}

const AntiGravityWebsite: React.FC<AntiGravityWebsiteProps> = ({ content, onClose, onRegenerate }) => {
  const [websiteCode, setWebsiteCode] = useState<{ page: string; css: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'page' | 'css'>('preview');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Generate website code based on content
  useEffect(() => {
    if (content) {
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
        throw new Error('Failed to generate website');
      }

      const data = await response.json();
      setWebsiteCode(data.pageCode);
    } catch (err) {
      console.error('Error generating website:', err);
      setError('Failed to generate website. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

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

    // Sanitize the page code to prevent XSS and syntax errors
    const sanitizedPage = websiteCode.page
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Generated Preview</title>
          <style>${(websiteCode.css || '').replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')}</style>
          <style>
            body { margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
          </style>
        </head>
        <body>
          <div id="root">${sanitizedPage.replace('export default function GeneratedPage()', 'function GeneratedPage()').replace('</div>\n  );\n}', '</div>')}</div>
          <script>
            // Render the component if using a framework
            try {
              if (typeof ReactDOM !== 'undefined' && typeof React !== 'undefined') {
                const rootElement = document.getElementById('root');
                ${sanitizedPage.includes('function GeneratedPage') ?
                  sanitizedPage.replace('function GeneratedPage()', 'var GeneratedPage = function()') :
                  'var GeneratedPage = function() { return React.createElement("div", {}, "Component could not be rendered"); };'
                }
                const App = GeneratedPage;
                ReactDOM.render(React.createElement(App), rootElement);
              }
            } catch (e) {
              console.error('Error rendering component:', e);
              document.body.innerHTML = '<div style="padding: 20px; color: red;">Error rendering component: ' + e.message + '</div>';
            }
          </script>
        </body>
      </html>
    `;
  };

  if (loading) {
    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl p-8">
          <div className="text-center">
            <div className="inline-block animate-pulse">
              <div className="w-16 h-16 bg-linear-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Creating your anti-gravity experience</h3>
            <p className="text-gray-600">Building your custom website with anti-gravity technology...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl p-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-gray-800">Anti-Gravity Website Generator</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              &times;
            </button>
          </div>
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className="px-4 py-2 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50"
            >
              {isRegenerating ? 'Regenerating...' : 'Try Again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-linear-to-br from-gray-900 via-gray-800 to-black bg-opacity-95 flex items-center justify-center z-50 p-4"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-6xl max-h-[90vh] overflow-hidden"
        onMouseDown={handleMouseDown}
      >
        <div className="p-4 border-b border-gray-200 bg-linear-to-r from-gray-50 to-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Anti-Gravity Website Experience</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'preview'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveTab('page')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'page' || activeTab === 'code'
                    ? 'bg-blue-100 text-blue-700'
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
                onClick={onClose}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
          {activeTab === 'preview' ? (
            <div className="border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-linear-to-br from-blue-50 to-indigo-50">
              {websiteCode ? (
                <iframe 
                  srcDoc={generatePreviewHTML()} 
                  title="Anti-Gravity Website Preview"
                  className="w-full h-[60vh] border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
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
                    activeTab === 'page' 
                      ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500' 
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  onClick={() => setActiveTab('page' as any)}
                >
                  Page Component
                </button>
                <button
                  className={`px-3 py-2 text-xs font-medium ${
                    activeTab === 'css' 
                      ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500' 
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  onClick={() => setActiveTab('css' as any)}
                >
                  Styles
                </button>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 text-xs overflow-auto max-h-96 font-mono">
                <pre>
                  <code>
                    {activeTab === 'page' ? websiteCode?.page : websiteCode?.css}
                  </code>
                </pre>
              </div>
            </div>
          )}

          {content && activeTab === 'preview' && (
            <div className="mt-4 p-3 bg-linear-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
              <h4 className="font-semibold text-gray-700 text-sm mb-2">Content Summary:</h4>
              <p className="text-gray-600 wrap-break-words text-xs max-h-20 overflow-y-auto">
                {content.substring(0, 200)}{content.length > 200 ? '...' : ''}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AntiGravityWebsite;
'use client';

import React, { useState, useEffect } from 'react';

interface InstantWebsiteDisplayProps {
  content: string;
  onClose: () => void;
  className?: string;
}

const InstantWebsiteDisplay: React.FC<InstantWebsiteDisplayProps> = ({ content, onClose, className = "" }) => {
  const [websiteCode, setWebsiteCode] = useState<{ page: string; css: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'page' | 'css'>('preview');

  // Animation steps for the "Lovable" feel
  const [currentStep, setCurrentStep] = useState(0);
  const steps = [
    { icon: '🧠', text: 'Analyzing your Vibe & Requirements...' },
    { icon: '📐', text: 'Architecting Component Structure...' },
    { icon: '🎨', text: 'Designing Tailwind Design System...' },
    { icon: '🔨', text: 'Writing React Logic & Hooks...' },
    { icon: '💅', text: 'Polishing UI & Interactions...' },
    { icon: '🚀', text: 'Finalizing Deployment...' }
  ];

  // Generate website code using the API call
  useEffect(() => {
    if (content) {
      generateWebsiteFromAPI();
    }
  }, [content]);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 500); // Change step every 500ms
      return () => clearInterval(interval);
    } else {
      setCurrentStep(0);
    }
  }, [loading]);

  const generateWebsiteFromAPI = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('Calling Real Antigravity Agent API:', content);

      const response = await fetch('/api/generate-website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: content,
          options: { fileName: 'generated-page' }
        }),
      });

      if (!response.ok) {
        // Try to parse JSON or text body for a helpful error message
        let body: any = null;
        try {
          body = await response.json();
        } catch (e) {
          try { body = await response.text(); } catch (ee) { body = null; }
        }
        const reason = (body && (body.error || body.message)) || body || `HTTP ${response.status}`;
        console.error('Generate API Error:', reason, 'status:', response.status, 'body:', body);
        throw new Error(`Failed to generate website: ${reason}`);
      }

      const data = await response.json();

      if (data.pageCode) {
        setWebsiteCode(data.pageCode);
      } else {
        throw new Error('Invalid response format from Agent');
      }

    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Error generating website:', message, err);
      setError(`Failed to generate website: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  // Create a preview of the generated page
  const generatePreviewHTML = () => {
    if (!websiteCode?.page) return '';

    // Clean and prepare the code for browser execution
    let code = websiteCode.page;

    // Remove import statements that aren't needed in browser
    code = code.replace(/import\s+React.*?\s+from\s+['"]react['"];?/g, '');
    code = code.replace(/import\s+{[^}]*}\s+from\s+['"]react['"];?/g, '');
    code = code.replace(/import\s+.*?\s+from\s+['"][^'"]*['"];?/g, '');

    // Remove export statements and make the component a standalone function
    code = code.replace(/export\s+default\s+function\s+([A-Za-z0-9_]+)/g, 'function $1');
    code = code.replace(/export\s+default\s+([A-Za-z0-9_]+)/g, '');
    code = code.replace(/export\s+{[^}]*};?/g, '');

    // Handle arrow functions that might be exported
    code = code.replace(/export\s+default\s+const\s+([A-Za-z0-9_]+)\s*=\s*(\(.*\)\s*=>|=>)/g, 'const $1 = ');

    // Extract component name - look for function declarations
    const functionMatch = code.match(/function\s+([A-Za-z0-9_]+)/);
    const arrowFunctionMatch = code.match(/const\s+([A-Za-z0-9_]+)\s*=/);

    let componentName = 'GeneratedPage';
    if (functionMatch) {
      componentName = functionMatch[1];
    } else if (arrowFunctionMatch) {
      componentName = arrowFunctionMatch[1];
    }

    // Replace problematic placeholder images with working placeholders
    // This handles dynamic Unsplash URLs and other problematic image sources
    if (content) {
      // Replace Unsplash random image URLs with reliable alternatives
      code = code.replace(/https:\/\/source\.unsplash\.com\/random\/[0-9x]+[a-zA-Z,.-]*/g, 'https://picsum.photos/600/400');

      // Replace Unsplash photo URLs with reliable alternatives
      code = code.replace(/https:\/\/images\.unsplash\.com\/photo[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]/gi, 'https://picsum.photos/600/400');

      // Replace other common placeholder image services with reliable alternatives
      code = code.replace(/https?:\/\/(picsum\.photos|placehold\.it|lorempixel\.com|dummyimage\.com|placeholder\.com|placeimg\.com)\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]/gi, 'https://picsum.photos/600/400');

      // Replace any remaining http/https image URLs that might not load in iframe
      // Only for img src attributes to avoid affecting other URLs
      code = code.replace(/(src\s*=\s*["'])(https?:\/\/[^"']+\.(jpg|jpeg|png|gif|webp|bmp))(["'])/gi, '$1https://picsum.photos/600/400?random=1$3');
    }

    // Sanitize the code to prevent syntax errors
    let sanitizedCode = code;

    // Properly escape template literals and other problematic characters
    sanitizedCode = sanitizedCode
      .replace(/\\/g, '\\\\')  // Escape backslashes first
      .replace(/`/g, '\\`')    // Escape backticks for template literals
      .replace(/\$\{/g, '\\${') // Escape template literal expressions
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t');

    // Ensure React hooks are available
    const fullCode = `
      try {
        const { useState, useEffect, useRef, useCallback, useMemo } = React;

        ${sanitizedCode}

        // Render the main component
        const element = React.createElement(${componentName});
        const rootElement = document.getElementById('root');
        if (rootElement) {
          if (typeof ReactDOM.createRoot !== 'undefined') {
            ReactDOM.createRoot(rootElement).render(element);
          } else {
            ReactDOM.render(element, rootElement);
          }
        } else {
          console.error('Root element not found');
        }
      } catch (error) {
        console.error('Error in generated code:', error);
        document.body.innerHTML = '<div style="padding: 20px; color: red;"><h3>Error rendering component:</h3><p>' + error.message + '</p></div>';
      }
    `;

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <title>AI Generated Preview</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
             /* Custom scrollbar for webkit */
             ::-webkit-scrollbar { width: 6px; }
             ::-webkit-scrollbar-track { background: transparent; }
             ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
             ${(websiteCode.css || '')
               .replace(/</g, '\\u003c')
               .replace(/>/g, '\\u003e')
               .replace(/&/g, '\\u0026')}

             /* Ensure body takes full height */
             body { margin: 0; padding: 0; min-height: 100vh; }
          </style>
          <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        </head>
        <body class="bg-white">
          <div id="root" style="height: 100%;"></div>
          <script type="text/babel">
            ${fullCode}
          </script>
        </body>
      </html>
    `;
  };

  if (loading) {
    return (
      <div className="flex flex-col h-full w-full font-sans bg-white">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">AI-Powered Website Generator</h3>
            <div className="flex space-x-2">
              <button
                onClick={onClose}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4 bg-gray-50">
          <div className="bg-gray-900 rounded-3xl shadow-2xl border border-gray-800 w-full max-w-lg overflow-hidden relative">
            {/* Decorative gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>

            <div className="p-10 flex flex-col items-center text-center">
              {/* Logo Animation */}
              <div className="w-20 h-20 mb-8 relative">
                <div className="absolute inset-0 bg-blue-500 rounded-xl rotate-6 opacity-20 animate-spin-slow"></div>
                <div className="absolute inset-0 bg-indigo-500 rounded-xl -rotate-6 opacity-20 animate-reverse-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800 rounded-2xl border border-gray-700 shadow-xl">
                  <span className="text-3xl animate-bounce">{steps[currentStep].icon}</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                Building your Vision
              </h3>

              <div className="h-8 mb-8 flex items-center justify-center">
                <span className="text-blue-400 font-medium animate-pulse">
                  {steps[currentStep].text}
                </span>
              </div>

              {/* Steps Progress */}
              <div className="w-full space-y-3">
                {steps.map((step, idx) => (
                  <div key={idx} className={`flex items-center space-x-3 transition-opacity duration-500 ${idx > currentStep ? 'opacity-30' : 'opacity-100'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 ${idx < currentStep ? 'bg-green-500/20 border-green-500 text-green-500' :
                      idx === currentStep ? 'bg-blue-500/20 border-blue-500 text-blue-500 scale-110' :
                        'bg-gray-800 border-gray-700 text-gray-600'
                      }`}>
                      {idx < currentStep ? '✓' : idx + 1}
                    </div>
                    <span className={`text-sm ${idx === currentStep ? 'text-white font-medium' : 'text-gray-500'}`}>
                      {step.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Terminal-like output */}
              <div className="mt-8 w-full bg-black/50 rounded-lg p-3 text-left">
                <div className="font-mono text-xs text-green-400">
                  <span className="text-gray-500">$</span> antigravity generate --vibe="{content.substring(0, 15)}..."
                  <br />
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>

            {/* Progress bar bottom */}
            <div className="h-1 w-full bg-gray-800">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full w-full p-4 bg-gray-50">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl p-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-gray-800">AI Website Generator</h3>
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
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
      <div className="bg-white w-full h-full flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">AI-Powered Website Generator</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${activeTab === 'preview'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveTab('page')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${activeTab === 'page' || activeTab === 'code'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                Code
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

        <div className="flex-1 overflow-auto">
          {activeTab === 'preview' ? (
            <div className="h-full flex flex-col">
              {websiteCode ? (
                <iframe
                  srcDoc={generatePreviewHTML()}
                  title="AI-Generated Website Preview"
                  className="flex-1 w-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
                  No content to preview
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col border border-gray-200 rounded-lg overflow-hidden">
              <div className="flex border-b border-gray-200 bg-gray-100">
                <button
                  className={`px-3 py-2 text-xs font-medium ${activeTab === 'page'
                    ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  onClick={() => setActiveTab('page' as any)}
                >
                  Page Component
                </button>
                <button
                  className={`px-3 py-2 text-xs font-medium ${activeTab === 'css'
                    ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  onClick={() => setActiveTab('css' as any)}
                >
                  Styles
                </button>
              </div>
              <div className="flex-1 bg-gray-900 text-green-400 p-4 text-xs overflow-auto font-mono">
                <pre>
                  <code>
                    {activeTab === 'page' ? websiteCode?.page : websiteCode?.css}
                  </code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstantWebsiteDisplay;
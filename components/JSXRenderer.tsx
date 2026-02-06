'use client';

import React, { useState, useEffect } from 'react';

interface JSXRendererProps {
  jsxString: string;
  className?: string;
}

const JSXRenderer: React.FC<JSXRendererProps> = ({ jsxString, className = "" }) => {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Clean the JSX string
      let cleanedJSX = jsxString;

      // Remove import statements
      cleanedJSX = cleanedJSX.replace(/import\s+.*?from\s+['"][^'"]*['"];?/g, '');
      
      // Remove export statements
      cleanedJSX = cleanedJSX.replace(/export\s+default\s+/g, '');
      
      // Extract the component function name
      const componentNameMatch = cleanedJSX.match(/function\s+(\w+)/);
      const arrowComponentMatch = cleanedJSX.match(/const\s+(\w+)\s*=/);
      
      let componentName = 'GeneratedComponent';
      if (componentNameMatch) {
        componentName = componentNameMatch[1];
      } else if (arrowComponentMatch) {
        componentName = arrowComponentMatch[1];
      }

      // Clean up the function declaration to extract just the return part
      let componentBody = cleanedJSX;
      
      // Handle different function formats
      if (cleanedJSX.includes('function ')) {
        const funcMatch = cleanedJSX.match(/function\s+\w+\s*\([^)]*\)\s*{([\s\S]*)}/);
        if (funcMatch) {
          componentBody = funcMatch[1];
        }
      } else if (cleanedJSX.includes('const ') && cleanedJSX.includes('=>')) {
        const arrowFuncMatch = cleanedJSX.match(/=>\s*{([\s\S]*)}/);
        if (arrowFuncMatch) {
          componentBody = arrowFuncMatch[1];
        }
      }

      // Find the return statement and extract JSX
      const returnMatch = componentBody.match(/return\s*\(?([\s\S]*)\)?;?\s*$/);
      let jsxContent = returnMatch ? returnMatch[1].trim() : componentBody.trim();

      // Clean up JSX content
      jsxContent = jsxContent.replace(/^\(\s*([\s\S]*)\s*\);?$/, '$1'); // Remove outer parentheses
      jsxContent = jsxContent.replace(/\s*;\s*$/, ''); // Remove trailing semicolon

      // Create a dynamic component
      const dynamicComponent = new Function('React', `
        return function ${componentName}() {
          return (${jsxContent});
        }
      `)(React);

      setComponent(() => dynamicComponent);
      setError(null);
    } catch (err) {
      console.error('Error creating component:', err);
      setError('Failed to create component from JSX');
    }
  }, [jsxString]);

  if (error) {
    return (
      <div className={`${className} text-red-500 p-4`}>
        <p>Error: {error}</p>
        <details className="mt-2">
          <summary className="cursor-pointer text-sm">Show JSX</summary>
          <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto">{jsxString}</pre>
        </details>
      </div>
    );
  }

  if (Component) {
    return (
      <div className={className}>
        <Component />
      </div>
    );
  }

  return (
    <div className={`${className} flex items-center justify-center p-4`}>
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
    </div>
  );
};

export default JSXRenderer;
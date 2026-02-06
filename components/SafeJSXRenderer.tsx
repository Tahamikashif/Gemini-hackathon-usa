'use client';

import React, { useState, useEffect } from 'react';

interface SafeJSXRendererProps {
  jsxString: string;
  className?: string;
}

const SafeJSXRenderer: React.FC<SafeJSXRendererProps> = ({ jsxString, className = "" }) => {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Process the JSX string to convert to safe HTML
      const processedHtml = processJSXToSafeHTML(jsxString);
      setHtmlContent(processedHtml);
      setError(null);
    } catch (err) {
      console.error('Error processing JSX:', err);
      setError('Failed to render component: ' + (err as Error).message);
    }
  }, [jsxString]);

  const processJSXToSafeHTML = (jsx: string): string => {
    try {
      // Clean the JSX string
      let cleanedJSX = jsx;

      // Remove React-specific syntax and clean up
      cleanedJSX = cleanedJSX.replace(/import\s+.*?from\s+['"][^'"]*['"];?/g, '');
      cleanedJSX = cleanedJSX.replace(/export\s+default\s+/g, '');
      
      // Remove function/class declarations but preserve the JSX
      cleanedJSX = cleanedJSX.replace(/function\s+\w+\s*\([^)]*\)\s*{[\s\S]*?return\s*\(?/g, '');
      cleanedJSX = cleanedJSX.replace(/const\s+\w+\s*=\s*\(\s*\)\s*=>\s*{[\s\S]*?return\s*\(?/g, '');
      cleanedJSX = cleanedJSX.replace(/\)\s*};?\s*$/, '');
      cleanedJSX = cleanedJSX.replace(/\}\s*;?\s*$/, '');
      
      // Handle JSX-specific attributes to HTML
      cleanedJSX = cleanedJSX.replace(/className=/g, 'class=');
      cleanedJSX = cleanedJSX.replace(/htmlFor=/g, 'for=');
      cleanedJSX = cleanedJSX.replace(/contentEditable=/g, 'contenteditable=');
      cleanedJSX = cleanedJSX.replace(/tabIndex=/g, 'tabindex=');
      cleanedJSX = cleanedJSX.replace(/colSpan=/g, 'colspan=');
      cleanedJSX = cleanedJSX.replace(/rowSpan=/g, 'rowspan=');
      cleanedJSX = cleanedJSX.replace(/spellCheck=/g, 'spellcheck=');
      cleanedJSX = cleanedJSX.replace(/srcSet=/g, 'srcset=');
      cleanedJSX = cleanedJSX.replace(/itemID=/g, 'itemid=');
      cleanedJSX = cleanedJSX.replace(/itemRef=/g, 'itemref=');
      cleanedJSX = cleanedJSX.replace(/itemProp=/g, 'itemprop=');
      cleanedJSX = cleanedJSX.replace(/itemScope=/g, 'itemscope=');
      cleanedJSX = cleanedJSX.replace(/itemType=/g, 'itemtype=');

      // Remove event handlers (on* attributes)
      cleanedJSX = cleanedJSX.replace(/\s+on[A-Za-z]+\s*=\s*{[^}]*}/g, '');

      // Remove style objects
      cleanedJSX = cleanedJSX.replace(/\s+style\s*=\s*{[^}]*}/g, '');

      // Handle self-closing tags
      cleanedJSX = cleanedJSX.replace(/<(br|hr|img|input|meta|link|area|base|col|embed|source|track|wbr)([^>]*?)>/g, '<$1$2 />');

      // Handle JSX expressions (curly braces) - this is the key part
      // Replace expressions with safe values based on context
      cleanedJSX = cleanedJSX.replace(/\{[^}]*\}/g, (match) => {
        // If it's a variable or expression, replace with a safe placeholder
        return ''; // Just remove the expression for now to avoid syntax errors
      });

      // Clean up any malformed syntax
      cleanedJSX = cleanedJSX.replace(/class=`} > \)\)}\s*/g, '');
      cleanedJSX = cleanedJSX.replace(/\}\s*class=`} > \)\)}\s*/g, '');
      cleanedJSX = cleanedJSX.replace(/\}\s*class="[^"]*"\s*>/g, match => match.replace(/class=`} >/, 'class="">'));
      cleanedJSX = cleanedJSX.replace(/\)\)}\s*/g, '');
      cleanedJSX = cleanedJSX.replace(/\{\s*\w+\s*\}\s*\)\)}\s*/g, '');

      // Ensure proper HTML structure
      if (!cleanedJSX.trim().startsWith('<')) {
        cleanedJSX = `<div class="container mx-auto p-4">${cleanedJSX}</div>`;
      }

      return cleanedJSX;
    } catch (error) {
      console.error('Error in processJSXToSafeHTML:', error);
      return `<div class="text-red-500 p-4">Error processing component: ${(error as Error).message}</div>`;
    }
  };

  return (
    <div className={className}>
      {error ? (
        <div className="text-red-500 p-4">
          <p>Error: {error}</p>
        </div>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      )}
    </div>
  );
};

export default SafeJSXRenderer;
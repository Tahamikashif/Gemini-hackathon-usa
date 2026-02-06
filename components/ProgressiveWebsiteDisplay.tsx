'use client';

import React, { useState, useEffect } from 'react';

interface ProgressiveWebsiteDisplayProps {
  content: string;
  onClose: () => void;
  className?: string;
}

const ProgressiveWebsiteDisplay: React.FC<ProgressiveWebsiteDisplayProps> = ({ content, onClose, className = "" }) => {
  const [fullWebsiteCode, setFullWebsiteCode] = useState<{ page: string; css: string } | null>(null);
  const [progressiveCode, setProgressiveCode] = useState<string>(''); // Code built progressively
  const [generating, setGenerating] = useState<boolean>(true); // For API call phase
  const [building, setBuilding] = useState<boolean>(false); // For progressive build phase
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'page' | 'css'>('preview');
  const [currentStep, setCurrentStep] = useState<number>(0);
  
  // Define the progressive build steps
  const buildSteps = [
    { name: 'Initial Setup', selector: '', description: 'Initializing website structure...', emoji: '🔧' },
    { name: 'Navigation Bar', selector: 'nav', description: 'Building navigation system...', emoji: '🧭' },
    { name: 'Hero Section', selector: 'hero', description: 'Creating hero section...', emoji: '🎬' },
    { name: 'Features Section', selector: 'features', description: 'Adding features section...', emoji: '⚙️' },
    { name: 'Testimonials', selector: 'testimonials', description: 'Adding testimonials...', emoji: '💬' },
    { name: 'Call to Action', selector: 'cta', description: 'Creating call to action...', emoji: '📢' },
    { name: 'Footer', selector: 'footer', description: 'Adding footer...', emoji: '🏛️' },
    { name: 'Complete Website', selector: 'complete', description: 'Finalizing complete website...', emoji: '🎉' }
  ];

  // Generate website code using the API call
  useEffect(() => {
    if (content) {
      generateWebsiteFromAPI();
    }
  }, [content]);

  // Initialize the progressive build when website code is loaded
  useEffect(() => {
    if (fullWebsiteCode && !generating && currentStep === 0 && building) {
      // Start the progression after a brief delay to show the initial state
      const timer = setTimeout(() => {
        setCurrentStep(1);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [fullWebsiteCode, generating, currentStep, building]);

  // Handle the progressive build continuation
  useEffect(() => {
    if (fullWebsiteCode && !generating && building && currentStep >= 0 && currentStep < buildSteps.length - 1) {
      // Continue the progressive build after each step
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2500); // Delay between steps - increased to make each step visible

      return () => clearTimeout(timer);
    } else if (currentStep === buildSteps.length - 1 && building) {
      // When all steps are complete, stop building mode and show the final preview
      // Set a timeout to transition to the final preview after a short delay
      const transitionTimer = setTimeout(() => {
        setBuilding(false);
      }, 1500); // Shorter delay to transition faster to final preview

      return () => clearTimeout(transitionTimer);
    }
  }, [currentStep, fullWebsiteCode, generating, building]);

  // Update the progressive code when the step changes
  useEffect(() => {
    if (fullWebsiteCode && building && currentStep >= 0) {
      // Build the progressive code based on current step
      let progressiveHtml = '';

      switch(currentStep) {
        case 0: // Initial Setup
          progressiveHtml = `<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-center"><p className="text-gray-500">Initializing website structure...</p></div></div>`;
          break;
        case 1: // Navigation Bar
          progressiveHtml = extractSection(fullWebsiteCode.page, ['nav', 'navbar', 'navigation', 'header']) ||
            `<nav className="bg-white shadow p-4"><div className="max-w-7xl mx-auto flex justify-between items-center"><div className="text-xl font-bold">Logo</div><div className="space-x-4"><a href="#" className="hover:underline">Home</a><a href="#" className="hover:underline">About</a><a href="#" className="hover:underline">Contact</a></div></nav>`;
          break;
        case 2: // Hero Section
          progressiveHtml = extractSection(fullWebsiteCode.page, ['hero', 'banner', 'jumbotron']) ||
            `<section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20"><div className="max-w-7xl mx-auto text-center"><h1 className="text-4xl font-bold mb-4">Hero Title</h1><p className="text-xl mb-8">Hero description goes here</p><button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold">Get Started</button></div></section>`;
          break;
        case 3: // Features Section
          progressiveHtml = extractSection(fullWebsiteCode.page, ['features', 'services', 'benefits']) ||
            `<section className="py-16"><div className="max-w-7xl mx-auto"><h2 className="text-3xl font-bold text-center mb-12">Features</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="text-center p-6 border rounded-lg"><h3 className="text-xl font-semibold mb-2">Feature 1</h3><p>Description of feature 1</p></div><div className="text-center p-6 border rounded-lg"><h3 className="text-xl font-semibold mb-2">Feature 2</h3><p>Description of feature 2</p></div><div className="text-center p-6 border rounded-lg"><h3 className="text-xl font-semibold mb-2">Feature 3</h3><p>Description of feature 3</p></div></div></div></section>`;
          break;
        case 4: // Testimonials
          progressiveHtml = extractSection(fullWebsiteCode.page, ['testimonials', 'reviews', 'quotes']) ||
            `<section className="bg-gray-50 py-16"><div className="max-w-7xl mx-auto"><h2 className="text-3xl font-bold text-center mb-12">What People Say</h2><div className="max-w-3xl mx-auto space-y-6"><div className="bg-white p-6 rounded-lg shadow"><p className="italic">"This is an amazing service!"</p><p className="mt-4 font-semibold">- Customer Name</p></div><div className="bg-white p-6 rounded-lg shadow"><p className="italic">"Highly recommend!"</p><p className="mt-4 font-semibold">- Another Customer</p></div></div></div></section>`;
          break;
        case 5: // Call to Action
          progressiveHtml = extractSection(fullWebsiteCode.page, ['cta', 'action', 'call-to-action']) ||
            `<section className="bg-blue-600 text-white py-16"><div className="max-w-4xl mx-auto text-center"><h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2><p className="text-xl mb-8">Join thousands of satisfied customers today</p><button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg">Sign Up Now</button></div></section>`;
          break;
        case 6: // Footer
          progressiveHtml = extractSection(fullWebsiteCode.page, ['footer']) ||
            `<footer className="bg-gray-800 text-white py-12"><div className="max-w-7xl mx-auto"><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><div><h3 className="text-lg font-semibold mb-4">Company</h3><ul className="space-y-2"><li><a href="#" className="hover:underline">About</a></li><li><a href="#" className="hover:underline">Careers</a></li><li><a href="#" className="hover:underline">Contact</a></li></ul></div><div><h3 className="text-lg font-semibold mb-4">Support</h3><ul className="space-y-2"><li><a href="#" className="hover:underline">Help Center</a></li><li><a href="#" className="hover:underline">FAQs</a></li></ul></div><div><h3 className="text-lg font-semibold mb-4">Legal</h3><ul className="space-y-2"><li><a href="#" className="hover:underline">Privacy</a></li><li><a href="#" className="hover:underline">Terms</a></li></ul></div><div><h3 className="text-lg font-semibold mb-4">Connect</h3><div className="flex space-x-4 mt-2"><div className="w-8 h-8 bg-blue-500 rounded-full"></div><div className="w-8 h-8 bg-blue-500 rounded-full"></div><div className="w-8 h-8 bg-blue-500 rounded-full"></div></div></div></div><div className="mt-12 pt-8 border-t border-gray-700 text-center">© 2026 Company Name. All rights reserved.</div></footer>`;
          break;
        case 7: // Complete Website
        default:
          progressiveHtml = fullWebsiteCode.page;
          break;
      }

      setProgressiveCode(progressiveHtml);
    }
  }, [currentStep, fullWebsiteCode, building]);

  const generateWebsiteFromAPI = async () => {
    setGenerating(true);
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
        setFullWebsiteCode(data.pageCode);
        // Start progressive building after API call completes
        setGenerating(false);
        setBuilding(true);
      } else {
        throw new Error('Invalid response format from Agent');
      }

    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Error generating website:', message, err);
      setError(`Failed to generate website: ${message}`);
      setGenerating(false);
    }
  };

  // Helper function to extract specific sections from the React code
  const extractSection = (code: string, sectionIdentifiers: string[]): string => {
    // This is a simplified extraction - in a real implementation, 
    // we would parse the React code more thoroughly
    let extractedCode = '';
    
    // Look for common patterns that indicate sections
    for (const identifier of sectionIdentifiers) {
      // Case-insensitive search for the identifier in the code
      const lowerCode = code.toLowerCase();
      const lowerIdentifier = identifier.toLowerCase();
      
      if (lowerCode.includes(lowerIdentifier)) {
        // Find the component/function that contains this identifier
        const regex = new RegExp(`(function|const)\\s+\\w+\\s*[^{]*{[\\s\\S]*?${identifier}[\\s\\S]*?return\\s*\\([^)]*\\)`, 'i');
        const match = code.match(regex);
        
        if (match) {
          extractedCode += match[0];
          break;
        }
        
        // Alternative: look for divs with the identifier in className
        const divRegex = new RegExp(`<div[^>]*className=[^>]*${identifier}[^>]*>[\\s\\S]*?<\\/div>`, 'gi');
        const divMatches = code.match(divRegex);
        
        if (divMatches && divMatches.length > 0) {
          extractedCode += divMatches[0];
          break;
        }
      }
    }
    
    // If no specific section found, return a skeleton
    if (!extractedCode && sectionIdentifiers.length > 0) {
      const sectionName = sectionIdentifiers[0];
      return `<div className="${sectionName}-placeholder p-4 bg-gray-100 border border-dashed border-gray-300">
        <p className="text-center text-gray-500">Building ${sectionName}...</p>
      </div>`;
    }
    
    return extractedCode || code.substring(0, Math.min(500, code.length)) + '...';
  };

  // Create a preview of the generated page by converting JSX to clean HTML
  const generatePreviewHTML = () => {
    if (!progressiveCode) return '';

    // Clean the JSX string
    let jsxCode = progressiveCode;

    // Remove import statements
    jsxCode = jsxCode.replace(/import\s+.*?from\s+['"][^'"]*['"];?/g, '');

    // Remove export statements
    jsxCode = jsxCode.replace(/export\s+default\s+/g, '');

    // Remove function/class declarations but keep the JSX
    jsxCode = jsxCode.replace(/function\s+\w+\s*\([^)]*\)\s*{[\s\S]*?return\s*\(?/g, '');
    jsxCode = jsxCode.replace(/const\s+\w+\s*=\s*\(\s*\)\s*=>\s*{[\s\S]*?return\s*\(?/g, '');
    jsxCode = jsxCode.replace(/\)\s*};?\s*$/, '');
    jsxCode = jsxCode.replace(/\}\s*;?\s*$/, '');

    // Find the main JSX content by looking for the return statement
    const returnPattern = /return\s*\(?([\s\S]*?)\s*\)?;?\s*[\n\r]*\}?[\n\r]*$/;
    const returnMatch = jsxCode.match(returnPattern);

    if (returnMatch) {
      jsxCode = returnMatch[1].trim();

      // Remove outer fragment tags if present
      if (jsxCode.startsWith('<>') && jsxCode.endsWith('</>')) {
        jsxCode = jsxCode.substring(2, jsxCode.length - 3);
      }
    }

    // Convert JSX-specific syntax to HTML
    jsxCode = jsxCode
      .replace(/className=/g, 'class=')  // Convert React className to HTML class
      .replace(/htmlFor=/g, 'for=')      // Convert htmlFor to for
      .replace(/contentEditable=/g, 'contenteditable=')  // Convert contentEditable
      .replace(/tabIndex=/g, 'tabindex=')  // Convert tabIndex
      .replace(/colSpan=/g, 'colspan=')    // Convert colSpan
      .replace(/rowSpan=/g, 'rowspan=')    // Convert rowSpan
      .replace(/spellCheck=/g, 'spellcheck=')  // Convert spellCheck
      .replace(/srcSet=/g, 'srcset=')      // Convert srcSet
      .replace(/itemID=/g, 'itemid=')      // Convert itemID
      .replace(/itemRef=/g, 'itemref=')    // Convert itemRef
      .replace(/itemProp=/g, 'itemprop=')  // Convert itemProp
      .replace(/itemScope=/g, 'itemscope=')  // Convert itemScope
      .replace(/itemType=/g, 'itemtype='); // Convert itemType

    // Remove event handlers (on* attributes)
    jsxCode = jsxCode.replace(/\s+on[A-Za-z]+\s*=\s*{[^}]*}/g, '');

    // Remove inline styles
    jsxCode = jsxCode.replace(/\s+style\s*=\s*{[^}]*}/g, '');

    // Handle self-closing tags properly
    jsxCode = jsxCode.replace(/<(br|hr|img|input|meta|link|area|base|col|embed|source|track|wbr)([^>]*?)>/g, '<$1$2 />');

    // Handle JSX expressions (content inside curly braces)
    // Replace expressions with meaningful content based on context
    jsxCode = jsxCode.replace(/\{([^}]*)\}/g, (match, expression) => {
      // Clean up the expression
      expression = expression.trim();

      // Handle common patterns
      if (expression.includes('.map(')) {
        // Handle array mapping - return a generic grid for products/features
        if (expression.includes('product') || expression.includes('item')) {
          return `
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer transform hover:-translate-y-2 transition-transform">
    <img src="https://picsum.photos/600/400?random=1" alt="Product" class="w-full h-48 object-cover">
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">Product Name 1</h3>
      <p class="text-gray-600 mb-4">Product description with key features and benefits.</p>
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">$49.99</span>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add to Cart</button>
      </div>
    </div>
  </div>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer transform hover:-translate-y-2 transition-transform">
    <img src="https://picsum.photos/600/400?random=2" alt="Product" class="w-full h-48 object-cover">
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">Product Name 2</h3>
      <p class="text-gray-600 mb-4">Product description with key features and benefits.</p>
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">$59.99</span>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add to Cart</button>
      </div>
    </div>
  </div>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer transform hover:-translate-y-2 transition-transform">
    <img src="https://picsum.photos/600/400?random=3" alt="Product" class="w-full h-48 object-cover">
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">Product Name 3</h3>
      <p class="text-gray-600 mb-4">Product description with key features and benefits.</p>
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">$69.99</span>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add to Cart</button>
      </div>
    </div>
  </div>
</div>
          `.trim();
        } else if (expression.includes('feature') || expression.includes('service')) {
          return `
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <div class="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">⚙️</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 1</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
  <div class="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">🔒</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 2</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
  <div class="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">⚡</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 3</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
</div>
          `.trim();
        } else {
          return '';
        }
      } else if (expression.includes('&&')) {
        // Handle conditional rendering
        if (expression.includes('nav') || expression.includes('menu')) {
          return '<nav class="flex space-x-6"><a href="#" class="hover:underline">Home</a><a href="#" class="hover:underline">Products</a><a href="#" class="hover:underline">About</a><a href="#" class="hover:underline">Contact</a></nav>';
        } else if (expression.includes('header') || expression.includes('hero')) {
          return '<div class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20"><div class="max-w-7xl mx-auto text-center"><h1 class="text-4xl font-bold mb-4">Welcome to Our Store</h1><p class="text-xl mb-8">Discover amazing products crafted for you</p><button class="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100">Shop Now</button></div></div>';
        } else {
          return '';
        }
      } else if (expression.includes('.')) {
        // Handle property access
        const propPath = expression.toLowerCase();
        if (propPath.includes('title') || propPath.includes('name')) {
          return 'Sample Title';
        } else if (propPath.includes('desc') || propPath.includes('text') || propPath.includes('content')) {
          return 'Sample description text that represents the content of this section.';
        } else if (propPath.includes('image') || propPath.includes('img') || propPath.includes('photo')) {
          return 'https://picsum.photos/600/400?random=4';
        } else if (propPath.includes('price') || propPath.includes('cost')) {
          return '$49.99';
        } else {
          return '';
        }
      } else if (expression.match(/^\d+$/)) {
        // Handle numbers
        return expression;
      } else {
        // For other expressions, return empty to avoid syntax errors
        return '';
      }
    });

    // Clean up any remaining malformed syntax - this is the key fix
    jsxCode = jsxCode.replace(/class=`} > \)\)}\s*/g, '');
    jsxCode = jsxCode.replace(/\}\s*class=`} > \)\)}\s*/g, '');
    jsxCode = jsxCode.replace(/\}\s*class="[^"]*"\s*>/g, match => match.replace(/class=`} >/, 'class="">'));
    jsxCode = jsxCode.replace(/\)\)}\s*/g, '');
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}\s*\)\)}\s*/g, '');
    jsxCode = jsxCode.replace(/\{[^}]*\}\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/\s*>\s*\{\s*\w+\s*\}\s*</g, '></');
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}/g, '');
    jsxCode = jsxCode.replace(/\{\s*\w+\.\w+\s*\}/g, '');
    jsxCode = jsxCode.replace(/\{\s*.*?\s*\}\s*[<>]/g, '>');

    // Additional cleanup for any remaining malformed expressions
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}\s*\)\s*\}\s*\)\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\}/g, '');

    // Clean up any remaining JSX artifacts
    jsxCode = jsxCode.replace(/\s*>\s*\{\s*\w+\s*\}\s*</g, '></'); // Remove empty expressions between tags
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}/g, ''); // Remove simple variable expressions
    jsxCode = jsxCode.replace(/\{\s*\w+\.\w+\s*\}/g, ''); // Remove property access expressions
    jsxCode = jsxCode.replace(/\{\s*.*?\s*\}\s*[<>]/g, '>'); // Remove complex expressions followed by tags

    // Final cleanup for any remaining malformed syntax
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)/g, '');

    // Clean up any remaining malformed expressions with proper regex
    jsxCode = jsxCode.replace(/\{[^}]*\}\s*\)\s*\}\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\}\s*\}/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\}\s*\}/g, '');

    // Clean up any remaining JSX artifacts
    jsxCode = jsxCode.replace(/\s*>\s*\{\s*\w+\s*\}\s*</g, '></'); // Remove empty expressions between tags
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}/g, ''); // Remove simple variable expressions
    jsxCode = jsxCode.replace(/\{\s*\w+\.\w+\s*\}/g, ''); // Remove property access expressions
    jsxCode = jsxCode.replace(/\{\s*.*?\s*\}\s*[<>]/g, '>'); // Remove complex expressions followed by tags

    // Handle image tags specifically to ensure they show
    jsxCode = jsxCode.replace(/<img([^>]*)>/g, (match) => {
      // Check if src attribute exists in the match
      if (!match.includes('src=')) {
        // Add a placeholder image if no src exists
        return `<img src="https://picsum.photos/600/400?random=5" alt="Product Image" class="w-full h-48 object-cover" />`;
      }

      // Process the image tag to ensure proper formatting
      let updatedMatch = match;

      // Replace any placeholder expressions in src with reliable image URLs
      updatedMatch = updatedMatch.replace(/src=(["'])\{\s*[^}]*\s*\}\1/, `src=$1https://picsum.photos/600/400?random=6$1`)
                                 .replace(/src=(["'])\s*['"]\s*/, `src=$1https://picsum.photos/600/400?random=7$1`)
                                 .replace(/source\.unsplash\.com\/random/g, 'picsum.photos/600/400?random=8')
                                 .replace(/source\.unsplash\.com\/\d+x\d+/g, 'picsum.photos/600/400?random=9')
                                 .replace(/placehold\.co\/\d+x\d+/g, 'picsum.photos/600/400?random=10')
                                 .replace(/images\.unsplash\.com\/photo/g, 'picsum.photos/600/400?random=11');

      // If src is empty or just quotes, add a default reliable image
      updatedMatch = updatedMatch.replace(/src=(["'])\s*\1/, `src=$1https://picsum.photos/600/400?random=12$1`);

      // Ensure alt text is present
      if (!updatedMatch.toLowerCase().includes('alt=')) {
        updatedMatch = updatedMatch.replace(/<img/i, '<img alt="Product Image"');
      }

      // Ensure class attribute is properly formatted (fix any malformed class attributes)
      if (!updatedMatch.includes('class=')) {
        updatedMatch = updatedMatch.replace(/<img/i, '<img class="w-full h-48 object-cover"');
      } else {
        // If class exists but doesn't have the image styling, add it
        updatedMatch = updatedMatch.replace(/class=(["'])([^"']*)\1/gi, (classMatch, quote, classes) => {
          if (!classes.includes('w-full') && !classes.includes('h-48') && !classes.includes('object-cover')) {
            // Add the image styling classes if they're not already present
            return `class=${quote}${classes} w-full h-48 object-cover${quote}`;
          }
          return classMatch;
        });
      }

      return updatedMatch;
    });

    // Final comprehensive cleanup for any remaining malformed syntax
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');

    // Clean up any remaining malformed expressions
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\}\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');

    // Final cleanup for any remaining malformed syntax
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\}\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\)\s*\}\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\}\s*\)\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\}\s*\)\s*\}\s*\}/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\}\s*\)\s*\}\s*\}\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\)\s*\}\s*\}/g, '');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\}/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\}\s*\}/g, '');

    // Additional comprehensive cleanup for any remaining malformed expressions
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');

    // More comprehensive cleanup for any remaining malformed syntax
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');
    jsxCode = jsxCode.replace(/class=`} > \)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, 'class="">');

    // Clean up any remaining artifacts with more specific patterns
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/\{\s*\w+\.\w+\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)\s*\)/g, '');
    jsxCode = jsxCode.replace(/\}\s*\)\s*\}\s*\}\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)\s*\}\s*\)\s*\)\s*\)\s*\)/g, '');

    // Final cleanup pass to ensure clean HTML
    jsxCode = jsxCode.replace(/>\s*\{\s*\w+\s*\}\s*</g, '></'); // Remove empty expressions between tags
    jsxCode = jsxCode.replace(/\{\s*\w+\s*\}/g, ''); // Remove simple variable expressions
    jsxCode = jsxCode.replace(/\{\s*\w+\.\w+\s*\}/g, ''); // Remove property access expressions
    jsxCode = jsxCode.replace(/\{\s*.*?\s*\}\s*[<>]/g, '>'); // Remove complex expressions followed by tags
    jsxCode = jsxCode.replace(/\{\s*.*?\s*\}/g, ''); // Remove any remaining expressions

    // Ensure proper HTML structure by wrapping in a container if needed
    if (!jsxCode.trim().startsWith('<') && !jsxCode.trim().endsWith('>')) {
      jsxCode = `<div class="container mx-auto p-4">${jsxCode}</div>`;
    }

    // Create a clean HTML page
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Generated Website Preview</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
             /* Custom scrollbar for webkit */
             ::-webkit-scrollbar { width: 6px; }
             ::-webkit-scrollbar-track { background: transparent; }
             ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
             ${fullWebsiteCode?.css || ''}

             /* Ensure body takes full height */
             body { margin: 0; padding: 0; min-height: 100vh; }

             /* Placeholder image styling */
             img[alt="Image placeholder"], img[src*="placehold.co"] {
               background: #f3f4f6;
               border: 1px solid #d1d5db;
               display: flex;
               align-items: center;
               justify-content: center;
               color: #6b7280;
               font-size: 12px;
             }
          </style>
        </head>
        <body class="bg-white">
          <div id="root" class="min-h-screen">${jsxCode}</div>
        </body>
      </html>
    `;
  };

  if (generating) {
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
                  <span className="text-3xl animate-bounce">🧠</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                Analyzing Request
              </h3>

              <div className="h-8 mb-8 flex items-center justify-center">
                <span className="text-blue-400 font-medium animate-pulse">
                  Understanding your requirements...
                </span>
              </div>

              {/* Steps Progress */}
              <div className="w-full space-y-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 bg-blue-500/20 border-blue-500 text-blue-500 scale-110`}>
                    1
                  </div>
                  <span className="text-white font-medium">
                    Analyzing your requirements
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 bg-gray-800 border-gray-700 text-gray-600`}>
                    2
                  </div>
                  <span className="text-gray-500">
                    Generating website structure
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 bg-gray-800 border-gray-700 text-gray-600`}>
                    3
                  </div>
                  <span className="text-gray-500">
                    Creating components
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 bg-gray-800 border-gray-700 text-gray-600`}>
                    4
                  </div>
                  <span className="text-gray-500">
                    Finalizing design
                  </span>
                </div>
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
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                style={{ width: '30%' }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show progressive building if in building state and not yet complete
  if (building && currentStep < buildSteps.length - 1) {
    return (
      <div className="flex flex-col h-full w-full font-sans bg-white">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Progressive Website Builder</h3>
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
                  <span className="text-3xl animate-bounce">{buildSteps[currentStep]?.emoji || '🏗️'}</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                Building Component
              </h3>

              <div className="h-8 mb-8 flex items-center justify-center">
                <span className="text-blue-400 font-medium animate-pulse">
                  {buildSteps[currentStep]?.description}
                </span>
              </div>

              {/* Steps Progress */}
              <div className="w-full space-y-3">
                {buildSteps.map((step, idx) => (
                  <div key={idx} className={`flex items-center space-x-3 transition-opacity duration-500 ${idx > currentStep ? 'opacity-30' : 'opacity-100'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 ${idx < currentStep ? 'bg-green-500/20 border-green-500 text-green-500' :
                      idx === currentStep ? 'bg-blue-500/20 border-blue-500 text-blue-500 scale-110' :
                        'bg-gray-800 border-gray-700 text-gray-600'
                      }`}>
                      {idx < currentStep ? '✓' : idx + 1}
                    </div>
                    <span className={`text-sm ${idx === currentStep ? 'text-white font-medium' : 'text-gray-500'}`}>
                      {step.description}
                    </span>
                  </div>
                ))}
              </div>

              {/* Terminal-like output */}
              <div className="mt-8 w-full bg-black/50 rounded-lg p-3 text-left">
                <div className="font-mono text-xs text-green-400">
                  <span className="text-gray-500">$</span> building component "{buildSteps[currentStep]?.name}"
                  <br />
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>

            {/* Progress bar bottom */}
            <div className="h-1 w-full bg-gray-800">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentStep + 1) / buildSteps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // When building is complete, ensure we show the final preview
  if (!building && !generating && currentStep === buildSteps.length - 1 && progressiveCode && !error) {
    // This condition means we're ready to show the final preview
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
            <h3 className="text-xl font-bold text-gray-900">Progressive Website Builder</h3>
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
              <div className="p-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-center text-xs font-semibold text-gray-700 border-b">
                {building
                  ? `Building Step ${currentStep + 1}/${buildSteps.length}: ${buildSteps[currentStep]?.name}`
                  : `Final Preview: ${buildSteps[buildSteps.length - 1]?.name}`}
              </div>
              {progressiveCode ? (
                <iframe
                  srcDoc={generatePreviewHTML()}
                  title="Progressive Website Preview"
                  className="flex-1 w-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads allow-top-navigation-by-user-activation allow-modals allow-pointer-lock allow-same-origin"
                  onError={(e) => {
                    console.error('Iframe error:', e);
                    // Update the parent container to show error message
                    const iframe = e.target as HTMLIFrameElement;
                    if (iframe.parentElement) {
                      iframe.parentElement.innerHTML = '<div class="flex-1 flex items-center justify-center p-8 text-center"><div class="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md"><h3 class="text-lg font-bold text-red-800 mb-2">Error Loading Website</h3><p class="text-red-600">There was an issue rendering the generated website. The code may contain syntax errors.</p></div></div>';
                    }
                  }}
                  onLoad={(e) => {
                    console.log('Iframe loaded successfully');
                    const iframe = e.target as HTMLIFrameElement;
                    if (iframe.contentDocument && iframe.contentDocument.body && iframe.contentDocument.body.innerHTML.includes('Error')) {
                      console.warn('Iframe loaded but contains error content');
                    }
                  }}
                />
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
                  {building ? 'Building website step by step...' : 'Website generation complete!'}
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
                    {activeTab === 'page' ? progressiveCode : fullWebsiteCode?.css}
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

export default ProgressiveWebsiteDisplay;
'use client';

import React, { useState, useEffect } from 'react';

interface FixedWebsiteDisplayProps {
  content: string;
  onClose: () => void;
  className?: string;
}

const FixedWebsiteDisplay: React.FC<FixedWebsiteDisplayProps> = ({ content, onClose, className = "" }) => {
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
    if (!reactCode) return '';

    // Clean the React code
    let cleanedCode = reactCode;

    // Remove React-specific syntax
    cleanedCode = cleanedCode
      .replace(/import\s+.*?from\s+['"][^'"]*['"];?/g, '') // Remove imports
      .replace(/export\s+.*?;/g, '') // Remove exports
      .replace(/function\s+\w+\s*\([^)]*\)\s*{[\s\S]*?return\s*\(?/g, '') // Remove function up to return
      .replace(/const\s+\w+\s*=\s*\(.*?\)\s*=>\s*{[\s\S]*?return\s*\(?/g, '') // Remove arrow function up to return
      .replace(/\);?\s*}\s*$/, '') // Remove closing at the end
      .replace(/\}\s*;?\s*$/, ''); // Remove any remaining closing brackets

    // Find the main JSX content
    const returnPattern = /return\s*\(?([\s\S]*?)\s*\)?;?\s*[\n\r]*\}?[\n\r]*$/;
    const returnMatch = cleanedCode.match(returnPattern);

    if (returnMatch) {
      cleanedCode = returnMatch[1].trim();

      // Remove outer fragment tags if present
      if (cleanedCode.startsWith('<>') && cleanedCode.endsWith('</>')) {
        cleanedCode = cleanedCode.substring(2, cleanedCode.length - 3);
      }
    }

    // Convert JSX-specific syntax to HTML
    cleanedCode = cleanedCode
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
      .replace(/itemType=/g, 'itemtype=')  // Convert itemType
      .replace(/acceptCharset=/g, 'accept-charset=')  // Convert acceptCharset
      .replace(/accessKey=/g, 'accesskey=')  // Convert accessKey
      .replace(/allowFullScreen=/g, 'allowfullscreen=')  // Convert allowFullScreen
      .replace(/autoCapitalize=/g, 'autocapitalize=')  // Convert autoCapitalize
      .replace(/autoComplete=/g, 'autocomplete=')  // Convert autoComplete
      .replace(/autoFocus=/g, 'autofocus=')  // Convert autoFocus
      .replace(/autoPlay=/g, 'autoplay=')  // Convert autoPlay
      .replace(/charSet=/g, 'charset=')  // Convert charSet
      .replace(/className=/g, 'class=')  // Convert className again to be sure
      .replace(/contentEditable=/g, 'contenteditable=')  // Convert contentEditable again
      .replace(/contextMenu=/g, 'contextmenu=')  // Convert contextMenu
      .replace(/dateTime=/g, 'datetime=')  // Convert dateTime
      .replace(/encType=/g, 'enctype=')  // Convert encType
      .replace(/formAction=/g, 'formaction=')  // Convert formAction
      .replace(/formEncType=/g, 'formenctype=')  // Convert formEncType
      .replace(/formMethod=/g, 'formmethod=')  // Convert formMethod
      .replace(/formNoValidate=/g, 'formnovalidate=')  // Convert formNoValidate
      .replace(/formTarget=/g, 'formtarget=')  // Convert formTarget
      .replace(/frameBorder=/g, 'frameborder=')  // Convert frameBorder
      .replace(/marginHeight=/g, 'marginheight=')  // Convert marginHeight
      .replace(/marginWidth=/g, 'marginwidth=')  // Convert marginWidth
      .replace(/maxLength=/g, 'maxlength=')  // Convert maxLength
      .replace(/mediaGroup=/g, 'mediagroup=')  // Convert mediaGroup
      .replace(/minLength=/g, 'minlength=')  // Convert minLength
      .replace(/noValidate=/g, 'novalidate=')  // Convert noValidate
      .replace(/onAbort=/g, 'onabort=')  // Convert onAbort
      .replace(/onAnimationEnd=/g, 'onanimationend=')  // Convert onAnimationEnd
      .replace(/onAnimationIteration=/g, 'onanimationiteration=')  // Convert onAnimationIteration
      .replace(/onAnimationStart=/g, 'onanimationstart=')  // Convert onAnimationStart
      .replace(/onAuxClick=/g, 'onauxclick=')  // Convert onAuxClick
      .replace(/onBeforeInput=/g, 'onbeforeinput=')  // Convert onBeforeInput
      .replace(/onBlur=/g, 'onblur=')  // Convert onBlur
      .replace(/onCanPlay=/g, 'oncanplay=')  // Convert onCanPlay
      .replace(/onCanPlayThrough=/g, 'oncanplaythrough=')  // Convert onCanPlayThrough
      .replace(/onChange=/g, 'onchange=')  // Convert onChange
      .replace(/onClick=/g, 'onclick=')  // Convert onClick
      .replace(/onCompositionEnd=/g, 'oncompositionend=')  // Convert onCompositionEnd
      .replace(/onCompositionStart=/g, 'oncompositionstart=')  // Convert onCompositionStart
      .replace(/onCompositionUpdate=/g, 'oncompositionupdate=')  // Convert onCompositionUpdate
      .replace(/onContextMenu=/g, 'oncontextmenu=')  // Convert onContextMenu
      .replace(/onCopy=/g, 'oncopy=')  // Convert onCopy
      .replace(/onCut=/g, 'oncut=')  // Convert onCut
      .replace(/onDoubleClick=/g, 'ondblclick=')  // Convert onDoubleClick
      .replace(/onDrag=/g, 'ondrag=')  // Convert onDrag
      .replace(/onDragEnd=/g, 'ondragend=')  // Convert onDragEnd
      .replace(/onDragEnter=/g, 'ondragenter=')  // Convert onDragEnter
      .replace(/onDragExit=/g, 'ondragexit=')  // Convert onDragExit
      .replace(/onDragLeave=/g, 'ondragleave=')  // Convert onDragLeave
      .replace(/onDragOver=/g, 'ondragover=')  // Convert onDragOver
      .replace(/onDragStart=/g, 'ondragstart=')  // Convert onDragStart
      .replace(/onDrop=/g, 'ondrop=')  // Convert onDrop
      .replace(/onDurationChange=/g, 'ondurationchange=')  // Convert onDurationChange
      .replace(/onEmptied=/g, 'onemptied=')  // Convert onEmptied
      .replace(/onEncrypted=/g, 'onencrypted=')  // Convert onEncrypted
      .replace(/onEnded=/g, 'onended=')  // Convert onEnded
      .replace(/onError=/g, 'onerror=')  // Convert onError
      .replace(/onFocus=/g, 'onfocus=')  // Convert onFocus
      .replace(/onInput=/g, 'oninput=')  // Convert onInput
      .replace(/onInvalid=/g, 'oninvalid=')  // Convert onInvalid
      .replace(/onKeyDown=/g, 'onkeydown=')  // Convert onKeyDown
      .replace(/onKeyPress=/g, 'onkeypress=')  // Convert onKeyPress
      .replace(/onKeyUp=/g, 'onkeyup=')  // Convert onKeyUp
      .replace(/onLoad=/g, 'onload=')  // Convert onLoad
      .replace(/onLoadedData=/g, 'onloadeddata=')  // Convert onLoadedData
      .replace(/onLoadedMetadata=/g, 'onloadedmetadata=')  // Convert onLoadedMetadata
      .replace(/onLoadStart=/g, 'onloadstart=')  // Convert onLoadStart
      .replace(/onMouseDown=/g, 'onmousedown=')  // Convert onMouseDown
      .replace(/onMouseEnter=/g, 'onmouseenter=')  // Convert onMouseEnter
      .replace(/onMouseLeave=/g, 'onmouseleave=')  // Convert onMouseLeave
      .replace(/onMouseMove=/g, 'onmousemove=')  // Convert onMouseMove
      .replace(/onMouseOut=/g, 'onmouseout=')  // Convert onMouseOut
      .replace(/onMouseOver=/g, 'onmouseover=')  // Convert onMouseOver
      .replace(/onMouseUp=/g, 'onmouseup=')  // Convert onMouseUp
      .replace(/onPaste=/g, 'onpaste=')  // Convert onPaste
      .replace(/onPause=/g, 'onpause=')  // Convert onPause
      .replace(/onPlay=/g, 'onplay=')  // Convert onPlay
      .replace(/onPlaying=/g, 'onplaying=')  // Convert onPlaying
      .replace(/onProgress=/g, 'onprogress=')  // Convert onProgress
      .replace(/onRateChange=/g, 'onratechange=')  // Convert onRateChange
      .replace(/onReset=/g, 'onreset=')  // Convert onReset
      .replace(/onScroll=/g, 'onscroll=')  // Convert onScroll
      .replace(/onSeeked=/g, 'onseeked=')  // Convert onSeeked
      .replace(/onSeeking=/g, 'onseeking=')  // Convert onSeeking
      .replace(/onSelect=/g, 'onselect=')  // Convert onSelect
      .replace(/onStalled=/g, 'onstalled=')  // Convert onStalled
      .replace(/onSubmit=/g, 'onsubmit=')  // Convert onSubmit
      .replace(/onSuspend=/g, 'onsuspend=')  // Convert onSuspend
      .replace(/onTimeUpdate=/g, 'ontimeupdate=')  // Convert onTimeUpdate
      .replace(/onTouchCancel=/g, 'ontouchcancel=')  // Convert onTouchCancel
      .replace(/onTouchEnd=/g, 'ontouchend=')  // Convert onTouchEnd
      .replace(/onTouchMove=/g, 'ontouchmove=')  // Convert onTouchMove
      .replace(/onTouchStart=/g, 'ontouchstart=')  // Convert onTouchStart
      .replace(/onTransitionEnd=/g, 'ontransitionend=')  // Convert onTransitionEnd
      .replace(/onVolumeChange=/g, 'onvolumechange=')  // Convert onVolumeChange
      .replace(/onWaiting=/g, 'onwaiting=')  // Convert onWaiting
      .replace(/onWheel=/g, 'onwheel=')  // Convert onWheel
      .replace(/radioGroup=/g, 'radiogroup=')  // Convert radioGroup
      .replace(/readOnly=/g, 'readonly=')  // Convert readOnly
      .replace(/referrerPolicy=/g, 'referrerpolicy=')  // Convert referrerPolicy
      .replace(/rowSpan=/g, 'rowspan=')  // Convert rowSpan again
      .replace(/spellCheck=/g, 'spellcheck=')  // Convert spellCheck again
      .replace(/srcDoc=/g, 'srcdoc=')  // Convert srcDoc
      .replace(/srcLang=/g, 'srclang=')  // Convert srcLang
      .replace(/srcSet=/g, 'srcset=')  // Convert srcSet again
      .replace(/tabIndex=/g, 'tabindex=')  // Convert tabIndex again
      .replace(/useMap=/g, 'usemap=')  // Convert useMap
      .replace(/wrap=/g, 'wrap='); // Convert wrap

    // Remove event handlers (on* attributes)
    cleanedCode = cleanedCode.replace(/\s+on[A-Za-z]+\s*=\s*{[^}]*}/g, '');

    // Remove inline styles
    cleanedCode = cleanedCode.replace(/\s+style\s*=\s*{[^}]*}/g, '');

    // Handle self-closing tags properly
    cleanedCode = cleanedCode.replace(/<(br|hr|img|input|meta|link|area|base|col|embed|source|track|wbr)([^>]*?)>/g, '<$1$2 />');

    // Handle JSX expressions (content inside curly braces)
    // Replace expressions with meaningful content based on context
    cleanedCode = cleanedCode.replace(/\{([^}]*)\}/g, (match, expression) => {
      // Clean up the expression
      expression = expression.trim();

      // Handle common patterns
      if (expression.includes('.map(')) {
        // Handle array mapping - return sample content
        if (expression.includes('product') || expression.includes('item')) {
          return `
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <img src="https://picsum.photos/600/400?random=1" alt="Product" class="w-full h-48 object-cover" />
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">Product Name 1</h3>
      <p class="text-gray-600 mb-4">Product description with key features and benefits.</p>
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">$49.99</span>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add to Cart</button>
      </div>
    </div>
  </div>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <img src="https://picsum.photos/600/400?random=2" alt="Product" class="w-full h-48 object-cover" />
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">Product Name 2</h3>
      <p class="text-gray-600 mb-4">Product description with key features and benefits.</p>
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">$59.99</span>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add to Cart</button>
      </div>
    </div>
  </div>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <img src="https://picsum.photos/600/400?random=3" alt="Product" class="w-full h-48 object-cover" />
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
  <div class="text-center p-6 bg-white rounded-xl shadow-lg">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">⚙️</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 1</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
  <div class="text-center p-6 bg-white rounded-xl shadow-lg">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">🔒</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 2</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
  <div class="text-center p-6 bg-white rounded-xl shadow-lg">
    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span class="text-2xl text-blue-600">⚡</span>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-3">Feature Title 3</h3>
    <p class="text-gray-600">Detailed feature description highlighting benefits.</p>
  </div>
</div>
          `.trim();
        } else if (expression.includes('testimonial') || expression.includes('review')) {
          return `
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div class="bg-white p-6 rounded-xl shadow-lg">
    <div class="flex items-center mb-4">
      <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
        <span class="font-bold">JD</span>
      </div>
      <div>
        <h4 class="font-bold text-gray-900">Customer Name 1</h4>
        <div class="text-yellow-400">★★★★★</div>
      </div>
    </div>
    <p class="text-gray-600 italic">"Customer testimonial about their positive experience."</p>
  </div>
  <div class="bg-white p-6 rounded-xl shadow-lg">
    <div class="flex items-center mb-4">
      <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
        <span class="font-bold">SA</span>
      </div>
      <div>
        <h4 class="font-bold text-gray-900">Customer Name 2</h4>
        <div class="text-yellow-400">★★★★★</div>
      </div>
    </div>
    <p class="text-gray-600 italic">"Customer testimonial about their positive experience."</p>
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
        } else if (expression.includes('footer')) {
          return '<footer class="bg-gray-800 text-white py-12"><div class="max-w-7xl mx-auto"><div class="grid grid-cols-1 md:grid-cols-4 gap-8"><div><h3 class="text-lg font-semibold mb-4">Company</h3><ul class="space-y-2"><li><a href="#" class="hover:underline">About</a></li><li><a href="#" class="hover:underline">Careers</a></li><li><a href="#" class="hover:underline">Contact</a></li></ul></div></div></div></footer>';
        } else if (expression.includes('product') || expression.includes('item')) {
          return '<div class="bg-white rounded-xl shadow-lg p-6"><img src="https://picsum.photos/600/400?random=9" alt="Product" class="w-full h-48 object-cover mb-4"><h3 class="text-xl font-bold text-gray-900 mb-2">Product Name</h3><p class="text-gray-600 mb-4">Product description with key features and benefits.</p><span class="text-lg font-bold text-blue-600">$49.99</span></div>';
        } else {
          return '';
        }
      } else if (expression.includes('.')) {
        // Handle property access
        const propPath = expression.toLowerCase();
        if (propPath.includes('title') || propPath.includes('name')) {
          if (propPath.includes('product') || propPath.includes('item')) {
            return 'Product Name';
          } else if (propPath.includes('feature') || propPath.includes('service')) {
            return 'Feature Title';
          } else if (propPath.includes('testimonial') || propPath.includes('review')) {
            return 'Customer Name';
          } else if (propPath.includes('blog') || propPath.includes('article')) {
            return 'Article Title';
          } else {
            return 'Sample Title';
          }
        } else if (propPath.includes('desc') || propPath.includes('text') || propPath.includes('content')) {
          if (propPath.includes('product') || propPath.includes('item')) {
            return 'Product description with key features and benefits.';
          } else if (propPath.includes('feature') || propPath.includes('service')) {
            return 'Detailed feature description highlighting benefits.';
          } else if (propPath.includes('testimonial') || propPath.includes('review')) {
            return 'Customer testimonial about their positive experience.';
          } else if (propPath.includes('blog') || propPath.includes('article')) {
            return 'Brief article summary highlighting key points.';
          } else {
            return 'Sample description text that represents the content of this section.';
          }
        } else if (propPath.includes('image') || propPath.includes('img') || propPath.includes('photo')) {
          return 'https://picsum.photos/600/400?random=10';
        } else if (propPath.includes('button') || propPath.includes('btn')) {
          if (propPath.includes('buy') || propPath.includes('purchase') || propPath.includes('add')) {
            return 'Add to Cart';
          } else if (propPath.includes('learn') || propPath.includes('more')) {
            return 'Learn More';
          } else if (propPath.includes('get') || propPath.includes('start')) {
            return 'Get Started';
          } else {
            return 'Button Text';
          }
        } else if (propPath.includes('price') || propPath.includes('cost') || propPath.includes('amount')) {
          if (propPath.includes('product') || propPath.includes('item')) {
            return '49.99';
          } else {
            return '99.99';
          }
        } else if (propPath.includes('nav') || propPath.includes('menu') || propPath.includes('link')) {
          if (propPath.includes('home')) {
            return 'Home';
          } else if (propPath.includes('about')) {
            return 'About';
          } else if (propPath.includes('contact')) {
            return 'Contact';
          } else if (propPath.includes('products') || propPath.includes('shop')) {
            return 'Products';
          } else if (propPath.includes('services')) {
            return 'Services';
          } else {
            return 'Menu Item';
          }
        } else if (propPath.includes('rating') || propPath.includes('stars')) {
          return '★★★★★';
        } else if (propPath.includes('date') || propPath.includes('time')) {
          return 'Jan 1, 2026';
        } else if (propPath.includes('author') || propPath.includes('writer')) {
          return 'Author Name';
        } else if (propPath.includes('category') || propPath.includes('tag')) {
          return 'Category';
        } else {
          const propName = expression.split('.').pop() || '';
          if (propName.includes('name')) {
            return 'Item Name';
          } else if (propName.includes('desc')) {
            return 'Description';
          } else if (propName.includes('title')) {
            return 'Title';
          } else if (propName.includes('text')) {
            return 'Text';
          } else {
            return '';
          }
        }
      } else if (expression.match(/^\d+$/)) {
        // Handle numbers
        return expression;
      } else if (expression.toLowerCase().includes('url') || expression.toLowerCase().includes('link')) {
        return '#';
      } else if (expression.toLowerCase().includes('logo') || expression.toLowerCase().includes('brand')) {
        return 'Logo';
      } else if (expression.toLowerCase().includes('email') || expression.toLowerCase().includes('contact')) {
        return 'contact@example.com';
      } else if (expression.toLowerCase().includes('phone') || expression.toLowerCase().includes('tel')) {
        return '(555) 123-4567';
      } else {
        // For other expressions, return empty to avoid syntax errors
        return '';
      }
    });

    // Clean up any remaining malformed syntax
    cleanedCode = cleanedCode.replace(/class=`} > \)\)}\s*/g, '');
    cleanedCode = cleanedCode.replace(/\}\s*class=`} > \)\)}\s*/g, '');
    cleanedCode = cleanedCode.replace(/\}\s*class="[^"]*"\s*>/g, match => match.replace(/class=`} >/, 'class="">'));
    cleanedCode = cleanedCode.replace(/\)\)}\s*/g, '');
    cleanedCode = cleanedCode.replace(/\{\s*\w+\s*\}\s*\)\)}\s*/g, '');
    cleanedCode = cleanedCode.replace(/\{[^}]*\}\s*\)\s*\}\s*\)/g, '');
    cleanedCode = cleanedCode.replace(/\}\s*\)\s*\}\s*\)/g, '');
    cleanedCode = cleanedCode.replace(/class=`} > \)\s*\}\s*\)/g, '');
    cleanedCode = cleanedCode.replace(/\s*>\s*\{\s*\w+\s*\}\s*</g, '></');
    cleanedCode = cleanedCode.replace(/\{\s*\w+\s*\}/g, '');
    cleanedCode = cleanedCode.replace(/\{\s*\w+\.\w+\s*\}/g, '');
    cleanedCode = cleanedCode.replace(/\{\s*.*?\s*\}\s*[<>]/g, '>');

    // Handle image tags specifically to ensure they show
    cleanedCode = cleanedCode.replace(/<img([^>]*)>/g, (match) => {
      if (!match.includes('src=')) {
        return `<img src="https://picsum.photos/600/400?random=1" alt="Product Image" class="w-full h-48 object-cover" />`;
      }

      let updatedMatch = match;

      // Replace any placeholder expressions in src with reliable image URLs
      updatedMatch = updatedMatch.replace(/src=(["'])\{\s*[^}]*\s*\}\1/, `src=$1https://picsum.photos/600/400?random=2$1`)
                                 .replace(/src=(["'])\s*['"]\s*/, `src=$1https://picsum.photos/600/400?random=3$1`)
                                 .replace(/source\.unsplash\.com\/random/g, 'picsum.photos/600/400?random=4')
                                 .replace(/source\.unsplash\.com\/\d+x\d+/g, 'picsum.photos/600/400?random=5')
                                 .replace(/placehold\.co\/\d+x\d+/g, 'picsum.photos/600/400?random=6')
                                 .replace(/images\.unsplash\.com\/photo/g, 'picsum.photos/600/400?random=7');

      // If src is empty or just quotes, add a default reliable image
      updatedMatch = updatedMatch.replace(/src=(["'])\s*\1/, `src=$1https://picsum.photos/600/400?random=8$1`);

      // Ensure alt text is present
      if (!updatedMatch.toLowerCase().includes('alt=')) {
        updatedMatch = updatedMatch.replace(/<img/i, '<img alt="Product Image"');
      }

      // Ensure class attribute is properly formatted
      if (!updatedMatch.includes('class=')) {
        updatedMatch = updatedMatch.replace(/<img/i, '<img class="w-full h-48 object-cover"');
      } else {
        updatedMatch = updatedMatch.replace(/class=(["'])([^"']*)\1/gi, (classMatch, quote, classes) => {
          if (!classes.includes('w-full') && !classes.includes('h-48') && !classes.includes('object-cover')) {
            return `class=${quote}${classes} w-full h-48 object-cover${quote}`;
          }
          return classMatch;
        });
      }

      return updatedMatch;
    });

    // Ensure proper HTML structure by wrapping in a container if needed
    if (!cleanedCode.trim().startsWith('<') && !cleanedCode.trim().endsWith('>')) {
      cleanedCode = `<div class="container mx-auto p-4">${cleanedCode}</div>`;
    }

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
          <div id="root" class="min-h-screen">${cleanedCode}</div>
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
            ✕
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

export default FixedWebsiteDisplay;
'use client';

import React, { useState } from 'react';

interface EcommerceGeneratorProps {
  onGenerate: (code: { page: string; css: string }) => void;
  className?: string;
}

const EcommerceGenerator: React.FC<EcommerceGeneratorProps> = ({ onGenerate, className = "" }) => {
  const [productCategory, setProductCategory] = useState<string>('electronics');
  const [storeName, setStoreName] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const generateEcommerceWebsite = async () => {
    setLoading(true);
    
    try {
      // For e-commerce, we use Ollama directly to get HTML (not React from antigravity)
      const prompt = `You are an expert web developer. Create a professional, modern e-commerce website as PURE HTML.

CRITICAL: Return ONLY pure HTML code. NO React. NO JSX. NO JavaScript frameworks.

Generate HTML for a "${storeName || 'MyStore'}" store selling ${productCategory} products with:
- Complete standalone HTML file starting with <!DOCTYPE html>
- Responsive design using Tailwind CSS (CDN: https://cdn.tailwindcss.com)
- All CSS in <style> tags
- Header/navigation (Home, Products, Deals, Contact) + shopping cart
- Hero section with search functionality  
- Category filter buttons
- Product grid with 10+ diverse products (name, price, ratings, "Add to Cart")
- Newsletter subscription
- Professional footer
- Modern design (Shopify/Amazon quality)
- Include real product images from https://images.unsplash.com
-always include real product images from https://images.unsplash.com for the specified category (electronics, fashion, home, books, sports, beauty)

Return ONLY the complete HTML code starting with <!DOCTYPE html>. Nothing else.`;

      console.log('🚀 Calling Ollama AI to generate e-commerce website...');
      
      // Call local Ollama for HTML generation
      const ollamaResponse = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'glm-4.6:cloud',
          messages: [
            { role: 'user', content: prompt }
          ],
          options: { temperature: 0.7 },
          stream: false,
        })
      });

      if (!ollamaResponse.ok) {
        throw new Error(`Ollama error: ${ollamaResponse.status} - ${await ollamaResponse.text()}`);
      }

      const data = await ollamaResponse.json();
      const html = data.message?.content;
      
      if (!html || !html.includes('<!DOCTYPE')) {
        throw new Error('Invalid HTML response from Ollama');
      }

      console.log('✅ AI generated HTML successfully');
      onGenerate({ page: html, css: '' });
    } catch (error) {
      console.error('❌ Error generating e-commerce website:', error);
      throw error; // Re-throw to show error to user
    } finally {
      setLoading(false);
    }
  };

  const getCompleteHTML = (storeName: string, category: string): string => {
    const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);
    
    // Real product images for different categories
    const categoryImages: { [key: string]: string[] } = {
      electronics: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1587829191301-64f97b80ec13?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop',
      ],
      fashion: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=400&fit=crop',
      ],
      home: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1611269431415-07589882711d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
      ],
      books: [
        'https://images.unsplash.com/photo-1507842950558-0475a9ff7251?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1495446815901-a7297e3ffe02?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1498855926480-d98e83099315?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop',
      ],
      sports: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop',
      ],
      beauty: [
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1596462502278-af242a5b8b91?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1598060987622-3d97caf5a1d3?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1564872752623-c5e8b4bcd3f7?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1610312503198-e100244dc29d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1609648235342-16e5ec6faff1?w=600&h=400&fit=crop',
      ]
    };

    const images = categoryImages[category] || categoryImages.electronics;
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${storeName} - Premium ${displayCategory} Store</title>
<script src="https://cdn.tailwindcss.com"><\/script>
<style>
* { box-sizing: border-box; }
body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif; }
a { color: inherit; text-decoration: none; }
button { border: none; font-size: inherit; }
img { display: block; width: 100%; height: auto; }
</style>
</head>
<body class="bg-gray-50">
<header class="bg-white shadow-md sticky top-0 z-50">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex justify-between items-center h-16">
<div class="flex items-center space-x-3">
<div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
<span class="text-white font-bold text-lg">${storeName.charAt(0).toUpperCase()}</span>
</div>
<h1 class="text-2xl font-bold text-gray-900">${storeName}</h1>
</div>
<nav class="hidden md:flex space-x-8">
<a href="#home" class="text-gray-700 hover:text-blue-600 font-medium transition">Home</a>
<a href="#products" class="text-gray-700 hover:text-blue-600 font-medium transition">Products</a>
<a href="#deals" class="text-gray-700 hover:text-blue-600 font-medium transition">Deals</a>
<a href="#contact" class="text-gray-700 hover:text-blue-600 font-medium transition">Contact</a>
</nav>
<button class="relative p-2 text-gray-700 hover:text-blue-600 transition" title="Shopping Cart">
<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
<span class="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">0</span>
</button>
</div>
</div>
</header>
<section id="hero" class="bg-blue-600 text-white py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<h2 class="text-4xl font-bold mb-6">Latest ${displayCategory} Collection</h2>
<p class="text-lg text-blue-100 mb-8">Discover premium quality products with cutting-edge technology and exceptional value for your lifestyle.</p>
<div class="max-w-md mx-auto">
<div class="flex shadow-lg rounded-lg overflow-hidden">
<input type="text" placeholder="Search products..." class="flex-1 px-4 py-3 text-gray-800 focus:outline-none">
<button class="bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-black transition">Search</button>
</div>
</div>
</div>
</section>
<section id="filters" class="bg-white border-b py-6">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex flex-wrap justify-center gap-3">
<button class="px-6 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition">All Products</button>
<button class="px-6 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">New Arrivals</button>
<button class="px-6 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">Best Sellers</button>
<button class="px-6 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">On Sale</button>
</div>
</div>
</section>
<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
<div class="flex justify-between items-center mb-12">
<h2 class="text-3xl font-bold text-gray-900">Featured Products</h2>
<p class="text-gray-600 font-medium">6 premium products</p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[0]}" alt="Product 1" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Premium ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$129.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐⭐ (4.8) Premium quality with excellent features</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[1]}" alt="Product 2" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Deluxe ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$249.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐⭐ (4.6) Exceptional quality with advanced features</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[2]}" alt="Product 3" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Exclusive ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$599.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐⭐ (4.9) Premium exclusive model with top-tier features</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[3]}" alt="Product 4" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Professional ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$1,499.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐⭐ (4.7) Professional-grade for demanding tasks</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[4]}" alt="Product 5" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Compact ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$29.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐ (4.3) Affordable and portable with great value</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
<div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
<div class="h-48 overflow-hidden rounded-t-xl bg-gray-100"><img src="${images[5]}" alt="Product 6" class="w-full h-full object-cover"></div>
<div class="p-6"><h3 class="text-lg font-bold mb-2">Smart ${displayCategory}</h3><p class="text-2xl font-bold text-blue-600 mb-3">$129.99</p><p class="text-sm text-gray-600 mb-3">⭐⭐⭐⭐ (4.5) Smart device with IoT capabilities</p><button class="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Add to Cart</button></div>
</div>
</div>
<section id="newsletter" class="bg-blue-600 text-white rounded-xl p-8 mb-12">
<div class="max-w-2xl mx-auto text-center">
<h3 class="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h3>
<p class="text-blue-100 mb-6">Get exclusive deals and special offers delivered to your inbox!</p>
<div class="flex flex-col sm:flex-row gap-3">
<input type="email" placeholder="Enter your email address" class="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none">
<button class="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">Subscribe</button>
</div>
</div>
</section>
</main>
<footer class="bg-gray-900 text-white py-12">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
<div><h4 class="text-xl font-bold mb-4">${storeName}</h4><p class="text-gray-400">Your trusted source for premium ${category} products with exceptional quality and service.</p></div>
<div><h5 class="font-bold mb-4">Shop</h5><ul class="space-y-2 text-gray-400 text-sm"><li><a href="#" class="hover:text-white transition">All Products</a></li><li><a href="#" class="hover:text-white transition">New Arrivals</a></li><li><a href="#" class="hover:text-white transition">Best Sellers</a></li><li><a href="#" class="hover:text-white transition">Special Offers</a></li></ul></div>
<div><h5 class="font-bold mb-4">Support</h5><ul class="space-y-2 text-gray-400 text-sm"><li><a href="#" class="hover:text-white transition">Contact Us</a></li><li><a href="#" class="hover:text-white transition">FAQs</a></li><li><a href="#" class="hover:text-white transition">Shipping Info</a></li><li><a href="#" class="hover:text-white transition">Returns</a></li></ul></div>
<div><h5 class="font-bold mb-4">Contact</h5><p class="text-gray-400 text-sm">123 Tech Street, San Francisco, CA 94103</p><p class="text-gray-400 text-sm">support@${storeName.toLowerCase().replace(/\s/g, '')}.com</p><p class="text-gray-400 text-sm">+1 (555) 123-4567</p></div>
</div>
<div class="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
<p>Copyright 2026 ${storeName}. All rights reserved. Privacy Policy | Terms of Service</p>
</div>
</div>
</footer>
</body>
</html>`;
  };

  return (
    <div className={`bg-white rounded-2xl shadow-xl p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">E-commerce Store Generator</h2>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="storeName" className="block text-sm font-medium text-gray-700 mb-1">
            Store Name
          </label>
          <input
            type="text"
            id="storeName"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            placeholder="Enter store name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Category
          </label>
          <select
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="home">Home & Kitchen</option>
            <option value="books">Books</option>
            <option value="sports">Sports & Outdoors</option>
            <option value="beauty">Beauty & Health</option>
          </select>
        </div>
        
        <button
          onClick={generateEcommerceWebsite}
          disabled={loading}
          className={`w-full py-3 px-4 rounded-lg font-medium text-white ${
            loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Generating...' : 'Generate E-commerce Store'}
        </button>
      </div>
    </div>
  );
};

export default EcommerceGenerator;

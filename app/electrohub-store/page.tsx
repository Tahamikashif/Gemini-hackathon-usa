'use client';

import React, { useState } from 'react';

export default function ElectroHubStore() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 129.99,
      originalPrice: 199.99,
      image: "https://picsum.photos/400/400?random=1",
      rating: 4.8,
      category: "Audio",
      description: "Noise-cancelling headphones with premium sound quality"
    },
    {
      id: 2,
      name: "Smartphone Pro Max",
      price: 899.99,
      originalPrice: 1099.99,
      image: "https://picsum.photos/400/400?random=2",
      rating: 4.9,
      category: "Phones",
      description: "Latest flagship smartphone with advanced camera system"
    },
    {
      id: 3,
      name: "Ultra HD Smart TV",
      price: 699.99,
      originalPrice: 899.99,
      image: "https://picsum.photos/400/400?random=3",
      rating: 4.7,
      category: "TV & Home",
      description: "55-inch 4K Ultra HD Smart TV with HDR"
    },
    {
      id: 4,
      name: "Gaming Laptop Elite",
      price: 1499.99,
      originalPrice: 1799.99,
      image: "https://picsum.photos/400/400?random=4",
      rating: 4.9,
      category: "Computers",
      description: "High-performance gaming laptop with RTX graphics"
    },
    {
      id: 5,
      name: "Smart Watch Series 5",
      price: 299.99,
      originalPrice: 399.99,
      image: "https://picsum.photos/400/400?random=5",
      rating: 4.6,
      category: "Wearables",
      description: "Advanced health monitoring and fitness tracking"
    },
    {
      id: 6,
      name: "Wireless Earbuds Pro",
      price: 179.99,
      originalPrice: 249.99,
      image: "https://picsum.photos/400/400?random=6",
      rating: 4.7,
      category: "Audio",
      description: "True wireless earbuds with active noise cancellation"
    }
  ];

  const addToCart = (productId: number) => {
    setCartCount(cartCount + 1);
    // In a real app, you would add the product to cart
    console.log(`Added product ${productId} to cart`);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">☆</span>);
    }

    return <div className="flex">{stars}</div>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">ElectroHub</h1>
              </div>
              <nav className="hidden md:ml-10 md:flex md:space-x-8">
                <a href="#" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-500 transition-all">Home</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-500 transition-all">Products</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-500 transition-all">Categories</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-500 transition-all">Services</a>
                <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-500 transition-all">Reviews</a>
              </nav>
            </div>
            
            <div className="flex items-center">
              <button className="p-2 text-gray-700 hover:text-blue-600 relative transition-transform duration-300 hover:scale-110">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>
              
              <button 
                className="ml-4 md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#" className="text-gray-900 block px-3 py-2 text-base font-medium hover:bg-gray-50 rounded-md transition-colors">Home</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 text-base font-medium hover:bg-gray-50 rounded-md transition-colors">Products</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 text-base font-medium hover:bg-gray-50 rounded-md transition-colors">Categories</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 text-base font-medium hover:bg-gray-50 rounded-md transition-colors">Services</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 text-base font-medium hover:bg-gray-50 rounded-md transition-colors">Reviews</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center transform transition-all duration-700 hover:scale-[1.01]">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Cutting-Edge Electronics for Your Digital Life
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-blue-100 mb-10">
              Discover the latest in smartphones, laptops, audio gear, and smart home technology. Premium products at competitive prices.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-xl hover:bg-gray-100 transition-all transform hover:-translate-y-1 hover:shadow-2xl duration-300">
                Shop Now
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all transform hover:-translate-y-1 hover:shadow-lg duration-300">
                View Catalog
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Banner */}
      <div className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 animate-pulse">Latest Electronics</h2>
          <p className="text-xl md:text-2xl mt-2 font-bold">50% OFF Selected Items</p>
          <button className="mt-6 px-8 py-3 bg-white text-red-600 font-bold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 duration-300 shadow-lg">
            Shop Now
          </button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Browse our wide selection of electronic products</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {['Smartphones', 'Laptops', 'Audio', 'Cameras', 'Wearables', 'Smart Home', 'Gaming', 'Accessories'].map((category, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100 group"
              >
                <div className="mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-dashed border-gray-300 rounded-xl w-16 h-16 flex items-center justify-center mb-4 group-hover:from-blue-200 group-hover:to-indigo-200 transition-all duration-300" />
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Products</h2>
            <p className="mt-3 text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked selection of our most popular electronics
            </p>
          </div>
          
          {/* Product Grid - 3 columns on medium screens and up */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-5">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="mt-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                        <p className="text-sm text-gray-500">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-600">${product.price.toFixed(2)}</p>
                        {product.originalPrice > product.price && (
                          <p className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center">
                      {renderStars(product.rating)}
                      <span className="ml-2 text-sm text-gray-500">({product.rating})</span>
                    </div>
                    
                    <p className="mt-3 text-sm text-gray-600">{product.description}</p>
                    
                    <div className="mt-5 flex justify-between items-center">
                      <button 
                        onClick={() => addToCart(product.id)}
                        className="px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 flex items-center shadow-md hover:shadow-lg transform hover:scale-[1.02]"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                      </button>
                      
                      <button className="p-3 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-300">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Why Choose Us</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">We go above and beyond to provide the best shopping experience</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '⚙️', title: 'Premium Quality', desc: 'Only the best products from trusted brands' },
              { icon: '🔒', title: 'Secure Shopping', desc: 'Safe transactions with encrypted payments' },
              { icon: '⚡', title: 'Fast Delivery', desc: 'Quick shipping with tracking on all orders' }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-5xl mb-6 mx-auto w-20 h-20 flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Don't just take our word for it - hear from our satisfied customers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'John Smith', text: 'The headphones I ordered exceeded my expectations. Great sound quality and comfort for long listening sessions.' },
              { name: 'Sarah Johnson', text: 'Fast delivery and excellent customer service. Will definitely shop here again for my tech needs.' }
            ].map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center text-blue-800 font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">{testimonial.name}</h4>
                    <div className="flex text-yellow-400 text-xl">
                      ★★★★★
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic text-lg">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Exclusive Deals</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Subscribe to our newsletter and be the first to know about new products and special offers</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-5 py-4 rounded-xl text-gray-900 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="px-6 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">ElectroHub</h3>
              <p className="text-gray-400 mb-6">Your trusted destination for cutting-edge electronics and technology.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors">📘</a>
                <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors">🐦</a>
                <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors">📷</a>
                <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors">💼</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Customer Service</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Warranty</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-3 text-gray-400">
                <li>📧 support@electrohub.com</li>
                <li>📞 (123) 456-7890</li>
                <li>📍 123 Tech Street, Silicon Valley</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© 2024 ElectroHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
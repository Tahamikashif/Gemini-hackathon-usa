'use client';

import React, { useState } from 'react';
import EcommerceGenerator from '@/components/EcommerceGenerator';
import GeneratedWebsite from '@/components/GeneratedWebsite';
import GeminiPoweredWebsite from '@/components/GeminiPoweredWebsite';

const EcommercePage = () => {
  const [generatedCode, setGeneratedCode] = useState<{ page: string; css: string } | null>(null);
  const [showGenerated, setShowGenerated] = useState(false);
  const [generationMethod, setGenerationMethod] = useState<'template' | 'ai'>('template');

  const handleGenerate = (code: { page: string; css: string }) => {
    setGeneratedCode(code);
    setShowGenerated(true);
  };

  const handleAIGenerate = (prompt: string) => {
    // For AI generation, we'll use the existing infrastructure
    // This would trigger the same flow as other components
    setGeneratedCode(null);
    setShowGenerated(true);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered E-commerce Generator</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create a professional e-commerce website for your business in seconds. Choose between a template-based generator or AI-powered creation.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex space-x-4 mb-6">
            <button
              className={`px-6 py-3 rounded-lg font-medium ${
                generationMethod === 'template'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setGenerationMethod('template')}
            >
              Template Generator
            </button>
            <button
              className={`px-6 py-3 rounded-lg font-medium ${
                generationMethod === 'ai'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setGenerationMethod('ai')}
            >
              AI Generator
            </button>
          </div>

          {generationMethod === 'template' ? (
            <EcommerceGenerator onGenerate={handleGenerate} />
          ) : (
            <div className="space-y-6">
              <div>
                <label htmlFor="aiPrompt" className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your e-commerce store
                </label>
                <textarea
                  id="aiPrompt"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Example: Create an e-commerce store for selling electronics with a modern design, featuring product listings, shopping cart, and responsive layout..."
                  defaultValue={"Create a professional e-commerce store for selling electronics with a modern design, featuring product listings, shopping cart, search functionality, and responsive layout."}
                />
              </div>
              <button
                onClick={() => handleAIGenerate("Create a professional e-commerce store for selling electronics with a modern design, featuring product listings, shopping cart, search functionality, and responsive layout.")}
                className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium rounded-lg transition-all"
              >
                Generate with AI
              </button>
            </div>
          )}
        </div>

        {showGenerated && (
          <div className="mt-8">
            {generationMethod === 'template' ? (
              generatedCode && (
                <GeneratedWebsite 
                  content={JSON.stringify(generatedCode)} 
                  onRegenerate={() => {}} 
                />
              )
            ) : (
              <GeminiPoweredWebsite 
                content="Create a professional e-commerce store for selling electronics with a modern design, featuring product listings, shopping cart, search functionality, and responsive layout." 
                onClose={() => setShowGenerated(false)} 
                onRegenerate={() => {}} 
              />
            )}
          </div>
        )}

        {!showGenerated && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Your E-commerce Store Awaits</h3>
              <p className="text-gray-600 mb-6">
                Select a generation method above and create your professional e-commerce website in seconds.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Professional Design</h4>
                  <p className="text-gray-600 text-sm">Modern, responsive layouts that look great on all devices</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Lightning Fast</h4>
                  <p className="text-gray-600 text-sm">Optimized for speed and performance</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Secure & Reliable</h4>
                  <p className="text-gray-600 text-sm">Built with security and reliability in mind</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EcommercePage;
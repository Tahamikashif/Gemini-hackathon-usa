'use client';

import React, { useState } from 'react';
import GeminiPoweredWebsite from './GeminiPoweredWebsite';

interface CustomGeneratorProps {
  pastedContent: string;
  onGenerateWebsite: (content: string) => void;
}

const CustomGenerator: React.FC<CustomGeneratorProps> = ({ pastedContent, onGenerateWebsite }) => {
  const [inputValue, setInputValue] = useState(pastedContent || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAntiGravity, setShowAntiGravity] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const handlePaste = () => {
    navigator.clipboard.readText()
      .then(text => {
        setInputValue(text);
      })
      .catch(err => {
        console.error('Failed to read clipboard contents: ', err);
      });
  };

  const handleGenerate = () => {
    if (!inputValue.trim()) {
      alert('Please provide content to generate a website');
      return;
    }

    setIsGenerating(true);

    // Call the parent function to handle website generation
    onGenerateWebsite(inputValue);

    // Set the generated content and show the anti-gravity view
    setGeneratedContent(inputValue);
    setShowAntiGravity(true);

    setIsGenerating(false);
  };

  const handleClose = () => {
    setShowAntiGravity(false);
  };

  const handleRegenerate = (content: string) => {
    setGeneratedContent(content);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Generate Website</h3>

      <div className="space-y-4">
        <div>
          <label htmlFor="content-input" className="block text-xs font-medium text-gray-700 mb-1">
            Paste your content
          </label>
          <textarea
            id="content-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Paste content here..."
          />
        </div>

        <div className="flex space-x-2">
          <button
            type="button"
            onClick={handlePaste}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Paste
          </button>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isGenerating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-linear-to-r from-blue-600 to-indigo-700 text-white hover:from-blue-700 hover:to-indigo-800'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Gen...
              </span>
            ) : (
              'Generate'
            )}
          </button>
        </div>
      </div>

      {showAntiGravity && generatedContent && (
        <GeminiPoweredWebsite
          content={generatedContent}
          onClose={handleClose}
          onRegenerate={handleRegenerate}
        />
      )}
    </div>
  );
};

export default CustomGenerator;
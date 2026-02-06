'use client';

import React, { useState } from 'react';
import GeminiPoweredWebsite from './GeminiPoweredWebsite';

const TextContentGenerator = () => {
  const [textContent, setTextContent] = useState<string>('');
  const [generatedWebsiteContent, setGeneratedWebsiteContent] = useState<string>('');
  const [showResult, setShowResult] = useState<boolean>(false);

  const handleGenerate = () => {
    if (!textContent.trim()) {
      alert('Please enter some content to generate a website');
      return;
    }
    
    setGeneratedWebsiteContent(textContent);
    setShowResult(true);
  };

  const [showAntiGravity, setShowAntiGravity] = useState(false);

  const handleRegenerate = (content: string) => {
    setGeneratedWebsiteContent(content);
  };

  const handleClose = () => {
    setShowAntiGravity(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-200">
      <h3 className="text-lg font-bold text-gray-900 mb-3">Text to Website</h3>

      <div className="space-y-3">
        <div>
          <label htmlFor="text-content" className="block text-xs font-medium text-gray-700 mb-1">
            Paste content
          </label>
          <textarea
            id="text-content"
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Paste your content here..."
          />
        </div>

        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => navigator.clipboard.readText().then(text => setTextContent(text))}
            className="px-3 py-2 text-xs bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Paste
          </button>

          <button
            type="button"
            onClick={() => {
              handleGenerate();
              setShowAntiGravity(true);
            }}
            className="px-3 py-2 text-xs bg-linear-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-800"
          >
            Generate
          </button>
        </div>
      </div>

      {showAntiGravity && generatedWebsiteContent && (
        <GeminiPoweredWebsite
          content={generatedWebsiteContent}
          onClose={handleClose}
          onRegenerate={handleRegenerate}
        />
      )}
    </div>
  );
};

export default TextContentGenerator;
'use client';

import React, { useState, useEffect } from 'react';

interface WebsiteTogglePanelProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  isOpen?: boolean;
  onToggle?: () => void;
}

const WebsiteTogglePanel: React.FC<WebsiteTogglePanelProps> = ({
  children,
  title = 'Generated Website',
  description = 'Your AI-generated website content',
  isOpen: externalIsOpen,
  onToggle
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  const togglePanel = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };



  return (
    <>
      {/* Floating Toggle Button */}
      <button
        id="website-toggle-button"
        onClick={togglePanel}
        className="fixed right-6 bottom-6 z-50 w-14 h-14 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-full shadow-lg flex items-center justify-center hover:from-blue-700 hover:to-indigo-800 transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50 transform-gpu"
        aria-label={isOpen ? "Close website panel" : "Open website panel"}
      >
        <span className={`transform transition-transform duration-500 ${isOpen ? 'rotate-90' : ''}`}>
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          )}
        </span>
      </button>

      {/* Panel Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={togglePanel}
        />
      )}

      {/* Sliding Panel */}
      <div
        id="website-toggle-panel"
        className={`fixed right-0 top-0 h-screen w-2/3 z-9999 transform-gpu transition-all duration-500 ease-out ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
        style={{ minHeight: '-webkit-fill-available' }}
      >
        <div className="h-full bg-white shadow-2xl flex flex-col border-l border-gray-300 overflow-hidden" style={{ minHeight: '-webkit-fill-available' }}>
          {/* Panel Header */}
          <div className="p-4 border-b border-gray-200 bg-linear-to-r from-gray-50 to-gray-100 flex items-center justify-between shrink-0">
            <div className="font-bold text-gray-800 text-lg">AI Website Generator</div>
            <button
              onClick={togglePanel}
              className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-full hover:bg-gray-200"
              aria-label="Close panel"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Panel Content - Ensure it takes all available space */}
          <div className="flex-1 overflow-y-auto bg-white" style={{ minHeight: '-webkit-fill-available' }}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default WebsiteTogglePanel;
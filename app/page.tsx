'use client';

import React, { useState } from 'react';
import DragDropCopy from '@/components/DragDropCopy';
import CustomGenerator from '@/components/CustomGenerator';
import GeneratedWebsite from '@/components/GeneratedWebsite';
import TextContentGenerator from '@/components/TextContentGenerator';
import AntiGravityWebsite from '@/components/AntiGravityWebsite';
import GeminiPoweredWebsite from '@/components/GeminiPoweredWebsite';
import WebsiteTogglePanel from '@/components/WebsiteTogglePanel';
import ProgressiveWebsiteDisplay from '@/components/ProgressiveWebsiteDisplay';

export default function Home() {
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedContent, setCopiedContent] = useState<string>('');
  const [generatedWebsiteContent, setGeneratedWebsiteContent] = useState<string>('');
  const [latestWebsiteCode, setLatestWebsiteCode] = useState<{ page: string; css: string } | null>(null);
  const [isWebsitePanelOpen, setIsWebsitePanelOpen] = useState<boolean>(false);

  const handleContentCopied = (content: string) => {
    setCopiedContent(content);
    // Optional: Auto-focus or scroll to generator
  };

  const handleGenerateWebsite = (content: string) => {
    setGeneratedWebsiteContent(content);
    setIsWebsitePanelOpen(true); // Open the panel when website is generated
  };

  const handleCloseWebsite = () => {
    setGeneratedWebsiteContent('');
    setLatestWebsiteCode(null);
    setIsWebsitePanelOpen(false);
  };

  const handleProcess = async () => {
    if (!file1 && !file2) {
      alert('Please upload at least one image/video');
      return;
    }

    setIsLoading(true);

    try {
      // Prioritize file1 for this demo, or handle both
      const fileToProcess = file1 || file2;

      const formData = new FormData();
      if (fileToProcess) formData.append('file', fileToProcess);

      const response = await fetch('/api/transform', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to transform media');
      }

      const result = await response.json();
      setResults(result);
    } catch (error) {
      console.error('Error:', error);
      alert('Error processing media. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-1600px mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-linear-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
              VR
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-700 to-indigo-800">
              VibeReality
            </h1>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-900 font-medium border-b-2 border-blue-600 px-1 py-1">Workspace</a>
            <a href="/chatbot" className="text-gray-500 hover:text-gray-900 font-medium transition-colors px-1 py-1">Chatbot</a>
            <a href="/ecommerce" className="text-gray-500 hover:text-gray-900 font-medium transition-colors px-1 py-1">E-commerce</a>
            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium transition-colors px-1 py-1">Showcase</a>
            <a href="#" className="text-gray-500 hover:text-gray-900 font-medium transition-colors px-1 py-1">Pricing</a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
              Agent Active
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white border-b border-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-indigo-50 opacity-60"></div>
        <div className="max-w-1600px mx-auto px-4 py-16 lg:py-20 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            Transform Ideas into <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">Digital Reality</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10">
            Drag your media assets, analyze their vibe with AI, and generate a fully coded landing page in seconds with Antigravity Agent.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-1">
              Start Creating
            </button>
            <a href="/ecommerce" className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all hover:-translate-y-1">
              Build E-commerce Site
            </a>
            <button className="px-8 py-3.5 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 transition-all">
              View Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Permanent Prompt Generator Section */}
      <section className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-1600px mx-auto px-4 relative z-10">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">Generate Website from Prompt</h2>
            <p className="text-center text-gray-600 mb-6">
              Enter your own prompt to generate a custom website with neutral colors
            </p>

            <div className="max-w-2xl mx-auto">
              <textarea
                value={copiedContent}
                onChange={(e) => setCopiedContent(e.target.value)}
                placeholder="Describe the website you want to create (e.g., 'A modern portfolio website with clean design and white background')..."
                className="w-full h-32 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />

              <div className="mt-2 text-center text-sm text-gray-500">
                Note: Website generation may take 10-30 seconds depending on complexity
              </div>

              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => {
                    if (copiedContent.trim()) {
                      handleGenerateWebsite(copiedContent);
                      alert("Generating website from your prompt. This may take 10-30 seconds...");
                    } else {
                      alert("Please enter a prompt first");
                    }
                  }}
                  className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5"
                >
                  Generate Website
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="flex-1 max-w-1600px mx-auto w-full p-4 lg:p-8 grid grid-cols-1 gap-8 -mt-8 relative z-20">

        {/* RIGHT COMPONENT (INPUT & OUTPUT) - Full width now */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col min-h-700px overflow-hidden">

          {/* Input Section - Media Upload and Process */}
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Media Input 1 */}
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <h3 className="font-bold text-gray-800 flex items-center text-sm uppercase tracking-wide mb-3">
                  <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Media Input Alpha
                </h3>
                <DragDropCopy onContentCopied={(url) => setFile1(new File([], "placeholder"))} />
              </div>

              {/* Media Input 2 */}
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <h3 className="font-bold text-gray-800 flex items-center text-sm uppercase tracking-wide mb-3">
                  <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                  Media Input Beta
                </h3>
                <DragDropCopy onContentCopied={(url) => setFile2(new File([], "placeholder"))} />
              </div>
            </div>

            {/* Process Button */}
            <div className="mt-6">
              <button
                onClick={handleProcess}
                disabled={isLoading}
                className="w-full py-4 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-lg"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Start Processing'
                )}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="flex-1 p-8 lg:p-10 flex flex-col bg-slate-50/30">
            <div className="border-b border-gray-100 pb-6 mb-8 flex justify-between items-end">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Workspace Output</h2>
                <p className="text-gray-500 mt-2">Analysis results and generated artifacts.</p>
              </div>
              {results && (
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wide">
                  Analysis Ready
                </span>
              )}
            </div>

            {/* If there's a generated website, show a compact preview here (uses already-fetched code if available) */}
            {generatedWebsiteContent && (
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-blue-700">Website Generated Successfully!</h3>
                  <button
                    onClick={() => setIsWebsitePanelOpen(true)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg text-sm hover:from-blue-700 hover:to-indigo-800"
                  >
                    View Website
                  </button>
                </div>
                <p className="text-blue-600 text-sm mt-2">Click the button to view your generated website in the side panel.</p>
              </div>
            )}

            {isLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center relative z-10">
                    <svg className="w-12 h-12 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Media...</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Our Antigravity AI is detecting patterns, extracting vibes, and generating semantic descriptions.
                </p>
              </div>
            ) : results ? (
              <div className="flex-1 space-y-8 animate-fade-in">
                {/* Semantic Description Card */}
                <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                  <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4 relative z-10">Semantic Description</h3>
                  <p className="text-gray-800 leading-relaxed text-lg relative z-10 font-medium">
                    {results.description || "Analysis complete."}
                  </p>

                  <div className="mt-6 flex justify-end relative z-10">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(results.description);
                        setCopiedContent(results.description);
                        // Generate website from the copied content
                        handleGenerateWebsite(results.description);
                        alert("Content copied and website generated!");
                      }}
                      className="flex items-center px-6 py-3 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-black transition-all hover:shadow-lg transform active:scale-95"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                      Generate Website
                    </button>
                  </div>
                </div>



                {/* Manual Website Generation Section - Always visible when no generated website is shown */}
                {!generatedWebsiteContent && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      Generate Website Manually
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Enter a description or content to generate a custom website based on your input.
                    </p>
                    <CustomGenerator
                      pastedContent={copiedContent}
                      onGenerateWebsite={handleGenerateWebsite}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-xl">
                  <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Ready to Create</h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  Upload media to get started and generate your experience.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Website Toggle Panel */}
      <WebsiteTogglePanel
        title=""
        description=""
        isOpen={isWebsitePanelOpen}
        onToggle={() => setIsWebsitePanelOpen(!isWebsitePanelOpen)}
      >
        {generatedWebsiteContent ? (
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-auto">
              <ProgressiveWebsiteDisplay
                content={generatedWebsiteContent}
                onClose={handleCloseWebsite}
                className="flex-1"
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Website Generated Yet</h3>
              <p className="text-gray-500 mb-4">Generate a website from your media analysis to view it here.</p>
              <button
                onClick={() => setIsWebsitePanelOpen(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Close Panel
              </button>
            </div>
          </div>
        )}
      </WebsiteTogglePanel>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-12">
        <div className="max-w-1600px mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                  VR
                </div>
                <h4 className="text-xl font-bold text-gray-900">VibeReality</h4>
              </div>
              <p className="text-gray-500 max-w-xs">
                Empowering creators with Antigravity AI technology to build immersive web experiences in seconds.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-4">Platform</h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Showcase</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 VibeReality Inc. • Powered by Antigravity AI</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-600">Privacy</a>
              <a href="#" className="hover:text-gray-600">Terms</a>
              <a href="#" className="hover:text-gray-600">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
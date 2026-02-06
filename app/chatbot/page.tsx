'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import WebsiteTogglePanel from '@/components/WebsiteTogglePanel';
import ProgressiveWebsiteDisplay from '@/components/ProgressiveWebsiteDisplay';
import { fetchImageResults } from '@/lib/search-utils';

interface Message {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: Date;
}

interface Conversation {
  id: string;
  createdAt: string;
  title: string;
  messages: Message[];
}

export default function ChatbotPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [theme, setTheme] = useState<'pure' | 'soft'>('pure'); // 'pure' (black) or 'soft' (dark gray)
    const [isInteracting, setIsInteracting] = useState(false);
    const [isToolsOpen, setIsToolsOpen] = useState(false);
    const [activeMode, setActiveMode] = useState<'none' | 'search' | 'image' | 'website'>('none');
    const [generatedWebsiteContent, setGeneratedWebsiteContent] = useState<string>('');
    const [isWebsitePanelOpen, setIsWebsitePanelOpen] = useState<boolean>(false);
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [latestWebsiteCode, setLatestWebsiteCode] = useState<{ page: string; css: string } | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleGenerateWebsite = (content: string) => {
        setGeneratedWebsiteContent(content);
        setIsWebsitePanelOpen(true); // Open the panel when website is generated
    };

    const handleCloseWebsite = () => {
        setGeneratedWebsiteContent('');
        setLatestWebsiteCode(null);
        setIsWebsitePanelOpen(false);
    };


    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Theme Persistence
    useEffect(() => {
        const savedTheme = localStorage.getItem('alex-chatbot-theme');
        if (savedTheme === 'pure' || savedTheme === 'soft') {
            setTheme(savedTheme as 'pure' | 'soft');
        }
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('alex-chatbot-theme', theme);
        }
    }, [theme]);


    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        let content = input;
        if (activeMode === 'search') content = `🔍 [SEARCH]: ${input}`;
        if (activeMode === 'image') content = `🖼️ [IMAGE SEARCH]: ${input}`;
        if (activeMode === 'website') content = `🌐 [GENERATE WEBSITE]: ${input}`;

        // Check if this is an image search request
        if (activeMode === 'image') {
            const userMessage: Message = {
                id: Date.now().toString(),
                role: 'user',
                content: `🖼️ Searching for images: ${input}`,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, userMessage]);
            setInput('');
            setActiveMode('none');
            setIsToolsOpen(false);
            setIsLoading(true);

            try {
                console.log(`🔍 Fetching images for: ${input}`);
                const imageUrls = await fetchImageResults(input);
                
                if (imageUrls.length === 0) {
                    const errorMessage: Message = {
                        id: (Date.now() + 1).toString(),
                        role: 'assistant',
                        content: `❌ No images found for "${input}". Try a different search term.`,
                        timestamp: new Date(),
                    };
                    setMessages((prev) => [...prev, errorMessage]);
                    setIsLoading(false);
                    return;
                }

                // Format images for display
                const imageContent = `✅ Found ${imageUrls.length} images for "${input}":\n\n${imageUrls
                    .slice(0, 10)
                    .map((url, idx) => `${idx + 1}. ![Image ${idx + 1}](${url})`)
                    .join('\n\n')}`;

                const assistantMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: imageContent,
                    timestamp: new Date(),
                };

                setMessages((prev) => [...prev, assistantMessage]);
            } catch (error) {
                console.error('Image search error:', error);
                const errorMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: '❌ Error searching for images. Please try again.',
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, errorMessage]);
            } finally {
                setIsLoading(false);
            }
            return;
        }

        // Check if this is a website generation request (either through mode or keywords)
        const isWebsiteRequest = activeMode === 'website' ||
                                /generate.*website|create.*website|build.*website|make.*website/i.test(input);

        if (isWebsiteRequest) {
            // Handle website generation directly without calling the chat API
            const userMessage: Message = {
                id: Date.now().toString(),
                role: 'user',
                content: `🌐 [WEBSITE GENERATION REQUEST]: ${input}`,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, userMessage]);
            setInput('');
            setActiveMode('none');
            setIsToolsOpen(false);

            // Generate website directly
            handleGenerateWebsite(input);
            return;
        }

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: content,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setActiveMode('none'); // Reset mode after sending
        setIsToolsOpen(false); // Close tools after sending

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: content, history: messages }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to get response');
            }

            const data = await response.json();

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.message,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={`min-h-screen flex flex-col font-sans selection:bg-gray-200 overflow-hidden relative ${isInteracting ? 'transition-colors duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'bg-black text-white' : 'bg-gray-100 text-gray-900'}`} style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}>

            {/* Animated Background Layers (Optimized for Smoothness) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Dark Layer */}
                <div className={`absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-gray-800/20 via-black to-black animate-spin-slow ${isInteracting ? 'transition-opacity duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'opacity-60' : 'opacity-0'}`} style={{ willChange: 'opacity' }}></div>

                {/* Light Layer */}
                <div className={`absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-gray-200/50 via-gray-100 to-gray-100 animate-spin-slow ${isInteracting ? 'transition-opacity duration-1000 ease-in-out' : ''} ${theme === 'soft' ? 'opacity-60' : 'opacity-0'}`} style={{ willChange: 'opacity' }}></div>

                {/* Noise (Overlay) */}
                <div className={`absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150 ${isInteracting ? 'transition-opacity duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'opacity-20' : 'opacity-[0.03]'}`}></div>
            </div>

            {/* Navbar */}
            <nav className={`sticky top-0 z-50 backdrop-blur-xl border-b bg-transparent ${isInteracting ? 'transition-all duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'border-white/5' : 'border-gray-200'}`}>
                <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2 group relative z-10">
                        {/* Logo */}
                        <div className={`w-8 h-8 group-hover:scale-105 ${isInteracting ? 'transition-all duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'text-white' : 'text-black'}`}>
                            <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                                <path d="M50 10C27.9 10 10 27.9 10 50C10 72.1 27.9 90 50 90C72.1 90 90 72.1 90 50C90 27.9 72.1 10 50 10ZM50 82C32.3 82 18 67.7 18 50C18 32.3 32.3 18 50 18C67.7 18 82 32.3 82 50C82 67.7 67.7 82 50 82Z" />
                                <path d="M72 28L28 72" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            </svg>
                        </div>
                        <span className={`text-2xl font-serif font-bold tracking-tight ${isInteracting ? 'transition-all duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'text-white group-hover:text-gray-300' : 'text-black group-hover:text-gray-600'}`}>Alex</span>
                    </Link>
                    <div className="flex items-center space-x-6 relative z-10">
                        {/* Theme Toggle */}
                        <button
                            onClick={() => {
                                setIsInteracting(true);
                                setTheme(theme === 'pure' ? 'soft' : 'pure');
                            }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center border ${isInteracting ? 'transition-all duration-1000 ease-in-out' : ''} ${theme === 'pure' ? 'text-gray-400 hover:text-white hover:bg-white/10 border-white/5' : 'text-gray-400 hover:text-black hover:bg-gray-100 border-gray-200'}`}
                            title={theme === 'pure' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        >
                            {theme === 'pure' ? (
                                <div className={`w-4 h-4 rounded-full bg-gray-600 ${isInteracting ? 'transition-colors duration-1000' : ''}`}></div>
                            ) : (
                                <div className={`w-4 h-4 rounded-full border-2 border-gray-400 ${isInteracting ? 'transition-colors duration-1000' : ''}`}></div>
                            )}
                        </button>

                        <Link href="/" className={`transition-all duration-1000 ease-in-out text-sm font-medium ${theme === 'pure' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>
                            Home
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col w-full  max-w-4xl mx-auto relative z-10">

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-8 space-y-8 scrollbar-hide pb-32">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center space-y-8 animate-fade-in">
                            <div className="relative group">
                                <div className={`absolute -inset-8 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-1000 ${theme === 'pure' ? 'bg-white/10' : 'bg-black/5'}`}></div>
                                <h1 className={`relative text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text select-none mt-4 transition-all duration-1000 ${theme === 'pure' ? 'bg-linear-to-b from-white via-gray-300 to-gray-700' : 'bg-linear-to-b from-black via-black/80 to-gray-400'}`}>
                                    alex
                                </h1>
                            </div>
                            <p className={`text-lg max-w-2xl mx-auto font-light tracking-wide transition-all duration-1000 ${theme === 'pure' ? 'text-gray-400' : 'text-gray-500'}`}>
                                Your intelligent companion. Ready to assist with anything.
                            </p>

                            {/* Hero Image */}
                            <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-2xl group transition-all duration-1000 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] mt-4 border border-white/5 h-64 bg-zinc-900">
                                <img
                                    src="https://www.stockvault.net/data/2016/03/27/191731/preview16.jpg"
                                    alt="Sentinel Eagle"
                                    className="w-full h-full object-cover transition-transform duration-4000ms ease-out group-hover:scale-110"
                                />
                                {/* Text Overlay */}
                                <div className="absolute bottom-3 left-4 z-20 text-[10px] uppercase tracking-widest font-bold text-white/70 pointer-events-none drop-shadow-md">
                                    Alpha 01 // Sentinel
                                </div>
                            </div>

                            {/* Suggestion Chips */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mx-auto mt-8">
                                {['Write a react component', 'Explain quantum computing', 'Debug my code', 'Creative writing'].map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => { setInput(suggestion); }}
                                        className={`px-4 py-3 border rounded-xl text-sm text-left transition-all duration-1000 backdrop-blur-sm group ${theme === 'pure'
                                            ? 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/20 text-gray-400 hover:text-white'
                                            : 'bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-600 hover:text-black shadow-sm'}`}
                                    >
                                        <span className="group-hover:translate-x-1 transition-transform inline-block">{suggestion}</span>
                                    </button>
                                ))}
                            </div>

                        </div>
                    ) : (
                        <div className="space-y-8">
                            {messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`flex w-full ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
                                >
                                    <div
                                        className={`max-w-[85%] sm:max-w-[75%] rounded-3xl px-6 py-16 text-base shadow-lg backdrop-blur-sm transition-all duration-1000 ${message.role === 'user'
                                            ? (theme === 'pure' ? 'bg-gray-100 text-black border border-transparent' : 'bg-[#e5e7eb] text-black border border-transparent')
                                            : (theme === 'pure' ? 'bg-white/5 text-white border border-white/10' : 'bg-white text-gray-800 border border-gray-200 shadow-sm')
                                            }`}
                                    >
                                        {message.role === 'assistant' && (
                                            <div className="flex items-center space-x-2 mb-2 opacity-60">
                                                <div className={`w-4 h-4 rounded-sm flex items-center justify-center text-[10px] font-bold border transition-all duration-1000 ${theme === 'pure' ? 'bg-white/10 text-white border-white/20' : 'bg-black text-white border-black'}`}>A</div>
                                                <span className={`text-xs font-semibold uppercase tracking-wider transition-all duration-1000 ${theme === 'pure' ? 'text-gray-400' : 'text-gray-500'}`}>Alex</span>
                                            </div>
                                        )}
                                        <div className={`prose max-w-none wrap-break-words leading-relaxed ${message.role === 'user'
                                            ? 'text-black prose-p:text-black prose-headings:text-black'
                                            : (theme === 'pure' ? 'text-white prose-invert' : 'text-gray-800')
                                            }`}>
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    img: (props) => {
                                                        const { node, ...otherProps } = props as any;
                                                        // Extract description from alt or original text
                                                        const altText = otherProps.alt || "Generated by Alex";

                                                        // Fix: Robust encoding for the Pollinations prompt
                                                        let finalSrc = otherProps.src || "";
                                                        const isAIImage = finalSrc.includes('pollinations.ai/p/');

                                                        if (isAIImage) {
                                                            const parts = finalSrc.split('/p/');
                                                            if (parts.length > 1) {
                                                                const promptAndQuery = parts[1].split('?');
                                                                const promptPart = promptAndQuery[0];
                                                                const queryPart = promptAndQuery[1] || "";

                                                                // Clean encoding: decode first to avoid double-encoding issues
                                                                const decodedPrompt = decodeURIComponent(promptPart).replace(/[\s\-_]+/g, '-');
                                                                const sanitizedPrompt = encodeURIComponent(decodedPrompt).replace(/%2D/g, '-');

                                                                finalSrc = `${parts[0]}/p/${sanitizedPrompt}${queryPart ? '?' + queryPart : '?width=1024&height=1024&seed=' + Math.floor(Math.random() * 1000)}`;
                                                            }
                                                        }

                                                        return (
                                                            <div className={`relative group my-8 overflow-hidden rounded-2xl border transition-all duration-700 hover:shadow-2xl aspect-video min-h-350px w-full max-w-700px mx-auto ${theme === 'pure' ? 'bg-zinc-900/50 border-white/10 hover:shadow-white/20' : 'bg-gray-100 border-gray-200 shadow-xl'} image-loading-pulse`}>
                                                                <div className="absolute inset-0 flex items-center justify-center -z-10 bg-linear-to-br from-transparent via-white/5 to-transparent animate-pulse" />
                                                                <img
                                                                    {...otherProps}
                                                                    src={finalSrc}
                                                                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                                                                    alt={altText}
                                                                    referrerPolicy="no-referrer"
                                                                    onLoad={(e) => {
                                                                        const img = e.target as HTMLImageElement;
                                                                        img.style.opacity = '1';
                                                                        img.parentElement?.classList.remove('image-loading-pulse');
                                                                    }}
                                                                    onError={(e) => {
                                                                        const img = e.target as HTMLImageElement;
                                                                        img.parentElement?.classList.remove('image-loading-pulse');
                                                                        img.parentElement?.classList.add('bg-red-900/10');
                                                                        img.style.display = 'none';
                                                                        const errorMsg = document.createElement('div');
                                                                        errorMsg.className = 'absolute inset-0 flex flex-col items-center justify-center text-red-500 text-sm p-4 text-center gap-2';

                                                                        if (isAIImage) {
                                                                            errorMsg.innerText = '⚠️ AI image blocked or prompt too complex.';
                                                                        } else {
                                                                            errorMsg.innerHTML = `
                                                                                <span class="font-medium">⚠️ Web image blocked by source</span>
                                                                                <a href="${finalSrc}" target="_blank" class="mt-2 text-blue-400 underline text-xs">View Original Image</a>
                                                                            `;
                                                                        }
                                                                        img.parentElement?.appendChild(errorMsg);
                                                                    }}
                                                                    style={{ opacity: 0, transition: 'opacity 1s ease-in-out' }}
                                                                />
                                                                {/* Floating Download Button */}
                                                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                                                    <a
                                                                        href={finalSrc}
                                                                        download="alex-generated-image.jpg"
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className={`p-2.5 rounded-full backdrop-blur-md border shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${theme === 'pure' ? 'bg-black/40 border-white/20 text-white' : 'bg-white/60 border-gray-200 text-black'}`}
                                                                        title="Download Image"
                                                                    >
                                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M7.5 12l4.5 4.5m0 0l4.5-4.5M12 3v13.5" />
                                                                        </svg>
                                                                    </a>
                                                                </div>
                                                                {/* Prompt Label */}
                                                                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-10 transform translate-y-2 group-hover:translate-y-0">
                                                                    <div className={`text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg border backdrop-blur-md inline-block shadow-lg ${theme === 'pure' ? 'bg-black/60 border-white/10 text-white/80' : 'bg-white/80 border-gray-200 text-black/80'}`}>
                                                                        Alex Vision • Premium Generation
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    },
                                                    code: (props) => {
                                                        const { inline, className, children } = props as any;
                                                        const match = /language-(\w+)/.exec(className || '');
                                                        return !inline ? (
                                                            <div className="relative group my-4">
                                                                <div className="absolute top-2 right-2 text-[10px] uppercase tracking-widest text-white/40 hidden group-hover:block">{match?.[1] || 'code'}</div>
                                                                <pre className={`p-4 rounded-xl overflow-x-auto text-sm font-mono border ${theme === 'pure' ? 'bg-black/40 border-white/10' : 'bg-gray-100 border-gray-200'}`}>
                                                                    <code className={className}>
                                                                        {children}
                                                                    </code>
                                                                </pre>
                                                            </div>
                                                        ) : (
                                                            <code className={`px-1.5 py-0.5 rounded-md text-sm font-mono ${theme === 'pure' ? 'bg-white/10' : 'bg-gray-200 text-black'}`}>
                                                                {children}
                                                            </code>
                                                        );
                                                    },
                                                    ul: ({ children }) => <ul className="list-disc ml-4 space-y-1 my-2">{children}</ul>,
                                                    ol: ({ children }) => <ol className="list-decimal ml-4 space-y-1 my-2">{children}</ol>,
                                                    p: ({ children }) => <div className="mb-2 last:mb-0">{children}</div>,
                                                    h1: ({ children }) => <h1 className="text-xl font-bold mb-2 mt-4">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="text-lg font-bold mb-2 mt-3">{children}</h2>,
                                                    h3: ({ children }) => <h3 className="text-md font-bold mb-1 mt-2">{children}</h3>,
                                                    a: ({ node, ...props }) => <a {...props} className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer" />,
                                                }}
                                            >
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start w-full animate-pulse">
                                    <div className={`transition-all duration-1000 ${theme === 'pure' ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'} border rounded-3xl px-6 py-4 flex items-center space-x-3`}>
                                        {messages[messages.length - 1]?.content.includes('[SEARCH]') ? (
                                            <div className="flex items-center space-x-2">
                                                <svg className="w-4 h-4 animate-spin text-blue-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                                <span className={`text-xs font-medium ${theme === 'pure' ? 'text-gray-400' : 'text-gray-500'}`}>Searching the web...</span>
                                            </div>
                                        ) : messages[messages.length - 1]?.content.includes('[GENERATE IMAGE]') ? (
                                            <div className="flex items-center space-x-2">
                                                <svg className="w-4 h-4 animate-pulse text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                <span className={`text-xs font-medium ${theme === 'pure' ? 'text-gray-400' : 'text-gray-500'}`}>Generating masterpiece...</span>
                                            </div>
                                        ) : (
                                            <div className="flex space-x-1">
                                                <span className={`w-1.5 h-1.5 rounded-full animate-bounce transition-all duration-1000 ${theme === 'pure' ? 'bg-gray-400' : 'bg-gray-800'}`}></span>
                                                <span className={`w-1.5 h-1.5 rounded-full animate-bounce delay-100 transition-all duration-1000 ${theme === 'pure' ? 'bg-gray-400' : 'bg-gray-800'}`}></span>
                                                <span className={`w-1.5 h-1.5 rounded-full animate-bounce delay-200 transition-all duration-1000 ${theme === 'pure' ? 'bg-gray-400' : 'bg-gray-800'}`}></span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Floating Input Bar */}
                <div className={`sticky bottom-0 w-full px-4 pb-20 pt-10 bg-linear-to-t pointer-events-none z-50 transition-all duration-1000 ease-in-out ${theme === 'pure' ? 'from-black via-black/90' : 'from-gray-100 via-gray-100/90'} to-transparent`}>
                    <div className="max-w-3xl mx-auto pointer-events-auto relative">
                        <div className={`backdrop-blur-2xl border rounded-[28px] p-1.5 pr-2 pl-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-end transition-all duration-1000 ease-in-out focus-within:ring-1 ${theme === 'pure'
                            ? 'bg-gray-900/60 border-white/10 hover:bg-gray-900/80 focus-within:bg-gray-900/90 focus-within:border-white/20 ring-white/10'
                            : 'bg-white/95 border-gray-200 hover:bg-white focus-within:bg-white focus-within:border-gray-300 ring-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.08)]'}`}>

                            {/* Left Tools (Expandable) */}
                            <div className="flex items-center pb-2 mr-1 relative">
                                <button
                                    onClick={() => setIsToolsOpen(!isToolsOpen)}
                                    className={`p-2 rounded-full transition-all duration-300 ${isToolsOpen ? 'rotate-45' : 'rotate-0'} ${theme === 'pure' ? 'text-gray-400 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:text-black hover:bg-gray-100'}`}
                                    title="More Tools"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                </button>

                                <div className={`flex items-center transition-all duration-500 ease-out overflow-hidden ${isToolsOpen ? 'max-w-150px opacity-100 ml-1' : 'max-w-0 opacity-0 ml-0'}`}>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                setMessages(prev => [...prev, {
                                                    id: Date.now().toString(),
                                                    role: 'assistant',
                                                    content: `📎 File interpreted: **${file.name}**. I'm ready to discuss this file with you.`,
                                                    timestamp: new Date()
                                                }]);
                                            }
                                        }}
                                    />
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`p-2 rounded-full transition-all duration-300 ${theme === 'pure' ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-black hover:bg-gray-100'}`}
                                        title="Attach File"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                                    </button>
                                    <button
                                        onClick={() => setActiveMode(activeMode === 'search' ? 'none' : 'search')}
                                        className={`p-2 rounded-full transition-all duration-300 ${activeMode === 'search' ? 'text-blue-400 bg-blue-500/10' : (theme === 'pure' ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-black hover:bg-gray-100')}`}
                                        title="Web Search"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a10 10 0 00-10-10m10 10H3m10 10a10 10 0 01-10-10m10 10c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a10 10 0 0110-10" /></svg>
                                    </button>
                                    <button
                                        onClick={() => setActiveMode(activeMode === 'image' ? 'none' : 'image')}
                                        className={`p-2 rounded-full transition-all duration-300 ${activeMode === 'image' ? 'text-purple-400 bg-purple-500/10' : (theme === 'pure' ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-black hover:bg-gray-100')}`}
                                        title="Generate Image"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </button>
                                    <button
                                        onClick={() => setActiveMode(activeMode === 'website' ? 'none' : 'website')}
                                        className={`p-2 rounded-full transition-all duration-300 ${activeMode === 'website' ? 'text-green-400 bg-green-500/10' : (theme === 'pure' ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-black hover:bg-gray-100')}`}
                                        title="Generate Website"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a10 10 0 00-10-10m10 10H3m10 10a10 10 0 01-10-10m10 10c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a10 10 0 0110-10" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Text Input Area */}
                            <div className="flex-1 flex flex-col">
                                {activeMode !== 'none' && (
                                    <div className={`px-2 pt-1 text-[10px] font-bold uppercase tracking-widest ${activeMode === 'search' ? 'text-blue-400' : activeMode === 'image' ? 'text-purple-400' : 'text-green-400'}`}>
                                        {activeMode === 'search' ? 'Web Search Mode Active' : activeMode === 'image' ? 'Image Generation Mode Active' : 'Website Generation Mode Active'}
                                    </div>
                                )}
                                <textarea
                                    ref={(el) => {
                                        if (el) {
                                            // Auto-resize the textarea based on content
                                            el.style.height = 'auto';
                                            el.style.height = el.scrollHeight + 'px';

                                            // Limit max height to prevent it from becoming too tall
                                            if (el.scrollHeight > 200) {
                                                el.style.overflowY = 'scroll';
                                                el.style.maxHeight = '200px';
                                            } else {
                                                el.style.overflowY = 'hidden';
                                            }
                                        }
                                    }}
                                    value={input}
                                    onChange={(e) => {
                                        setInput(e.target.value);

                                        // Auto-resize the textarea based on content
                                        e.target.style.height = 'auto';
                                        e.target.style.height = e.target.scrollHeight + 'px';

                                        // Limit max height to prevent it from becoming too tall
                                        if (e.target.scrollHeight > 200) {
                                            e.target.style.overflowY = 'scroll';
                                            e.target.style.maxHeight = '200px';
                                        } else {
                                            e.target.style.overflowY = 'hidden';
                                        }
                                    }}
                                    onKeyPress={handleKeyPress}
                                    placeholder={activeMode === 'search' ? "I'm searching the web for..." : (activeMode === 'image' ? "Describe the image you want to generate..." : "Ask Alex...")}
                                    rows={1}
                                    className={`bg-transparent border-none outline-none text-lg py-3 min-h-48px resize-none scrollbar-hide w-full ${theme === 'pure' ? 'text-white placeholder-gray-500' : 'text-black placeholder-gray-400'}`}
                                    style={{
                                        lineHeight: '1.5',
                                        maxHeight: '200px',
                                        overflowY: 'auto'
                                    }}
                                />
                            </div>

                            {/* Send Button */}
                            <div className="pb-1 pl-2">
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isLoading}
                                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${input.trim()
                                        ? (theme === 'pure' ? 'bg-white text-black hover:scale-110' : 'bg-black text-white hover:scale-110')
                                        : (theme === 'pure' ? 'bg-white/5 text-gray-600 cursor-not-allowed' : 'bg-gray-200 text-gray-400 cursor-not-allowed')
                                        }`}
                                >
                                    {isLoading ? (
                                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    ) : (
                                        <svg className="w-5 h-5 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="text-center mt-3">
                            <p className="text-[10px] text-gray-600 tracking-wide uppercase font-medium">Alex AI • Research Preview</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Styles */}
            <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        @keyframes slide-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
        }

        /* Image Loading Effects */
        .image-loading-pulse {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 200% 100%;
          animation: pulse-shimmer 2s infinite;
        }
        @keyframes pulse-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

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
                <p className="text-gray-500 mb-4">Generate a website from your prompts to view it here.</p>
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
        </div>
    );
}

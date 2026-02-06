'use client';

import React, { useState, useRef, useCallback } from 'react';

interface DragDropCopyProps {
  onContentCopied: (content: string) => void;
}

const DragDropCopy: React.FC<DragDropCopyProps> = ({ onContentCopied }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const file = files[0];
    if (file) {
      setSelectedFile(file);

      // Create a temporary URL for the file to be copied
      const url = URL.createObjectURL(file);
      onContentCopied(url);

      // Also copy the filename to clipboard as a fallback
      navigator.clipboard.writeText(file.name)
        .then(() => {
          console.log('Filename copied to clipboard');
        })
        .catch(err => {
          console.error('Failed to copy filename: ', err);
        });
    }
  };

  const copyToClipboard = () => {
    if (selectedFile) {
      // For this implementation, we'll copy the file name as a placeholder
      navigator.clipboard.writeText(selectedFile.name)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000); // Reset copied status after 2 seconds
        })
        .catch(err => {
          console.error('Failed to copy: ', err);
        });
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <form 
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
          dragActive 
            ? 'border-blue-400 bg-blue-50/50' 
            : 'border-gray-300 hover:border-blue-300 hover:bg-blue-25'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          onChange={handleChange}
          accept="image/*,video/*"
          className="hidden"
          id="file-upload"
        />

        <label htmlFor="file-upload" className="cursor-pointer">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-linear-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                ></path>
              </svg>
            </div>

            <p className="font-medium text-gray-700 text-lg mb-2">
              Drag & drop your file here
            </p>
            <p className="text-gray-500 mb-4">
              or click to browse
            </p>
            <p className="text-sm text-gray-400">
              Supports images and videos (JPG, PNG, MP4, MOV)
            </p>
          </div>
        </label>
      </form>

      {selectedFile && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg flex justify-between items-center">
          <div className="flex items-center">
            <div className="mr-3">
              {selectedFile.type.startsWith('image/') ? (
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              ) : (
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
              )}
            </div>
            <div>
              <p className="text-gray-700 font-medium truncate max-w-xs">{selectedFile.name}</p>
              <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={copyToClipboard}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                copied 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
            
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 transition-colors font-medium px-4 py-2 rounded-md hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DragDropCopy;
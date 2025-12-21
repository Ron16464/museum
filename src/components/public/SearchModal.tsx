"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X, Search as SearchIcon, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    router.push(`/search?q=${encodeURIComponent(query)}`);
    onClose();
    setIsSearching(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center px-4 py-4 border-b border-neutral-100">
            <SearchIcon className="w-5 h-5 text-neutral-400 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search artists, movements, or artworks..."
              className="flex-1 bg-transparent text-lg placeholder-neutral-400 focus:outline-none text-neutral-900"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-1 hover:bg-neutral-100 rounded-full transition-colors ml-2"
            >
              <X className="w-5 h-5 text-neutral-500" />
            </button>
          </div>
          
          {/* Quick suggestions or recent searches could go here */}
          <div className="bg-neutral-50 px-4 py-3 text-xs text-neutral-500 flex justify-between items-center">
            <span>Press Enter to search</span>
            <span className="bg-white border border-neutral-200 rounded px-1.5 py-0.5">ESC</span>
          </div>
        </form>
      </div>
    </div>
  );
}

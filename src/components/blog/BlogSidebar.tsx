'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';

interface BlogSidebarProps {
  className?: string;
}

export default function BlogSidebar({ className = '' }: BlogSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    // Add existing params except search and page
    searchParams.forEach((value, key) => {
      if (key !== 'search' && key !== 'page') {
        params.set(key, value);
      }
    });

    // Add search if it has value
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim());
    }

    const queryString = params.toString();
    router.push(`/blog${queryString ? `?${queryString}` : ''}`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    const params = new URLSearchParams();
    
    // Keep all params except search and page
    searchParams.forEach((value, key) => {
      if (key !== 'search' && key !== 'page') {
        params.set(key, value);
      }
    });

    const queryString = params.toString();
    router.push(`/blog${queryString ? `?${queryString}` : ''}`);
  };

  if (!mounted) {
    return (
      <aside className={`space-y-8 ${className}`}>
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="h-6 bg-gray-200 rounded w-20 mb-6 animate-pulse"></div>
          <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
        </div>
      </aside>
    );
  }

  return (
    <aside className={`space-y-8 ${className}`}>
      {/* Enhanced Search */}
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <Search className="w-5 h-5 text-white" />
            </div>
            Search Articles
          </h2>
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="text-sm text-red-600 hover:text-red-700 flex items-center bg-red-50 px-3 py-2 rounded-lg hover:bg-red-100 transition-all duration-300"
            >
              <X className="w-4 h-4 mr-2" />
              Clear
            </button>
          )}
        </div>

        <form onSubmit={handleSearch} className="relative">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search for articles, topics, metro systems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-20 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl bg-gray-50 focus:bg-white group-hover:border-gray-300"
            />
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center gap-2 pr-3">
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
                  title="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-sm"
              >
                Search
              </button>
            </div>
          </div>
          
          
        </form>
      </div>

      
    </aside>
  );
}
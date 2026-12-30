'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BlogPost, Category, Tag, BlogPostsResponse } from '@/types/blog';




interface BlogPageProps {}

function BlogPageContent({}: BlogPageProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const searchParams = useSearchParams();
  const router = useRouter();

  // Breadcrumb items
  const breadcrumbItems = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
  ];

  useEffect(() => {
    // Get URL parameters
    const page = parseInt(searchParams.get('page') || '1');
    const search = searchParams.get('search') || '';

    setCurrentPage(page);
    setSearchQuery(search);

    fetchPosts(page, search);
  }, [searchParams]);

  const fetchPosts = async (
    page: number = 1,
    search: string = ''
  ) => {
    try {
      setSearchLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        status: 'published',
        sort: 'created_at',
        order: 'desc',
      });

      if (search) params.append('search', search);

      const response = await fetch(`/api/blog/posts?${params}`);
      const result = await response.json();
      
      if (result.success && result.data) {
        const data = result.data;
        setPosts(data.posts || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      } else {
        console.error('API Error:', result.error || 'Unknown error');
        setPosts([]);
        setTotal(0);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateURL({ search: searchQuery, page: '1' });
  };

  const updateURL = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams.toString());
    
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });

    router.push(`/blog?${newParams.toString()}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatReadingTime = (minutes: number) => {
    return `${minutes} min read`;
  };

  const clearSearch = () => {
    setSearchQuery('');
    router.push('/blog');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Rail Metro Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover News, insights, and stories about indian rail metro systems and technology.
          </p>
        </div>

        {/* Enhanced Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-12 border border-gray-100">
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
            <div className="flex items-center border-2 border-gray-200 rounded-2xl focus-within:ring-4 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl bg-gray-50 focus-within:bg-white hover:border-gray-300 group">
              <div className="flex items-center pl-5">
                <svg className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search for articles, topics, metro systems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-4 text-lg bg-transparent border-0 focus:outline-none focus:ring-0"
              />
              <div className="flex items-center gap-2 pr-3">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100 flex items-center justify-center"
                    title="Clear search"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <button
                  type="submit"
                  disabled={searchLoading}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5rem rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center"
                >
                  {searchLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Searching...</span>
                    </div>
                  ) : (
                    'Search'
                  )}
                </button>
              </div>
            </div>
            
            {/* Search suggestions or quick filters could go here */}
            {searchQuery && (
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                <span>Searching for:</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                  "{searchQuery}"
                </span>
              </div>
            )}
          </form>
        </div>

        {/* Loading State */}
        {loading && posts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {searchQuery ? 'No articles found' : 'No articles available'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? `We couldn't find any articles matching "${searchQuery}". Try different keywords or browse all articles.`
                : 'There are no published articles at the moment. Check back soon for new content!'
              }
            </p>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                View All Articles
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Posts Grid/List */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto" 
              : "space-y-8 max-w-4xl mx-auto"
            }>
              {posts.map((post) => (
                <article
                  key={post.id}
                  className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group ${
                    viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                  }`}
                >
                  {/* Featured Image */}
                  <div className={`relative overflow-hidden rounded-t-lg ${
                    viewMode === 'list' 
                      ? 'sm:w-80 sm:flex-shrink-0 h-48 sm:h-56 sm:rounded-l-lg sm:rounded-t-none' 
                      : 'h-48 w-full aspect-video'
                  }`}>
                    {post.featured_image && post.featured_image.file_url ? (
                      <img
                        src={post.featured_image.file_url}
                        alt={post.featured_image.alt_text || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                      </div>
                    )}
                    {post.is_featured && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <time dateTime={post.published_at || post.created_at}>
                        {formatDate(post.published_at || post.created_at)}
                      </time>
                      {post.reading_time && (
                        <>
                          <span>•</span>
                          <span>{formatReadingTime(post.reading_time)}</span>
                        </>
                      )}
                      {post.view_count && (
                        <>
                          <span>•</span>
                          <span>{post.view_count} views</span>
                        </>
                      )}
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    {post.excerpt && (
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {post.author_name && (
                          <span className="text-sm text-gray-600">
                            By {post.author_name}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                      >
                        Read more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-12">
                <nav className="flex items-center gap-2">
                  {/* Previous Button */}
                  {currentPage > 1 && (
                    <Link
                      href={`/blog?${new URLSearchParams({ 
                        ...Object.fromEntries(searchParams.entries()), 
                        page: (currentPage - 1).toString() 
                      }).toString()}`}
                      className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Previous
                    </Link>
                  )}

                  {/* Page Numbers */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                    if (pageNum > totalPages) return null;
                    
                    return (
                      <Link
                        key={pageNum}
                        href={`/blog?${new URLSearchParams({ 
                          ...Object.fromEntries(searchParams.entries()), 
                          page: pageNum.toString() 
                        }).toString()}`}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          pageNum === currentPage
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-600 bg-white border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </Link>
                    );
                  })}

                  {/* Next Button */}
                  {currentPage < totalPages && (
                    <Link
                      href={`/blog?${new URLSearchParams({ 
                        ...Object.fromEntries(searchParams.entries()), 
                        page: (currentPage + 1).toString() 
                      }).toString()}`}
                      className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Next
                    </Link>
                  )}
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogPageContent />
    </Suspense>
  );
}
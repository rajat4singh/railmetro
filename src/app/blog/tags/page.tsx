import { Metadata } from 'next';
import Link from 'next/link';
import { Tag, FileText } from 'lucide-react';
import { BlogPostService } from '@/services/blog';

export const metadata: Metadata = {
  title: 'Blog Tags | RailMetro',
  description: 'Browse all blog tags on RailMetro. Find posts by specific topics, metro systems, cities, and transportation themes.',
  keywords: ['blog tags', 'metro topics', 'transportation tags', 'travel topics', 'metro systems'],
  openGraph: {
    title: 'Blog Tags | RailMetro',
    description: 'Browse all blog tags on RailMetro. Find posts by specific topics, metro systems, cities, and transportation themes.',
    url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/tags`,
    siteName: 'RailMetro',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Blog Tags | RailMetro',
    description: 'Browse all blog tags on RailMetro. Find posts by specific topics, metro systems, cities, and transportation themes.',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/tags`,
  },
};

export default async function TagsPage() {
  try {
    const tagsData = await BlogPostService.getTags({ limit: 200 });
    const tags = tagsData.tags || [];

    // Sort tags by post count (descending) and then alphabetically
    const sortedTags = tags.sort((a, b) => {
      if (b.post_count !== a.post_count) {
        return b.post_count - a.post_count;
      }
      return a.name.localeCompare(b.name);
    });

    // Calculate tag sizes for cloud effect
    const maxCount = Math.max(...tags.map(tag => tag.post_count));
    const minCount = Math.min(...tags.map(tag => tag.post_count));
    
    const getTagSize = (count: number) => {
      if (maxCount === minCount) return 'text-base';
      
      const ratio = (count - minCount) / (maxCount - minCount);
      if (ratio > 0.8) return 'text-2xl';
      if (ratio > 0.6) return 'text-xl';
      if (ratio > 0.4) return 'text-lg';
      if (ratio > 0.2) return 'text-base';
      return 'text-sm';
    };

    const getTagColor = (count: number) => {
      if (maxCount === minCount) return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      
      const ratio = (count - minCount) / (maxCount - minCount);
      if (ratio > 0.8) return 'bg-blue-600 text-white hover:bg-blue-700';
      if (ratio > 0.6) return 'bg-blue-500 text-white hover:bg-blue-600';
      if (ratio > 0.4) return 'bg-blue-200 text-blue-800 hover:bg-blue-300';
      if (ratio > 0.2) return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Tags</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our blog posts by tags. Find content about specific metro systems, cities, 
              transportation topics, and travel themes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {tags.length > 0 ? (
                <>
                  {/* Tag Cloud */}
                  <div className="bg-white rounded-lg shadow-sm border p-8 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                      <Tag className="w-6 h-6 mr-2 text-blue-600" />
                      Tag Cloud
                    </h2>
                    <div className="flex flex-wrap gap-3 justify-center">
                      {sortedTags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={`/blog/tag/${tag.slug}`}
                          className={`inline-flex items-center px-4 py-2 rounded-full font-medium transition-all duration-200 ${getTagSize(tag.post_count)} ${getTagColor(tag.post_count)}`}
                          title={`${tag.post_count} posts`}
                        >
                          {tag.name}
                          <span className="ml-2 text-xs opacity-75">
                            ({tag.post_count})
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Alphabetical List */}
                  <div className="bg-white rounded-lg shadow-sm border p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">All Tags</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {sortedTags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={`/blog/tag/${tag.slug}`}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
                        >
                          <div className="flex items-center">
                            <Tag className="w-4 h-4 mr-2 text-gray-400 group-hover:text-blue-600" />
                            <span className="font-medium">{tag.name}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <FileText className="w-3 h-3 mr-1" />
                            <span>{tag.post_count}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Popular Tags */}
                  {tags.length > 10 && (
                    <div className="bg-white rounded-lg shadow-sm border p-8 mt-8">
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Most Popular Tags</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {sortedTags.slice(0, 10).map((tag, index) => (
                          <Link
                            key={tag.id}
                            href={`/blog/tag/${tag.slug}`}
                            className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-colors group"
                          >
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                                {index + 1}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900 group-hover:text-blue-700">
                                  {tag.name}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {tag.post_count} {tag.post_count === 1 ? 'post' : 'posts'}
                                </div>
                              </div>
                            </div>
                            <Tag className="w-5 h-5 text-blue-600" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No Tags Found</h3>
                  <p className="text-gray-600">
                    There are no blog tags available at the moment.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
             
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading tags:', error);
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Tags</h1>
            <p className="text-gray-600">
              Sorry, we couldn't load the tags at this time. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }
}
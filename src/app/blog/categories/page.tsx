import { Metadata } from 'next';
import Link from 'next/link';
import { Folder, FileText } from 'lucide-react';
import { BlogPostService } from '@/services/blog';


export const metadata: Metadata = {
  title: 'Blog Categories | RailMetro',
  description: 'Browse all blog categories on RailMetro. Find posts about metro systems, travel guides, transportation updates, and more.',
  keywords: ['blog categories', 'metro topics', 'transportation', 'travel guides', 'metro systems'],
  openGraph: {
    title: 'Blog Categories | RailMetro',
    description: 'Browse all blog categories on RailMetro. Find posts about metro systems, travel guides, transportation updates, and more.',
    url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/categories`,
    siteName: 'RailMetro',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Blog Categories | RailMetro',
    description: 'Browse all blog categories on RailMetro. Find posts about metro systems, travel guides, transportation updates, and more.',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/categories`,
  },
};

export default async function CategoriesPage() {
  try {
    const categoriesData = await BlogPostService.getCategories({ limit: 100 });
    const categories = categoriesData.categories || [];

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Categories</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our blog posts organized by categories. Find content about metro systems, 
              travel guides, transportation updates, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {categories.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow p-6"
                    >
                      <Link
                        href={`/blog/category/${category.slug}`}
                        className="block group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                              <Folder className="w-6 h-6 text-blue-600" />
                            </div>
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <FileText className="w-4 h-4 mr-1" />
                            <span>{category.post_count} posts</span>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {category.name}
                        </h3>
                        
                        {category.description && (
                          <p className="text-gray-600 line-clamp-3">
                            {category.description}
                          </p>
                        )}
                        
                        <div className="mt-4 text-blue-600 group-hover:text-blue-800 font-medium text-sm">
                          View posts →
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No Categories Found</h3>
                  <p className="text-gray-600">
                    There are no blog categories available at the moment.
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
    console.error('Error loading categories:', error);
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Categories</h1>
            <p className="text-gray-600">
              Sorry, we couldn't load the categories at this time. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }
}
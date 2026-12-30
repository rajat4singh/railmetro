import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowLeft, Folder } from 'lucide-react';
import { BlogPostService } from '@/services/blog';
import BlogPostCard from '@/components/blog/BlogPostCard';
import Pagination from '@/components/blog/Pagination';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const category = await BlogPostService.getCategoryBySlug(resolvedParams.slug);
    
    if (!category) {
      return {
        title: 'Category Not Found | RailMetro Blog',
        description: 'The requested category could not be found.'
      };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com';
    const categoryUrl = `${baseUrl}/blog/category/${category.slug}`;
    
    return {
      title: `${category.name} | RailMetro Blog`,
      description: category.description || `Read all posts about ${category.name} on RailMetro Blog. Find the latest updates, guides, and insights.`,
      keywords: [category.name, 'metro', 'transportation', 'travel', 'blog'],
      openGraph: {
        title: `${category.name} | RailMetro Blog`,
        description: category.description || `Read all posts about ${category.name} on RailMetro Blog.`,
        url: categoryUrl,
        siteName: 'RailMetro',
        type: 'website',
      },
      twitter: {
        card: 'summary',
        title: `${category.name} | RailMetro Blog`,
        description: category.description || `Read all posts about ${category.name} on RailMetro Blog.`,
      },
      alternates: {
        canonical: categoryUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Category | RailMetro Blog',
      description: 'Browse blog posts by category on RailMetro'
    };
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = parseInt(resolvedSearchParams.page || '1', 10);
  const postsPerPage = 12;

  try {
    const resolvedParams = await params;
    // Get category details
    const category = await BlogPostService.getCategoryBySlug(resolvedParams.slug);
    
    if (!category) {
      notFound();
    }

    // Get posts for this category
    const postsData = await BlogPostService.getPosts({
      page: currentPage,
      limit: postsPerPage,
      category: category.slug,
      status: 'published'
    });

    const { posts, total, page, limit, totalPages } = postsData;
    const pagination = { total, page, limit, totalPages };

    // Generate structured data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.name} - RailMetro Blog`,
      description: category.description || `Posts about ${category.name}`,
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/blog/category/${category.slug}`,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: pagination.total,
        itemListElement: posts.map((post, index) => ({
          '@type': 'BlogPosting',
          position: index + 1,
          headline: post.title,
          description: post.excerpt,
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/blog/${post.slug}`,
          datePublished: post.published_at,
          author: {
            '@type': 'Person',
            name: post.author_name
          }
        }))
      }
    };

    return (
      <>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <div className="min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <div className="mb-6">
              <nav className="flex items-center space-x-2 text-sm text-gray-500">
                <Link href="/blog" className="hover:text-blue-600 transition-colors">
                  Blog
                </Link>
                <span>/</span>
                <Link href="/blog/categories" className="hover:text-blue-600 transition-colors">
                  Categories
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">{category.name}</span>
              </nav>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Folder className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
              {category.description && (
                <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
                  {category.description}
                </p>
              )}
              <p className="text-gray-500">
                {pagination.total} {pagination.total === 1 ? 'post' : 'posts'} in this category
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {posts.length > 0 ? (
                  <>
                    {/* Posts Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {posts.map((post) => (
                        <BlogPostCard
                          key={post.id}
                          post={post}
                          showCategories={false}
                          showTags={true}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    <Pagination
                      currentPage={currentPage}
                      totalPages={pagination.totalPages}
                      basePath={`/blog/category/${category.slug}`}
                      className="mt-8"
                    />
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-gray-900 mb-2">No Posts Found</h3>
                    <p className="text-gray-600 mb-6">
                      There are no published posts in the "{category.name}" category yet.
                    </p>
                    <Link
                      href="/blog"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Blog
                    </Link>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                
              </div>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('Error loading category page:', error);
    notFound();
  }
}
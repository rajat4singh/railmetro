import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Tag } from 'lucide-react';
import { BlogPostService } from '@/services/blog';
import BlogPostCard from '@/components/blog/BlogPostCard';
import Pagination from '@/components/blog/Pagination';

interface TagPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const tag = await BlogPostService.getTagBySlug(resolvedParams.slug);
    
    if (!tag) {
      return {
        title: 'Tag Not Found | RailMetro Blog',
        description: 'The requested tag could not be found.'
      };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com';
    const tagUrl = `${baseUrl}/blog/tag/${tag.slug}`;
    
    return {
      title: `${tag.name} | RailMetro Blog`,
      description: `Read all posts tagged with "${tag.name}" on RailMetro Blog. Find the latest updates, guides, and insights about ${tag.name}.`,
      keywords: [tag.name, 'metro', 'transportation', 'travel', 'blog'],
      openGraph: {
        title: `${tag.name} | RailMetro Blog`,
        description: `Read all posts tagged with "${tag.name}" on RailMetro Blog.`,
        url: tagUrl,
        siteName: 'RailMetro',
        type: 'website',
      },
      twitter: {
        card: 'summary',
        title: `${tag.name} | RailMetro Blog`,
        description: `Read all posts tagged with "${tag.name}" on RailMetro Blog.`,
      },
      alternates: {
        canonical: tagUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Tag | RailMetro Blog',
      description: 'Browse blog posts by tag on RailMetro'
    };
  }
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = parseInt(resolvedSearchParams.page || '1', 10);
  const postsPerPage = 12;

  try {
    const resolvedParams = await params;
    // Get tag details
    const tag = await BlogPostService.getTagBySlug(resolvedParams.slug);
    
    if (!tag) {
      notFound();
    }

    // Get posts for this tag
    const postsData = await BlogPostService.getPosts({
      page: currentPage,
      limit: postsPerPage,
      tag: tag.slug,
      status: 'published'
    });

    const { posts, total, page, limit, totalPages } = postsData;
    const pagination = { total, page, limit, totalPages };

    // Generate structured data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${tag.name} - RailMetro Blog`,
      description: `Posts tagged with ${tag.name}`,
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/blog/tag/${tag.slug}`,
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
                <Link href="/blog/tags" className="hover:text-blue-600 transition-colors">
                  Tags
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">{tag.name}</span>
              </nav>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Tag className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">#{tag.name}</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
                Explore all posts tagged with "{tag.name}". Find related content and discover new insights.
              </p>
              <p className="text-gray-500">
                {pagination.total} {pagination.total === 1 ? 'post' : 'posts'} with this tag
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
                          showCategories={true}
                          showTags={false}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    <Pagination
                      currentPage={currentPage}
                      totalPages={pagination.totalPages}
                      basePath={`/blog/tag/${tag.slug}`}
                      className="mt-8"
                    />
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-gray-900 mb-2">No Posts Found</h3>
                    <p className="text-gray-600 mb-6">
                      There are no published posts with the tag "{tag.name}" yet.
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
    console.error('Error loading tag page:', error);
    notFound();
  }
}
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Clock, Eye, User, Tag as TagIcon } from 'lucide-react';
import { BlogPostService } from '@/services/blog';
import RelatedArticles from '@/components/blog/RelatedArticles';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateBlogPostStructuredData, generateBlogBreadcrumbStructuredData } from '@/lib/blog-structured-data';
import '../blog-headings.css';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const post = await BlogPostService.getBySlug(resolvedParams.slug);
    
    if (!post || post.status !== 'published') {
      return {
        title: 'Post Not Found | RailMetro Blog',
        description: 'The requested blog post could not be found.',
      };
    }

    return {
      title: post.meta_title || `${post.title}`,
      description: post.meta_description || post.excerpt || `Read about ${post.title} on RailMetro Blog`,
      keywords: post.seo_focus_keyword ? [post.seo_focus_keyword, ...post.tags?.map(tag => tag.name) || []] : post.tags?.map(tag => tag.name),
      authors: [{ name: post.author_name }],
      openGraph: {
        title: post.title,
        description: post.excerpt || `Read about ${post.title} on RailMetro Blog`,
        url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/${post.slug}`,
        siteName: 'RailMetro',
        type: 'article',
        publishedTime: post.published_at || undefined,
        modifiedTime: post.updated_at,
        authors: [post.author_name],
        tags: post.tags?.map(tag => tag.name),
        images: post.featured_image ? [{
          url: post.featured_image.file_url,
          alt: post.featured_image.alt_text || post.title,
        }] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt || `Read about ${post.title} on RailMetro Blog`,
        images: post.featured_image ? [post.featured_image.file_url] : undefined,
      },
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/${post.slug}`,
        types: {
          'application/rss+xml': [
            {
              url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/feed.xml`,
              title: 'RailMetro Blog RSS Feed',
            },
          ],
        },
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Blog Post | RailMetro',
      description: 'Read the latest blog post on RailMetro.',
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const resolvedParams = await params;
    const post = await BlogPostService.getBySlug(resolvedParams.slug);
    
    if (!post || post.status !== 'published') {
      notFound();
    }

    // Increment view count
    await BlogPostService.incrementViewCount(post.id);

    // Get related posts
    const relatedPosts = await BlogPostService.getRelatedPosts(post.id, 4);

    // Format date
    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    };

    // Format reading time
    const formatReadingTime = (minutes: number) => {
      return `${minutes} min read`;
    };

    // Breadcrumb items
    const breadcrumbItems = [
      { href: '/', label: 'Home' },
      { href: '/blog', label: 'Blog' },
      { href: `/blog/${post.slug}`, label: post.title },
    ];

    // Generate structured data
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com';
    const blogPostStructuredData = generateBlogPostStructuredData(post, baseUrl);
    const breadcrumbStructuredData = generateBlogBreadcrumbStructuredData(post, baseUrl);

    return (
      <>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
        />
        
        <div className="min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumbs */}
            <Breadcrumbs items={breadcrumbItems} />

            <div className="flex flex-col lg:flex-row gap-8 mt-8">
              {/* Main Content */}
              <div className="lg:w-2/3">
                <article className="bg-white rounded-lg shadow-sm border overflow-hidden">
                  {/* Featured Image */}
                  {post.featured_image && (
                    <div className="relative w-full aspect-[16/6] overflow-hidden">
                      <img
                        src={post.featured_image.file_url}
                        alt={post.featured_image.alt_text || post.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}

                  <div className="p-8">
                    {/* Category */}
                    {post.category && (
                      <div className="mb-4">
                        <Link
                          href={`/blog/category/${post.category.slug}`}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                        >
                          {post.category.name}
                        </Link>
                      </div>
                    )}

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                      {post.title}
                    </h1>

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
                      {post.author_name && (
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          <span>By {post.author_name}</span>
                        </div>
                      )}
                      {post.published_at && (
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{formatDate(post.published_at)}</span>
                        </div>
                      )}
                      {post.reading_time && (
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{formatReadingTime(post.reading_time)}</span>
                        </div>
                      )}
                      {post.view_count && (
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          <span>{post.view_count} views</span>
                        </div>
                      )}
                    </div>

                    {/* Excerpt */}
                    {post.excerpt && (
                      <div className="text-lg text-gray-700 mb-8 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                        {post.excerpt}
                      </div>
                    )}

                    {/* Content */}
                    <div className="blog-content prose prose-lg max-w-none prose-p:text-gray-700 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:text-gray-800">
                      <div
                        dangerouslySetInnerHTML={{
                          __html: post.content
                        }}
                      />
                    </div>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-12 pt-8 border-t border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                          <TagIcon className="w-5 h-5 mr-2" />
                          Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <Link
                              key={tag.id}
                              href={`/blog/tag/${tag.slug}`}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                            >
                              {tag.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Related Articles */}
                    <RelatedArticles posts={relatedPosts} />

                    {/* Back to Blog */}
                    <div className="mt-12 pt-8 border-t border-gray-200">
                      <Link
                        href="/blog"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Blog
                      </Link>
                    </div>
                  </div>
                </article>
              </div>

              {/* Sidebar */}
              <div className="lg:w-1/3">
                
              </div>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('Error loading blog post:', error);
    notFound();
  }
}
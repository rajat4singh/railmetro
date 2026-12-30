import { BlogPost } from '@/types/blog';

// Generate JSON-LD structured data for blog posts
export function generateBlogPostStructuredData(post: BlogPost, baseUrl: string) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.meta_description,
    image: post.featured_image ? {
      '@type': 'ImageObject',
      url: post.featured_image.file_url,
      width: 1200,
      height: 630 
    } : undefined,
    author: {
      '@type': 'Person',
      name: post.author_name,
      email: post.author_email
    },
    publisher: {
      '@type': 'Organization',
      name: 'RailMetro',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/public/icons/icon-512x512.png`,
        width: 512,
        height: 512
      }
    },
    datePublished: post.published_at,
    dateModified: post.updated_at,
    url: `${baseUrl}/blog/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`
    },
    articleSection: post.category?.name,
    keywords: post.tags?.map(tag => tag.name).join(', '),
    wordCount: post.content ? post.content.split(/\s+/).length : undefined,
    timeRequired: post.reading_time ? `PT${post.reading_time}M` : undefined,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    genre: 'Transportation',
    about: {
      '@type': 'Thing',
      name: 'Metro Transportation',
      description: 'Urban metro and transportation systems'
    }
  };

  // Remove undefined properties
  return JSON.parse(JSON.stringify(structuredData));
}

// Generate breadcrumb structured data for blog posts
export function generateBlogBreadcrumbStructuredData(post: BlogPost, baseUrl: string) {
  const items = [
    { name: 'Home', url: baseUrl },
    { name: 'Blog', url: `${baseUrl}/blog` }
  ];

  if (post.category) {
    items.push({
      name: post.category.name,
      url: `${baseUrl}/blog/category/${post.category.slug}`
    });
  }

  items.push({
    name: post.title,
    url: `${baseUrl}/blog/${post.slug}`
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}
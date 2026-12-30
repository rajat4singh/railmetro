import { NextResponse } from 'next/server';
import { BlogPostService } from '@/services/blog';

export async function GET() {
  try {
    const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
    
    // Get all published blog posts
    const blogPostsResponse = await BlogPostService.getAll(
      { status: 'published' }, // Only published posts
      { field: 'updated_at', direction: 'desc' }, // Sort by most recently updated
      { page: 1, limit: 1000 } // Get a large number of posts (adjust as needed)
    );
    
    const blogPosts = blogPostsResponse.posts;
    
    // Generate blog sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Blog main page -->
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  <!-- Individual blog posts -->
  ${blogPosts.map(post => {
    // Ensure proper ISO 8601 date format
    const lastModDate = new Date(post.updated_at).toISOString();
    return `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${lastModDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`;
  }).join('')}
  
</urlset>`;

    return new NextResponse(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Cache for 1 hour to ensure freshness
      },
    });
    
  } catch (error) {
    console.error('Error generating blog sitemap:', error);
    
    // Return a minimal sitemap in case of error
    const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
    const errorSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

    return new NextResponse(errorSitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=300, s-maxage=300', // Shorter cache for error state
      },
    });
  }
}
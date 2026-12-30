import { NextResponse } from 'next/server';

export async function GET() {
  const robotsTxt = `User-agent: *
Allow: /

# Disallow admin and API routes
Disallow: /api/
Disallow: /_next/
Disallow: /admin/


User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# Primary Sitemaps
Sitemap: https://railmetro.com/sitemap.xml
Sitemap: https://railmetro.com/sitemap2.xml
Sitemap: https://railmetro.com/blog-sitemap.xml

`;
  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
    },
  });
}
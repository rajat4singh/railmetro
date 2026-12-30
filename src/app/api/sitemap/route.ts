import { NextResponse } from 'next/server';
import { getAllPaginatedSitemapEntries } from '@/utils/sitemap-generator';

// Serve sitemap index directly
export async function GET() {
  const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
  const currentDate = new Date().toISOString();
  
  // Get all paginated sitemap entries
  const paginatedEntries = getAllPaginatedSitemapEntries(10000);
  
  // Generate sitemap index XML
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Main sitemap with static pages and metro pages -->
  <sitemap>
    <loc>${baseUrl}/api/sitemap/main</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  ${paginatedEntries.map(entry => `
  <!-- ${entry.metroId} Metro Routes ${entry.pageNumber > 1 ? `(Page ${entry.pageNumber})` : ''} -->
  <sitemap>
    <loc>${baseUrl}/api/sitemap/${entry.sitemapId}</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>`).join('')}
</sitemapindex>`;

  return new NextResponse(sitemapIndex, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
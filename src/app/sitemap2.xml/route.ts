import { NextResponse } from 'next/server';
import { getAllPaginatedSitemapEntries } from '@/utils/sitemap-generator';

// Serve sitemap index at /sitemap2.xml that references paginated metro sitemaps
export async function GET() {
  const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
  const currentDate = new Date().toISOString();

  // Get all paginated sitemap entries
  const paginatedEntries = getAllPaginatedSitemapEntries(10000);

  console.log(`Sitemap2.xml Index: Generating sitemap index for ${paginatedEntries.length} paginated sitemaps`);

  // Generate sitemap index XML that references paginated metro sitemaps
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Metro Route Combinations Sitemap Index -->
  <!-- Total Paginated Sitemaps: ${paginatedEntries.length} -->
  ${paginatedEntries.map(entry => `
  <sitemap>
    <loc>${baseUrl}/api/sitemap/${entry.sitemapId}</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>`).join('')}
</sitemapindex>`;

  return new NextResponse(sitemapIndex, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400', // Cache for 24 hours
    },
  });
}
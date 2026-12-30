import { NextRequest, NextResponse } from 'next/server';
import { metros } from '@/data/metros';
import { getPaginatedMetroRoutes, calculateMetroSitemapPages } from '@/utils/sitemap-generator';

// Serve paginated metro route combinations sitemap at /api/sitemap/[sitemapId]
// Format: metro-page (e.g., delhi-1, delhi-2, mumbai-1, etc.)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ sitemapId: string }> }
) {
  const resolvedParams = await params;
  const { sitemapId } = resolvedParams;
  const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
  const currentDate = new Date().toISOString();

  // Parse sitemapId to extract metroId and page number
  const parts = sitemapId.split('-');
  if (parts.length < 2) {
    return new NextResponse('Invalid sitemap ID format. Expected format: metro-page (e.g., delhi-1)', { status: 400 });
  }

  const pageNumber = parseInt(parts[parts.length - 1]);
  const metroId = parts.slice(0, -1).join('-');

  if (isNaN(pageNumber) || pageNumber < 1) {
    return new NextResponse('Invalid page number', { status: 400 });
  }

  // Find the metro system
  const metro = metros.find(m => m.id === metroId);
  if (!metro) {
    return new NextResponse('Metro not found', { status: 404 });
  }

  // Check if the page number is valid
  const totalPages = calculateMetroSitemapPages(metroId, 10000);
  if (pageNumber > totalPages) {
    return new NextResponse('Page not found', { status: 404 });
  }

  // Get paginated routes for this specific metro and page
  const routes = getPaginatedMetroRoutes(metroId, pageNumber, 10000);

  console.log(`Sitemap ${sitemapId}: Generated ${routes.length} route combinations for ${metro.name} (page ${pageNumber}/${totalPages})`);

  // Generate sitemap XML for this metro's paginated route combinations
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- ${metro.name} Metro Route Combinations - Page ${pageNumber}/${totalPages} -->
  <!-- Routes on this page: ${routes.length} -->
  ${routes.map(route => `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`).join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400', // Cache for 24 hours
    },
  });
}
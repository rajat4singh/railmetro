import { NextRequest, NextResponse } from 'next/server';
import { metros } from '@/data/metros';
import { generateMetroRouteCombinationsWithFallback } from '@/utils/sitemap-generator';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ metroId: string }> }
) {
  const resolvedParams = await params;
  const { metroId } = resolvedParams;
  const baseUrl = 'https://railmetro.com';
  const currentDate = new Date().toISOString();

  // Check if this is a paginated request (e.g., delhi-1, delhi-2)
  const paginationMatch = metroId.match(/^(.+)-(\d+)$/);
  const actualMetroId = paginationMatch ? paginationMatch[1] : metroId;
  const pageNumber = paginationMatch ? parseInt(paginationMatch[2]) : 1;

  // Validate metro ID
  const metro = metros.find(m => m.id === actualMetroId);
  if (!metro) {
    return new NextResponse('Metro not found', { status: 404 });
  }

  try {
    // Generate all route combinations for this metro
    const routes = generateMetroRouteCombinationsWithFallback(actualMetroId);
    
    // Pagination settings
    const maxRoutesPerPage = 10000;
    const startIndex = (pageNumber - 1) * maxRoutesPerPage;
    const endIndex = startIndex + maxRoutesPerPage;
    const paginatedRoutes = routes.slice(startIndex, endIndex);
    
    // If no routes for this page, return 404
    if (paginatedRoutes.length === 0 && pageNumber > 1) {
      return new NextResponse('Page not found', { status: 404 });
    }
    
    console.log(`Metro ${actualMetroId} page ${pageNumber}: ${paginatedRoutes.length} routes (${startIndex}-${endIndex} of ${routes.length} total)`);

    // Generate sitemap XML for this metro's routes
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${paginatedRoutes.map(route => `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`).join('')}
</urlset>`;

    return new NextResponse(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400', // Cache for 24 hours
      },
    });
  } catch (error) {
    console.error(`Error generating sitemap for metro ${actualMetroId} page ${pageNumber}:`, error);
    
    // Return empty sitemap on error
    const emptySitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`;
    
    return new NextResponse(emptySitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Cache for 1 hour on error
      },
    });
  }
}

// Generate static params for all metro IDs

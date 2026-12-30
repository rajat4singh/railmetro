import { NextRequest, NextResponse } from 'next/server';
import { metros } from '@/data/metros';
import { generateMetroRouteCombinationsWithFallback } from '@/utils/sitemap-generator';

// Serve individual metro route combinations sitemap at /api/sitemap2/[metroId]
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ metroId: string }> }
) {
  const resolvedParams = await params;
  const { metroId } = resolvedParams;
  const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://railmetro.com';
  const currentDate = new Date().toISOString();

  // Find the metro system
  const metro = metros.find(m => m.id === metroId);
  if (!metro) {
    return new NextResponse('Metro not found', { status: 404 });
  }

  // Generate route combinations for this specific metro
  const routes = generateMetroRouteCombinationsWithFallback(metroId);
  
  // Use all available routes, but limit to 9,500 to stay under 10,000 limit (leaving room for other elements)
  const maxRoutes = 9500;
  const limitedRoutes = routes.slice(0, Math.min(routes.length, maxRoutes));

  console.log(`Sitemap2 ${metroId}: Generated ${limitedRoutes.length} route combinations from ${routes.length} total available routes`);

  // Generate sitemap XML for this metro's route combinations
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- ${metro.name} Metro Route Combinations -->
  <!-- Total Routes: ${limitedRoutes.length} -->
  ${limitedRoutes.map(route => `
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
}
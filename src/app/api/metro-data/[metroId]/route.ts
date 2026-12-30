import { NextRequest, NextResponse } from 'next/server';
import { getMetroRouteFinderData } from '@/utils/metro-parser';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ metroId: string }> }
) {
  const resolvedParams = await params;
  const { metroId } = resolvedParams;
  
  try {

    if (!metroId) {
      return NextResponse.json(
        { error: 'Metro ID is required' },
        { status: 400 }
      );
    }

    // Parse the metro source file (cached, with responsive CSS applied)
    const metroData = getMetroRouteFinderData(metroId);

    if (!metroData) {
      return NextResponse.json(
        { error: `Metro data not found for ${metroId}` },
        { status: 404 }
      );
    }

    // Return the parsed and optimized data
    return NextResponse.json(metroData, {
      headers: {
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error(`Error serving metro data for ${metroId}:`, error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: Add support for OPTIONS method for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
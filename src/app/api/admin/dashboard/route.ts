import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { BlogPostService } from '@/services/blog';

// GET /api/admin/dashboard - Get dashboard statistics
export const GET = withAuth(async (request: NextRequest) => {
  try {
    const stats = await BlogPostService.getDashboardStats();
    
    return NextResponse.json({
      success: true,
      data: stats,
    });
    
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch dashboard statistics',
      },
      { status: 500 }
    );
  }
});
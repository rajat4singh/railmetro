import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const auth = isAuthenticated(request);
    
    if (!auth.authenticated) {
      return NextResponse.json(
        {
          success: false,
          error: auth.error || 'Not authenticated',
        },
        { status: 401 }
      );
    }
    
    return NextResponse.json({
      success: true,
      user: auth.user,
      message: 'Authentication valid',
    });
    
  } catch (error) {
    console.error('Auth verification error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
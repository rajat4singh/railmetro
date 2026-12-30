import { NextRequest, NextResponse } from 'next/server';
import { authenticateAdmin, checkRateLimit } from '@/lib/auth';
import { z } from 'zod';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = request.headers.get('x-forwarded-for') || 
                    request.headers.get('x-real-ip') || 
                    'unknown';
    
    // Check rate limit (5 attempts per 15 minutes)
    if (!checkRateLimit(clientIP, 5, 15 * 60 * 1000)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many login attempts. Please try again later.',
        },
        { status: 429 }
      );
    }
    
    const body = await request.json();
    
    // Validate input
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid input',
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }
    
    const { username, password } = validation.data;
    
    // Authenticate user
    const authResult = await authenticateAdmin(username, password);
    
    if (!authResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: authResult.message || 'Authentication failed',
        },
        { status: 401 }
      );
    }
    
    // Create response with token in cookie
    const response = NextResponse.json({
      success: true,
      user: authResult.user,
      message: 'Login successful',
    });
    
    // Set HTTP-only cookie with token
    response.cookies.set('admin_token', authResult.token!, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60, // 24 hours
      path: '/',
    });
    
    return response;
    
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
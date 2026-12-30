import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { NextRequest } from 'next/server';
import { AdminUser, AuthResponse } from '@/types/blog';

const JWT_SECRET = process.env.JWT_SECRET || 'your-jwt-secret-key';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Simple admin user (in production, this should be stored in database)
const ADMIN_USER: AdminUser = {
  id: 1,
  username: ADMIN_USERNAME,
  email: 'admin@railmetro.com',
  role: 'admin',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

// Hash password for comparison
const HASHED_ADMIN_PASSWORD = bcrypt.hashSync(ADMIN_PASSWORD, 12);

export async function authenticateAdmin(username: string, password: string): Promise<AuthResponse> {
  try {
    // Check username
    if (username !== ADMIN_USERNAME) {
      return {
        success: false,
        message: 'Invalid credentials',
      };
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, HASHED_ADMIN_PASSWORD);
    if (!isValidPassword) {
      return {
        success: false,
        message: 'Invalid credentials',
      };
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: ADMIN_USER.id, 
        username: ADMIN_USER.username, 
        role: ADMIN_USER.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      success: true,
      token,
      user: ADMIN_USER,
      message: 'Authentication successful',
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return {
      success: false,
      message: 'Authentication failed',
    };
  }
}

export function verifyToken(token: string): { valid: boolean; user?: AdminUser; error?: string } {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Verify user still exists and is valid
    if (decoded.userId === ADMIN_USER.id && decoded.username === ADMIN_USER.username) {
      return {
        valid: true,
        user: ADMIN_USER,
      };
    }

    return {
      valid: false,
      error: 'Invalid user',
    };
  } catch (error) {
    return {
      valid: false,
      error: 'Invalid or expired token',
    };
  }
}

export function extractTokenFromRequest(request: NextRequest): string | null {
  // Check Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Check cookie
  const tokenCookie = request.cookies.get('admin_token');
  if (tokenCookie) {
    return tokenCookie.value;
  }

  return null;
}

export function isAuthenticated(request: NextRequest): { authenticated: boolean; user?: AdminUser; error?: string } {
  const token = extractTokenFromRequest(request);
  
  if (!token) {
    return {
      authenticated: false,
      error: 'No token provided',
    };
  }

  const verification = verifyToken(token);
  
  return {
    authenticated: verification.valid,
    user: verification.user,
    error: verification.error,
  };
}

export function requireAuth(request: NextRequest): { success: boolean; user?: AdminUser; error?: string } {
  const auth = isAuthenticated(request);
  
  if (!auth.authenticated) {
    return {
      success: false,
      error: auth.error || 'Authentication required',
    };
  }

  return {
    success: true,
    user: auth.user,
  };
}

// Middleware helper for API routes
export function withAuth(handler: (request: NextRequest, user: AdminUser, context?: any) => Promise<Response>) {
  return async (request: NextRequest, context?: any): Promise<Response> => {
    const auth = requireAuth(request);
    
    if (!auth.success || !auth.user) {
      return new Response(
        JSON.stringify({
          success: false,
          error: auth.error || 'Authentication required',
        }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    try {
      return await handler(request, auth.user, context);
    } catch (error) {
      console.error('API handler error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name,
        code: error.code,
      });
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Internal server error',
          details: process.env.NODE_ENV === 'development' ? {
            message: error.message,
            name: error.name,
          } : undefined,
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  };
}

// Generate a new JWT token for password reset or token refresh
export function generateToken(user: AdminUser): string {
  return jwt.sign(
    { 
      userId: user.id, 
      username: user.username, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
}

// Validate password strength
export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

// Hash password for storage
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = parseInt(process.env.BCRYPT_ROUNDS || '12');
  return await bcrypt.hash(password, saltRounds);
}

// Rate limiting helper (simple in-memory implementation)
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();

export function checkRateLimit(identifier: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const attempts = loginAttempts.get(identifier);
  
  if (!attempts) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Reset if window has passed
  if (now - attempts.lastAttempt > windowMs) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Check if limit exceeded
  if (attempts.count >= maxAttempts) {
    return false;
  }
  
  // Increment attempts
  attempts.count++;
  attempts.lastAttempt = now;
  
  return true;
}

export function clearRateLimit(identifier: string): void {
  loginAttempts.delete(identifier);
}

export default {
  authenticateAdmin,
  verifyToken,
  extractTokenFromRequest,
  isAuthenticated,
  requireAuth,
  withAuth,
  generateToken,
  validatePassword,
  hashPassword,
  checkRateLimit,
  clearRateLimit,
};
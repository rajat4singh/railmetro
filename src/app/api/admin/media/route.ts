import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { z } from 'zod';

const querySchema = z.object({
  page: z.string().transform(val => parseInt(val) || 1).optional(),
  limit: z.string().transform(val => Math.min(parseInt(val) || 20, 100)).optional(),
  search: z.string().optional(),
  type: z.string().optional(),
});

// GET /api/admin/media - Get all media files
export const GET = withAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());
    
    const validation = querySchema.safeParse(queryParams);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid query parameters',
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }
    
    const {
      page = 1,
      limit = 20,
      search,
      type,
    } = validation.data;
    
    let query = 'SELECT * FROM media WHERE 1=1';
    const params: any[] = [];
    
    if (search) {
      query += ' AND (original_name LIKE ? OR alt_text LIKE ? OR caption LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    
    if (type) {
      query += ' AND mime_type LIKE ?';
      params.push(`${type}%`);
    }
    
    // Get total count
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
    const countResult = await db.executeQuery(countQuery, params);
    const total = countResult[0].total;
    
    // Add pagination
    const offset = (page - 1) * limit;
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    const media = await db.executeQuery(query, params);
    
    return NextResponse.json({
      success: true,
      data: {
        media,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
    
  } catch (error) {
    console.error('Get media error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch media',
      },
      { status: 500 }
    );
  }
});
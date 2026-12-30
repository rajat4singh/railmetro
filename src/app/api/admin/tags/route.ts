import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { z } from 'zod';
import slugify from 'slugify';

const createTagSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
});

// GET /api/admin/tags - Get all tags
export const GET = withAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    
    let query = `
      SELECT 
        t.*,
        COUNT(pt.post_id) as post_count
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      LEFT JOIN blog_posts bp ON pt.post_id = bp.id AND bp.status = 'published'
      GROUP BY t.id
    `;
    
    const params: any[] = [];
    
    if (search) {
      query += ' WHERE t.name LIKE ?';
      params.push(`%${search}%`);
    }
    
    query += ' ORDER BY t.name ASC';
    
    const tags = await db.executeQuery(query, params);
    
    return NextResponse.json({
      success: true,
      data: tags,
    });
    
  } catch (error) {
    console.error('Get tags error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch tags',
      },
      { status: 500 }
    );
  }
});

// POST /api/admin/tags - Create a new tag
export const POST = withAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();
    
    const validation = createTagSchema.safeParse(body);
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
    
    const { name, description, color } = validation.data;
    const slug = slugify(name, { lower: true, strict: true });
    
    // Check if tag with same name or slug already exists
    const existingTag = await db.executeQuery(
      'SELECT id FROM tags WHERE name = ? OR slug = ?',
      [name, slug]
    );
    
    if (existingTag.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tag with this name or slug already exists',
        },
        { status: 400 }
      );
    }

    // Insert new tag
    const result = await db.executeInsert(
      'INSERT INTO tags (name, slug, description) VALUES (?, ?, ?)',
      [name, slug, description || null]
    );

    // Get the created tag
    const newTag = await db.executeQuerySingle(
      'SELECT * FROM tags WHERE id = ?',
      [result]
    );
    
    return NextResponse.json(
      {
        success: true,
        data: newTag,
        message: 'Tag created successfully',
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Create tag error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create tag',
      },
      { status: 500 }
    );
  }
});
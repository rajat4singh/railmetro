import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { z } from 'zod';
import slugify from 'slugify';

const createCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
});

const updateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long').optional(),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
});

// GET /api/admin/categories - Get all categories
export const GET = withAuth(async (request: NextRequest) => {
  try {
    const categories = await db.executeQuery(`
      SELECT 
        c.*,
        COUNT(bp.id) as post_count
      FROM categories c
      LEFT JOIN blog_posts bp ON c.id = bp.category_id AND bp.status = 'published'
      GROUP BY c.id
      ORDER BY c.name ASC
    `);
    
    return NextResponse.json({
      success: true,
      data: categories,
    });
    
  } catch (error) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch categories',
      },
      { status: 500 }
    );
  }
});

// POST /api/admin/categories - Create a new category
export const POST = withAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();
    
    const validation = createCategorySchema.safeParse(body);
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
    
    // Check if category with same name or slug already exists
    const existingCategory = await db.executeQuery(
      'SELECT id FROM categories WHERE name = ? OR slug = ?',
      [name, slug]
    );
    
    if (existingCategory.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Category with this name or slug already exists',
        },
        { status: 400 }
      );
    }

    // Insert new category
    const result = await db.executeInsert(
      'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      [name, slug, description || null]
    );

    // Get the created category
    const newCategory = await db.executeQuerySingle(
      'SELECT * FROM categories WHERE id = ?',
      [result]
    );
    
    return NextResponse.json(
      {
        success: true,
        data: newCategory,
        message: 'Category created successfully',
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Create category error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create category',
      },
      { status: 500 }
    );
  }
});
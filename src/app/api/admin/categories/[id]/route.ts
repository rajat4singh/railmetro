import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { z } from 'zod';
import slugify from 'slugify';

const updateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long').optional(),
  description: z.string().nullable().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
  slug: z.string().optional(),
});

// GET /api/admin/categories/[id] - Get a specific category
export const GET = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid category ID',
        },
        { status: 400 }
      );
    }
    
    const category = await db.executeQuerySingle(
      `SELECT 
        c.*,
        COUNT(bp.id) as post_count
      FROM categories c
      LEFT JOIN blog_posts bp ON c.id = bp.category_id AND bp.status = 'published'
      WHERE c.id = ?
      GROUP BY c.id`,
      [id]
    );
    
    if (!category) {
      return NextResponse.json(
        {
          success: false,
          error: 'Category not found',
        },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: category,
    });
    
  } catch (error) {
    console.error('Get category error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch category',
      },
      { status: 500 }
    );
  }
});

// PUT /api/admin/categories/[id] - Update a specific category
export const PUT = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  console.log('🔄 Categories UPDATE request received');
  console.log('📝 Request params:', params);
  console.log('👤 Authenticated user:', user?.email || 'unknown');
  
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    console.log('🔢 Parsed category ID:', id);
    
    if (isNaN(id)) {
      console.log('❌ Invalid category ID provided');
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid category ID',
        },
        { status: 400 }
      );
    }
    
    // Check if category exists
    console.log('🔍 Checking if category exists...');
    const existing = await db.executeQuerySingle('SELECT * FROM categories WHERE id = ?', [id]);
    console.log('📋 Existing category:', existing ? 'Found' : 'Not found');
    
    if (!existing) {
      console.log('❌ Category not found in database');
      return NextResponse.json(
        {
          success: false,
          error: 'Category not found',
        },
        { status: 404 }
      );
    }
    
    const body = await request.json();
    console.log('📦 Request body received:', body);
    
    const validation = updateCategorySchema.safeParse(body);
    console.log('✅ Validation result:', validation.success ? 'Valid' : 'Invalid');
    
    if (!validation.success) {
      console.log('❌ Validation errors:', validation.error.errors);
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid input',
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }
    
    const updateData = validation.data;
    console.log('📝 Update data:', updateData);
    
    // If name is being updated, generate new slug and check for conflicts
    if (updateData.name) {
      const newSlug = slugify(updateData.name, { lower: true, strict: true });
      console.log('🔗 Generated new slug:', newSlug);
      
      // Check if another category has the same name or slug
      const conflict = await db.executeQuery(
        'SELECT id FROM categories WHERE (name = ? OR slug = ?) AND id != ?',
        [updateData.name, newSlug, id]
      );
      
      console.log('🔍 Conflict check result:', conflict.length > 0 ? 'Conflict found' : 'No conflicts');
      
      if (conflict.length > 0) {
        console.log('❌ Category name/slug conflict detected');
        return NextResponse.json(
          {
            success: false,
            error: 'Category with this name already exists',
          },
          { status: 409 }
        );
      }
      
      updateData.slug = newSlug;
    }
    
    // Build update query
    const fields = Object.keys(updateData);
    const values = Object.values(updateData);
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    
    console.log('🔧 Update query fields:', fields);
    console.log('📊 Update query values:', values);
    console.log('🔧 Set clause:', setClause);
    
    const updateResult = await db.executeUpdate(
      `UPDATE categories SET ${setClause}, updated_at = NOW() WHERE id = ?`,
      [...values, id]
    );
    
    console.log('✅ Update result - affected rows:', updateResult);
    
    const updated = await db.executeQuerySingle('SELECT * FROM categories WHERE id = ?', [id]);
    console.log('📋 Updated category retrieved:', updated ? 'Success' : 'Failed');
    
    console.log('🎉 Category update completed successfully');
    return NextResponse.json({
      success: true,
      data: updated,
      message: 'Category updated successfully',
    });
    
  } catch (error) {
    console.error('❌ Update category error:', error);
    console.error('📊 Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update category',
      },
      { status: 500 }
    );
  }
});

// DELETE /api/admin/categories/[id] - Delete a specific category
export const DELETE = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    console.log('DELETE category request received for ID:', resolvedParams.id);
    
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      console.log('Invalid category ID provided:', resolvedParams.id);
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid category ID',
        },
        { status: 400 }
      );
    }
    
    console.log('Checking if category exists with ID:', id);
    // Check if category exists
    const existing = await db.executeQuery('SELECT * FROM categories WHERE id = ?', [id]);
    console.log('Category exists check result:', existing);
    
    if (existing.length === 0) {
      console.log('Category not found with ID:', id);
      return NextResponse.json(
        {
          success: false,
          error: 'Category not found',
        },
        { status: 404 }
      );
    }
    
    console.log('Checking if category has posts for ID:', id);
    // Check if category has posts
    const posts = await db.executeQuery('SELECT COUNT(*) as count FROM blog_posts WHERE category_id = ?', [id]);
    console.log('Posts count check result:', posts);
    
    if (posts[0].count > 0) {
      console.log('Category has posts, cannot delete. Posts count:', posts[0].count);
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete category with existing posts. Please reassign or delete the posts first.',
        },
        { status: 409 }
      );
    }
    
    console.log('Deleting category with ID:', id);
    const deleteResult = await db.executeUpdate('DELETE FROM categories WHERE id = ?', [id]);
    console.log('Category deleted count:', deleteResult);
    
    console.log('Category deletion completed successfully for ID:', id);
    return NextResponse.json({
      success: true,
      message: 'Category deleted successfully',
    });
    
  } catch (error) {
    console.error('Delete category error:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
    });
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete category',
      },
      { status: 500 }
    );
  }
});
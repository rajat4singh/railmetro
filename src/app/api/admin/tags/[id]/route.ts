import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { z } from 'zod';
import slugify from 'slugify';

const updateTagSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long').optional(),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
  slug: z.string().optional(),
});

// GET /api/admin/tags/[id] - Get a specific tag
export const GET = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid tag ID',
        },
        { status: 400 }
      );
    }
    
    const tag = await db.executeQuerySingle(
      `SELECT 
        t.*,
        COUNT(pt.post_id) as post_count
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      LEFT JOIN blog_posts bp ON pt.post_id = bp.id AND bp.status = 'published'
      WHERE t.id = ?
      GROUP BY t.id`,
      [id]
    );
    
    if (!tag) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tag not found',
        },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: tag,
    });
    
  } catch (error) {
    console.error('Get tag error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch tag',
      },
      { status: 500 }
    );
  }
});

// PUT /api/admin/tags/[id] - Update a specific tag
export const PUT = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid tag ID',
        },
        { status: 400 }
      );
    }
    
    // Check if tag exists
    const existing = await db.executeQuerySingle('SELECT * FROM tags WHERE id = ?', [id]);
    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tag not found',
        },
        { status: 404 }
      );
    }
    
    const body = await request.json();
    
    const validation = updateTagSchema.safeParse(body);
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
    
    const updateData = validation.data;
    
    // If name is being updated, generate new slug and check for conflicts
    if (updateData.name) {
      const newSlug = slugify(updateData.name, { lower: true, strict: true });
      
      // Check if another tag has the same name or slug
      const conflict = await db.executeQuery(
        'SELECT id FROM tags WHERE (name = ? OR slug = ?) AND id != ?',
        [updateData.name, newSlug, id]
      );
      
      if (conflict.length > 0) {
        return NextResponse.json(
          {
            success: false,
            error: 'Tag with this name already exists',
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
    
    await db.executeUpdate(
      `UPDATE tags SET ${setClause}, updated_at = NOW() WHERE id = ?`,
      [...values, id]
    );
    
    const updated = await db.executeQuerySingle('SELECT * FROM tags WHERE id = ?', [id]);
    
    return NextResponse.json({
      success: true,
      data: updated,
      message: 'Tag updated successfully',
    });
    
  } catch (error) {
    console.error('Update tag error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update tag',
      },
      { status: 500 }
    );
  }
});

// DELETE /api/admin/tags/[id] - Delete a specific tag
export const DELETE = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    console.log('DELETE tag request received for ID:', resolvedParams.id);
    
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      console.log('Invalid tag ID:', resolvedParams.id);
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid tag ID',
        },
        { status: 400 }
      );
    }
    
    console.log('Checking if tag exists with ID:', id);
    // Check if tag exists
    const existing = await db.executeQuery('SELECT * FROM tags WHERE id = ?', [id]);
    console.log('Tag exists check result:', existing);
    
    if (existing.length === 0) {
      console.log('Tag not found with ID:', id);
      return NextResponse.json(
        {
          success: false,
          error: 'Tag not found',
        },
        { status: 404 }
      );
    }
    
    console.log('Deleting tag relationships for tag ID:', id);
    // Delete tag relationships first
    const relationshipsDeleted = await db.executeUpdate('DELETE FROM post_tags WHERE tag_id = ?', [id]);
    console.log('Relationships deleted count:', relationshipsDeleted);
    
    console.log('Deleting tag with ID:', id);
    // Delete the tag
    const tagDeleted = await db.executeUpdate('DELETE FROM tags WHERE id = ?', [id]);
    console.log('Tag deleted count:', tagDeleted);
    
    console.log('Tag deletion completed successfully for ID:', id);
    return NextResponse.json({
      success: true,
      message: 'Tag deleted successfully',
    });
    
  } catch (error) {
    console.error('Delete tag error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code
    });
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete tag',
      },
      { status: 500 }
    );
  }
});
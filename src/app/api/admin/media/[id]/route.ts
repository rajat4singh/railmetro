import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { z } from 'zod';

const updateMediaSchema = z.object({
  alt_text: z.string().optional(),
  caption: z.string().optional(),
});

// GET /api/admin/media/[id] - Get a specific media file
export const GET = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid media ID',
        },
        { status: 400 }
      );
    }
    
    const media = await db.executeQuery('SELECT * FROM media WHERE id = ?', [id]);
    
    if (media.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Media not found',
        },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: media[0],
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

// PUT /api/admin/media/[id] - Update media metadata
export const PUT = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid media ID',
        },
        { status: 400 }
      );
    }
    
    // Check if media exists
    const existing = await db.executeQuery('SELECT * FROM media WHERE id = ?', [id]);
    if (existing.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Media not found',
        },
        { status: 404 }
      );
    }
    
    const body = await request.json();
    
    const validation = updateMediaSchema.safeParse(body);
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
    
    const { alt_text, caption } = validation.data;
    
    await db.executeUpdate(
      'UPDATE media SET alt_text = ?, caption = ?, updated_at = NOW() WHERE id = ?',
      [alt_text || null, caption || null, id]
    );
    
    const updated = await db.executeQuery('SELECT * FROM media WHERE id = ?', [id]);
    
    return NextResponse.json({
      success: true,
      data: updated[0],
      message: 'Media updated successfully',
    });
    
  } catch (error) {
    console.error('Update media error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update media',
      },
      { status: 500 }
    );
  }
});

// DELETE /api/admin/media/[id] - Delete a media file
export const DELETE = withAuth(async (request: NextRequest, user, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid media ID',
        },
        { status: 400 }
      );
    }
    
    // Check if media exists
    const existing = await db.executeQuery('SELECT * FROM media WHERE id = ?', [id]);
    if (existing.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Media not found',
        },
        { status: 404 }
      );
    }
    
    const media = existing[0];
    
    // Check if media is being used by any posts
    const usage = await db.executeQuery(
      'SELECT COUNT(*) as count FROM blog_posts WHERE featured_image_id = ?',
      [id]
    );
    
    if (usage[0].count > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete media that is being used by blog posts',
        },
        { status: 409 }
      );
    }
    
    // Delete file from filesystem
    if (existsSync(media.file_path)) {
      try {
        await unlink(media.file_path);
      } catch (fileError) {
        console.error('Failed to delete file:', fileError);
        // Continue with database deletion even if file deletion fails
      }
    }
    
    // Delete from database
    await db.executeUpdate('DELETE FROM media WHERE id = ?', [id]);
    
    return NextResponse.json({
      success: true,
      message: 'Media deleted successfully',
    });
    
  } catch (error) {
    console.error('Delete media error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete media',
      },
      { status: 500 }
    );
  }
});
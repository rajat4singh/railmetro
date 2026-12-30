import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/database';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    console.log('TEST DELETE endpoint reached with ID:', resolvedParams.id);
    
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      console.log('Invalid ID provided:', resolvedParams.id);
      return NextResponse.json({
        success: false,
        error: 'Invalid ID',
      }, { status: 400 });
    }
    
    console.log('Testing database operations for ID:', id);
    
    // Test if tag exists
    const existing = await db.executeQuery('SELECT * FROM tags WHERE id = ?', [id]);
    console.log('Tag exists check:', existing);
    
    if (existing.length === 0) {
      console.log('Tag not found with ID:', id);
      return NextResponse.json({
        success: false,
        error: 'Tag not found',
      }, { status: 404 });
    }
    
    // Test delete operations
    console.log('Testing delete operations...');
    const relationshipsDeleted = await db.executeUpdate('DELETE FROM post_tags WHERE tag_id = ?', [id]);
    console.log('Relationships deleted:', relationshipsDeleted);
    
    const tagDeleted = await db.executeUpdate('DELETE FROM tags WHERE id = ?', [id]);
    console.log('Tag deleted:', tagDeleted);
    
    console.log('Test delete completed successfully');
    return NextResponse.json({
      success: true,
      message: 'Test delete completed',
      results: {
        relationshipsDeleted,
        tagDeleted,
      },
    });
    
  } catch (error) {
    console.error('Test delete error:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
    });
    
    return NextResponse.json({
      success: false,
      error: 'Test delete failed',
      details: {
        message: error.message,
        name: error.name,
        code: error.code,
      },
    }, { status: 500 });
  }
}
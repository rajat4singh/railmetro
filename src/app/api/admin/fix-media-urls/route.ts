import { NextRequest, NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';
import { withAuth } from '@/lib/auth';

export const POST = withAuth(async (request: NextRequest) => {
  try {
    const connection = await getConnection();
    
    try {
      // Update existing records that have URLs starting with /uploads/ to /public/uploads/
      const result = await connection.query(`
        UPDATE media 
        SET file_url = CONCAT('/public', file_url) 
        WHERE file_url LIKE '/uploads/%' AND file_url NOT LIKE '/public/uploads/%'
      `);
      
      console.log('✓ Fixed media URLs to include /public prefix');

      return NextResponse.json({
        success: true,
        message: 'Media URLs fixed successfully',
        updated: Array.isArray(result) && result[0] ? (result[0] as any).affectedRows || 0 : 0
      });

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Fix media URLs error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fix media URLs',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
});
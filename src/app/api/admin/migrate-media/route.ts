import { NextRequest, NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const connection = await getConnection();
    
    try {
      // Check if file_url column exists
      const columns = await connection.query(
        "SHOW COLUMNS FROM media LIKE 'file_url'"
      );
      
      if (Array.isArray(columns) && columns[0] && Array.isArray(columns[0]) && columns[0].length === 0) {
        // Column doesn't exist, add it
        await connection.query(
          "ALTER TABLE media ADD COLUMN file_url VARCHAR(500) NOT NULL DEFAULT ''"
        );
        
        // Update existing records to populate file_url based on filename
        await connection.query(`
          UPDATE media 
          SET file_url = CONCAT('/public/uploads/', filename) 
          WHERE file_url = '' OR file_url IS NULL
        `);
        
        console.log('✓ Added file_url column and updated existing records');
      } else {
        console.log('✓ file_url column already exists');
      }

      return NextResponse.json({
        success: true,
        message: 'Media table migration completed successfully'
      });

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to migrate media table',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
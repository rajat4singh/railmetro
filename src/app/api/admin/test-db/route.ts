import { NextRequest, NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const connection = await getConnection();
    
    try {
      // Test basic connection
      const [result] = await connection.query('SELECT 1 as test');
      
      // Test database selection
      const [dbResult] = await connection.query('SELECT DATABASE() as current_db');
      
      return NextResponse.json({
        success: true,
        message: 'Database connection successful',
        test: result,
        currentDatabase: dbResult
      });

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Database connection test error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Database connection failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
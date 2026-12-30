import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    // Check what tables exist in the database
    const tables = await executeQuery('SHOW TABLES');
    
    return NextResponse.json({
      success: true,
      tables: tables,
      database: process.env.DB_NAME || 'railmetro'
    });

  } catch (error) {
    console.error('Error checking tables:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to check tables',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
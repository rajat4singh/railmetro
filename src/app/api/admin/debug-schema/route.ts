import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export const GET = withAuth(async (request: NextRequest) => {
  try {
    // Read the schema file
    const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
    const schemaContent = fs.readFileSync(schemaPath, 'utf8');

    // Split the schema into individual statements
    const rawStatements = schemaContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);

    // Filter out problematic ones
    const filteredStatements = rawStatements
      .filter(stmt => 
        !stmt.startsWith('--') && 
        !stmt.startsWith('CREATE DATABASE') &&
        !stmt.startsWith('USE ')
      );

    return NextResponse.json({
      success: true,
      totalRawStatements: rawStatements.length,
      totalFilteredStatements: filteredStatements.length,
      rawStatements: rawStatements.slice(0, 5).map((stmt, index) => ({
        index,
        preview: stmt.substring(0, 100) + (stmt.length > 100 ? '...' : ''),
        length: stmt.length,
        startsWithCheck: {
          comment: stmt.startsWith('--'),
          createDb: stmt.startsWith('CREATE DATABASE'),
          use: stmt.startsWith('USE ')
        }
      })),
      filteredStatements: filteredStatements.slice(0, 5).map((stmt, index) => ({
        index,
        preview: stmt.substring(0, 100) + (stmt.length > 100 ? '...' : ''),
        length: stmt.length
      }))
    });

  } catch (error) {
    console.error('Schema debug error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to debug schema',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
});
import { NextRequest, NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    // Read the schema file
    const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
    const schemaContent = fs.readFileSync(schemaPath, 'utf8');

    // Clean the schema content by removing comments and empty lines
    const cleanedContent = schemaContent
      .split('\n')
      .filter(line => {
        const trimmed = line.trim();
        return trimmed.length > 0 && !trimmed.startsWith('--');
      })
      .join('\n');

    // Split the cleaned schema into individual statements
    const statements = cleanedContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => 
        stmt.length > 0 && 
        !stmt.startsWith('CREATE DATABASE') &&
        !stmt.startsWith('USE ')
      );

    const connection = await getConnection();
    
    try {
      // Execute each statement using query instead of execute for DDL statements
      for (const statement of statements) {
        if (statement.trim()) {
          console.log('Executing SQL:', statement.substring(0, 100) + '...');
          try {
            await connection.query(statement);
            console.log('✓ Statement executed successfully');
          } catch (error) {
            console.error('✗ Error executing statement:', error);
            throw error;
          }
        }
      }

      return NextResponse.json({
        success: true,
        message: 'Database initialized successfully',
        tablesCreated: [
          'categories',
          'tags', 
          'media',
          'blog_posts',
          'post_tags',
          'comments',
          'seo_redirects'
        ]
      });

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Database initialization error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to initialize database',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
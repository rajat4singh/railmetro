import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    const testConnection = await db.testConnection();
    console.log('Connection test result:', testConnection);
    
    if (!testConnection) {
      return NextResponse.json({
        success: false,
        error: 'Database connection failed',
      }, { status: 500 });
    }
    
    // Test basic query
    console.log('Testing basic query...');
    const tags = await db.executeQuery('SELECT * FROM tags LIMIT 5');
    console.log('Tags query result:', tags);
    
    // Test post_tags table
    console.log('Testing post_tags table...');
    const postTags = await db.executeQuery('SELECT * FROM post_tags LIMIT 5');
    console.log('Post tags query result:', postTags);
    
    // Test delete operation on a non-existent record
    console.log('Testing delete operation...');
    const deleteResult = await db.executeUpdate('DELETE FROM post_tags WHERE tag_id = 99999');
    console.log('Delete test result:', deleteResult);
    
    return NextResponse.json({
      success: true,
      data: {
        connectionTest: testConnection,
        tagsCount: tags.length,
        postTagsCount: postTags.length,
        deleteTestResult: deleteResult,
      },
    });
    
  } catch (error) {
    console.error('Database test error:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
    });
    
    return NextResponse.json({
      success: false,
      error: 'Database test failed',
      details: {
        message: error.message,
        name: error.name,
        code: error.code,
      },
    }, { status: 500 });
  }
}
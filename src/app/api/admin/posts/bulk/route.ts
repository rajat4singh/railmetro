import { NextRequest, NextResponse } from 'next/server';
import { BlogPostService } from '@/services/blog';
import { BulkOperation } from '@/types/blog';
import { formatDateForMySQL } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body: BulkOperation = await request.json();
    
    if (!body.action || !body.post_ids || !Array.isArray(body.post_ids)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid bulk operation data'
        },
        { status: 400 }
      );
    }
    
    const { action, post_ids } = body;
    const results = [];
    
    for (const postId of post_ids) {
      try {
        let success = false;
        
        switch (action) {
          case 'publish':
            success = await BlogPostService.update(postId, { 
              status: 'published',
              published_at: formatDateForMySQL(new Date())
            });
            break;
            
          case 'unpublish':
            success = await BlogPostService.update(postId, { 
              status: 'draft',
              published_at: undefined
            });
            break;
            
          case 'archive':
            success = await BlogPostService.update(postId, { 
              status: 'archived'
            });
            break;
            
          case 'feature':
            success = await BlogPostService.update(postId, { 
              is_featured: true
            });
            break;
            
          case 'unfeature':
            success = await BlogPostService.update(postId, { 
              is_featured: false
            });
            break;
            
          case 'delete':
            success = await BlogPostService.delete(postId);
            break;
            
          default:
            throw new Error(`Unknown action: ${action}`);
        }
        
        results.push({
          id: postId,
          success,
          error: success ? null : 'Operation failed'
        });
      } catch (error) {
        results.push({
          id: postId,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
    
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.length - successCount;
    
    return NextResponse.json({
      success: true,
      data: {
        results,
        summary: {
          total: results.length,
          successful: successCount,
          failed: failureCount
        }
      },
      message: `Bulk ${action} completed: ${successCount} successful, ${failureCount} failed`
    });
  } catch (error) {
    console.error('Error in bulk operation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to perform bulk operation',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
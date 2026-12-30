import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts } from '@/services/blog';
import { BlogPostFilters, BlogPostSort, PaginationParams } from '@/types/blog';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse filters
    const filters: BlogPostFilters = {
      status: 'published', // Only show published posts on frontend
    };
    
    if (searchParams.get('search')) {
      filters.search = searchParams.get('search')!;
    }
    
    if (searchParams.get('category_id')) {
      filters.category_id = parseInt(searchParams.get('category_id')!);
    }
    
    if (searchParams.get('tag_ids')) {
      const tagIds = searchParams.get('tag_ids')!.split(',').map(id => parseInt(id));
      filters.tag_ids = tagIds;
    }
    
    if (searchParams.get('author_name')) {
      filters.author_name = searchParams.get('author_name')!;
    }
    
    if (searchParams.get('is_featured')) {
      filters.is_featured = searchParams.get('is_featured') === 'true';
    }
    
    if (searchParams.get('date_from')) {
      filters.date_from = searchParams.get('date_from')!;
    }
    
    if (searchParams.get('date_to')) {
      filters.date_to = searchParams.get('date_to')!;
    }
    
    // Parse sorting
    const sort: BlogPostSort = {
      field: (searchParams.get('sort_field') as any) || 'published_at',
      direction: (searchParams.get('sort_direction') as any) || 'desc'
    };
    
    // Parse pagination
    const pagination: PaginationParams = {
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '12')
    };
    
    const result = await getAllPosts(filters, sort, pagination);
    
    return NextResponse.json({
      success: true,
      data: result
    });
    
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch blog posts',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
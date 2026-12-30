import { NextRequest, NextResponse } from 'next/server';
import { BlogPostService } from '@/services/blog';
import { CreateBlogPostData, BlogPostFilters, BlogPostSort, PaginationParams } from '@/types/blog';
import { withAuth } from '@/lib/auth';

export const GET = withAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse filters
    const filters: BlogPostFilters = {};
    if (searchParams.get('status')) filters.status = searchParams.get('status') as any;
    if (searchParams.get('category_id')) filters.category_id = parseInt(searchParams.get('category_id')!);
    if (searchParams.get('author_name')) filters.author_name = searchParams.get('author_name')!;
    if (searchParams.get('is_featured')) filters.is_featured = searchParams.get('is_featured') === 'true';
    if (searchParams.get('search')) filters.search = searchParams.get('search')!;
    if (searchParams.get('date_from')) filters.date_from = searchParams.get('date_from')!;
    if (searchParams.get('date_to')) filters.date_to = searchParams.get('date_to')!;
    
    // Parse sorting
    const sort: BlogPostSort = {
      field: (searchParams.get('sort_field') as any) || 'created_at',
      direction: (searchParams.get('sort_direction') as any) || 'desc'
    };
    
    // Parse pagination
    const pagination: PaginationParams = {
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '10')
    };
    
    const result = await BlogPostService.getAll(filters, sort, pagination);
    
    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch posts',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
});

export const POST = withAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.title || !body.content) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title and content are required'
        },
        { status: 400 }
      );
    }
    
    const postData: CreateBlogPostData = {
      title: body.title,
      content: body.content,
      excerpt: body.excerpt || null,
      featured_image_id: body.featured_image_id || null,
      category_id: body.category_id || null,
      author_name: body.author_name || 'Admin',
      author_email: body.author_email || null,
      status: body.status || 'draft',
      published_at: body.published_at || null,
      is_featured: body.is_featured || false,
      tag_ids: body.tag_ids || []
    };
    
    const postId = await BlogPostService.create(postData);
    
    return NextResponse.json({
      success: true,
      data: { id: postId },
      message: 'Post created successfully'
    });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create post',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
});
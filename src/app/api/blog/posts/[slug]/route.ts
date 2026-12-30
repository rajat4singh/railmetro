import { NextRequest, NextResponse } from 'next/server';
import { BlogPostService } from '@/services/blog';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const { slug } = resolvedParams;
    
    if (!slug) {
      return NextResponse.json(
        {
          success: false,
          error: 'Slug parameter is required'
        },
        { status: 400 }
      );
    }

    // Get the blog post by slug
    const post = await BlogPostService.getBySlug(slug);
    
    if (!post) {
      return NextResponse.json(
        {
          success: false,
          error: 'Blog post not found'
        },
        { status: 404 }
      );
    }

    // Only return published posts for public API
    if (post.status !== 'published') {
      return NextResponse.json(
        {
          success: false,
          error: 'Blog post not found'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: post
    });

  } catch (error) {
    console.error('Error fetching blog post by slug:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch blog post',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
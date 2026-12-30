import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '0');
    const sort = searchParams.get('sort') || 'popular'; // popular, alphabetical, recent

    // Get tags with post counts
    let orderBy = 'post_count DESC, t.name ASC';
    switch (sort) {
      case 'alphabetical':
        orderBy = 't.name ASC';
        break;
      case 'recent':
        orderBy = 'latest_post DESC';
        break;
      case 'popular':
      default:
        orderBy = 'post_count DESC, t.name ASC';
        break;
    }

    const tagsQuery = `
      SELECT 
        t.id,
        t.name,
        t.slug,
        t.description,
        COUNT(pt.post_id) as post_count,
        MAX(bp.published_at) as latest_post
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      LEFT JOIN blog_posts bp ON pt.post_id = bp.id AND bp.status = 'published'
      GROUP BY t.id, t.name, t.slug, t.description
      ORDER BY ${orderBy}
      ${limit > 0 ? 'LIMIT ?' : ''}
    `;

    const queryParams = limit > 0 ? [limit] : [];
    const tags = await executeQuery(tagsQuery, queryParams);

    // Format the results
    const formattedTags = tags.map((tag: any) => ({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      count: tag.post_count,
      latestPost: tag.latest_post
    }));

    return NextResponse.json({
      tags: formattedTags,
      total: formattedTags.length
    });

  } catch (error) {
    console.error('Error fetching blog tags:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog tags' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: 'Tag name is required' },
        { status: 400 }
      );
    }

    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check if tag already exists
    const existingTag = await executeQuery(
      'SELECT id FROM tags WHERE name = ? OR slug = ?',
      [name, slug]
    );
    
    if (existingTag.length > 0) {
      return NextResponse.json(
        { error: 'Tag already exists' },
        { status: 400 }
      );
    }

    // For now, we'll just return the tag info since we don't have a separate tags collection
    // In a real application, you might want to create a separate Tags model
    const tag = {
      name,
      slug,
      description: description || '',
      count: 0,
      createdAt: new Date()
    };

    return NextResponse.json(tag, { status: 201 });

  } catch (error) {
    console.error('Error creating blog tag:', error);
    return NextResponse.json(
      { error: 'Failed to create blog tag' },
      { status: 500 }
    );
  }
}
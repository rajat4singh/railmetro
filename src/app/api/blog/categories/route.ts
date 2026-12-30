import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '0');

    // Get categories with post counts
    const categoriesQuery = `
      SELECT 
        c.id,
        c.name,
        c.slug,
        c.description,
        c.meta_title,
        c.meta_description,
        COUNT(bp.id) as post_count,
        MAX(bp.published_at) as latest_post
      FROM categories c
      LEFT JOIN blog_posts bp ON c.id = bp.category_id AND bp.status = 'published'
      GROUP BY c.id, c.name, c.slug, c.description, c.meta_title, c.meta_description
      ORDER BY post_count DESC, c.name ASC
      ${limit > 0 ? 'LIMIT ?' : ''}
    `;

    const queryParams = limit > 0 ? [limit] : [];
    const categories = await executeQuery(categoriesQuery, queryParams);

    // Format the results
    const formattedCategories = categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      count: cat.post_count,
      latestPost: cat.latest_post
    }));

    return NextResponse.json({
      categories: formattedCategories,
      total: formattedCategories.length
    });

  } catch (error) {
    console.error('Error fetching blog categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: 'Category name is required' },
        { status: 400 }
      );
    }

    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check if category already exists
    const existingCategory = await executeQuery(
      'SELECT id FROM categories WHERE name = ? OR slug = ?',
      [name, slug]
    );
    
    if (existingCategory.length > 0) {
      return NextResponse.json(
        { error: 'Category already exists' },
        { status: 400 }
      );
    }

    // For now, we'll just return the category info since we don't have a separate categories collection
    // In a real application, you might want to create a separate Categories model
    const category = {
      name,
      slug,
      description: description || '',
      count: 0,
      createdAt: new Date()
    };

    return NextResponse.json(category, { status: 201 });

  } catch (error) {
    console.error('Error creating blog category:', error);
    return NextResponse.json(
      { error: 'Failed to create blog category' },
      { status: 500 }
    );
  }
}
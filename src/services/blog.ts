import { 
  executeQuery, 
  executeQuerySingle, 
  executeInsert, 
  executeUpdate, 
  buildWhereClause,
  formatDateForMySQL
} from '@/lib/database';
import { 
  BlogPost, 
  Category, 
  Tag, 
  MediaFile, 
  CreateBlogPostData, 
  UpdateBlogPostData,
  BlogPostFilters,
  BlogPostSort,
  PaginationParams,
  BlogPostsResponse,
  CategoriesResponse,
  TagsResponse,
  DashboardStats
} from '@/types/blog';
import slugify from 'slugify';

// Blog Posts Service
export class BlogPostService {
  static async getAll(
    filters: BlogPostFilters = {},
    sort: BlogPostSort = { field: 'created_at', direction: 'desc' },
    pagination: PaginationParams = { page: 1, limit: 10 }
  ): Promise<BlogPostsResponse> {
    const conditions: Record<string, any> = {};
    
    if (filters.status) conditions.status = filters.status;
    if (filters.category_id) conditions.category_id = filters.category_id;
    if (filters.author_name) conditions.author_name = filters.author_name;
    if (filters.is_featured !== undefined) conditions.is_featured = filters.is_featured;
    
    const { clause: whereClause, params: whereParams } = buildWhereClause(conditions);
    
    let searchClause = '';
    let searchParams: any[] = [];
    
    if (filters.search) {
      searchClause = whereClause ? 
        ` AND (bp.title LIKE ? OR bp.content LIKE ? OR bp.excerpt LIKE ?)` :
        ` WHERE (bp.title LIKE ? OR bp.content LIKE ? OR bp.excerpt LIKE ?)`;
      const searchTerm = `%${filters.search}%`;
      searchParams = [searchTerm, searchTerm, searchTerm];
    }
    
    let dateClause = '';
    let dateParams: any[] = [];
    
    if (filters.date_from || filters.date_to) {
      const dateClauses = [];
      if (filters.date_from) {
        dateClauses.push('bp.created_at >= ?');
        dateParams.push(filters.date_from);
      }
      if (filters.date_to) {
        dateClauses.push('bp.created_at <= ?');
        dateParams.push(filters.date_to);
      }
      
      if (dateClauses.length > 0) {
        const prefix = whereClause || searchClause ? ' AND ' : ' WHERE ';
        dateClause = prefix + dateClauses.join(' AND ');
      }
    }

    // Handle tag filtering
    let tagJoin = '';
    let tagClause = '';
    let tagParams: any[] = [];
    
    if (filters.tag_ids && filters.tag_ids.length > 0) {
      tagJoin = 'INNER JOIN post_tags pt ON bp.id = pt.post_id';
      const placeholders = filters.tag_ids.map(() => '?').join(',');
      const prefix = whereClause || searchClause || dateClause ? ' AND ' : ' WHERE ';
      tagClause = `${prefix} pt.tag_id IN (${placeholders})`;
      tagParams = filters.tag_ids;
    }
    
    const offset = (pagination.page - 1) * pagination.limit;
    
    // Get total count
    const countQuery = `
      SELECT COUNT(DISTINCT bp.id) as total 
      FROM blog_posts bp
      ${tagJoin}
      ${whereClause} ${searchClause} ${dateClause} ${tagClause}
    `;
    const countResult = await executeQuerySingle<{ total: number }>(
      countQuery, 
      [...whereParams, ...searchParams, ...dateParams, ...tagParams]
    );
    const total = countResult?.total || 0;
    
    // Get posts with related data
    const postsQuery = `
      SELECT DISTINCT
        bp.*,
        c.name as category_name,
        c.slug as category_slug,
        m.filename as featured_image_filename,
        m.file_url as featured_image_url,
        m.alt_text as featured_image_alt
      FROM blog_posts bp
      LEFT JOIN categories c ON bp.category_id = c.id
      LEFT JOIN media m ON bp.featured_image_id = m.id
      ${tagJoin}
      ${whereClause} ${searchClause} ${dateClause} ${tagClause}
      ORDER BY bp.${sort.field} ${sort.direction}
      LIMIT ? OFFSET ?
    `;
    
    const posts = await executeQuery<any>(postsQuery, [
      ...whereParams, 
      ...searchParams, 
      ...dateParams, 
      ...tagParams,
      pagination.limit, 
      offset
    ]);
    
    // Get tags for each post
    const postsWithTags = await Promise.all(
      posts.map(async (post) => {
        const tags = await BlogPostService.getPostTags(post.id);
        return {
          ...post,
          category: post.category_name ? {
            id: post.category_id,
            name: post.category_name,
            slug: post.category_slug,
          } : null,
          featured_image: post.featured_image_filename ? {
            id: post.featured_image_id,
            filename: post.featured_image_filename,
            file_url: post.featured_image_url,
            alt_text: post.featured_image_alt,
          } : null,
          tags,
        };
      })
    );
    
    return {
      posts: postsWithTags,
      total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }
  
  static async getById(id: number): Promise<BlogPost | null> {
    console.log('getById called with:', id, 'type:', typeof id);
    if (!id || typeof id !== 'number' || id <= 0) {
      console.log('getById - Invalid ID detected:', id);
      throw new Error('Invalid post ID');
    }
    
    const query = `
      SELECT 
        bp.*,
        c.name as category_name,
        c.slug as category_slug,
        m.filename as featured_image_filename,
        m.file_url as featured_image_url,
        m.alt_text as featured_image_alt
      FROM blog_posts bp
      LEFT JOIN categories c ON bp.category_id = c.id
      LEFT JOIN media m ON bp.featured_image_id = m.id
      WHERE bp.id = ?
    `;
    
    const post = await executeQuerySingle<any>(query, [id]);
    
    if (!post) return null;
    
    const tags = await this.getPostTags(id);
    
    return {
      ...post,
      category: post.category_name ? {
        id: post.category_id,
        name: post.category_name,
        slug: post.category_slug,
      } : null,
      featured_image: post.featured_image_filename ? {
        id: post.featured_image_id,
        filename: post.featured_image_filename,
        file_url: post.featured_image_url,
        alt_text: post.featured_image_alt,
      } : null,
      tags,
    };
  }
  
  static async getBySlug(slug: string): Promise<BlogPost | null> {
    const query = `
      SELECT 
        bp.*,
        c.name as category_name,
        c.slug as category_slug,
        m.filename as featured_image_filename,
        m.file_url as featured_image_url,
        m.alt_text as featured_image_alt
      FROM blog_posts bp
      LEFT JOIN categories c ON bp.category_id = c.id
      LEFT JOIN media m ON bp.featured_image_id = m.id
      WHERE bp.slug = ?
    `;
    
    const post = await executeQuerySingle<any>(query, [slug]);
    if (!post) return null;
    
    const tags = await this.getPostTags(post.id);
    
    return {
      ...post,
      category: post.category_name ? {
        id: post.category_id,
        name: post.category_name,
        slug: post.category_slug,
      } : null,
      featured_image: post.featured_image_filename ? {
        id: post.featured_image_id,
        filename: post.featured_image_filename,
        file_url: post.featured_image_url,
        alt_text: post.featured_image_alt,
      } : null,
      tags,
    };
  }
  
  static async create(data: CreateBlogPostData): Promise<number> {
    // Generate slug if not provided
    const slug = data.title ? slugify(data.title, { lower: true, strict: true }) : '';
    
    // Ensure unique slug
    const uniqueSlug = await this.generateUniqueSlug(slug);
    
    // Calculate reading time (rough estimate: 200 words per minute)
    const wordCount = data.content ? data.content.split(/\s+/).length : 0;
    const readingTime = Math.ceil(wordCount / 200);
    
    const query = `
      INSERT INTO blog_posts (
        title, slug, content, excerpt,
        featured_image_id, category_id, author_name, author_email,
        status, published_at, is_featured, reading_time
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      data.title,
      uniqueSlug,
      data.content,
      data.excerpt ?? null,
      data.featured_image_id ?? null,
      data.category_id ?? null,
      data.author_name || 'RailMetro Team',
      data.author_email ?? null,
      data.status || 'draft',
      formatDateForMySQL(data.published_at),
      data.is_featured || false,
      readingTime,
    ];
    
    const postId = await executeInsert(query, params);

    // Add tags if provided
    if (data.tag_ids && data.tag_ids.length > 0) {
      await this.updatePostTags(postId, data.tag_ids);
    }

    return postId;
  }
  
  static async update(id: number, data: UpdateBlogPostData): Promise<boolean> {
    const updateFields: string[] = [];
    const updateValues: any[] = [];
    
    if (data.title !== undefined) {
      updateFields.push('title = ?');
      updateValues.push(data.title);
      
      // Update slug if title changed
      const newSlug = slugify(data.title, { lower: true, strict: true });
      const uniqueSlug = await this.generateUniqueSlug(newSlug, id);
      updateFields.push('slug = ?');
      updateValues.push(uniqueSlug);
    }
    
    if (data.content !== undefined) {
      updateFields.push('content = ?');
      updateValues.push(data.content);
      
      // Recalculate reading time
      const wordCount = data.content.split(/\s+/).length;
      const readingTime = Math.ceil(wordCount / 200);
      updateFields.push('reading_time = ?');
      updateValues.push(readingTime);
    }
    
    if (data.excerpt !== undefined) {
      updateFields.push('excerpt = ?');
      updateValues.push(data.excerpt);
    }
    

    
    if (data.featured_image_id !== undefined) {
      updateFields.push('featured_image_id = ?');
      updateValues.push(data.featured_image_id);
    }
    
    if (data.category_id !== undefined) {
      updateFields.push('category_id = ?');
      updateValues.push(data.category_id);
    }
    
    if (data.author_name !== undefined) {
      updateFields.push('author_name = ?');
      updateValues.push(data.author_name);
    }
    
    if (data.author_email !== undefined) {
      updateFields.push('author_email = ?');
      updateValues.push(data.author_email);
    }
    
    if (data.status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(data.status);
      
      // Set published_at if status is being set to published and no explicit published_at is provided
      if (data.status === 'published' && data.published_at === undefined) {
        updateFields.push('published_at = ?');
        updateValues.push(formatDateForMySQL(new Date()));
      }
    }
    
    // Handle explicit published_at updates
    if (data.published_at !== undefined) {
      updateFields.push('published_at = ?');
      updateValues.push(formatDateForMySQL(data.published_at));
    }
    

    
    if (data.is_featured !== undefined) {
      updateFields.push('is_featured = ?');
      updateValues.push(data.is_featured);
    }
    


    
    if (updateFields.length === 0) {
      return false;
    }
    
    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(id);
    
    const query = `UPDATE blog_posts SET ${updateFields.join(', ')} WHERE id = ?`;
    const affectedRows = await executeUpdate(query, updateValues);
    
    // Update tags if provided
    if (data.tag_ids !== undefined) {
      await this.updatePostTags(id, data.tag_ids);
    }
    
    return affectedRows > 0;
  }
  
  static async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM blog_posts WHERE id = ?';
    const affectedRows = await executeUpdate(query, [id]);
    return affectedRows > 0;
  }
  
  static async incrementViewCount(id: number): Promise<void> {
    const query = 'UPDATE blog_posts SET view_count = view_count + 1 WHERE id = ?';
    await executeUpdate(query, [id]);
  }
  
  static async getPostTags(postId: number): Promise<Tag[]> {
    const query = `
      SELECT t.* 
      FROM tags t
      INNER JOIN post_tags pt ON t.id = pt.tag_id
      WHERE pt.post_id = ?
      ORDER BY t.name
    `;
    return await executeQuery<Tag>(query, [postId]);
  }
  
  static async updatePostTags(postId: number, tagIds: number[]): Promise<void> {
    // Remove existing tags
    await executeUpdate('DELETE FROM post_tags WHERE post_id = ?', [postId]);
    
    // Add new tags
    if (tagIds.length > 0) {
      const placeholders = tagIds.map(() => '(?, ?)').join(', ');
      const query = `INSERT INTO post_tags (post_id, tag_id) VALUES ${placeholders}`;
      const params = tagIds.flatMap(tagId => [postId, tagId]);
      await executeUpdate(query, params);
    }
  }
  
  static async generateUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
    let slug = baseSlug;
    let counter = 1;
    
    while (true) {
      const query = excludeId ? 
        'SELECT id FROM blog_posts WHERE slug = ? AND id != ?' :
        'SELECT id FROM blog_posts WHERE slug = ?';
      const params = excludeId ? [slug, excludeId] : [slug];
      
      const existing = await executeQuerySingle(query, params);
      if (!existing) {
        return slug;
      }
      
      slug = `${baseSlug}-${counter}`;
      counter++;
    }
  }
  
  static async getRelatedPosts(postId: number, limit: number = 4): Promise<BlogPost[]> {
    // Get the current post to find related posts
    const currentPost = await this.getById(postId);
    if (!currentPost || !currentPost.tags || currentPost.tags.length === 0) return [];

    // Only get posts that have the exact same tags
    const tagIds = currentPost.tags.map(tag => tag.id);
    const tagCount = tagIds.length;
    const placeholders = tagIds.map(() => '?').join(',');
    
    const exactTagQuery = `
      SELECT DISTINCT
        bp.*,
        c.name as category_name,
        c.slug as category_slug,
        m.filename as featured_image_filename,
        m.file_url as featured_image_url,
        m.alt_text as featured_image_alt
      FROM blog_posts bp
      LEFT JOIN categories c ON bp.category_id = c.id
      LEFT JOIN media m ON bp.featured_image_id = m.id
      INNER JOIN post_tags pt ON bp.id = pt.post_id
      WHERE pt.tag_id IN (${placeholders})
        AND bp.id != ?
        AND bp.status = 'published'
      GROUP BY bp.id
      HAVING COUNT(DISTINCT pt.tag_id) = ?
        AND bp.id IN (
          SELECT pt2.post_id 
          FROM post_tags pt2 
          WHERE pt2.post_id = bp.id 
          GROUP BY pt2.post_id 
          HAVING COUNT(pt2.tag_id) = ?
        )
      ORDER BY bp.published_at DESC
      LIMIT ?
    `;
    
    const tagParams = [
      ...tagIds,
      postId,
      tagCount,
      tagCount,
      limit
    ];
    
    const relatedPosts = await executeQuery<any>(exactTagQuery, tagParams);

    // Format the posts with tags
    const formattedPosts = await Promise.all(
      relatedPosts.map(async (post) => {
        const tags = await this.getPostTags(post.id);
        return {
          ...post,
          category: post.category_name ? {
            id: post.category_id,
            name: post.category_name,
            slug: post.category_slug,
          } : null,
          featured_image: post.featured_image_filename ? {
            id: post.featured_image_id,
            filename: post.featured_image_filename,
            file_url: post.featured_image_url,
            alt_text: post.featured_image_alt,
          } : null,
          tags,
        };
      })
    );

    return formattedPosts;
  }

  static async getDashboardStats(): Promise<DashboardStats> {
    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      totalCategories,
      totalTags,
      totalMedia,
      totalViews,
    ] = await Promise.all([
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM blog_posts'),
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM blog_posts WHERE status = "published"'),
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM blog_posts WHERE status = "draft"'),
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM categories'),
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM tags'),
      executeQuerySingle<{ count: number }>('SELECT COUNT(*) as count FROM media'),
      executeQuerySingle<{ total_views: number }>('SELECT SUM(view_count) as total_views FROM blog_posts'),
    ]);
    
    const recentPosts = await this.getAll(
      {},
      { field: 'created_at', direction: 'desc' },
      { page: 1, limit: 5 }
    );
    
    const popularPosts = await this.getAll(
      { status: 'published' },
      { field: 'view_count', direction: 'desc' },
      { page: 1, limit: 5 }
    );
    
    return {
      total_posts: totalPosts?.count || 0,
      published_posts: publishedPosts?.count || 0,
      draft_posts: draftPosts?.count || 0,
      total_categories: totalCategories?.count || 0,
      total_tags: totalTags?.count || 0,
      total_media: totalMedia?.count || 0,
      total_views: totalViews?.total_views || 0,
      recent_posts: recentPosts.posts,
      popular_posts: popularPosts.posts,
    };
  }

  // Categories methods
  static async getCategories(options: { limit?: number } = {}): Promise<CategoriesResponse> {
    const { limit = 0 } = options;
    
    const categoriesQuery = `
      SELECT 
        c.id,
        c.name,
        c.slug,
        c.description,
        c.created_at,
        c.updated_at,
        COUNT(bp.id) as post_count
      FROM categories c
      LEFT JOIN blog_posts bp ON c.id = bp.category_id AND bp.status = 'published'
      GROUP BY c.id, c.name, c.slug, c.description, c.created_at, c.updated_at
      ORDER BY post_count DESC, c.name ASC
      ${limit > 0 ? 'LIMIT ?' : ''}
    `;

    const queryParams = limit > 0 ? [limit] : [];
    const categories = await executeQuery<any>(categoriesQuery, queryParams);

    const formattedCategories = categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      created_at: cat.created_at,
      updated_at: cat.updated_at,
      post_count: cat.post_count,
    }));

    return {
      categories: formattedCategories,
      total: formattedCategories.length
    };
  }

  static async getCategoryBySlug(slug: string): Promise<Category | null> {
    const query = `
      SELECT 
        c.*,
        COUNT(bp.id) as post_count
      FROM categories c
      LEFT JOIN blog_posts bp ON c.id = bp.category_id AND bp.status = 'published'
      WHERE c.slug = ?
      GROUP BY c.id
    `;
    
    const category = await executeQuerySingle<any>(query, [slug]);
    
    if (!category) return null;
    
    return {
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      created_at: category.created_at,
      updated_at: category.updated_at,
      post_count: category.post_count,
    };
  }

  // Tags methods
  static async getTags(options: { limit?: number; sort?: string } = {}): Promise<TagsResponse> {
    const { limit = 0, sort = 'popular' } = options;
    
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
        t.created_at,
        t.updated_at,
        COUNT(pt.post_id) as post_count,
        MAX(bp.published_at) as latest_post
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      LEFT JOIN blog_posts bp ON pt.post_id = bp.id AND bp.status = 'published'
      GROUP BY t.id, t.name, t.slug, t.description, t.created_at, t.updated_at
      ORDER BY ${orderBy}
      ${limit > 0 ? 'LIMIT ?' : ''}
    `;

    const queryParams = limit > 0 ? [limit] : [];
    const tags = await executeQuery<any>(tagsQuery, queryParams);

    const formattedTags = tags.map((tag: any) => ({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      created_at: tag.created_at,
      updated_at: tag.updated_at,
      post_count: tag.post_count,
    }));

    return {
      tags: formattedTags,
      total: formattedTags.length
    };
  }

  static async getTagBySlug(slug: string): Promise<Tag | null> {
    const query = `
      SELECT 
        t.*,
        COUNT(pt.post_id) as post_count
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      LEFT JOIN blog_posts bp ON pt.post_id = bp.id AND bp.status = 'published'
      WHERE t.slug = ?
      GROUP BY t.id
    `;
    
    const tag = await executeQuerySingle<any>(query, [slug]);
    
    if (!tag) return null;
    
    return {
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      created_at: tag.created_at,
      updated_at: tag.updated_at,
      post_count: tag.post_count,
    };
  }

  // Alias for getAll method to match the expected interface
  static async getPosts(options: {
    page?: number;
    limit?: number;
    category?: string;
    tag?: string;
    status?: 'draft' | 'published' | 'archived';
    search?: string;
  } = {}): Promise<BlogPostsResponse> {
    const {
      page = 1,
      limit = 10,
      category,
      tag,
      status,
      search
    } = options;

    const filters: BlogPostFilters = {};
    if (status) filters.status = status;
    if (search) filters.search = search;

    // If category is provided, get category_id
    if (category) {
      const categoryData = await this.getCategoryBySlug(category);
      if (categoryData) {
        filters.category_id = categoryData.id;
      }
    }

    // If tag is provided, get tag_id
    if (tag) {
      const tagData = await this.getTagBySlug(tag);
      if (tagData) {
        filters.tag_ids = [tagData.id];
      }
    }

    return this.getAll(
      filters,
      { field: 'published_at', direction: 'desc' },
      { page, limit }
    );
  }
}

// Export individual functions for easier use
export const {
  getAll: getAllPosts,
  getById: getPostById,
  getBySlug: getPostBySlug,
  create: createPost,
  update: updatePost,
  delete: deletePost,
  incrementViewCount,
  getRelatedPosts,
  getDashboardStats,
} = BlogPostService;
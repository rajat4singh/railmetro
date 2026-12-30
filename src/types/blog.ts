// Blog system TypeScript types

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featured_image_id?: number;
  featured_image?: MediaFile;
  category_id?: number;
  category?: Category;
  author_name: string;
  author_email?: string;
  status: 'draft' | 'published' | 'archived';
  published_at?: string;
  view_count: number;
  reading_time: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  tags?: Tag[];
  meta_title?: string;
  meta_description?: string;
  seo_focus_keyword?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
  updated_at: string;
  post_count?: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
  updated_at: string;
  post_count?: number;
}

export interface MediaFile {
  id: number;
  filename: string;
  original_name: string;
  file_path: string;
  file_url: string;
  file_size: number;
  mime_type: string;
  alt_text?: string;
  caption?: string;
  width?: number;
  height?: number;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  parent_id?: number;
  author_name: string;
  author_email: string;
  author_website?: string;
  content: string;
  status: 'pending' | 'approved' | 'spam' | 'rejected';
  ip_address?: string;
  user_agent?: string;
  created_at: string;
  updated_at: string;
  replies?: Comment[];
}

export interface SEORedirect {
  id: number;
  old_url: string;
  new_url: string;
  redirect_type: '301' | '302' | '307' | '308';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form types for creating/updating
export interface CreateBlogPostData {
  title: string;
  content: string;
  excerpt?: string;
  featured_image_id?: number;
  category_id?: number;
  author_name?: string;
  author_email?: string;
  status?: 'draft' | 'published' | 'archived';
  published_at?: string;
  is_featured?: boolean;
  tag_ids?: number[];
}

export interface UpdateBlogPostData extends Partial<CreateBlogPostData> {
}

export interface CreateCategoryData {
  name: string;
  description?: string;
}

export interface UpdateCategoryData extends Partial<CreateCategoryData> {
  id: number;
}

export interface CreateTagData {
  name: string;
  description?: string;
}

export interface UpdateTagData extends Partial<CreateTagData> {
  id: number;
}

export interface UploadMediaData {
  file: File;
  alt_text?: string;
  caption?: string;
}

// API response types
export interface BlogPostsResponse {
  posts: BlogPost[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CategoriesResponse {
  categories: Category[];
  total: number;
}

export interface TagsResponse {
  tags: Tag[];
  total: number;
}

export interface MediaResponse {
  media: MediaFile[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Search and filter types
export interface BlogPostFilters {
  status?: 'draft' | 'published' | 'archived';
  category_id?: number;
  tag_ids?: number[];
  author_name?: string;
  is_featured?: boolean;
  search?: string;
  date_from?: string;
  date_to?: string;
}

export interface BlogPostSort {
  field: 'created_at' | 'updated_at' | 'published_at' | 'title' | 'view_count';
  direction: 'asc' | 'desc';
}

export interface PaginationParams {
  page: number;
  limit: number;
}

// Admin dashboard types
export interface DashboardStats {
  total_posts: number;
  published_posts: number;
  draft_posts: number;
  total_categories: number;
  total_tags: number;
  total_media: number;
  total_views: number;
  recent_posts: BlogPost[];
  popular_posts: BlogPost[];
}

// SEO and Google Discover optimization types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image: string;
  og_type: string;
  twitter_card: string;
  twitter_title: string;
  twitter_description: string;
  twitter_image: string;
  structured_data: any;
}

// Rich text editor types
export interface EditorContent {
  type: string;
  content?: EditorContent[];
  attrs?: Record<string, any>;
  text?: string;
}

// Bulk operations
export interface BulkOperation {
  action: 'publish' | 'unpublish' | 'delete' | 'archive' | 'feature' | 'unfeature';
  post_ids: number[];
}

// Authentication types for admin
export interface AdminUser {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'author';
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: AdminUser;
  message?: string;
}

// Error types
export interface APIError {
  success: false;
  error: string;
  details?: any;
}

export interface APISuccess<T = any> {
  success: true;
  data: T;
  message?: string;
}

export type APIResponse<T = any> = APISuccess<T> | APIError;
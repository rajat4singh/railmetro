'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Eye, Upload, X, Tag as TagIcon } from 'lucide-react';
import { BlogPost, Category, Tag, MediaFile } from '@/types/blog';

// Import RichTextEditor component
import RichTextEditor from './RichTextEditor';

interface BlogPostFormProps {
  post?: BlogPost;
  isEdit?: boolean;
}

interface FormData {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image_id?: number;
  category_id?: number;
  author_name: string;
  author_email: string;
  status: 'draft' | 'published' | 'archived';
  published_at?: string;
  is_featured: boolean;
  tag_ids: number[];
}

const BlogPostForm: React.FC<BlogPostFormProps> = ({ post, isEdit = false }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [featuredImage, setFeaturedImage] = useState<MediaFile | null>(null);
  const [showTagInput, setShowTagInput] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featured_image_id: undefined,
    category_id: undefined,
    author_name: 'Admin',
    author_email: '',
    status: 'draft',
    published_at: undefined,
    is_featured: false,
    tag_ids: [],
  });



  useEffect(() => {
    fetchCategories();
    fetchTags();
    
    if (post) {
      setFormData({
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt || '',
        featured_image_id: post.featured_image_id,
        category_id: post.category_id,
        author_name: post.author_name,
        author_email: post.author_email || '',
        status: post.status,
        published_at: post.published_at,
        is_featured: post.is_featured,
        tag_ids: post.tags?.map(tag => tag.id) || [],
      });
      
      if (post.featured_image) {
        setFeaturedImage(post.featured_image);
      }
      
      if (post.tags) {
        setSelectedTags(post.tags);
      }
    }
  }, [post]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/categories');
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await fetch('/api/admin/tags');
      const data = await response.json();
      if (data.success) {
        setTags(data.data);
      }
    } catch (err) {
      console.error('Error fetching tags:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent, publishNow = false) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }
    
    setSaving(true);
    setError(null);
    
    try {
      const submitData = {
        ...formData,
        status: publishNow ? 'published' : formData.status,
        published_at: publishNow ? new Date().toISOString() : formData.published_at,
        tag_ids: selectedTags.map(tag => tag.id),
      };
      
      console.log('Form submission data:', submitData);
      
      const url = isEdit ? `/api/admin/posts/${post!.id}` : '/api/admin/posts';
      const method = isEdit ? 'PUT' : 'POST';
      
      console.log('Making request to:', url, 'with method:', method);
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });
      
      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);
      
      if (!response.ok) {
        console.log('Response not ok, status:', response.status);
        const errorText = await response.text();
        console.log('Error response text:', errorText);
        setError(`HTTP ${response.status}: ${errorText}`);
        return;
      }
      
      const data = await response.json();
      console.log('Response data:', data);
      
      if (data.success) {
        console.log('Success! Redirecting to posts list...');
        router.push('/admin/posts');
      } else {
        console.log('API returned success: false, error:', data.error);
        setError(data.error || 'Failed to save post');
      }
    } catch (err) {
      setError('Failed to save post');
      console.error('Error saving post:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('alt_text', `Featured image for ${formData.get('title') || 'blog post'}`);
    
    try {
      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        setFeaturedImage(data.data);
        setFormData(prev => ({ ...prev, featured_image_id: data.data.id }));
      } else {
        alert(data.error || 'Failed to upload image');
      }
    } catch (err) {
      alert('Failed to upload image');
      console.error('Error uploading image:', err);
    }
  };

  const addTag = async () => {
    if (!newTagName.trim()) return;
    
    try {
      const response = await fetch('/api/admin/tags', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newTagName.trim() }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        const newTag = data.data;
        setTags(prev => [...prev, newTag]);
        setSelectedTags(prev => [...prev, newTag]);
        setNewTagName('');
        setShowTagInput(false);
      } else {
        alert(data.error || 'Failed to create tag');
      }
    } catch (err) {
      alert('Failed to create tag');
      console.error('Error creating tag:', err);
    }
  };

  const toggleTag = (tag: Tag) => {
    setSelectedTags(prev => 
      prev.find(t => t.id === tag.id)
        ? prev.filter(t => t.id !== tag.id)
        : [...prev, tag]
    );
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      // Auto-generate slug only if it's empty or matches the previous title's slug
      slug: !prev.slug || prev.slug === generateSlug(prev.title) ? generateSlug(title) : prev.slug
    }));
  };

  const generateExcerpt = () => {
    if (formData.content) {
      // Strip HTML tags and get first 160 characters
      const textContent = formData.content.replace(/<[^>]*>/g, '');
      const excerpt = textContent.substring(0, 160).trim();
      setFormData(prev => ({ ...prev, excerpt: excerpt + (textContent.length > 160 ? '...' : '') }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Post' : 'Create New Post'}
          </h1>
          <p className="text-gray-600">
            {isEdit ? 'Update your blog post' : 'Write and publish a new blog post'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={(e) => handleSubmit(e, false)}
            disabled={saving}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            onClick={(e) => handleSubmit(e, true)}
            disabled={saving}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Eye className="h-4 w-4" />
            {saving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800">{error}</div>
        </div>
      )}

      <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter post title..."
                required
              />
            </div>

            {/* Slug */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL Slug *
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  /blog/
                </span>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: generateSlug(e.target.value) }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="url-friendly-slug"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                The URL slug will be automatically generated from the title, but you can customize it.
              </p>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content *
              </label>
              <RichTextEditor
                content={formData.content}
                onChange={(content) => setFormData(prev => ({ ...prev, content }))}
                placeholder="Write your post content..."
                className="min-h-[300px]"
              />
            </div>

            {/* Excerpt */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Excerpt
                </label>
                <button
                  type="button"
                  onClick={generateExcerpt}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Auto-generate
                </button>
              </div>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Brief description of the post..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.excerpt.length}/160 characters
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Settings */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Post Settings</h3>
              
              <div className="space-y-4">
                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                {/* Featured */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_featured"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="is_featured" className="ml-2 text-sm text-gray-700">
                    Featured Post
                  </label>
                </div>

                {/* Author */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author Name
                  </label>
                  <input
                    type="text"
                    value={formData.author_name}
                    onChange={(e) => setFormData(prev => ({ ...prev, author_name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Author Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author Email
                  </label>
                  <input
                    type="email"
                    value={formData.author_email}
                    onChange={(e) => setFormData(prev => ({ ...prev, author_email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Category</h3>
              <select
                value={formData.category_id || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, category_id: e.target.value ? parseInt(e.target.value) : undefined }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Category</option>
                {categories && Array.isArray(categories) ? categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                )) : (
                  <option value="" disabled>Loading categories...</option>
                )}
              </select>
            </div>

            {/* Tags */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Tags</h3>
                <button
                  type="button"
                  onClick={() => setShowTagInput(!showTagInput)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Add New
                </button>
              </div>

              {showTagInput && (
                <div className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    placeholder="Tag name"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
              )}

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {tags && Array.isArray(tags) ? tags.map(tag => (
                  <label key={tag.id} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedTags && Array.isArray(selectedTags) ? selectedTags.some(t => t.id === tag.id) : false}
                      onChange={() => toggleTag(tag)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{tag.name}</span>
                  </label>
                )) : (
                  <div className="text-sm text-gray-500">Loading tags...</div>
                )}
              </div>

              {selectedTags.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Selected Tags:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTags.map(tag => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tag.name}
                        <button
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className="ml-1 text-blue-600 hover:text-blue-800"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Featured Image */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Featured Image</h3>
              
              {featuredImage ? (
                <div className="space-y-3">
                  <img
                    src={featuredImage.file_url}
                    alt={featuredImage.alt_text || 'Featured image'}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFeaturedImage(null);
                      setFormData(prev => ({ ...prev, featured_image_id: undefined }));
                    }}
                    className="w-full px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50"
                  >
                    Remove Image
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="featured-image-upload"
                  />
                  <label
                    htmlFor="featured-image-upload"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    Upload Image
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BlogPostForm;
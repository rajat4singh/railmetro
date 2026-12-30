'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { createLowlight } from 'lowlight';

// Create a safe lowlight instance
let lowlight: any = null;

try {
  lowlight = createLowlight();
  
  // Dynamically import languages to avoid potential issues
  import('highlight.js/lib/languages/javascript').then(js => lowlight?.register('javascript', js.default));
  import('highlight.js/lib/languages/typescript').then(ts => lowlight?.register('typescript', ts.default));
  import('highlight.js/lib/languages/css').then(css => lowlight?.register('css', css.default));
  import('highlight.js/lib/languages/xml').then(xml => lowlight?.register('html', xml.default));
  import('highlight.js/lib/languages/json').then(json => lowlight?.register('json', json.default));
  import('highlight.js/lib/languages/bash').then(bash => lowlight?.register('bash', bash.default));
  import('highlight.js/lib/languages/python').then(python => lowlight?.register('python', python.default));
} catch (error) {
  console.warn('Failed to initialize lowlight:', error);
}

import { useCallback, useState, useRef, useEffect } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  Code2,
  Upload,
  X,
  FileImage,
  Loader2,
  FileText,
  Eye,
} from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  className?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content,
  onChange,
  placeholder = 'Start writing...',
  className = '',
}) => {
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadAlt, setUploadAlt] = useState('');
  const [isHtmlView, setIsHtmlView] = useState(false);
  const [htmlContent, setHtmlContent] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounter = useRef(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
          HTMLAttributes: {
            class: 'heading-element',
          },
        },
        paragraph: {
          HTMLAttributes: {
            class: 'text-gray-700 leading-relaxed mb-4',
          },
        },
        bulletList: {
          HTMLAttributes: {
            class: 'list-disc list-inside space-y-2 mb-4 text-gray-700',
          },
        },
        orderedList: {
          HTMLAttributes: {
            class: 'list-decimal list-inside space-y-2 mb-4 text-gray-700',
          },
        },
        listItem: {
          HTMLAttributes: {
            class: 'leading-relaxed',
          },
        },
        blockquote: {
          HTMLAttributes: {
            class: 'border-l-4 border-blue-500 bg-blue-50 pl-6 py-4 my-6 italic text-gray-800 rounded-r-lg',
          },
        },
        codeBlock: {
          HTMLAttributes: {
            class: 'bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto my-4',
          },
        },
        code: {
          HTMLAttributes: {
            class: 'bg-gray-100 text-gray-800 px-2 py-1 rounded font-mono text-sm',
          },
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg shadow-lg my-6 mx-auto block',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 hover:text-blue-800 underline font-medium transition-colors',
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'border-collapse border border-gray-300 w-full my-6 rounded-lg overflow-hidden shadow-sm',
        },
      }),
      TableRow.configure({
        HTMLAttributes: {
          class: 'border-b border-gray-200 hover:bg-gray-50',
        },
      }),
      TableHeader.configure({
        HTMLAttributes: {
          class: 'border border-gray-300 bg-gray-100 font-semibold p-3 text-left text-gray-900',
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          class: 'border border-gray-300 p-3 text-gray-700',
        },
      }),
      // Only include CodeBlockLowlight if lowlight is properly initialized
      ...(lowlight ? [CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class: 'bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto my-4 border border-gray-700',
        },
      })] : []),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[400px] p-6 text-gray-700 leading-relaxed',
      },
      handleDrop: (view, event, slice, moved) => {
        if (!moved && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
          const file = event.dataTransfer.files[0];
          if (file.type.startsWith('image/')) {
            event.preventDefault();
            uploadImage(file);
            return true;
          }
        }
        return false;
      },
      handlePaste: (view, event) => {
        // Handle image paste
        const items = Array.from(event.clipboardData?.items || []);
        for (const item of items) {
          if (item.type.startsWith('image/')) {
            event.preventDefault();
            const file = item.getAsFile();
            if (file) {
              uploadImage(file);
            }
            return true;
          }
        }

        // Handle HTML content paste (from external sources like ChatGPT)
        const htmlData = event.clipboardData?.getData('text/html');
        if (htmlData) {
          event.preventDefault();
          const cleanedHtml = cleanPastedHtml(htmlData);
          editor?.commands.insertContent(cleanedHtml);
          return true;
        }

        return false;
      },
    },
  });

  // Function to clean pasted HTML content
  const cleanPastedHtml = (html: string): string => {
    // First, let's try to extract just the text content and rebuild it properly
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    // Function to recursively process nodes and extract clean content
    const processNode = (node: Node): string => {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent?.trim() || '';
      }
      
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element;
        const tagName = element.tagName.toLowerCase();
        
        // Handle different element types
        switch (tagName) {
          case 'h1':
          case 'h2':
          case 'h3':
          case 'h4':
          case 'h5':
          case 'h6':
            const headingText = Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            return headingText ? `<${tagName}>${headingText}</${tagName}>` : '';
            
          case 'p':
            const pText = Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            return pText ? `<p>${pText}</p>` : '';
            
          case 'strong':
          case 'b':
            const strongText = Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            return strongText ? `<strong>${strongText}</strong>` : '';
            
          case 'em':
          case 'i':
            const emText = Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            return emText ? `<em>${emText}</em>` : '';
            
          case 'ul':
            const ulItems = Array.from(element.children)
              .filter(child => child.tagName.toLowerCase() === 'li')
              .map(li => {
                const liText = Array.from(li.childNodes)
                  .map(child => processNode(child))
                  .join(' ')
                  .trim();
                return liText ? `<li>${liText}</li>` : '';
              })
              .filter(item => item);
            return ulItems.length ? `<ul>${ulItems.join('')}</ul>` : '';
            
          case 'ol':
            const olItems = Array.from(element.children)
              .filter(child => child.tagName.toLowerCase() === 'li')
              .map(li => {
                const liText = Array.from(li.childNodes)
                  .map(child => processNode(child))
                  .join(' ')
                  .trim();
                return liText ? `<li>${liText}</li>` : '';
              })
              .filter(item => item);
            return olItems.length ? `<ol>${olItems.join('')}</ol>` : '';
            
          case 'li':
            // This is handled by ul/ol cases above
            return Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            
          case 'blockquote':
            const quoteText = Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
            return quoteText ? `<blockquote><p>${quoteText}</p></blockquote>` : '';
            
          case 'br':
            return ' ';
            
          case 'div':
          case 'span':
          case 'font':
          default:
            // For divs, spans, and other containers, just process children
            return Array.from(element.childNodes)
              .map(child => processNode(child))
              .join(' ')
              .trim();
        }
      }
      
      return '';
    };

    // Process all child nodes
    const processedContent = Array.from(tempDiv.childNodes)
      .map(child => processNode(child))
      .filter(content => content.trim())
      .join('');

    // If we didn't get any structured content, fall back to paragraph wrapping
    if (!processedContent.trim()) {
      const textContent = tempDiv.textContent?.trim() || '';
      return textContent ? `<p>${textContent}</p>` : '';
    }

    // Clean up the processed content
    let cleanedHtml = processedContent
      // Remove excessive whitespace
      .replace(/\s+/g, ' ')
      // Clean up spacing around tags
      .replace(/>\s+</g, '><')
      .replace(/>\s+/g, '>')
      .replace(/\s+</g, '<')
      // Remove empty elements
      .replace(/<p>\s*<\/p>/g, '')
      .replace(/<strong>\s*<\/strong>/g, '')
      .replace(/<em>\s*<\/em>/g, '')
      .replace(/<li>\s*<\/li>/g, '')
      // Normalize spacing
      .trim();

    // If we still don't have content, try extracting just text and wrapping in paragraphs
    if (!cleanedHtml.trim()) {
      const textContent = tempDiv.textContent?.trim() || '';
      if (textContent) {
        // Split by double line breaks and create paragraphs
        const paragraphs = textContent
          .split(/\n\s*\n/)
          .map(p => p.trim())
          .filter(p => p)
          .map(p => `<p>${p}</p>`)
          .join('');
        return paragraphs || `<p>${textContent}</p>`;
      }
    }

    return cleanedHtml;
  };



  const addImage = useCallback(() => {
    if (imageUrl && editor) {
      editor.chain().focus().setImage({ 
        src: imageUrl, 
        alt: imageAlt || 'Image' 
      }).run();
      setImageUrl('');
      setImageAlt('');
      setShowImageDialog(false);
    }
  }, [editor, imageUrl, imageAlt]);

  const addLink = useCallback(() => {
    if (linkUrl && editor) {
      if (linkText) {
        editor.chain().focus().insertContent(`<a href="${linkUrl}">${linkText}</a>`).run();
      } else {
        editor.chain().focus().setLink({ href: linkUrl }).run();
      }
      setLinkUrl('');
      setLinkText('');
      setShowLinkDialog(false);
    }
  }, [editor, linkUrl, linkText]);

  const addTable = useCallback(() => {
    if (editor) {
      editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
    }
  }, [editor]);

  const uploadImage = useCallback(async (file: File, altText?: string) => {
    if (!editor) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('alt', altText || file.name.replace(/\.[^\\/.]+$/, ''));

    try {
      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          editor.chain().focus().setImage({ 
            src: result.data.file_url,
            alt: result.data.alt_text || altText || file.name 
          }).run();
        } else {
          console.error('Upload failed:', result.error, result.details);
          alert(`Upload failed: ${result.details ? result.details : result.error}`);
        }
      } else {
        console.error('Upload failed with status:', response.status);
      }
    } catch (error) {
      console.error('Image upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  }, [editor]);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadAlt(file.name.replace(/\.[^\\/.]+$/, ''));
      setShowUploadDialog(true);
    }
    // Reset the input value so the same file can be selected again
    if (event.target) {
      event.target.value = '';
    }
  }, []);

  const handleUploadConfirm = useCallback(async () => {
    if (selectedFile) {
      await uploadImage(selectedFile, uploadAlt);
      setSelectedFile(null);
      setUploadAlt('');
      setShowUploadDialog(false);
    }
  }, [selectedFile, uploadAlt, uploadImage]);

  const handleUploadCancel = useCallback(() => {
    setSelectedFile(null);
    setUploadAlt('');
    setShowUploadDialog(false);
  }, []);

  const toggleHtmlView = useCallback(() => {
    if (isHtmlView) {
      // Switching from HTML to visual view
      try {
        editor?.commands.setContent(htmlContent);
        onChange(htmlContent);
      } catch (error) {
        console.error('Error parsing HTML:', error);
        // If HTML is invalid, keep the current content
      }
    } else {
      // Switching from visual to HTML view
      const currentHtml = editor?.getHTML() || '';
      setHtmlContent(currentHtml);
    }
    setIsHtmlView(!isHtmlView);
  }, [isHtmlView, htmlContent, editor, onChange]);

  const handleHtmlChange = useCallback((value: string) => {
    setHtmlContent(value);
    onChange(value);
  }, [onChange]);

  // Update editor content when content prop changes
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [editor, content]);

  // Initialize HTML content when editor loads
  useEffect(() => {
    if (editor && !isHtmlView) {
      const currentHtml = editor.getHTML();
      setHtmlContent(currentHtml);
    }
  }, [editor, isHtmlView]);

  // Sync content changes from editor to HTML view
  useEffect(() => {
    if (editor && !isHtmlView) {
      const handleUpdate = () => {
        const currentHtml = editor.getHTML();
        setHtmlContent(currentHtml);
      };

      editor.on('update', handleUpdate);
      return () => {
        editor.off('update', handleUpdate);
      };
    }
  }, [editor, isHtmlView]);

  // Drag and drop handlers
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragCounter.current = 0;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setUploadAlt(file.name.replace(/\.[^\\/.]+$/, ''));
        setShowUploadDialog(true);
      }
    }
  }, []);

  if (!editor) {
    return (
      <div className="border border-gray-300 rounded-lg p-4">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
          <span className="ml-2 text-gray-500">Loading editor...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      {/* Toolbar */}
      <div className="border-b border-gray-300 p-3 bg-gray-50">
        <div className="flex flex-wrap gap-1">
          {/* Text Formatting */}
          <div className="flex gap-1 mr-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('bold') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Bold (Ctrl+B)"
            >
              <Bold size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('italic') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Italic (Ctrl+I)"
            >
              <Italic size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleStrike().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('strike') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Strikethrough"
            >
              <Strikethrough size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleCode().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('code') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Inline Code"
            >
              <Code size={16} />
            </button>
          </div>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          {/* Headings */}
          <div className="flex gap-1 mr-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('heading', { level: 1 }) ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Heading 1"
            >
              <Heading1 size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('heading', { level: 2 }) ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Heading 2"
            >
              <Heading2 size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('heading', { level: 3 }) ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Heading 3"
            >
              <Heading3 size={16} />
            </button>
          </div>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          {/* Lists */}
          <div className="flex gap-1 mr-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('bulletList') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Bullet List"
            >
              <List size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('orderedList') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Numbered List"
            >
              <ListOrdered size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('blockquote') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Quote"
            >
              <Quote size={16} />
            </button>
          </div>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          {/* Media & Links */}
          <div className="flex gap-1 mr-2">
            <button
              type="button"
              onClick={() => setShowLinkDialog(true)}
              className="p-2 rounded-md hover:bg-gray-200 transition-colors text-gray-700"
              title="Add Link"
            >
              <LinkIcon size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => setShowImageDialog(true)}
              className="p-2 rounded-md hover:bg-gray-200 transition-colors text-gray-700"
              title="Add Image URL"
            >
              <ImageIcon size={16} />
            </button>

            <label className="p-2 rounded-md hover:bg-gray-200 transition-colors cursor-pointer text-gray-700" title="Upload Image">
              <Upload size={16} />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            
            <button
              type="button"
              onClick={addTable}
              className="p-2 rounded-md hover:bg-gray-200 transition-colors text-gray-700"
              title="Add Table"
            >
              <TableIcon size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                editor.isActive('codeBlock') ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title="Code Block"
            >
              <Code2 size={16} />
            </button>
          </div>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          {/* Undo/Redo */}
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => editor.chain().focus().undo().run()}
              className="p-2 rounded-md hover:bg-gray-200 transition-colors text-gray-700"
              title="Undo (Ctrl+Z)"
              disabled={!editor.can().undo()}
            >
              <Undo size={16} />
            </button>
            
            <button
              type="button"
              onClick={() => editor.chain().focus().redo().run()}
              className="p-2 rounded-md hover:bg-gray-200 transition-colors text-gray-700"
              title="Redo (Ctrl+Y)"
              disabled={!editor.can().redo()}
            >
              <Redo size={16} />
            </button>
          </div>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          {/* HTML View Toggle */}
          <div className="flex gap-1">
            <button
              type="button"
              onClick={toggleHtmlView}
              className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${
                isHtmlView ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
              }`}
              title={isHtmlView ? 'Switch to Visual Editor' : 'Switch to HTML Editor'}
            >
              {isHtmlView ? <Eye size={16} /> : <FileText size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      {isHtmlView ? (
        /* HTML Editor */
        <div className="relative">
          <textarea
            value={htmlContent}
            onChange={(e) => handleHtmlChange(e.target.value)}
            className="w-full min-h-[400px] p-4 font-mono text-sm border-0 resize-none focus:outline-none focus:ring-0"
            placeholder="Enter HTML content..."
            spellCheck={false}
          />
          <div className="absolute top-2 right-2 text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
            HTML
          </div>
        </div>
      ) : (
        /* Visual Editor with Drag & Drop */
        <div
          className={`relative ${isDragging ? 'bg-blue-50' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <EditorContent editor={editor} className="min-h-[400px]" />
          
          {/* Drag Overlay */}
          {isDragging && (
            <div className="absolute inset-0 bg-blue-100 bg-opacity-75 flex items-center justify-center border-2 border-dashed border-blue-400 rounded-lg">
              <div className="text-center">
                <FileImage className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                <p className="text-blue-700 font-medium">Drop images here to upload</p>
                <p className="text-blue-600 text-sm">Supports PNG, JPG, GIF</p>
              </div>
            </div>
          )}

          {/* Upload Indicator */}
          {isUploading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-blue-500 mx-auto mb-2 animate-spin" />
                <p className="text-gray-700 font-medium">Uploading image...</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Image Dialog */}
      {showImageDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 max-w-[90vw]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add Image</h3>
              <button
                type="button"
                onClick={() => setShowImageDialog(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alt Text (for accessibility)
                </label>
                <input
                  type="text"
                  placeholder="Describe the image..."
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowImageDialog(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={addImage}
                disabled={!imageUrl}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 max-w-[90vw]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add Link</h3>
              <button
                type="button"
                onClick={() => setShowLinkDialog(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL
                </label>
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Text (optional)
                </label>
                <input
                  type="text"
                  placeholder="Click here"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowLinkDialog(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={addLink}
                disabled={!linkUrl}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Dialog */}
      {showUploadDialog && selectedFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 max-w-[90vw]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upload Image</h3>
              <button
                type="button"
                onClick={handleUploadCancel}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selected File
                </label>
                <div className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                  <div className="flex items-center">
                    <FileImage className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-700 truncate">{selectedFile.name}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alt Text (for accessibility)
                </label>
                <input
                  type="text"
                  placeholder="Describe the image..."
                  value={uploadAlt}
                  onChange={(e) => setUploadAlt(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Alt text helps screen readers and improves SEO
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={handleUploadCancel}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUploadConfirm}
                disabled={isUploading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  'Upload Image'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RichTextEditor;
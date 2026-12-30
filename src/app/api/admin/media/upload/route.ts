import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import { db } from '@/lib/database';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { z } from 'zod';

const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE || '5242880'); // 5MB default
const ALLOWED_TYPES = (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp,image/gif').split(',');
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'public/uploads';

// POST /api/admin/media/upload - Upload media files
export const POST = withAuth(async (request: NextRequest) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const altValue = formData.get('alt') || formData.get('alt_text');
    const captionValue = formData.get('caption');
    const alt = altValue ? String(altValue) : null;
    const caption = captionValue ? String(captionValue) : null;
    
    if (!file) {
      return NextResponse.json(
        {
          success: false,
          error: 'No file provided',
        },
        { status: 400 }
      );
    }
    
    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: `File type ${file.type} not allowed. Allowed types: ${ALLOWED_TYPES.join(', ')}`,
        },
        { status: 400 }
      );
    }
    
    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: `File size too large. Maximum size: ${MAX_FILE_SIZE / 1024 / 1024}MB`,
        },
        { status: 400 }
      );
    }
    
    // Create upload directory if it doesn't exist
    const uploadPath = path.join(process.cwd(), UPLOAD_DIR);
    try {
      if (!existsSync(uploadPath)) {
        await mkdir(uploadPath, { recursive: true });
      }
    } catch (dirError) {
      console.error('Failed to create upload directory:', dirError);
      // Let it proceed, writeFile might fail or we might be using a cloud storage in the future
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 15);
    const extension = path.extname(file.name);
    const filename = `${timestamp}-${randomString}${extension}`;
    // Path handling for cross-platform compatibility
    const filePath = path.join(uploadPath, filename);
    
    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    try {
      await writeFile(filePath, buffer);
    } catch (writeError) {
      console.error('Failed to write file to disk:', writeError);
      throw new Error(`Permission denied or invalid path: ${filePath}`);
    }
    
    // Save to database
    // Normalize path separators to forward slashes for URLs
    const fileUrl = `/public/uploads/${filename}`;
    let result;
    try {
      result = await db.executeInsert(
        `INSERT INTO media (
          filename, original_name, file_path, file_url, file_size, 
          mime_type, alt_text, caption
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          filename,
          file.name,
          filePath.replace(/\\/g, '/'),
          fileUrl,
          file.size,
          file.type,
          alt,
          caption
        ]
      );
    } catch (dbError: any) {
      if (dbError.code === 'ER_BAD_FIELD_ERROR' && dbError.message.includes('file_url')) {
        console.log('file_url column missing, running migration...');
        await db.executeQuery("ALTER TABLE media ADD COLUMN file_url VARCHAR(500) NOT NULL DEFAULT ''");
        result = await db.executeInsert(
          `INSERT INTO media (
            filename, original_name, file_path, file_url, file_size, 
            mime_type, alt_text, caption
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            filename,
            file.name,
            filePath.replace(/\\/g, '/'),
            fileUrl,
            file.size,
            file.type,
            alt,
            caption
          ]
        );
      } else {
        throw dbError;
      }
    }
    
    const media = await db.executeQuerySingle(
      'SELECT * FROM media WHERE id = ?',
      [result]
    );
    
    if (!media) {
      throw new Error('Failed to retrieve uploaded media');
    }
    
    return NextResponse.json(
      {
        success: true,
        data: media,
        message: 'File uploaded successfully',
      },
      { status: 201 }
    );
    
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to upload file',
        details: error.message || String(error)
      },
      { status: 500 }
    );
  }
});
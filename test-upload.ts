import { db } from './src/lib/database';
import fs from 'fs/promises';
import path from 'path';

async function testUpload() {
  try {
    const filename = 'test-upload-manual.jpg';
    const UPLOAD_DIR = 'public/uploads';
    const uploadPath = path.join(process.cwd(), UPLOAD_DIR);
    const filePath = path.join(uploadPath, filename);
    const fileUrl = `/public/uploads/${filename}`;
    
    console.log('Upload Path:', uploadPath);
    console.log('File Path:', filePath);
    
    // Simulate DB insert
    const result = await db.executeInsert(
      `INSERT INTO media (
        filename, original_name, file_path, file_url, file_size, 
        mime_type, alt_text, caption
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        filename,
        'test-original.jpg',
        filePath,
        fileUrl,
        1234,
        'image/jpeg',
        'alt',
        'caption'
      ]
    );
    
    console.log('Insert result:', result);
    
    const media = await db.executeQuerySingle(
      'SELECT * FROM media WHERE id = ?',
      [result]
    );
    
    console.log('Selected media:', media);
    
  } catch (err) {
    console.error('Test failed:', err);
  } finally {
    process.exit(0);
  }
}

testUpload();
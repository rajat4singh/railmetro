#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Clean build script to prevent size accumulation
 * Run this before each deployment
 */

function removeDirectory(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log(`✅ Removed: ${dirPath}`);
  } else {
    console.log(`⚠️  Directory not found: ${dirPath}`);
  }
}

function cleanBuild() {
  console.log('🧹 Starting build cleanup...');
  
  // Remove .next directory completely
  removeDirectory('.next');
  
  // Remove node_modules/.cache if it exists
  removeDirectory('node_modules/.cache');
  
  // Clean any temporary files
  const tempDirs = [
    '.next',
    'out',
    'dist',
    '.vercel',
    '.netlify'
  ];
  
  tempDirs.forEach(dir => {
    removeDirectory(dir);
  });
  
  console.log('✨ Build cleanup completed!');
}

function cleanHtmlFiles() {
  console.log('🗑️ Cleaning accumulated HTML files...');
  
  const serverAppPath = '.next/server/app';
  if (fs.existsSync(serverAppPath)) {
    // Count HTML files before cleanup
    const htmlFiles = [];
    function findHtmlFiles(dir) {
      const files = fs.readdirSync(dir);
      files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          findHtmlFiles(filePath);
        } else if (file.endsWith('.html')) {
          htmlFiles.push(filePath);
        }
      });
    }
    
    findHtmlFiles(serverAppPath);
    console.log(`📊 Found ${htmlFiles.length} HTML files`);
    
    // Remove metro-specific directories to prevent accumulation
    const metroNames = [
      'delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad',
      'pune', 'ahmedabad', 'jaipur', 'lucknow', 'kanpur', 'nagpur',
      'patna', 'bhopal', 'agra', 'surat', 'kochi', 'noida'
    ];
    
    metroNames.forEach(metro => {
      const metroPath = path.join(serverAppPath, metro);
      if (fs.existsSync(metroPath)) {
        removeDirectory(metroPath);
        console.log(`🗑️ Removed metro directory: ${metro}`);
      }
    });
  }
}

function optimizedClean() {
  console.log('🚀 Starting optimized cleanup...');
  cleanHtmlFiles();
  cleanBuild();
  console.log('✅ Optimized cleanup completed!');
}

// Run cleanup
cleanBuild();
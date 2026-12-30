#!/usr/bin/env node

/**
 * Optimize Static Generation Script
 * This script helps configure selective static generation to prevent size bloat
 */

const fs = require('fs');
const path = require('path');

// Priority metros for static generation (most popular ones)
const PRIORITY_METROS = ['delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata'];

// Generate optimized static params configuration
function generateOptimizedConfig() {
  const config = {
    // Only pre-generate priority metros
    priorityMetros: PRIORITY_METROS,
    
    // Limit routes per metro
    maxRoutesPerMetro: 5,
    
    // Popular route patterns to pre-generate
    popularRoutePatterns: [
      'airport-metro-station',
      'railway-station-metro-station', 
      'city-center-metro-station'
    ],
    
    // ISR configuration
    revalidate: 3600, // 1 hour
    
    // Fallback strategy
    fallback: 'blocking' // Generate on-demand for non-priority pages
  };
  
  return config;
}

// Update generateStaticParams functions to be more selective
function createSelectiveStaticParams() {
  return `
export async function generateStaticParams() {
  // Only pre-generate priority metros to prevent size bloat
  const PRIORITY_METROS = ${JSON.stringify(PRIORITY_METROS)};
  
  return metros
    .filter(metro => PRIORITY_METROS.includes(metro.id))
    .map((metro) => ({
      metro: metro.id,
    }));
}

// Enable ISR for non-priority pages
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour
`;
}

// Create deployment optimization script
function createDeploymentScript() {
  return `#!/bin/bash

# Deployment optimization script
echo "🚀 Starting optimized deployment..."

# 1. Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf .next
rm -rf out

# 2. Set environment for production
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# 3. Build with optimizations
echo "🔨 Building with optimizations..."
npm run build

# 4. Check build size
echo "📊 Build size analysis:"
du -sh .next

# 5. Clean up unnecessary files
echo "🗑️ Cleaning up..."
find .next -name "*.map" -delete
find .next -name "*.txt" -delete

echo "✅ Deployment optimization complete!"
`;
}

// Main execution
function main() {
  console.log('🔧 Generating optimization configurations...');
  
  // Create config
  const config = generateOptimizedConfig();
  fs.writeFileSync(
    path.join(process.cwd(), 'static-generation.config.json'),
    JSON.stringify(config, null, 2)
  );
  
  // Create selective static params template
  fs.writeFileSync(
    path.join(process.cwd(), 'scripts', 'selective-static-params.template.js'),
    createSelectiveStaticParams()
  );
  
  // Create deployment script
  fs.writeFileSync(
    path.join(process.cwd(), 'scripts', 'deploy-optimized.sh'),
    createDeploymentScript()
  );
  
  console.log('✅ Optimization files created:');
  console.log('  - static-generation.config.json');
  console.log('  - scripts/selective-static-params.template.js');
  console.log('  - scripts/deploy-optimized.sh');
  
  console.log('\n📋 Next steps:');
  console.log('1. Update your generateStaticParams functions using the template');
  console.log('2. Use the deploy-optimized.sh script for deployments');
  console.log('3. Monitor build sizes after changes');
}

main();
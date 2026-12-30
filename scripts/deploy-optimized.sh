#!/bin/bash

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

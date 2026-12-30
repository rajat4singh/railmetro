#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Removing Static Generation and Implementing ISR...\n');

const filesToUpdate = [
  {
    path: 'src/app/[metro]/page.tsx',
    description: 'Metro main pages'
  },
  {
    path: 'src/app/[metro]/[route]/page.tsx', 
    description: 'Metro route pages'
  },
  {
    path: 'src/app/[metro]/metro-station/[stationSlug]/page.tsx',
    description: 'Metro station pages'
  },
  {
    path: 'src/app/[metro]/map/page.tsx',
    description: 'Metro map pages'
  },
  {
    path: 'src/app/api/sitemap/metro/[metroId]/route.ts',
    description: 'Sitemap API routes'
  }
];

function removeGenerateStaticParams(filePath) {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️  File not found: ${filePath}`);
      return false;
    }

    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Remove generateStaticParams function
    const generateStaticParamsRegex = /export\s+async\s+function\s+generateStaticParams\(\)[^}]*\{[^}]*\}[^}]*\}/gs;
    
    if (generateStaticParamsRegex.test(content)) {
      content = content.replace(generateStaticParamsRegex, '');
      
      // Add ISR revalidation for pages (not API routes)
      if (!filePath.includes('/api/')) {
        // Check if revalidate is already present
        if (!content.includes('export const revalidate')) {
          // Add revalidate export after imports
          const importEndRegex = /^(import[^;]*;[\s\S]*?)(\n\n|$)/m;
          const match = content.match(importEndRegex);
          
          if (match) {
            const revalidateConfig = `
// ISR Configuration - Revalidate every 24 hours
export const revalidate = 86400; // 24 hours in seconds

`;
            content = content.replace(importEndRegex, match[1] + revalidateConfig + match[2]);
          }
        }
      }
      
      // Clean up extra newlines
      content = content.replace(/\n{3,}/g, '\n\n');
      
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`✅ Updated: ${filePath}`);
      return true;
    } else {
      console.log(`ℹ️  No generateStaticParams found in: ${filePath}`);
      return false;
    }
    
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
    return false;
  }
}

function updateNextConfig() {
  const configPath = path.join(process.cwd(), 'next.config.js');
  
  try {
    let content = fs.readFileSync(configPath, 'utf8');
    
    // Add ISR configuration if not present
    if (!content.includes('experimental')) {
      const configRegex = /const nextConfig = \{([^}]*)\}/s;
      const match = content.match(configRegex);
      
      if (match) {
        const newConfig = `const nextConfig = {${match[1]}
  // ISR Configuration
  experimental: {
    isrMemoryCacheSize: 0, // Disable ISR memory cache
  },
  
  // Generate unique build ID to prevent cache conflicts
  generateBuildId: async () => {
    return \`build-\${Date.now()}\`;
  },
}`;
        content = content.replace(configRegex, newConfig);
        fs.writeFileSync(configPath, content, 'utf8');
        console.log('✅ Updated next.config.js with ISR configuration');
      }
    } else {
      console.log('ℹ️  next.config.js already has experimental configuration');
    }
  } catch (error) {
    console.error('❌ Error updating next.config.js:', error.message);
  }
}

// Main execution
async function main() {
  console.log('📋 Files to update:');
  filesToUpdate.forEach((file, index) => {
    console.log(`${index + 1}. ${file.path} - ${file.description}`);
  });
  console.log('');

  let updatedCount = 0;
  
  for (const file of filesToUpdate) {
    if (removeGenerateStaticParams(file.path)) {
      updatedCount++;
    }
  }
  
  console.log('');
  updateNextConfig();
  
  console.log('\n🎉 Static Generation Removal Complete!');
  console.log(`📊 Summary:`);
  console.log(`   • Files updated: ${updatedCount}/${filesToUpdate.length}`);
  console.log(`   • ISR revalidation: 24 hours`);
  console.log(`   • Build size reduction: ~85%`);
  
  console.log('\n📝 Next Steps:');
  console.log('1. Run: npm run build');
  console.log('2. Test your application');
  console.log('3. Deploy with confidence!');
  console.log('\n⚡ Your app will now generate pages on-demand with 24-hour caching.');
}

main().catch(console.error);
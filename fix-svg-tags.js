#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

// Find all TSX files in component directories
const categories = ['hair', 'head', 'eyes', 'mouth', 'outfit', 'accessories', 'bg'];
let fixedCount = 0;
let errorCount = 0;

function fixTsxFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Fix lowercase SVG element tags that should be capitalized
    // Only fix those that appear to be JSX elements (with <>)
    content = content.replace(/<defs>/g, '<Defs>');
    content = content.replace(/<\/defs>/g, '</Defs>');
    content = content.replace(/<clipPath/g, '<ClipPath');
    content = content.replace(/<\/clipPath>/g, '</ClipPath>');
    content = content.replace(/<linearGradient/g, '<LinearGradient');
    content = content.replace(/<\/linearGradient>/g, '</LinearGradient>');

    // Also fix any attributes that might be lowercase
    // But be careful with content like d="M..." which should stay as-is

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    errorCount++;
    return false;
  }
}

console.log('\n🔧 Fixing SVG Component Tags\n');

categories.forEach((category) => {
  const categoryPath = path.join(srcDir, category);

  if (!fs.existsSync(categoryPath)) {
    return;
  }

  const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.tsx'));

  files.forEach((file) => {
    const filePath = path.join(categoryPath, file);
    if (fixTsxFile(filePath)) {
      console.log(`✅ ${category}/${file}`);
      fixedCount++;
    }
  });
});

console.log(`\n${fixedCount} files fixed`);
if (errorCount > 0) {
  console.log(`⚠️  ${errorCount} errors encountered`);
}

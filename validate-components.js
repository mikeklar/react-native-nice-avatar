#!/usr/bin/env node

/**
 * Component Validation Script
 * Verifies all avatar components are properly generated and structured
 */

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║       React Native Nice Avatar - Component Validation        ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

// Expected component counts
const expectedCounts = {
  hair: 33,
  head: 8,
  eyes: 6,
  mouth: 11,
  outfit: 25,
  accessories: 19,
};

let totalErrors = 0;
let totalWarnings = 0;

function checkCategory(category, expected) {
  const categoryPath = path.join(srcDir, category);

  if (!fs.existsSync(categoryPath)) {
    console.log(`❌ Directory not found: src/${category}/`);
    totalErrors++;
    return false;
  }

  const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.tsx'));
  const count = files.length;

  if (count === expected) {
    console.log(`✅ ${category.padEnd(15)} ${count}/${expected} components`);
  } else {
    console.log(`⚠️  ${category.padEnd(15)} ${count}/${expected} components (MISMATCH)`);
    totalWarnings++;
  }

  // Validate each component has required structure
  const missingFiles = [];
  files.forEach(file => {
    const filePath = path.join(categoryPath, file);
    const content = fs.readFileSync(filePath, 'utf8');

    // Check for required imports
    if (!content.includes('import React') && !content.includes('import * as React')) {
      missingFiles.push(`${file}: missing React import`);
    }

    // Check for export default
    if (!content.includes('export default function') && !content.includes('export default')) {
      missingFiles.push(`${file}: missing export default`);
    }
  });

  if (missingFiles.length > 0) {
    console.log(`   ⚠️  Issues found:`);
    missingFiles.forEach(issue => console.log(`      - ${issue}`));
    totalWarnings += missingFiles.length;
  }

  return true;
}

function checkIndexFile(category) {
  const indexPath = path.join(srcDir, category, 'index.tsx');

  if (fs.existsSync(indexPath)) {
    const content = fs.readFileSync(indexPath, 'utf8');

    // Check if it's a router component
    if (content.includes('switch') || content.includes('case') || content.includes('if')) {
      return true;
    } else {
      console.log(`   ⚠️  index.tsx may not be a proper router component`);
      totalWarnings++;
      return false;
    }
  }

  return false;
}

console.log('📦 COMPONENT FILES\n');

Object.entries(expectedCounts).forEach(([category, expected]) => {
  checkCategory(category, expected);
  checkIndexFile(category);
});

console.log('\n📋 CORE FILES\n');

const coreFiles = [
  'index.tsx',
  'types.ts',
  'utils.ts',
  'constants/colors.ts',
  'bg/index.tsx',
];

coreFiles.forEach(file => {
  const filePath = path.join(srcDir, file);
  if (fs.existsSync(filePath)) {
    const size = fs.statSync(filePath).size;
    console.log(`✅ ${file.padEnd(25)} (${size} bytes)`);
  } else {
    console.log(`❌ ${file.padEnd(25)} NOT FOUND`);
    totalErrors++;
  }
});

console.log('\n🔍 CONFIGURATION CHECK\n');

// Check utils.ts for genConfig function
const utilsPath = path.join(srcDir, 'utils.ts');
if (fs.existsSync(utilsPath)) {
  const utilsContent = fs.readFileSync(utilsPath, 'utf8');

  if (utilsContent.includes('genConfig')) {
    console.log('✅ genConfig function found');
  } else {
    console.log('❌ genConfig function NOT found');
    totalErrors++;
  }

  if (utilsContent.includes('defaultOptions')) {
    console.log('✅ defaultOptions object found');
  } else {
    console.log('❌ defaultOptions object NOT found');
    totalErrors++;
  }
}

// Check types.ts for required types
const typesPath = path.join(srcDir, 'types.ts');
if (fs.existsSync(typesPath)) {
  const typesContent = fs.readFileSync(typesPath, 'utf8');

  const requiredTypes = [
    'HairStyle',
    'HeadStyle',
    'EyeStyle',
    'MouthStyle',
    'OutfitStyle',
    'AccessoryStyle',
    'SkinTone',
    'AvatarConfig',
    'NiceAvatarProps',
  ];

  let typeCount = 0;
  requiredTypes.forEach(type => {
    if (typesContent.includes(`type ${type}`) || typesContent.includes(`interface ${type}`)) {
      typeCount++;
    } else {
      console.log(`⚠️  Type '${type}' NOT found`);
      totalWarnings++;
    }
  });

  console.log(`✅ ${typeCount}/${requiredTypes.length} required types found`);
}

// Check colors.ts
const colorsPath = path.join(srcDir, 'constants/colors.ts');
if (fs.existsSync(colorsPath)) {
  const colorsContent = fs.readFileSync(colorsPath, 'utf8');

  if (colorsContent.includes('hairColors')) {
    console.log('✅ Hair colors palette found');
  } else {
    console.log('❌ Hair colors palette NOT found');
    totalErrors++;
  }

  if (colorsContent.includes('skinTones')) {
    console.log('✅ Skin tones palette found');
  } else {
    console.log('❌ Skin tones palette NOT found');
    totalErrors++;
  }

  if (colorsContent.includes('accentColors')) {
    console.log('✅ Accent colors palette found');
  } else {
    console.log('❌ Accent colors palette NOT found');
    totalErrors++;
  }
}

console.log('\n📊 SUMMARY\n');

const totalFiles = Object.values(expectedCounts).reduce((a, b) => a + b) + 6 + coreFiles.length;
console.log(`Total components:    ${Object.values(expectedCounts).reduce((a, b) => a + b)}`);
console.log(`Total files checked: ${totalFiles}`);
console.log(`Errors:              ${totalErrors}`);
console.log(`Warnings:            ${totalWarnings}`);

if (totalErrors === 0 && totalWarnings === 0) {
  console.log('\n✨ All validations passed! Ready for testing.\n');
  process.exit(0);
} else if (totalErrors === 0) {
  console.log('\n⚠️  Passed with warnings. Review above for details.\n');
  process.exit(0);
} else {
  console.log('\n❌ Validation failed. Fix errors before testing.\n');
  process.exit(1);
}

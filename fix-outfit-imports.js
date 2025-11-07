#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const outfitDir = path.join(__dirname, 'src', 'outfit');
let fixedCount = 0;

const files = fs.readdirSync(outfitDir).filter(f => f.endsWith('.tsx') && f !== 'index.tsx');

files.forEach((file) => {
  const filePath = path.join(outfitDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Check if file contains Defs but doesn't import it
  if (content.includes('<Defs') && !content.includes('{ Path, G, ClipPath, Defs }')) {
    // Add Defs to imports
    content = content.replace(
      /import Svg, \{ ([^}]+) \} from 'react-native-svg';/,
      (match, imports) => {
        const importList = imports.split(',').map(s => s.trim());
        if (!importList.includes('Defs')) {
          importList.push('Defs');
          importList.sort();
          return `import Svg, { ${importList.join(', ')} } from 'react-native-svg';`;
        }
        return match;
      }
    );

    fs.writeFileSync(filePath, content);
    console.log(`✅ ${file}`);
    fixedCount++;
  }
});

console.log(`\n${fixedCount} files fixed\n`);

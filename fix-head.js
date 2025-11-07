const fs = require('fs');
const path = require('path');

// Head components that accept color but don't use it
const headComponents = ['head01', 'head02', 'head03', 'head04', 'head05', 'head06', 'head07', 'head08'];

function fixHeadComponent(filePath, componentName) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Check if the component accepts color but has hardcoded #F7D7C4 (skin tone)
  if (!content.includes('color = ')) {
    console.log(`${componentName} does not accept color prop, skipping`);
    return;
  }

  if (!content.includes('fill="#F7D7C4"')) {
    console.log(`${componentName} does not have skin tone hardcoded, skipping`);
    return;
  }

  // Replace all #F7D7C4 (skin tone) with {color}
  content = content.replace(/fill="#F7D7C4"/g, 'fill={color}');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Fixed ${componentName}.tsx`);
}

// Process each head component
headComponents.forEach((componentName) => {
  const filePath = path.join(__dirname, 'src', 'head', `${componentName}.tsx`);

  if (fs.existsSync(filePath)) {
    fixHeadComponent(filePath, componentName);
  } else {
    console.warn(`File not found: ${filePath}`);
  }
});

console.log('\nHead components fixed successfully!');

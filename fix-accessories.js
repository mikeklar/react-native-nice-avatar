const fs = require('fs');
const path = require('path');

// Components to fix with their default colors
const beardComponents = ['beard1', 'beard2', 'beard3', 'beard4'];
const moustacheComponents = ['moustache1', 'moustache2', 'moustache3', 'moustache4'];
const colorComponentMap = {
  // Beard components use hairColor
  ...Object.fromEntries(beardComponents.map(c => [c, { paramName: 'color', defaultColor: '#CBBA65' }])),
  // Moustache components (with typo in original - "Mousthace") use hairColor
  ...Object.fromEntries(moustacheComponents.map(c => [c, { paramName: 'color', defaultColor: '#CBBA65' }])),
  // Other components with custom colors
  waitressTie: { paramName: 'color', defaultColor: '#C23434' },
  cap: { paramName: 'color', defaultColor: '#FF6B6B' },
};

function fixComponent(filePath, componentName, defaultColor) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Read the file to get original function name
  const funcNameMatch = content.match(/export default function (\w+)\(/);
  const originalFuncName = funcNameMatch ? funcNameMatch[1] : null;

  if (!originalFuncName) {
    console.error(`Could not find function name in ${filePath}`);
    return;
  }

  // Check if already has Props interface
  if (content.includes('interface Props')) {
    console.log(`${componentName} already has Props interface, skipping`);
    return;
  }

  // Find the Svg opening tag to identify primary color usage
  const svgMatch = content.match(/<Svg[^>]*>/);
  if (!svgMatch) {
    console.error(`Could not find Svg tag in ${filePath}`);
    return;
  }

  // Add Props interface after imports
  const importsEnd = content.lastIndexOf("from 'react-native-svg';\n") + "from 'react-native-svg';\n".length;
  const propsInterface = `
interface Props {
  color?: string;
}

`;

  content = content.slice(0, importsEnd) + propsInterface + content.slice(importsEnd);

  // Update function signature
  const oldFunc = `export default function ${originalFuncName}()`;
  const newFunc = `export default function ${originalFuncName}({ color = '${defaultColor}' }: Props)`;
  content = content.replace(oldFunc, newFunc);

  // Replace all fill="#CBBA65" or fill="#C23434" etc with fill={color} or fill={color} depending on context
  // For beard/moustache components, primary fill should use the color prop
  content = content.replace(/fill="#CBBA65"/g, 'fill={color}');
  content = content.replace(/fill="#C23434"/g, 'fill={color}');
  content = content.replace(/fill="#FF6B6B"/g, 'fill={color}');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Fixed ${componentName}.tsx`);
}

// Process each component
Object.entries(colorComponentMap).forEach(([componentName, config]) => {
  const filePath = path.join(__dirname, 'src', 'accessories', `${componentName}.tsx`);

  if (fs.existsSync(filePath)) {
    fixComponent(filePath, componentName, config.defaultColor);
  } else {
    console.warn(`File not found: ${filePath}`);
  }
});

console.log('\nAccessory components fixed successfully!');

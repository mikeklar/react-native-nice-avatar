// Test basic imports to verify the library loads correctly
try {
  console.log('Testing imports...');
  
  const genConfig = require('./src/utils').genConfig;
  console.log('✓ genConfig imported');
  
  const config = genConfig();
  console.log('✓ genConfig() executed');
  console.log('Generated config:', config);
  
  console.log('All imports working!');
} catch (error) {
  console.error('Import error:', error);
}

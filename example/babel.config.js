const path = require('path');
const pak = require('../package.json');

module.exports = function (api) {
  // Don't cache during development to allow hot reload
  const isDev = api.env(['development', 'test']);
  if (isDev) {
    api.cache(false);
  } else {
    api.cache(true);
  }

  return {
    presets: [
      [
        'babel-preset-expo',
        {
          jsxRuntime: 'automatic',
          lazyImports: true,
        },
      ],
    ],
    plugins: [
      '@babel/plugin-transform-flow-strip-types',
      [
        'module-resolver',
        {
          extensions: ['.tsx', '.ts', '.js', '.json'],
          alias: {
            // For development, we want to alias the library to the source
            [pak.name]: path.join(__dirname, '..', pak.source),
          },
        },
      ],
    ],
  };
};

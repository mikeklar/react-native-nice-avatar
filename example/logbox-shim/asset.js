// Mock asset module for LogBox PNG images
// React Native Image component expects either a number (asset ID) or an object with uri
// Using a transparent 1x1 data URI to prevent LogBox UI assets from causing bundling errors
module.exports = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  width: 1,
  height: 1,
};

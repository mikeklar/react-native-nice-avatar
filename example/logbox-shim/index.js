// Mock LogBox module to prevent asset bundling errors
module.exports = {
  LogBox: {
    ignoreAllLogs: () => {},
    ignoreLogs: () => {},
    ignoreWarnings: () => {},
    install: () => {},
    uninstall: () => {},
  },
};

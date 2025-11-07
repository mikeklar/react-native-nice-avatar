// Polyfill for Fast Refresh - required by react-native-web
if (!global.$RefreshReg$) {
  global.$RefreshReg$ = () => {};
  global.$RefreshSig$ = () => (type) => type;
}

import { registerRootComponent } from 'expo';
import App from './src/App';

registerRootComponent(App);

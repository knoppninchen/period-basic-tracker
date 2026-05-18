import { registerRootComponent } from 'expo';
import { Platform } from 'react-native';

import App from './App';

if (Platform.OS === 'android') {
  // Register the widget task handler for react-native-android-widget.
  // Wrapped in try/catch so any import error (e.g. on devices where the
  // native module isn't linked in Expo Go) doesn't break app startup.
  try {
    const { registerWidgetTaskHandler } = require('react-native-android-widget');
    const { widgetTaskHandler } = require('./widget/widgetTaskHandler');
    registerWidgetTaskHandler(widgetTaskHandler);
  } catch {}
}

registerRootComponent(App);

import { Platform } from 'react-native';

export async function refreshAllWidgets(): Promise<void> {
  if (Platform.OS !== 'android') return;
  try {
    const mod = await import('react-native-android-widget');
    const fn = (mod as any).requestWidgetUpdate;
    if (typeof fn !== 'function') return;
    for (const name of ['PeriodWidget', 'PeriodWidgetSmall']) {
      try {
        await fn({ widgetName: name, renderWidget: () => null });
      } catch {}
    }
  } catch {}
}

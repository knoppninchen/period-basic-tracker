import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import {
  diffDays,
  parseDate,
  predictedNextStart,
  todayStr,
} from '../storage/cycles';
import { AppState } from '../storage/store';

export const EMAIL_NOTIF_ID_PREFIX = 'email-export-';
export const UPCOMING_NOTIF_ID = 'upcoming-period';

function isAvailable() {
  return Platform.OS !== 'web';
}

async function safeCancel(identifier: string) {
  try {
    await Notifications.cancelScheduledNotificationAsync(identifier);
  } catch {}
}

export async function cancelAllAppNotifications() {
  if (!isAvailable()) return;
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    for (const n of scheduled) {
      const id = (n as any).identifier ?? n.content?.data?.id;
      if (
        typeof id === 'string' &&
        (id === UPCOMING_NOTIF_ID || id.startsWith(EMAIL_NOTIF_ID_PREFIX))
      ) {
        await safeCancel(id);
      }
    }
  } catch {}
}

export async function scheduleEmailReminder(state: AppState): Promise<void> {
  if (!isAvailable()) return;
  await safeCancel(`${EMAIL_NOTIF_ID_PREFIX}recurring`);
  if (!state.settings.email.enabled) return;

  const repeats = true;
  const seconds = state.settings.email.frequency === 'weekly' ? 7 * 24 * 3600 : 30 * 24 * 3600;

  try {
    await Notifications.scheduleNotificationAsync({
      identifier: `${EMAIL_NOTIF_ID_PREFIX}recurring`,
      content: {
        title: 'Time to email your period data',
        body: 'Tap to open a draft with your latest export attached.',
        data: { kind: 'email-export' },
      },
      trigger: { seconds, repeats } as any,
    });
  } catch {}
}

export async function rescheduleUpcomingReminder(state: AppState): Promise<void> {
  if (!isAvailable()) return;
  await safeCancel(UPCOMING_NOTIF_ID);
  if (!state.settings.upcomingReminder.enabled) return;

  const next = predictedNextStart(state.cycles, state.settings.averageWindow);
  if (!next) return;

  const today = todayStr();
  const leadDays = Math.max(1, state.settings.upcomingReminder.leadDays);
  const fireDays = diffDays(next, today) - leadDays;
  if (fireDays <= 0) return;

  const target = parseDate(next);
  target.setDate(target.getDate() - leadDays);
  target.setHours(10, 0, 0, 0);

  if (target.getTime() <= Date.now()) return;

  try {
    await Notifications.scheduleNotificationAsync({
      identifier: UPCOMING_NOTIF_ID,
      content: {
        title: 'Your period is coming soon',
        body: `Predicted to start in about ${leadDays} day${leadDays === 1 ? '' : 's'}.`,
        data: { kind: 'upcoming-period' },
      },
      trigger: { date: target } as any,
    });
  } catch {}
}

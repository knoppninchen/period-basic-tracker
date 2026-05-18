import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import {
  diffDays,
  parseDate,
  predictedNextStart,
  todayStr,
} from '../storage/cycles';
import { AppState } from '../storage/store';
import { createT, resolveLocale, T } from '../i18n';

export const EMAIL_NOTIF_ID_PREFIX = 'email-export-';
export const UPCOMING_NOTIF_ID = 'upcoming-period';

function isAvailable() {
  return Platform.OS !== 'web';
}

function tFor(state: AppState): T {
  return createT(resolveLocale(state.settings.locale));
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

  const t = tFor(state);

  try {
    await Notifications.scheduleNotificationAsync({
      identifier: `${EMAIL_NOTIF_ID_PREFIX}recurring`,
      content: {
        title: t('email_notif_title'),
        body: t('email_notif_body'),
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

  const t = tFor(state);

  try {
    await Notifications.scheduleNotificationAsync({
      identifier: UPCOMING_NOTIF_ID,
      content: {
        title: t('upcoming_notif_title'),
        body:
          leadDays === 1
            ? t('upcoming_notif_body_one', { n: leadDays })
            : t('upcoming_notif_body_other', { n: leadDays }),
        data: { kind: 'upcoming-period' },
      },
      trigger: { date: target } as any,
    });
  } catch {}
}

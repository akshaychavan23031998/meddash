import type { NotificationPayload } from '../types';

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    return 'denied';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  return Notification.requestPermission();
}

export async function sendNotification(payload: NotificationPayload): Promise<void> {
  try {
    const registration = await navigator.serviceWorker?.ready;
    if (!registration?.active) return;

    registration.active.postMessage({
      type: 'SHOW_NOTIFICATION',
      ...payload,
    });
  } catch {
    // SW not available — fail silently, in-app fallback handles this
  }
}

export function getNotificationPermission(): NotificationPermission {
  if (!('Notification' in window)) return 'denied';
  return Notification.permission;
}

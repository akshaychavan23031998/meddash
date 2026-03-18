import { useState, useRef, useCallback } from 'react';
import * as notificationService from '../services/notificationService';

export function useNotification() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const triggered = useRef(false);

  const triggerIfReady = useCallback((body: string) => {
    if (triggered.current) return;
    triggered.current = true;

    const permission = notificationService.getNotificationPermission();

    if (permission === 'granted') {
      notificationService.sendNotification({
        title: 'Patient Follow-Up Reminder',
        body,
        icon: '/favicon.svg',
        url: '/patients',
      });
    } else if (permission === 'default') {
      setShowPrompt(true);
    } else {
      setShowFallback(true);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    const result = await notificationService.requestNotificationPermission();
    setShowPrompt(false);

    if (result === 'granted') {
      notificationService.sendNotification({
        title: 'Patient Follow-Up Reminder',
        body: 'Notifications enabled! You will receive follow-up reminders.',
        icon: '/favicon.svg',
        url: '/patients',
      });
    } else {
      setShowFallback(true);
    }
  }, []);

  const dismiss = useCallback(() => {
    setShowPrompt(false);
    setShowFallback(true);
  }, []);

  return { showPrompt, showFallback, triggerIfReady, requestPermission, dismiss };
}

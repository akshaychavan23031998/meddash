import { Bell, X } from 'lucide-react';
import Button from './Button';

interface NotificationPromptBannerProps {
  onEnable: () => void;
  onDismiss: () => void;
  message?: string;
}

export default function NotificationPromptBanner({
  onEnable,
  onDismiss,
  message = 'Enable notifications to get reminders about patient follow-ups.',
}: NotificationPromptBannerProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3">
      <Bell className="h-5 w-5 flex-shrink-0 text-primary-600" />
      <p className="flex-1 text-sm text-primary-800">{message}</p>
      <Button variant="primary" size="sm" onClick={onEnable}>
        Enable
      </Button>
      <button onClick={onDismiss} className="text-primary-400 hover:text-primary-600">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

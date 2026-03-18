import { Calendar, UserPlus, UserMinus, AlertCircle } from 'lucide-react';
import type { RecentActivity } from '../../types';
import { formatTimeAgo } from '../../utils/formatDate';
import { cn } from '../../utils/cn';

const activityIcons = {
  appointment: { icon: Calendar, color: 'text-blue-600 bg-blue-100' },
  admission: { icon: UserPlus, color: 'text-emerald-600 bg-emerald-100' },
  discharge: { icon: UserMinus, color: 'text-slate-600 bg-slate-100' },
  alert: { icon: AlertCircle, color: 'text-amber-600 bg-amber-100' },
};

interface RecentActivityListProps {
  activities: RecentActivity[];
}

export default function RecentActivityList({ activities }: RecentActivityListProps) {
  return (
    <div className="space-y-3">
      {activities.map((activity) => {
        const { icon: Icon, color } = activityIcons[activity.type];
        return (
          <div key={activity.id} className="flex items-start gap-3">
            <div className={cn('flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg', color)}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-700">{activity.message}</p>
              <p className="text-xs text-slate-400">{formatTimeAgo(activity.timestamp)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

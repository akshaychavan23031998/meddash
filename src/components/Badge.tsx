import { cn } from '../utils/cn';
import type { PatientStatus } from '../types';
import { STATUS_COLORS } from '../utils/constants';

interface BadgeProps {
  status: PatientStatus;
}

export default function Badge({ status }: BadgeProps) {
  const colors = STATUS_COLORS[status];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        colors.bg,
        colors.text
      )}
    >
      {status}
    </span>
  );
}

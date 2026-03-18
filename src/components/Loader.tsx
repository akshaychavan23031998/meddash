import { Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';

interface LoaderProps {
  fullPage?: boolean;
  className?: string;
}

export default function Loader({ fullPage = false, className }: LoaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center',
        fullPage && 'min-h-screen',
        !fullPage && 'py-12',
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
    </div>
  );
}

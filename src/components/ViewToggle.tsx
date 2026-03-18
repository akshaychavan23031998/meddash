import { LayoutGrid, List } from 'lucide-react';
import { cn } from '../utils/cn';
import type { PatientViewMode } from '../types';

interface ViewToggleProps {
  viewMode: PatientViewMode;
  onToggle: (mode: PatientViewMode) => void;
}

export default function ViewToggle({ viewMode, onToggle }: ViewToggleProps) {
  return (
    <div className="flex rounded-lg border border-slate-200 bg-white p-1">
      <button
        onClick={() => onToggle('grid')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          viewMode === 'grid'
            ? 'bg-primary-50 text-primary-700'
            : 'text-slate-500 hover:text-slate-700'
        )}
        aria-label="Grid view"
        aria-pressed={viewMode === 'grid'}
      >
        <LayoutGrid className="h-4 w-4" />
        <span className="hidden sm:inline">Grid</span>
      </button>
      <button
        onClick={() => onToggle('list')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          viewMode === 'list'
            ? 'bg-primary-50 text-primary-700'
            : 'text-slate-500 hover:text-slate-700'
        )}
        aria-label="List view"
        aria-pressed={viewMode === 'list'}
      >
        <List className="h-4 w-4" />
        <span className="hidden sm:inline">List</span>
      </button>
    </div>
  );
}

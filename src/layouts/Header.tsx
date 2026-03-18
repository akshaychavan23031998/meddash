import { useState, useRef, useEffect } from 'react';
import { Menu, LogOut, Bell } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuthStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    }
    if (showNotifications) {
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }
  }, [showNotifications]);

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="View notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full z-50 mt-1 w-72 rounded-lg border border-slate-200 bg-white shadow-lg">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">Notifications</p>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex gap-2">
                  <div className="h-2 w-2 mt-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                  <div>
                    <p className="text-sm text-slate-700">3 patient follow-ups due today</p>
                    <p className="text-xs text-slate-400">Just now</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-2 mt-1.5 flex-shrink-0 rounded-full bg-slate-300" />
                  <div>
                    <p className="text-sm text-slate-700">Lab results ready for Priya Reddy</p>
                    <p className="text-xs text-slate-400">1 hour ago</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-2 mt-1.5 flex-shrink-0 rounded-full bg-slate-300" />
                  <div>
                    <p className="text-sm text-slate-700">New admission: Sanjay Bhatt</p>
                    <p className="text-xs text-slate-400">2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
            {user?.displayName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span className="text-sm font-medium text-slate-700">
            {user?.displayName || 'User'}
          </span>
        </div>

        <button
          onClick={logout}
          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

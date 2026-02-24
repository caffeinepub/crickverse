import { useState, useRef, useEffect } from 'react';
import { useNotifications } from '../hooks/useQueries';
import { MOCK_NOTIFICATIONS, formatTimestamp, getNotificationIcon } from '../lib/mockData';
import { Bell } from 'lucide-react';
import type { Notification } from '../backend';

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const { data: notifications } = useNotifications();

  const displayNotifications: Notification[] =
    (notifications && notifications.length > 0) ? notifications : MOCK_NOTIFICATIONS;

  const unreadCount = displayNotifications.filter(
    (n) => !readIds.has(n.id.toString())
  ).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpen = () => {
    setOpen((prev) => !prev);
    if (!open) {
      // Mark all as read when opening
      setReadIds(new Set(displayNotifications.map((n) => n.id.toString())));
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={handleOpen}
        className="relative p-2 rounded-full hover:bg-muted/50 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-cricket-live text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-xl shadow-card-hover z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="font-semibold text-sm">Notifications</span>
            <span className="text-xs text-muted-foreground">{displayNotifications.length} total</span>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {displayNotifications.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground text-sm">No notifications</div>
            ) : (
              displayNotifications.map((notif) => (
                <div
                  key={notif.id.toString()}
                  className="px-4 py-3 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex gap-3">
                    <span className="text-lg flex-shrink-0">{getNotificationIcon(notif.notificationType)}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground leading-snug">{notif.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{formatTimestamp(notif.timestamp)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { Outlet } from '@tanstack/react-router';
import { BottomNav } from './BottomNav';
import { NotificationBell } from './NotificationBell';
import { Link } from '@tanstack/react-router';

export function Layout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/assets/generated/crickverse-logo.dim_256x256.png"
              alt="CrickVerse"
              className="w-8 h-8 object-contain"
            />
            <span className="font-display font-bold text-xl text-foreground tracking-wide">
              Crick<span className="text-primary">Verse</span>
            </span>
          </Link>
          <NotificationBell />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 pt-4 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

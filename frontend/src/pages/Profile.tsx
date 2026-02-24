import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useMyFantasyTeam } from '../hooks/useQueries';
import { ProfileSetup } from '../components/ProfileSetup';
import { ThemeToggle } from '../components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useQueryClient } from '@tanstack/react-query';
import { LogIn, LogOut, Trophy, Bell, Shield, Star } from 'lucide-react';
import { useState } from 'react';

export function Profile() {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const queryClient = useQueryClient();

  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: fantasyTeam } = useMyFantasyTeam();

  const [notifWicket, setNotifWicket] = useState(true);
  const [notifMilestone, setNotifMilestone] = useState(true);
  const [notifMatchStart, setNotifMatchStart] = useState(true);

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  if (!isAuthenticated) {
    return (
      <div className="space-y-6">
        <h1 className="font-display font-bold text-2xl text-foreground">Profile</h1>
        <div className="cricket-card p-8 flex flex-col items-center text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-4xl">
            🏏
          </div>
          <div>
            <h2 className="font-display font-bold text-xl">Join CrickVerse</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Log in to access your profile, fantasy team, and personalized cricket experience.
            </p>
          </div>
          <Button onClick={login} disabled={isLoggingIn} className="gap-2 w-full max-w-xs">
            <LogIn className="w-4 h-4" />
            {isLoggingIn ? 'Logging in...' : 'Login'}
          </Button>
        </div>

        {/* Settings available to all */}
        <div className="cricket-card p-4 space-y-1">
          <h3 className="font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Appearance</h3>
          <ThemeToggle />
        </div>
      </div>
    );
  }

  if (profileLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-32" />
        <div className="cricket-card p-5 space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="w-16 h-16 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="font-display font-bold text-2xl text-foreground">Profile</h1>

      {/* Profile Setup Modal */}
      <ProfileSetup open={showProfileSetup} />

      {/* User Card */}
      {userProfile && (
        <div className="cricket-card p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
              {userProfile.avatar || '🏏'}
            </div>
            <div className="flex-1">
              <h2 className="font-display font-bold text-xl text-foreground">{userProfile.displayName}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Star className="w-3.5 h-3.5 text-accent" />
                <span className="text-sm text-muted-foreground">Supports {userProfile.favoriteTeam}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fantasy Team Summary */}
      {fantasyTeam && (
        <div className="cricket-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-4 h-4 text-accent" />
            <h3 className="font-semibold text-sm">Fantasy Team</h3>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="font-display font-bold text-lg text-foreground">{fantasyTeam.players.length}</div>
              <div className="text-xs text-muted-foreground">Players</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-3">
              <div className="font-display font-bold text-lg text-primary">{Number(fantasyTeam.fantasyPoints)}</div>
              <div className="text-xs text-muted-foreground">Points</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="text-sm font-semibold text-foreground truncate">{fantasyTeam.captain || '—'}</div>
              <div className="text-xs text-muted-foreground">Captain</div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Preferences */}
      <div className="cricket-card p-4 space-y-3">
        <div className="flex items-center gap-2 mb-1">
          <Bell className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">Notifications</h3>
        </div>
        {[
          { id: 'wicket', label: 'Wicket Alerts', value: notifWicket, onChange: setNotifWicket },
          { id: 'milestone', label: 'Player Milestones', value: notifMilestone, onChange: setNotifMilestone },
          { id: 'match_start', label: 'Match Start', value: notifMatchStart, onChange: setNotifMatchStart },
        ].map(({ id, label, value, onChange }) => (
          <div key={id} className="flex items-center justify-between py-1">
            <Label htmlFor={id} className="text-sm cursor-pointer">{label}</Label>
            <Switch id={id} checked={value} onCheckedChange={onChange} />
          </div>
        ))}
      </div>

      {/* Appearance */}
      <div className="cricket-card p-4">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">Appearance</h3>
        </div>
        <ThemeToggle />
      </div>

      {/* Logout */}
      <Button
        variant="outline"
        onClick={handleLogout}
        className="w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/5"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </Button>
    </div>
  );
}

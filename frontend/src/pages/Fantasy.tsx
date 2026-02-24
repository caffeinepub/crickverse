import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useMyFantasyTeam, useSaveFantasyTeam } from '../hooks/useQueries';
import { PlayerSelector } from '../components/PlayerSelector';
import { FANTASY_PLAYER_POOL } from '../lib/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Star, Users, Trophy, LogIn } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function Fantasy() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: savedTeam, isLoading } = useMyFantasyTeam();
  const { mutate: saveTeam, isPending: isSaving } = useSaveFantasyTeam();

  const [selectedPlayers, setSelectedPlayers] = useState<string[]>(
    savedTeam?.players ?? []
  );
  const [captain, setCaptain] = useState<string>(savedTeam?.captain ?? '');
  const [viceCaptain, setViceCaptain] = useState<string>(savedTeam?.viceCaptain ?? '');

  const togglePlayer = (id: string) => {
    setSelectedPlayers((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((p) => p !== id);
        if (captain === id) setCaptain('');
        if (viceCaptain === id) setViceCaptain('');
        return next;
      }
      if (prev.length >= 11) return prev;
      return [...prev, id];
    });
  };

  const handleSetCaptain = (id: string) => {
    if (viceCaptain === id) setViceCaptain('');
    setCaptain(id);
  };

  const handleSetViceCaptain = (id: string) => {
    if (captain === id) setCaptain('');
    setViceCaptain(id);
  };

  const totalPoints = selectedPlayers.reduce((sum, id) => {
    const p = FANTASY_PLAYER_POOL.find((pl) => pl.id === id);
    return sum + (p?.points ?? 0);
  }, 0);

  const roleCount = selectedPlayers.reduce(
    (acc, id) => {
      const p = FANTASY_PLAYER_POOL.find((pl) => pl.id === id);
      if (p) acc[p.role] = (acc[p.role] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const isValid =
    selectedPlayers.length === 11 &&
    captain &&
    viceCaptain &&
    (roleCount['WK'] || 0) >= 1 &&
    (roleCount['BAT'] || 0) >= 3 &&
    (roleCount['BOWL'] || 0) >= 3;

  const handleSave = () => {
    if (!isValid) return;
    saveTeam({
      players: selectedPlayers,
      captain,
      viceCaptain,
      fantasyPoints: BigInt(totalPoints),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Users className="w-8 h-8 text-primary" />
        </div>
        <h2 className="font-display font-bold text-xl">Fantasy Team Builder</h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Log in to create your dream playing XI, assign captain & vice-captain, and track your fantasy points.
        </p>
        <Button onClick={login} disabled={isLoggingIn} className="gap-2">
          <LogIn className="w-4 h-4" />
          {isLoggingIn ? 'Logging in...' : 'Login to Play'}
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="font-display font-bold text-2xl text-foreground">Fantasy XI</h1>

      {/* Team Summary Bar */}
      <div className="cricket-card p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="font-semibold text-sm">Your Team</span>
          </div>
          <Badge className={`text-xs ${selectedPlayers.length === 11 ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
            {selectedPlayers.length}/11 Players
          </Badge>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'BAT', count: roleCount['BAT'] || 0, min: 3 },
            { label: 'BOWL', count: roleCount['BOWL'] || 0, min: 3 },
            { label: 'AR', count: roleCount['AR'] || 0, min: 0 },
            { label: 'WK', count: roleCount['WK'] || 0, min: 1 },
          ].map(({ label, count, min }) => (
            <div key={label} className={`p-2 rounded-lg ${count >= min && count > 0 ? 'bg-primary/10' : 'bg-muted'}`}>
              <div className={`text-lg font-bold ${count >= min && count > 0 ? 'text-primary' : 'text-muted-foreground'}`}>{count}</div>
              <div className="text-[10px] text-muted-foreground font-medium">{label}</div>
            </div>
          ))}
        </div>

        {/* Captain / VC display */}
        {(captain || viceCaptain) && (
          <div className="flex gap-3 mt-3 pt-3 border-t border-border">
            {captain && (
              <div className="flex items-center gap-1.5 text-xs">
                <Crown className="w-3.5 h-3.5 text-accent" />
                <span className="text-muted-foreground">C:</span>
                <span className="font-semibold text-foreground">
                  {FANTASY_PLAYER_POOL.find((p) => p.id === captain)?.name}
                </span>
              </div>
            )}
            {viceCaptain && (
              <div className="flex items-center gap-1.5 text-xs">
                <Star className="w-3.5 h-3.5 text-primary" />
                <span className="text-muted-foreground">VC:</span>
                <span className="font-semibold text-foreground">
                  {FANTASY_PLAYER_POOL.find((p) => p.id === viceCaptain)?.name}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Points */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <span className="text-sm text-muted-foreground">Total Points</span>
          <span className="font-display font-bold text-lg text-primary">{totalPoints}</span>
        </div>

        {/* Validation hints */}
        {selectedPlayers.length > 0 && !isValid && (
          <div className="mt-2 text-xs text-muted-foreground space-y-0.5">
            {selectedPlayers.length < 11 && <p>• Select {11 - selectedPlayers.length} more player(s)</p>}
            {(roleCount['WK'] || 0) < 1 && <p>• Need at least 1 Wicket-keeper</p>}
            {(roleCount['BAT'] || 0) < 3 && <p>• Need at least 3 Batsmen</p>}
            {(roleCount['BOWL'] || 0) < 3 && <p>• Need at least 3 Bowlers</p>}
            {!captain && <p>• Select a Captain</p>}
            {!viceCaptain && <p>• Select a Vice-Captain</p>}
          </div>
        )}
      </div>

      {/* Player Selector */}
      <div className="cricket-card p-4">
        <h2 className="font-semibold text-sm mb-3">Select Players</h2>
        <PlayerSelector
          selectedPlayers={selectedPlayers}
          captain={captain}
          viceCaptain={viceCaptain}
          onTogglePlayer={togglePlayer}
          onSetCaptain={handleSetCaptain}
          onSetViceCaptain={handleSetViceCaptain}
        />
      </div>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        disabled={!isValid || isSaving}
        className="w-full"
        size="lg"
      >
        {isSaving ? 'Saving...' : 'Save Fantasy Team'}
      </Button>
    </div>
  );
}

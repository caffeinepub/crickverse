import { useParams, useNavigate } from '@tanstack/react-router';
import { usePlayerStats } from '../hooks/useQueries';
import { MOCK_PLAYERS } from '../lib/mockData';
import { SkeletonCard } from '../components/SkeletonCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Target, TrendingUp, Zap } from 'lucide-react';
import type { PlayerProfile as PlayerProfileType } from '../backend';
import React from 'react';

const roleColors: Record<string, string> = {
  Batsman: 'bg-primary/10 text-primary border-primary/20',
  Bowler: 'bg-accent/10 text-accent-foreground border-accent/20',
  'All-rounder': 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  'Wicket-keeper': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
};

function StatBox({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="bg-muted/50 rounded-xl p-3 text-center">
      {Icon && <Icon className="w-4 h-4 text-primary mx-auto mb-1" />}
      <div className="font-display font-bold text-xl text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
    </div>
  );
}

export function PlayerProfile() {
  const params = useParams({ strict: false });
  const playerId = (params as Record<string, string>).playerId ?? '';
  const navigate = useNavigate();
  const { data: playerData, isLoading } = usePlayerStats(playerId);

  const mockPlayer = MOCK_PLAYERS.find((p) => p.id === playerId);
  const player: PlayerProfileType | null = playerData ?? mockPlayer?.profile ?? null;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })} className="gap-2 -ml-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <SkeletonCard variant="player" />
      </div>
    );
  }

  if (!player) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Player not found</p>
        <Button variant="ghost" onClick={() => navigate({ to: '/' })} className="mt-4">
          Go Home
        </Button>
      </div>
    );
  }

  const isBowler = player.role === 'Bowler' || player.role === 'All-rounder';
  const isBatsman =
    player.role === 'Batsman' ||
    player.role === 'All-rounder' ||
    player.role === 'Wicket-keeper';

  return (
    <div className="space-y-4 fade-in">
      <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })} className="gap-2 -ml-2">
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Profile Header */}
      <div className="cricket-card p-5">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-4xl flex-shrink-0">
            🏏
          </div>
          <div className="flex-1">
            <h1 className="font-display font-bold text-2xl text-foreground">{player.name}</h1>
            <p className="text-muted-foreground text-sm">{player.nationality}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge
                className={`text-xs ${roleColors[player.role] || 'bg-muted text-muted-foreground'}`}
              >
                {player.role}
              </Badge>
              {Number(player.stats.iccRanking) > 0 && (
                <div className="flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-semibold text-accent">
                    ICC #{Number(player.stats.iccRanking)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Batting Stats */}
      {isBatsman && (
        <div className="cricket-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-primary" />
            <h2 className="font-semibold text-sm">Batting Statistics</h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <StatBox
              label="Total Runs"
              value={Number(player.stats.totalRuns).toLocaleString()}
            />
            <StatBox
              label="Average"
              value={player.stats.battingAverage.toFixed(1)}
              icon={TrendingUp}
            />
            <StatBox
              label="Strike Rate"
              value={player.stats.strikeRate.toFixed(1)}
              icon={Zap}
            />
          </div>
        </div>
      )}

      {/* Bowling Stats */}
      {isBowler && (
        <div className="cricket-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-accent" />
            <h2 className="font-semibold text-sm">Bowling Statistics</h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <StatBox label="Wickets" value={Number(player.stats.wickets).toString()} />
            <StatBox
              label="Economy"
              value={player.stats.economyRate.toFixed(2)}
              icon={TrendingUp}
            />
            <StatBox
              label="ICC Rank"
              value={`#${Number(player.stats.iccRanking)}`}
              icon={Trophy}
            />
          </div>
        </div>
      )}
    </div>
  );
}

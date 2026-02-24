import { useState } from 'react';
import { FANTASY_PLAYER_POOL } from '../lib/mockData';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Star, Crown } from 'lucide-react';

type PlayerRole = 'All' | 'BAT' | 'BOWL' | 'AR' | 'WK';

interface PlayerSelectorProps {
  selectedPlayers: string[];
  captain: string;
  viceCaptain: string;
  onTogglePlayer: (id: string) => void;
  onSetCaptain: (id: string) => void;
  onSetViceCaptain: (id: string) => void;
}

const roleColors: Record<string, string> = {
  BAT: 'bg-primary/10 text-primary border-primary/20',
  BOWL: 'bg-accent/10 text-accent-foreground border-accent/20',
  AR: 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  WK: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
};

const roleLabels: Record<string, string> = {
  BAT: 'Batsman',
  BOWL: 'Bowler',
  AR: 'All-rounder',
  WK: 'Wicket-keeper',
};

export function PlayerSelector({
  selectedPlayers,
  captain,
  viceCaptain,
  onTogglePlayer,
  onSetCaptain,
  onSetViceCaptain,
}: PlayerSelectorProps) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<PlayerRole>('All');

  const filtered = FANTASY_PLAYER_POOL.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.team.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || p.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search players..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Role Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['All', 'BAT', 'BOWL', 'AR', 'WK'] as PlayerRole[]).map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              roleFilter === r
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {r === 'All' ? 'All' : roleLabels[r]}
          </button>
        ))}
      </div>

      {/* Player List */}
      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {filtered.map((player) => {
          const isSelected = selectedPlayers.includes(player.id);
          const isCaptain = captain === player.id;
          const isViceCaptain = viceCaptain === player.id;
          const canSelect = isSelected || selectedPlayers.length < 11;

          return (
            <div
              key={player.id}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                isSelected
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border bg-card hover:border-border/80'
              } ${!canSelect ? 'opacity-50' : ''}`}
            >
              {/* Select checkbox */}
              <button
                onClick={() => canSelect && onTogglePlayer(player.id)}
                disabled={!canSelect}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected
                    ? 'bg-primary border-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {isSelected && <span className="text-primary-foreground text-xs">✓</span>}
              </button>

              {/* Player info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-foreground truncate">{player.name}</span>
                  {isCaptain && <Crown className="w-3.5 h-3.5 text-accent flex-shrink-0" />}
                  {isViceCaptain && <Star className="w-3.5 h-3.5 text-primary flex-shrink-0" />}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge className={`text-[10px] py-0 px-1.5 ${roleColors[player.role]}`}>
                    {player.role}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{player.team}</span>
                </div>
              </div>

              {/* Stats & Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="text-right">
                  <div className="text-xs font-bold text-foreground">{player.points} pts</div>
                  <div className="text-[10px] text-muted-foreground">{player.credits} cr</div>
                </div>
                {isSelected && (
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => onSetCaptain(player.id)}
                      title="Set as Captain"
                      className={`w-6 h-6 rounded text-[10px] font-bold transition-all ${
                        isCaptain
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-accent/20'
                      }`}
                    >
                      C
                    </button>
                    <button
                      onClick={() => onSetViceCaptain(player.id)}
                      title="Set as Vice-Captain"
                      className={`w-6 h-6 rounded text-[10px] font-bold transition-all ${
                        isViceCaptain
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-primary/20'
                      }`}
                    >
                      VC
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

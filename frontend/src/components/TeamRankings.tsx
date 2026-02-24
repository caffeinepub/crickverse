import { useState } from 'react';
import { useTeamRankings } from '../hooks/useQueries';
import { MOCK_RANKINGS } from '../lib/mockData';
import { SkeletonList } from './SkeletonCard';
import { Trophy, Medal } from 'lucide-react';
import type { TeamRanking } from '../backend';

type RankingFormat = 'Test' | 'ODI' | 'T20I';

const medalColors = ['text-yellow-500', 'text-slate-400', 'text-amber-600'];

export function TeamRankings() {
  const [format, setFormat] = useState<RankingFormat>('Test');
  const { data: rankings, isLoading } = useTeamRankings();

  const allRankings: TeamRanking[] = (rankings && rankings.length > 0) ? rankings : MOCK_RANKINGS;

  const filtered = allRankings
    .filter((r) => r.format === format)
    .sort((a, b) => Number(a.rank) - Number(b.rank));

  if (isLoading) return <SkeletonList count={5} variant="ranking" />;

  return (
    <div className="space-y-4">
      {/* Format Tabs */}
      <div className="flex gap-2">
        {(['Test', 'ODI', 'T20I'] as RankingFormat[]).map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              format === f
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Rankings List */}
      <div className="cricket-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <Trophy className="w-4 h-4 text-accent" />
          <span className="font-semibold text-sm">ICC {format} Rankings</span>
        </div>
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground text-sm">No rankings available</div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((team, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors fade-in"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="w-8 flex items-center justify-center">
                  {idx < 3 ? (
                    <Medal className={`w-5 h-5 ${medalColors[idx]}`} />
                  ) : (
                    <span className="text-sm font-bold text-muted-foreground">{Number(team.rank)}</span>
                  )}
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-sm text-foreground">{team.teamName}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground">{Number(team.rating)}</div>
                  <div className="text-xs text-muted-foreground">{Number(team.points)} pts</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

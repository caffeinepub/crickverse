import { useLiveMatchScores } from '../hooks/useQueries';
import { MOCK_LIVE_SCORES } from '../lib/mockData';
import { Badge } from '@/components/ui/badge';
import { SkeletonList } from './SkeletonCard';
import { Activity, TrendingUp } from 'lucide-react';

export function LiveMatchScores() {
  const { data: scores, isLoading } = useLiveMatchScores();

  const displayScores = (scores && scores.length > 0) ? scores : MOCK_LIVE_SCORES;

  if (isLoading) {
    return <SkeletonList count={2} variant="match" />;
  }

  return (
    <div className="space-y-3">
      {displayScores.map((score, idx) => {
        const title = 'matchTitle' in score ? (score as typeof MOCK_LIVE_SCORES[0]).matchTitle : `${score.battingTeam} vs ${score.bowlingTeam}`;
        return (
          <div
            key={idx}
            className="cricket-card p-4 fade-in hover:shadow-card-hover transition-shadow duration-200"
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="live-pulse inline-block w-2 h-2 rounded-full bg-cricket-live" />
                <Badge className="bg-cricket-live/10 text-cricket-live border-cricket-live/20 text-xs font-semibold">
                  LIVE
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground font-medium">T20I</span>
            </div>

            <h3 className="font-display font-semibold text-base mb-3 text-foreground">{title}</h3>

            <div className="flex items-end justify-between mb-3">
              <div>
                <div className="text-2xl font-display font-bold text-foreground">
                  {score.runs.toString()}/{score.wickets.toString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  ({score.overs.toFixed(1)} ov)
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-foreground">{score.battingTeam}</div>
                <div className="text-xs text-muted-foreground">vs {score.bowlingTeam}</div>
              </div>
            </div>

            <div className="flex gap-4 pt-3 border-t border-border">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs text-muted-foreground">CRR</span>
                <span className="text-xs font-semibold text-foreground">{score.currentRunRate.toFixed(2)}</span>
              </div>
              {score.requiredRunRate > 0 && (
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs text-muted-foreground">RRR</span>
                  <span className="text-xs font-semibold text-foreground">{score.requiredRunRate.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

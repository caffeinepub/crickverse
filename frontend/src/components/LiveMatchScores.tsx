import { useLiveMatchScores } from '../hooks/useQueries';
import { MOCK_LIVE_SCORES } from '../lib/mockData';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Activity, TrendingUp, User, Zap } from 'lucide-react';
import type { MatchScore, PlayerScore } from '../backend';

type DisplayScore = MatchScore & { matchTitle?: string };

function ScoreCardSkeleton() {
  return (
    <div className="cricket-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-4 w-10" />
      </div>
      <Skeleton className="h-5 w-48" />
      <div className="flex items-end justify-between">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-28" />
      </div>
      <Skeleton className="h-px w-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}

function BatsmanRow({ player }: { player: PlayerScore }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="font-medium text-foreground truncate max-w-[120px]">{player.name}</span>
      <div className="flex items-center gap-3 text-right shrink-0">
        <span className="font-bold text-foreground">{player.runs.toString()}</span>
        <span className="text-muted-foreground">({player.balls.toString()})</span>
        <span className="text-muted-foreground w-12 text-right">SR {player.strikeRate.toFixed(1)}</span>
      </div>
    </div>
  );
}

function BowlerRow({ player }: { player: PlayerScore }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="font-medium text-foreground truncate max-w-[120px]">{player.name}</span>
      <div className="flex items-center gap-3 text-right shrink-0">
        <span className="font-bold text-foreground">{player.wickets.toString()}/{player.runsConceded.toString()}</span>
        <span className="text-muted-foreground">({player.overs.toFixed(1)} ov)</span>
        <span className="text-muted-foreground w-12 text-right">Eco {player.economy.toFixed(2)}</span>
      </div>
    </div>
  );
}

function MatchScoreCard({ score, idx }: { score: DisplayScore; idx: number }) {
  const title = score.matchTitle ?? `${score.battingTeam} vs ${score.bowlingTeam}`;
  const hasBatsmen = score.batsmen && score.batsmen.length > 0;
  const hasBowlers = score.bowlers && score.bowlers.length > 0;

  return (
    <div
      className="cricket-card p-4 fade-in hover:shadow-card-hover transition-shadow duration-200"
      style={{ animationDelay: `${idx * 0.08}s` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="live-pulse inline-block w-2 h-2 rounded-full bg-cricket-live" />
          <Badge className="bg-cricket-live/10 text-cricket-live border-cricket-live/20 text-xs font-semibold">
            LIVE
          </Badge>
        </div>
        <span className="text-xs text-muted-foreground font-medium">T20I</span>
      </div>

      {/* Match Title */}
      <h3 className="font-display font-semibold text-base mb-3 text-foreground">{title}</h3>

      {/* Score */}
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

      {/* CRR / RRR */}
      <div className="flex gap-4 pb-3 border-b border-border">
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

      {/* Scorecard */}
      {(hasBatsmen || hasBowlers) && (
        <div className="mt-3 space-y-3">
          {/* Batsmen */}
          {hasBatsmen && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <User className="w-3 h-3 text-primary" />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Batting</span>
                <div className="ml-auto flex gap-3 text-xs text-muted-foreground">
                  <span className="w-6 text-right">R</span>
                  <span className="w-8 text-right">(B)</span>
                  <span className="w-12 text-right">SR</span>
                </div>
              </div>
              <div className="space-y-1">
                {score.batsmen.map((b, i) => (
                  <BatsmanRow key={i} player={b} />
                ))}
              </div>
            </div>
          )}

          {/* Bowlers */}
          {hasBowlers && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Zap className="w-3 h-3 text-accent" />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Bowling</span>
                <div className="ml-auto flex gap-3 text-xs text-muted-foreground">
                  <span className="w-10 text-right">W/R</span>
                  <span className="w-14 text-right">(Ov)</span>
                  <span className="w-12 text-right">Eco</span>
                </div>
              </div>
              <div className="space-y-1">
                {score.bowlers.map((b, i) => (
                  <BowlerRow key={i} player={b} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function LiveMatchScores() {
  const { data: scores, isLoading } = useLiveMatchScores();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <ScoreCardSkeleton />
        <ScoreCardSkeleton />
      </div>
    );
  }

  const displayScores: DisplayScore[] = (scores && scores.length > 0)
    ? scores
    : MOCK_LIVE_SCORES;

  return (
    <div className="space-y-3">
      {displayScores.map((score, idx) => (
        <MatchScoreCard key={score.id || idx} score={score} idx={idx} />
      ))}
    </div>
  );
}

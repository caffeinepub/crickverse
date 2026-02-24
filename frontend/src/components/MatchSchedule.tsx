import { useState } from 'react';
import { useMatchSchedule } from '../hooks/useQueries';
import { MOCK_SCHEDULES } from '../lib/mockData';
import { formatMatchDate } from '../lib/mockData';
import { Badge } from '@/components/ui/badge';
import { SkeletonList } from './SkeletonCard';
import { MapPin, Calendar } from 'lucide-react';
import type { MatchSchedule as MatchScheduleType } from '../backend';

type StatusFilter = 'All' | 'Upcoming' | 'Live' | 'Completed';
type FormatFilter = 'All' | 'T20' | 'ODI' | 'Test';

const formatColors: Record<string, string> = {
  T20: 'bg-primary/10 text-primary border-primary/20',
  ODI: 'bg-accent/10 text-accent-foreground border-accent/20',
  Test: 'bg-secondary/20 text-secondary-foreground border-secondary/30',
};

const statusColors: Record<string, string> = {
  Upcoming: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  Live: 'bg-cricket-live/10 text-cricket-live border-cricket-live/20',
  Completed: 'bg-muted text-muted-foreground border-border',
};

export function MatchSchedule() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');
  const { data: schedules, isLoading } = useMatchSchedule();

  const allSchedules: (MatchScheduleType & { matchId?: string })[] =
    (schedules && schedules.length > 0) ? schedules : MOCK_SCHEDULES;

  const filtered = allSchedules.filter((m) => {
    const statusMatch = statusFilter === 'All' || m.matchStatus === statusFilter;
    const formatMatch = formatFilter === 'All' || m.format === formatFilter;
    return statusMatch && formatMatch;
  });

  if (isLoading) return <SkeletonList count={4} variant="match" />;

  return (
    <div className="space-y-4">
      {/* Status Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {(['All', 'Upcoming', 'Live', 'Completed'] as StatusFilter[]).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              statusFilter === s
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Format Filters */}
      <div className="flex gap-2">
        {(['All', 'T20', 'ODI', 'Test'] as FormatFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFormatFilter(f)}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all border ${
              formatFilter === f
                ? 'bg-accent text-accent-foreground border-accent/40'
                : 'bg-transparent text-muted-foreground border-border hover:border-accent/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Match Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No matches found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((match, idx) => (
            <div
              key={idx}
              className="cricket-card p-4 slide-up"
              style={{ animationDelay: `${idx * 0.06}s` }}
            >
              <div className="flex items-center justify-between mb-2">
                <Badge className={`text-xs font-semibold ${formatColors[match.format] || 'bg-muted text-muted-foreground'}`}>
                  {match.format}
                </Badge>
                <Badge className={`text-xs ${statusColors[match.matchStatus] || 'bg-muted text-muted-foreground'}`}>
                  {match.matchStatus === 'Live' && (
                    <span className="live-pulse inline-block w-1.5 h-1.5 rounded-full bg-cricket-live mr-1.5" />
                  )}
                  {match.matchStatus}
                </Badge>
              </div>

              <h3 className="font-display font-bold text-lg text-foreground mb-2">{match.teams}</h3>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{match.venue}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{formatMatchDate(match.dateTime)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

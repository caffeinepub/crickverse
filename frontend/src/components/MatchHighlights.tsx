import { useMatchHighlights } from '../hooks/useQueries';
import { MOCK_HIGHLIGHTS } from '../lib/mockData';
import { SkeletonList } from './SkeletonCard';
import { Play, Clock } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import type { MatchHighlight } from '../backend';

const HIGHLIGHT_COLORS = [
  'from-primary/80 to-primary/40',
  'from-secondary/80 to-secondary/40',
  'from-accent/60 to-accent/30',
  'from-chart-4/60 to-chart-4/30',
];

export function MatchHighlights() {
  const { data: highlights, isLoading } = useMatchHighlights();
  const navigate = useNavigate();

  const displayHighlights: MatchHighlight[] =
    (highlights && highlights.length > 0) ? highlights : MOCK_HIGHLIGHTS;

  if (isLoading) return <SkeletonList count={3} variant="highlight" />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {displayHighlights.map((highlight, idx) => (
        <button
          key={Number(highlight.id)}
          onClick={() => navigate({ to: '/highlight/$id', params: { id: highlight.id.toString() } })}
          className="cricket-card overflow-hidden text-left hover:shadow-card-hover transition-all duration-200 slide-up group"
          style={{ animationDelay: `${idx * 0.08}s` }}
        >
          {/* Thumbnail */}
          <div className={`relative h-40 bg-gradient-to-br ${HIGHLIGHT_COLORS[idx % HIGHLIGHT_COLORS.length]} flex items-center justify-center`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 rounded px-2 py-0.5">
              <Clock className="w-3 h-3 text-white" />
              <span className="text-white text-xs font-medium">{highlight.duration}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-3">
            <h3 className="font-semibold text-sm text-foreground line-clamp-1 mb-1">{highlight.matchTitle}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2">{highlight.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

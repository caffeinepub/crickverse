import { useParams, useNavigate } from '@tanstack/react-router';
import { useMatchHighlight } from '../hooks/useQueries';
import { MOCK_HIGHLIGHTS } from '../lib/mockData';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Play, Clock, Film } from 'lucide-react';
import type { MatchHighlight } from '../backend';

export function HighlightDetail() {
  const params = useParams({ strict: false });
  const id = (params as Record<string, string>).id ?? '';
  const navigate = useNavigate();
  const { data: highlight, isLoading } = useMatchHighlight(BigInt(id || '0'));

  const mockHighlight = MOCK_HIGHLIGHTS.find((h) => h.id.toString() === id);
  const displayHighlight: MatchHighlight | null = highlight ?? mockHighlight ?? null;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/' })}
          className="gap-2 -ml-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Skeleton className="w-full h-52 rounded-xl" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  }

  if (!displayHighlight) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Highlight not found</p>
        <Button variant="ghost" onClick={() => navigate({ to: '/' })} className="mt-4">
          Go Home
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 fade-in">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: '/' })}
        className="gap-2 -ml-2"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Video Player Placeholder */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/30 to-secondary/30 h-52 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-7 h-7 text-white fill-white ml-1" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 rounded-lg px-3 py-1">
          <Clock className="w-3.5 h-3.5 text-white" />
          <span className="text-white text-sm font-medium">{displayHighlight.duration}</span>
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 rounded-lg px-3 py-1">
          <Film className="w-3.5 h-3.5 text-white" />
          <span className="text-white text-xs font-medium">Highlight</span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h1 className="font-display font-bold text-xl text-foreground">
          {displayHighlight.matchTitle}
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {displayHighlight.description}
        </p>
      </div>
    </div>
  );
}

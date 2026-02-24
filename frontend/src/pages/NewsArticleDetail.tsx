import { useParams, useNavigate } from '@tanstack/react-router';
import { useNewsArticle } from '../hooks/useQueries';
import { MOCK_NEWS, formatTimestamp } from '../lib/mockData';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Clock, Globe, Newspaper } from 'lucide-react';
import type { NewsArticle } from '../backend';

export function NewsArticleDetail() {
  const params = useParams({ strict: false });
  const id = (params as Record<string, string>).id ?? '';
  const navigate = useNavigate();
  const { data: article, isLoading } = useNewsArticle(BigInt(id || '0'));

  const mockArticle = MOCK_NEWS.find((a) => a.id.toString() === id);
  const displayArticle: NewsArticle | null = article ?? mockArticle ?? null;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/news' })}
          className="gap-2 -ml-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Skeleton className="w-full h-48 rounded-xl" />
        <Skeleton className="h-7 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!displayArticle) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Article not found</p>
        <Button variant="ghost" onClick={() => navigate({ to: '/news' })} className="mt-4">
          Back to News
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 fade-in">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: '/news' })}
        className="gap-2 -ml-2"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Hero Thumbnail */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 h-48 flex items-center justify-center">
        <Newspaper className="w-16 h-16 text-primary/30" />
      </div>

      {/* Article Meta */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-xl text-foreground leading-tight">
          {displayArticle.headline}
        </h1>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span className="font-medium">{displayArticle.source}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimestamp(displayArticle.publishedAt)}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Article Content */}
      <div className="prose prose-sm dark:prose-invert max-w-none">
        <p className="text-foreground leading-relaxed text-sm">{displayArticle.content}</p>
      </div>
    </div>
  );
}

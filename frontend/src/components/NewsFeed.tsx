import { useNewsArticles } from '../hooks/useQueries';
import { MOCK_NEWS, formatTimestamp } from '../lib/mockData';
import { SkeletonList } from './SkeletonCard';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, RefreshCw, Newspaper } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import type { NewsArticle } from '../backend';

const NEWS_GRADIENTS = [
  'from-primary/20 to-primary/5',
  'from-accent/20 to-accent/5',
  'from-secondary/20 to-secondary/5',
  'from-chart-4/20 to-chart-4/5',
  'from-chart-5/20 to-chart-5/5',
];

export function NewsFeed() {
  const { data: articles, isLoading, refetch, isFetching } = useNewsArticles();
  const navigate = useNavigate();

  const displayArticles: NewsArticle[] =
    (articles && articles.length > 0) ? articles : MOCK_NEWS;

  const sortedArticles = [...displayArticles].sort(
    (a, b) => Number(b.publishedAt) - Number(a.publishedAt)
  );

  if (isLoading) return <SkeletonList count={4} variant="news" />;

  return (
    <div className="space-y-4">
      {/* Header with refresh */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">Latest News</span>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Articles */}
      <div className="space-y-3">
        {sortedArticles.map((article, idx) => {
          const isTrending = idx < 2;
          return (
            <button
              key={Number(article.id)}
              onClick={() => navigate({ to: '/news/$id', params: { id: article.id.toString() } })}
              className="cricket-card p-4 w-full text-left hover:shadow-card-hover transition-all duration-200 slide-up group"
              style={{ animationDelay: `${idx * 0.06}s` }}
            >
              <div className="flex gap-3">
                {/* Thumbnail placeholder */}
                <div className={`w-20 h-20 rounded-lg bg-gradient-to-br ${NEWS_GRADIENTS[idx % NEWS_GRADIENTS.length]} flex-shrink-0 flex items-center justify-center`}>
                  <Newspaper className="w-7 h-7 text-primary/40" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    {isTrending && (
                      <Badge className="bg-accent/10 text-accent-foreground border-accent/20 text-xs py-0 px-1.5 flex items-center gap-1">
                        <TrendingUp className="w-2.5 h-2.5" />
                        Trending
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">{article.source}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {article.headline}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimestamp(article.publishedAt)}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { Skeleton } from '@/components/ui/skeleton';

type SkeletonVariant = 'match' | 'news' | 'player' | 'ranking' | 'highlight';

interface SkeletonCardProps {
  variant?: SkeletonVariant;
}

export function SkeletonCard({ variant = 'match' }: SkeletonCardProps) {
  if (variant === 'news') {
    return (
      <div className="cricket-card p-4 flex gap-3">
        <Skeleton className="w-20 h-20 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    );
  }

  if (variant === 'player') {
    return (
      <div className="cricket-card p-5">
        <div className="flex items-center gap-4 mb-4">
          <Skeleton className="w-16 h-16 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-5 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'ranking') {
    return (
      <div className="flex items-center gap-3 py-3 px-4">
        <Skeleton className="w-8 h-8 rounded-full" />
        <Skeleton className="h-4 flex-1" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-12" />
      </div>
    );
  }

  if (variant === 'highlight') {
    return (
      <div className="cricket-card overflow-hidden">
        <Skeleton className="w-full h-40" />
        <div className="p-3 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
      </div>
    );
  }

  // Default: match card
  return (
    <div className="cricket-card p-4 space-y-3">
      <div className="flex justify-between items-center">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <div className="flex gap-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

interface SkeletonListProps {
  count?: number;
  variant?: SkeletonVariant;
}

export function SkeletonList({ count = 3, variant = 'match' }: SkeletonListProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} variant={variant} />
      ))}
    </div>
  );
}

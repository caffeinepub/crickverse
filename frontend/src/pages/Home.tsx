import { useNavigate } from '@tanstack/react-router';
import { LiveMatchScores } from '../components/LiveMatchScores';
import { NewsFeed } from '../components/NewsFeed';
import { TeamRankings } from '../components/TeamRankings';
import { MatchHighlights } from '../components/MatchHighlights';
import { ChevronRight, Zap } from 'lucide-react';

function SectionHeader({ title, onViewAll }: { title: string; onViewAll?: () => void }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="font-display font-bold text-lg text-foreground">{title}</h2>
      {onViewAll && (
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
        >
          View All <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden h-44">
        <img
          src="/assets/generated/stadium-hero.dim_1440x600.png"
          alt="Cricket Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-5">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-accent text-xs font-bold uppercase tracking-wider">Live Now</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-white leading-tight">
            Cricket's Home<br />on the Internet
          </h1>
          <p className="text-white/70 text-sm mt-1">Scores · Stats · Fantasy</p>
        </div>
      </div>

      {/* Live Scores */}
      <section>
        <SectionHeader title="🔴 Live Scores" onViewAll={() => navigate({ to: '/matches' })} />
        <LiveMatchScores />
      </section>

      {/* Highlights */}
      <section>
        <SectionHeader title="🎬 Highlights" />
        <MatchHighlights />
      </section>

      {/* Rankings Preview */}
      <section>
        <SectionHeader title="🏆 ICC Rankings" onViewAll={() => navigate({ to: '/matches' })} />
        <TeamRankings />
      </section>

      {/* News Preview */}
      <section>
        <SectionHeader title="📰 Latest News" onViewAll={() => navigate({ to: '/news' })} />
        <NewsFeed />
      </section>

      {/* Footer */}
      <footer className="pt-4 pb-2 text-center border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} CrickVerse · Built with{' '}
          <span className="text-cricket-live">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'crickverse')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

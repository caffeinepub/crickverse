import { NewsFeed } from '../components/NewsFeed';

export function News() {
  return (
    <div className="space-y-4">
      <h1 className="font-display font-bold text-2xl text-foreground">Cricket News</h1>
      <NewsFeed />
    </div>
  );
}

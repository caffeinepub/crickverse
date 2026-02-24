import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Matches } from './pages/Matches';
import { Fantasy } from './pages/Fantasy';
import { News } from './pages/News';
import { Profile } from './pages/Profile';
import { PlayerProfile } from './pages/PlayerProfile';
import { HighlightDetail } from './pages/HighlightDetail';
import { NewsArticleDetail } from './pages/NewsArticleDetail';

// Root route with Layout wrapper
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Layout />
      <Toaster />
    </>
  ),
});

// Page routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const matchesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/matches',
  component: Matches,
});

const fantasyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/fantasy',
  component: Fantasy,
});

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/news',
  component: News,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
});

const playerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/player/$playerId',
  component: PlayerProfile,
});

const highlightDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/highlight/$id',
  component: HighlightDetail,
});

const newsArticleDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/news/$id',
  component: NewsArticleDetail,
});

// Route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  matchesRoute,
  fantasyRoute,
  newsRoute,
  profileRoute,
  playerProfileRoute,
  highlightDetailRoute,
  newsArticleDetailRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

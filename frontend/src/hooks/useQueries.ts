import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type {
  MatchScore,
  MatchSchedule,
  Player,
  TeamRanking,
  MatchHighlight,
  FantasyTeam,
  NewsArticle,
  Notification,
  UserProfile,
} from '../backend';

// ── Live Match Scores ──────────────────────────────────────────────────────

export function useLiveMatchScores() {
  const { actor, isFetching } = useActor();
  return useQuery<MatchScore[]>({
    queryKey: ['liveMatchScores'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getLiveMatchScores();
      } catch (err) {
        console.error('Failed to fetch live match scores:', err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 20_000,
  });
}

// ── Match Schedule ─────────────────────────────────────────────────────────

export function useMatchSchedule() {
  const { actor, isFetching } = useActor();
  return useQuery<MatchSchedule[]>({
    queryKey: ['matchSchedule'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatchSchedule();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFilterMatchesByFormat(format: string) {
  const { actor, isFetching } = useActor();
  return useQuery<MatchSchedule[]>({
    queryKey: ['matchSchedule', 'format', format],
    queryFn: async () => {
      if (!actor) return [];
      if (format === 'All') return actor.getMatchSchedule();
      return actor.filterMatchesByFormat(format);
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Player Stats ───────────────────────────────────────────────────────────

export function usePlayerStats(playerId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Player | null>({
    queryKey: ['playerStats', playerId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlayerStats(playerId);
    },
    enabled: !!actor && !isFetching && !!playerId,
  });
}

// ── Team Rankings ──────────────────────────────────────────────────────────

export function useTeamRankings() {
  const { actor, isFetching } = useActor();
  return useQuery<TeamRanking[]>({
    queryKey: ['teamRankings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTeamRankings();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Match Highlights ───────────────────────────────────────────────────────

export function useMatchHighlights() {
  const { actor, isFetching } = useActor();
  return useQuery<MatchHighlight[]>({
    queryKey: ['matchHighlights'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatchHighlights();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMatchHighlight(id: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<MatchHighlight | null>({
    queryKey: ['matchHighlight', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMatchHighlight(id);
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Fantasy Team ───────────────────────────────────────────────────────────

export function useMyFantasyTeam() {
  const { actor, isFetching } = useActor();
  return useQuery<FantasyTeam | null>({
    queryKey: ['myFantasyTeam'],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getMyFantasyTeam();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveFantasyTeam() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (team: FantasyTeam) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveFantasyTeam(team);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myFantasyTeam'] });
    },
  });
}

// ── News Articles ──────────────────────────────────────────────────────────

export function useNewsArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle[]>({
    queryKey: ['newsArticles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNewsArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNewsArticle(id: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle | null>({
    queryKey: ['newsArticle', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNewsArticle(id);
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Notifications ──────────────────────────────────────────────────────────

export function useNotifications() {
  const { actor, isFetching } = useActor();
  return useQuery<Notification[]>({
    queryKey: ['notifications'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 20_000,
  });
}

// ── User Profile ───────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.getCallerUserProfile();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

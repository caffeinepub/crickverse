import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface MatchScore {
    overs: number;
    battingTeam: string;
    runs: bigint;
    bowlingTeam: string;
    wickets: bigint;
    requiredRunRate: number;
    currentRunRate: number;
}
export interface MatchHighlight {
    id: bigint;
    matchTitle: string;
    duration: string;
    thumbnail: string;
    description: string;
    videoUrl: string;
}
export interface Notification {
    id: bigint;
    notificationType: string;
    message: string;
    timestamp: Time;
}
export interface PlayerProfile {
    name: string;
    role: string;
    nationality: string;
    stats: PlayerStats;
    photo: string;
}
export interface TeamRanking {
    teamName: string;
    rank: bigint;
    rating: bigint;
    points: bigint;
    format: string;
}
export interface NewsArticle {
    id: bigint;
    content: string;
    thumbnail: string;
    source: string;
    headline: string;
    publishedAt: Time;
}
export interface MatchSchedule {
    teams: string;
    venue: string;
    matchStatus: string;
    dateTime: Time;
    format: string;
}
export interface FantasyTeam {
    players: Array<string>;
    captain: string;
    fantasyPoints: bigint;
    viceCaptain: string;
}
export interface PlayerStats {
    iccRanking: bigint;
    totalRuns: bigint;
    wickets: bigint;
    strikeRate: number;
    economyRate: number;
    battingAverage: number;
}
export interface UserProfile {
    displayName: string;
    favoriteTeam: string;
    avatar: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMatchHighlight(highlight: MatchHighlight): Promise<void>;
    addNewsArticle(article: NewsArticle): Promise<void>;
    addNotification(message: string, notificationType: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    filterMatchesByFormat(format: string): Promise<Array<MatchSchedule>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLiveMatchScores(): Promise<Array<MatchScore>>;
    getMatchHighlight(id: bigint): Promise<MatchHighlight | null>;
    getMatchHighlights(): Promise<Array<MatchHighlight>>;
    getMatchSchedule(): Promise<Array<MatchSchedule>>;
    getMyFantasyTeam(): Promise<FantasyTeam | null>;
    getNewsArticle(id: bigint): Promise<NewsArticle | null>;
    getNewsArticles(): Promise<Array<NewsArticle>>;
    getNotifications(): Promise<Array<Notification>>;
    getPlayerStats(playerId: string): Promise<PlayerProfile | null>;
    getTeamRankings(): Promise<Array<TeamRanking>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveFantasyTeam(team: FantasyTeam): Promise<void>;
    updateFantasyPoints(user: Principal, points: bigint): Promise<void>;
    updateMatchScore(matchId: string, score: MatchScore): Promise<void>;
    upsertMatchSchedule(matchId: string, schedule: MatchSchedule): Promise<void>;
    upsertPlayerProfile(playerId: string, profile: PlayerProfile): Promise<void>;
    upsertTeamRanking(rankId: bigint, ranking: TeamRanking): Promise<void>;
}

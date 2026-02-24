import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    name: string;
    role: string;
    nationality: string;
    stats: PlayerStats;
    photo: string;
}
export type Time = bigint;
export interface MatchScore {
    id: string;
    bowlers: Array<PlayerScore>;
    overs: number;
    battingTeam: string;
    runs: bigint;
    bowlingTeam: string;
    wickets: bigint;
    requiredRunRate: number;
    batsmen: Array<PlayerScore>;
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
export interface TeamRanking {
    teamName: string;
    rank: bigint;
    rating: bigint;
    points: bigint;
    format: string;
}
export interface Notification {
    id: bigint;
    notificationType: string;
    message: string;
    timestamp: Time;
}
export interface PlayerScore {
    economy: number;
    overs: number;
    name: string;
    runs: bigint;
    wickets: bigint;
    strikeRate: number;
    balls: bigint;
    runsConceded: bigint;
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
    getPlayerStats(playerId: string): Promise<Player | null>;
    getTeamRankings(): Promise<Array<TeamRanking>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveFantasyTeam(team: FantasyTeam): Promise<void>;
    updateFantasyPoints(user: Principal, points: bigint): Promise<void>;
    updateMatchScore(matchId: string, score: MatchScore): Promise<void>;
    upsertMatchSchedule(matchId: string, schedule: MatchSchedule): Promise<void>;
    upsertPlayer(playerId: string, player: Player): Promise<void>;
    upsertTeamRanking(rankId: bigint, ranking: TeamRanking): Promise<void>;
}

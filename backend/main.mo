import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  public type PlayerStats = {
    totalRuns : Nat;
    wickets : Nat;
    battingAverage : Float;
    strikeRate : Float;
    economyRate : Float;
    iccRanking : Nat;
  };

  public type PlayerProfile = {
    name : Text;
    nationality : Text;
    role : Text;
    stats : PlayerStats;
    photo : Text;
  };

  public type TeamRanking = {
    rank : Nat;
    format : Text;
    teamName : Text;
    rating : Nat;
    points : Nat;
  };

  public type MatchScore = {
    runs : Nat;
    wickets : Nat;
    overs : Float;
    currentRunRate : Float;
    requiredRunRate : Float;
    battingTeam : Text;
    bowlingTeam : Text;
  };

  public type MatchSchedule = {
    teams : Text;
    venue : Text;
    dateTime : Time.Time;
    format : Text;
    matchStatus : Text;
  };

  public type UserProfile = {
    displayName : Text;
    avatar : Text;
    favoriteTeam : Text;
  };

  public type Notification = {
    id : Nat;
    message : Text;
    timestamp : Time.Time;
    notificationType : Text;
  };

  public type FantasyTeam = {
    players : [Text];
    captain : Text;
    viceCaptain : Text;
    fantasyPoints : Nat;
  };

  public type NewsArticle = {
    id : Nat;
    headline : Text;
    source : Text;
    publishedAt : Time.Time;
    thumbnail : Text;
    content : Text;
  };

  public type MatchHighlight = {
    id : Nat;
    matchTitle : Text;
    thumbnail : Text;
    duration : Text;
    description : Text;
    videoUrl : Text;
  };

  // State
  let playerProfiles = Map.empty<Text, PlayerProfile>();
  let teamRankings = Map.empty<Nat, TeamRanking>();
  let matchScores = Map.empty<Text, MatchScore>();
  let matchSchedules = Map.empty<Text, MatchSchedule>();
  let notifications = Map.empty<Nat, Notification>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let fantasyTeams = Map.empty<Principal, FantasyTeam>();
  let newsArticles = Map.empty<Nat, NewsArticle>();
  let matchHighlights = Map.empty<Nat, MatchHighlight>();

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── User Profile Functions (required by instructions) ──────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their profile");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // ── Player Profile / Stats Functions ──────────────────────────────────────

  // Public data — no auth required
  public query func getPlayerStats(playerId : Text) : async ?PlayerProfile {
    playerProfiles.get(playerId);
  };

  // Admin-only: add or update a player profile
  public shared ({ caller }) func upsertPlayerProfile(playerId : Text, profile : PlayerProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage player profiles");
    };
    playerProfiles.add(playerId, profile);
  };

  // ── Team Rankings Functions ────────────────────────────────────────────────

  // Public data — no auth required
  public query func getTeamRankings() : async [TeamRanking] {
    teamRankings.values().toArray();
  };

  // Admin-only: add or update a team ranking entry
  public shared ({ caller }) func upsertTeamRanking(rankId : Nat, ranking : TeamRanking) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage team rankings");
    };
    teamRankings.add(rankId, ranking);
  };

  // ── Match Score Functions ──────────────────────────────────────────────────

  // Admin-only: update live match score
  public shared ({ caller }) func updateMatchScore(matchId : Text, score : MatchScore) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update match scores");
    };
    matchScores.add(matchId, score);
  };

  // Public data — no auth required
  public query func getLiveMatchScores() : async [MatchScore] {
    matchScores.values().toArray();
  };

  // ── Match Schedule Functions ───────────────────────────────────────────────

  // Admin-only: add or update a match schedule entry
  public shared ({ caller }) func upsertMatchSchedule(matchId : Text, schedule : MatchSchedule) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage match schedules");
    };
    matchSchedules.add(matchId, schedule);
  };

  // Public data — no auth required
  public query func getMatchSchedule() : async [MatchSchedule] {
    matchSchedules.values().toArray();
  };

  // Public data — no auth required
  public query func filterMatchesByFormat(format : Text) : async [MatchSchedule] {
    matchSchedules.values().toArray().filter(
      func(m : MatchSchedule) : Bool { m.format == format }
    );
  };

  // ── Notification Functions ─────────────────────────────────────────────────

  // Admin-only: push a new notification
  public shared ({ caller }) func addNotification(message : Text, notificationType : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add notifications");
    };
    let id = notifications.size();
    let notification : Notification = {
      id;
      message;
      timestamp = Time.now();
      notificationType;
    };
    notifications.add(id, notification);
  };

  // Public data — any caller (including guests) can read notifications
  public query func getNotifications() : async [Notification] {
    notifications.values().toArray();
  };

  // ── Fantasy Team Functions ─────────────────────────────────────────────────

  // Authenticated users only: save their fantasy team
  public shared ({ caller }) func saveFantasyTeam(team : FantasyTeam) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage fantasy teams");
    };
    if (team.players.size() > 11) {
      Runtime.trap("Fantasy team cannot have more than 11 players");
    };
    fantasyTeams.add(caller, team);
  };

  // Authenticated users only: get their own fantasy team
  public query ({ caller }) func getMyFantasyTeam() : async ?FantasyTeam {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view fantasy teams");
    };
    fantasyTeams.get(caller);
  };

  // Admin-only: update fantasy points for a user
  public shared ({ caller }) func updateFantasyPoints(user : Principal, points : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update fantasy points");
    };
    switch (fantasyTeams.get(user)) {
      case null { Runtime.trap("No fantasy team found for user") };
      case (?existing) {
        let updated : FantasyTeam = {
          players = existing.players;
          captain = existing.captain;
          viceCaptain = existing.viceCaptain;
          fantasyPoints = points;
        };
        fantasyTeams.add(user, updated);
      };
    };
  };

  // ── News Functions ─────────────────────────────────────────────────────────

  // Admin-only: add a news article
  public shared ({ caller }) func addNewsArticle(article : NewsArticle) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add news articles");
    };
    newsArticles.add(article.id, article);
  };

  // Public data — no auth required
  public query func getNewsArticles() : async [NewsArticle] {
    newsArticles.values().toArray();
  };

  // Public data — no auth required
  public query func getNewsArticle(id : Nat) : async ?NewsArticle {
    newsArticles.get(id);
  };

  // ── Match Highlights Functions ─────────────────────────────────────────────

  // Admin-only: add a match highlight
  public shared ({ caller }) func addMatchHighlight(highlight : MatchHighlight) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add match highlights");
    };
    matchHighlights.add(highlight.id, highlight);
  };

  // Public data — no auth required
  public query func getMatchHighlights() : async [MatchHighlight] {
    matchHighlights.values().toArray();
  };

  // Public data — no auth required
  public query func getMatchHighlight(id : Nat) : async ?MatchHighlight {
    matchHighlights.get(id);
  };
};

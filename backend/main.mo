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
import Migration "migration";

(with migration = Migration.run)
actor {
  // Types
  public type Player = {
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
    id : Text;
    runs : Nat;
    wickets : Nat;
    overs : Float;
    currentRunRate : Float;
    requiredRunRate : Float;
    battingTeam : Text;
    bowlingTeam : Text;
    batsmen : [PlayerScore];
    bowlers : [PlayerScore];
  };

  public type MatchSchedule = {
    teams : Text;
    venue : Text;
    dateTime : Time.Time;
    format : Text;
    matchStatus : Text;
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

  public type PlayerStats = {
    totalRuns : Nat;
    wickets : Nat;
    battingAverage : Float;
    strikeRate : Float;
    economyRate : Float;
    iccRanking : Nat;
  };

  public type PlayerScore = {
    name : Text;
    runs : Nat;
    balls : Nat;
    strikeRate : Float;
    overs : Float;
    runsConceded : Nat;
    wickets : Nat;
    economy : Float;
  };

  public type UserProfile = {
    displayName : Text;
    avatar : Text;
    favoriteTeam : Text;
  };

  // State
  let players = Map.empty<Text, Player>();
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

  // User Profile Functions (required by instructions)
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

  // Player Profile / Stats Functions
  public query func getPlayerStats(playerId : Text) : async ?Player {
    players.get(playerId);
  };

  public shared ({ caller }) func upsertPlayer(playerId : Text, player : Player) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage player profiles");
    };
    players.add(playerId, player);
  };

  // Team Rankings Functions
  public query func getTeamRankings() : async [TeamRanking] {
    teamRankings.values().toArray();
  };

  public shared ({ caller }) func upsertTeamRanking(rankId : Nat, ranking : TeamRanking) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage team rankings");
    };
    teamRankings.add(rankId, ranking);
  };

  // Match Score Functions
  public shared ({ caller }) func updateMatchScore(matchId : Text, score : MatchScore) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update match scores");
    };
    matchScores.add(matchId, score);
  };

  public query func getLiveMatchScores() : async [MatchScore] {
    matchScores.values().toArray();
  };

  // Match Schedule Functions
  public shared ({ caller }) func upsertMatchSchedule(matchId : Text, schedule : MatchSchedule) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage match schedules");
    };
    matchSchedules.add(matchId, schedule);
  };

  public query func getMatchSchedule() : async [MatchSchedule] {
    matchSchedules.values().toArray();
  };

  public query func filterMatchesByFormat(format : Text) : async [MatchSchedule] {
    matchSchedules.values().toArray().filter(
      func(m) { m.format == format }
    );
  };

  // Notification Functions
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

  public query func getNotifications() : async [Notification] {
    notifications.values().toArray();
  };

  // Fantasy Team Functions
  public shared ({ caller }) func saveFantasyTeam(team : FantasyTeam) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage fantasy teams");
    };
    if (team.players.size() > 11) {
      Runtime.trap("Fantasy team cannot have more than 11 players");
    };
    fantasyTeams.add(caller, team);
  };

  public query ({ caller }) func getMyFantasyTeam() : async ?FantasyTeam {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view fantasy teams");
    };
    fantasyTeams.get(caller);
  };

  public shared ({ caller }) func updateFantasyPoints(user : Principal, points : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update fantasy points");
    };
    switch (fantasyTeams.get(user)) {
      case (null) { Runtime.trap("No fantasy team found for user") };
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

  // News Functions
  public shared ({ caller }) func addNewsArticle(article : NewsArticle) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add news articles");
    };
    newsArticles.add(article.id, article);
  };

  public query func getNewsArticles() : async [NewsArticle] {
    newsArticles.values().toArray();
  };

  public query func getNewsArticle(id : Nat) : async ?NewsArticle {
    newsArticles.get(id);
  };

  // Match Highlights Functions
  public shared ({ caller }) func addMatchHighlight(highlight : MatchHighlight) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add match highlights");
    };
    matchHighlights.add(highlight.id, highlight);
  };

  public query func getMatchHighlights() : async [MatchHighlight] {
    matchHighlights.values().toArray();
  };

  public query func getMatchHighlight(id : Nat) : async ?MatchHighlight {
    matchHighlights.get(id);
  };
};

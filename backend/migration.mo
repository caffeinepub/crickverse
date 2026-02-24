import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

module {
  type OldPlayerStats = {
    totalRuns : Nat;
    wickets : Nat;
    battingAverage : Float;
    strikeRate : Float;
    economyRate : Float;
    iccRanking : Nat;
  };

  type OldPlayer = {
    name : Text;
    nationality : Text;
    role : Text;
    stats : OldPlayerStats;
    photo : Text;
  };

  type OldMatchScore = {
    runs : Nat;
    wickets : Nat;
    overs : Float;
    currentRunRate : Float;
    requiredRunRate : Float;
    battingTeam : Text;
    bowlingTeam : Text;
  };

  type OldActor = {
    playerProfiles : Map.Map<Text, OldPlayer>;
    teamRankings : Map.Map<Nat, {
      rank : Nat;
      format : Text;
      teamName : Text;
      rating : Nat;
      points : Nat;
    }>;
    matchScores : Map.Map<Text, OldMatchScore>;
    matchSchedules : Map.Map<Text, {
      teams : Text;
      venue : Text;
      dateTime : Int;
      format : Text;
      matchStatus : Text;
    }>;
    notifications : Map.Map<Nat, {
      id : Nat;
      message : Text;
      timestamp : Int;
      notificationType : Text;
    }>;
    userProfiles : Map.Map<Principal, {
      displayName : Text;
      avatar : Text;
      favoriteTeam : Text;
    }>;
    fantasyTeams : Map.Map<Principal, {
      players : [Text];
      captain : Text;
      viceCaptain : Text;
      fantasyPoints : Nat;
    }>;
    newsArticles : Map.Map<Nat, {
      id : Nat;
      headline : Text;
      source : Text;
      publishedAt : Int;
      thumbnail : Text;
      content : Text;
    }>;
    matchHighlights : Map.Map<Nat, {
      id : Nat;
      matchTitle : Text;
      thumbnail : Text;
      duration : Text;
      description : Text;
      videoUrl : Text;
    }>;
  };

  type NewPlayerStats = {
    totalRuns : Nat;
    wickets : Nat;
    battingAverage : Float;
    strikeRate : Float;
    economyRate : Float;
    iccRanking : Nat;
  };

  type NewPlayer = {
    name : Text;
    nationality : Text;
    role : Text;
    stats : NewPlayerStats;
    photo : Text;
  };

  type NewPlayerScore = {
    name : Text;
    runs : Nat;
    balls : Nat;
    strikeRate : Float;
    overs : Float;
    runsConceded : Nat;
    wickets : Nat;
    economy : Float;
  };

  type NewMatchScore = {
    id : Text;
    runs : Nat;
    wickets : Nat;
    overs : Float;
    currentRunRate : Float;
    requiredRunRate : Float;
    battingTeam : Text;
    bowlingTeam : Text;
    batsmen : [NewPlayerScore];
    bowlers : [NewPlayerScore];
  };

  type NewActor = {
    players : Map.Map<Text, NewPlayer>;
    teamRankings : Map.Map<Nat, {
      rank : Nat;
      format : Text;
      teamName : Text;
      rating : Nat;
      points : Nat;
    }>;
    matchScores : Map.Map<Text, NewMatchScore>;
    matchSchedules : Map.Map<Text, {
      teams : Text;
      venue : Text;
      dateTime : Int;
      format : Text;
      matchStatus : Text;
    }>;
    notifications : Map.Map<Nat, {
      id : Nat;
      message : Text;
      timestamp : Int;
      notificationType : Text;
    }>;
    userProfiles : Map.Map<Principal, {
      displayName : Text;
      avatar : Text;
      favoriteTeam : Text;
    }>;
    fantasyTeams : Map.Map<Principal, {
      players : [Text];
      captain : Text;
      viceCaptain : Text;
      fantasyPoints : Nat;
    }>;
    newsArticles : Map.Map<Nat, {
      id : Nat;
      headline : Text;
      source : Text;
      publishedAt : Int;
      thumbnail : Text;
      content : Text;
    }>;
    matchHighlights : Map.Map<Nat, {
      id : Nat;
      matchTitle : Text;
      thumbnail : Text;
      duration : Text;
      description : Text;
      videoUrl : Text;
    }>;
  };

  public func run(old : OldActor) : NewActor {
    let newPlayers = old.playerProfiles.map<Text, OldPlayer, NewPlayer>(
      func(_id, oldPlayer) {
        oldPlayer;
      }
    );

    let newMatchScores = old.matchScores.map<Text, OldMatchScore, NewMatchScore>(
      func(id, oldScore) {
        {
          id;
          runs = oldScore.runs;
          wickets = oldScore.wickets;
          overs = oldScore.overs;
          currentRunRate = oldScore.currentRunRate;
          requiredRunRate = oldScore.requiredRunRate;
          battingTeam = oldScore.battingTeam;
          bowlingTeam = oldScore.bowlingTeam;
          batsmen = [];
          bowlers = [];
        };
      }
    );

    {
      old with
      players = newPlayers;
      matchScores = newMatchScores
    };
  };
};

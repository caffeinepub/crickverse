import type { MatchScore, MatchSchedule, TeamRanking, MatchHighlight, NewsArticle, Notification, Player } from '../backend';

// ── Utility Functions ──────────────────────────────────────────────────────

/**
 * Formats a nanosecond bigint timestamp into a human-readable relative time string.
 */
export function formatTimestamp(nanoTimestamp: bigint): string {
  const ms = Number(nanoTimestamp / 1_000_000n);
  const diff = Date.now() - ms;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Formats a nanosecond bigint timestamp into a match date/time string.
 */
export function formatMatchDate(nanoTimestamp: bigint): string {
  const ms = Number(nanoTimestamp / 1_000_000n);
  return new Date(ms).toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Returns an emoji icon for a given notification type.
 */
export function getNotificationIcon(type: string): string {
  switch (type) {
    case 'wicket': return '🎯';
    case 'milestone': return '🏆';
    case 'match_start': return '🏏';
    case 'match_end': return '🏁';
    case 'boundary': return '4️⃣';
    case 'six': return '6️⃣';
    default: return '🔔';
  }
}

// ── Mock Data ──────────────────────────────────────────────────────────────

// Mock live match scores for display when backend has no data
export const MOCK_LIVE_SCORES: (MatchScore & { matchTitle: string })[] = [
  {
    id: 'ind-aus-t20-1',
    matchTitle: 'India vs Australia – 1st T20I',
    battingTeam: 'India',
    bowlingTeam: 'Australia',
    runs: 156n,
    wickets: 3n,
    overs: 16.4,
    currentRunRate: 9.36,
    requiredRunRate: 8.12,
    batsmen: [
      {
        name: 'Rohit Sharma',
        runs: 72n,
        balls: 48n,
        strikeRate: 150.0,
        overs: 0,
        runsConceded: 0n,
        wickets: 0n,
        economy: 0,
      },
      {
        name: 'Suryakumar Yadav',
        runs: 38n,
        balls: 22n,
        strikeRate: 172.7,
        overs: 0,
        runsConceded: 0n,
        wickets: 0n,
        economy: 0,
      },
    ],
    bowlers: [
      {
        name: 'Pat Cummins',
        runs: 0n,
        balls: 0n,
        strikeRate: 0,
        overs: 3.4,
        runsConceded: 38n,
        wickets: 2n,
        economy: 10.36,
      },
      {
        name: 'Mitchell Starc',
        runs: 0n,
        balls: 0n,
        strikeRate: 0,
        overs: 4.0,
        runsConceded: 42n,
        wickets: 1n,
        economy: 10.5,
      },
    ],
  },
  {
    id: 'eng-pak-odi-2',
    matchTitle: 'England vs Pakistan – 2nd ODI',
    battingTeam: 'Pakistan',
    bowlingTeam: 'England',
    runs: 287n,
    wickets: 6n,
    overs: 45.2,
    currentRunRate: 6.33,
    requiredRunRate: 0,
    batsmen: [
      {
        name: 'Babar Azam',
        runs: 95n,
        balls: 112n,
        strikeRate: 84.8,
        overs: 0,
        runsConceded: 0n,
        wickets: 0n,
        economy: 0,
      },
      {
        name: 'Shadab Khan',
        runs: 34n,
        balls: 28n,
        strikeRate: 121.4,
        overs: 0,
        runsConceded: 0n,
        wickets: 0n,
        economy: 0,
      },
    ],
    bowlers: [
      {
        name: 'Jofra Archer',
        runs: 0n,
        balls: 0n,
        strikeRate: 0,
        overs: 9.0,
        runsConceded: 58n,
        wickets: 3n,
        economy: 6.44,
      },
      {
        name: 'Mark Wood',
        runs: 0n,
        balls: 0n,
        strikeRate: 0,
        overs: 8.2,
        runsConceded: 52n,
        wickets: 2n,
        economy: 6.24,
      },
    ],
  },
];

export const MOCK_SCHEDULES: (MatchSchedule & { matchId: string })[] = [
  {
    matchId: 'ind-aus-t20-2',
    teams: 'India vs Australia',
    venue: 'Wankhede Stadium, Mumbai',
    dateTime: BigInt(Date.now() + 86400000) * 1000000n,
    format: 'T20',
    matchStatus: 'Upcoming',
  },
  {
    matchId: 'eng-sa-test-1',
    teams: 'England vs South Africa',
    venue: 'Lord\'s Cricket Ground, London',
    dateTime: BigInt(Date.now() + 172800000) * 1000000n,
    format: 'Test',
    matchStatus: 'Upcoming',
  },
  {
    matchId: 'nz-wi-odi-1',
    teams: 'New Zealand vs West Indies',
    venue: 'Eden Park, Auckland',
    dateTime: BigInt(Date.now() - 86400000) * 1000000n,
    format: 'ODI',
    matchStatus: 'Completed',
  },
  {
    matchId: 'ind-pak-odi-wc',
    teams: 'India vs Pakistan',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    dateTime: BigInt(Date.now() - 172800000) * 1000000n,
    format: 'ODI',
    matchStatus: 'Completed',
  },
  {
    matchId: 'aus-eng-t20-3',
    teams: 'Australia vs England',
    venue: 'MCG, Melbourne',
    dateTime: BigInt(Date.now() + 259200000) * 1000000n,
    format: 'T20',
    matchStatus: 'Upcoming',
  },
];

export const MOCK_RANKINGS: TeamRanking[] = [
  { rank: 1n, teamName: 'Australia', format: 'Test', rating: 128n, points: 5632n },
  { rank: 2n, teamName: 'India', format: 'Test', rating: 121n, points: 5324n },
  { rank: 3n, teamName: 'England', format: 'Test', rating: 115n, points: 4830n },
  { rank: 4n, teamName: 'New Zealand', format: 'Test', rating: 108n, points: 4212n },
  { rank: 5n, teamName: 'South Africa', format: 'Test', rating: 102n, points: 3876n },
  { rank: 1n, teamName: 'India', format: 'ODI', rating: 124n, points: 5456n },
  { rank: 2n, teamName: 'Australia', format: 'ODI', rating: 118n, points: 5124n },
  { rank: 3n, teamName: 'England', format: 'ODI', rating: 112n, points: 4788n },
  { rank: 4n, teamName: 'Pakistan', format: 'ODI', rating: 106n, points: 4312n },
  { rank: 5n, teamName: 'New Zealand', format: 'ODI', rating: 99n, points: 3960n },
  { rank: 1n, teamName: 'India', format: 'T20I', rating: 265n, points: 7950n },
  { rank: 2n, teamName: 'England', format: 'T20I', rating: 258n, points: 7740n },
  { rank: 3n, teamName: 'Australia', format: 'T20I', rating: 251n, points: 7530n },
  { rank: 4n, teamName: 'South Africa', format: 'T20I', rating: 244n, points: 7320n },
  { rank: 5n, teamName: 'Pakistan', format: 'T20I', rating: 237n, points: 7110n },
];

export const MOCK_HIGHLIGHTS: MatchHighlight[] = [
  {
    id: 1n,
    matchTitle: 'India vs Australia – T20I Series',
    thumbnail: '',
    duration: '4:32',
    description: 'Virat Kohli smashes a stunning 82* off 54 balls to guide India to a thrilling 6-wicket win. Watch the best shots from his masterclass innings.',
    videoUrl: '',
  },
  {
    id: 2n,
    matchTitle: 'England vs Pakistan – ODI Series',
    thumbnail: '',
    duration: '6:15',
    description: 'Shaheen Afridi\'s devastating spell of 5/32 dismantles England\'s top order. Relive every wicket from this match-winning performance.',
    videoUrl: '',
  },
  {
    id: 3n,
    matchTitle: 'New Zealand vs West Indies – Test Match',
    thumbnail: '',
    duration: '3:48',
    description: 'Kane Williamson\'s patient 156 anchors New Zealand\'s first innings. A masterclass in Test match batting technique.',
    videoUrl: '',
  },
  {
    id: 4n,
    matchTitle: 'South Africa vs Sri Lanka – T20I',
    thumbnail: '',
    duration: '5:20',
    description: 'Quinton de Kock\'s explosive 94 off 48 balls sets up a massive total. Watch every boundary from this breathtaking knock.',
    videoUrl: '',
  },
];

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: 1n,
    headline: 'Rohit Sharma Named Captain for Upcoming T20 World Cup Squad',
    source: 'CricInfo',
    publishedAt: BigInt(Date.now() - 3600000) * 1000000n,
    thumbnail: '',
    content: 'The Board of Control for Cricket in India (BCCI) has officially announced Rohit Sharma as the captain for India\'s T20 World Cup squad. The selection committee, led by Ajit Agarkar, has named a 15-member squad with several exciting inclusions. Hardik Pandya returns as vice-captain after his impressive IPL season. The squad features a good mix of experienced players and exciting young talent, with Shubman Gill and Rinku Singh earning their spots based on consistent performances in domestic cricket and the IPL.',
  },
  {
    id: 2n,
    headline: 'Ben Stokes Confirms Availability for Ashes Series Despite Injury Concerns',
    source: 'BBC Sport',
    publishedAt: BigInt(Date.now() - 7200000) * 1000000n,
    thumbnail: '',
    content: 'England captain Ben Stokes has confirmed he will be fit for the upcoming Ashes series against Australia, putting to rest concerns about his knee injury. Stokes underwent a minor procedure last month but has been cleared by the ECB medical team. "I\'m feeling great and can\'t wait to get out there," Stokes said in a press conference. The Ashes series is scheduled to begin next month at Edgbaston, with England looking to retain the urn after their historic 2023 victory.',
  },
  {
    id: 3n,
    headline: 'ICC Announces New Points System for World Test Championship',
    source: 'ICC Official',
    publishedAt: BigInt(Date.now() - 14400000) * 1000000n,
    thumbnail: '',
    content: 'The International Cricket Council (ICC) has unveiled a revised points system for the next World Test Championship cycle. The new system aims to reward teams for winning series rather than individual matches, addressing concerns raised by several member boards. Under the new format, series wins will carry additional bonus points, while draws will be worth fewer points than before. The changes are designed to encourage more aggressive and result-oriented cricket.',
  },
  {
    id: 4n,
    headline: 'Pat Cummins Breaks Record for Most Test Wickets by an Australian Captain',
    source: 'Cricket Australia',
    publishedAt: BigInt(Date.now() - 28800000) * 1000000n,
    thumbnail: '',
    content: 'Australian captain Pat Cummins has broken the record for the most Test wickets taken by an Australian captain, surpassing the legendary Richie Benaud\'s tally. Cummins achieved the milestone during the second Test against South Africa, taking his 249th wicket as captain. The achievement highlights Cummins\' remarkable consistency as both a leader and a bowler. Cricket Australia CEO Nick Hockley praised Cummins as "one of the greatest cricketers Australia has ever produced."',
  },
  {
    id: 5n,
    headline: 'IPL 2025 Auction: Record-Breaking Bids Expected for Top Players',
    source: 'ESPNcricinfo',
    publishedAt: BigInt(Date.now() - 43200000) * 1000000n,
    thumbnail: '',
    content: 'The upcoming IPL 2025 mega auction is expected to see record-breaking bids for top international players. With several franchises having significant purse remaining, analysts predict that players like Mitchell Starc, Josh Hazlewood, and Trent Boult could command prices exceeding ₹20 crore. The auction will be held in Dubai next month, with all 10 franchises participating. Young Indian talents are also expected to attract significant interest from multiple teams.',
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 1n,
    notificationType: 'wicket',
    message: 'WICKET! Virat Kohli dismissed for 82 by Pat Cummins. India 156/4',
    timestamp: BigInt(Date.now() - 300000) * 1000000n,
  },
  {
    id: 2n,
    notificationType: 'milestone',
    message: 'MILESTONE! Rohit Sharma completes 50 off 38 balls. India 98/1',
    timestamp: BigInt(Date.now() - 900000) * 1000000n,
  },
  {
    id: 3n,
    notificationType: 'match_start',
    message: 'MATCH STARTED! India vs Australia T20I – Toss won by India, elected to bat',
    timestamp: BigInt(Date.now() - 3600000) * 1000000n,
  },
  {
    id: 4n,
    notificationType: 'wicket',
    message: 'WICKET! Babar Azam out for 45. Pakistan 134/3 (28.4 ov)',
    timestamp: BigInt(Date.now() - 7200000) * 1000000n,
  },
];

export const MOCK_PLAYERS: { id: string; profile: Player }[] = [
  {
    id: 'virat-kohli',
    profile: {
      name: 'Virat Kohli',
      nationality: 'India',
      role: 'Batsman',
      photo: '',
      stats: {
        totalRuns: 27065n,
        wickets: 4n,
        battingAverage: 53.6,
        strikeRate: 93.2,
        economyRate: 0,
        iccRanking: 2n,
      },
    },
  },
  {
    id: 'pat-cummins',
    profile: {
      name: 'Pat Cummins',
      nationality: 'Australia',
      role: 'Bowler',
      photo: '',
      stats: {
        totalRuns: 1842n,
        wickets: 312n,
        battingAverage: 15.4,
        strikeRate: 72.1,
        economyRate: 2.84,
        iccRanking: 1n,
      },
    },
  },
  {
    id: 'ben-stokes',
    profile: {
      name: 'Ben Stokes',
      nationality: 'England',
      role: 'All-rounder',
      photo: '',
      stats: {
        totalRuns: 6512n,
        wickets: 196n,
        battingAverage: 35.8,
        strikeRate: 88.4,
        economyRate: 3.12,
        iccRanking: 3n,
      },
    },
  },
  {
    id: 'babar-azam',
    profile: {
      name: 'Babar Azam',
      nationality: 'Pakistan',
      role: 'Batsman',
      photo: '',
      stats: {
        totalRuns: 14823n,
        wickets: 0n,
        battingAverage: 57.2,
        strikeRate: 88.6,
        economyRate: 0,
        iccRanking: 1n,
      },
    },
  },
  {
    id: 'jasprit-bumrah',
    profile: {
      name: 'Jasprit Bumrah',
      nationality: 'India',
      role: 'Bowler',
      photo: '',
      stats: {
        totalRuns: 156n,
        wickets: 185n,
        battingAverage: 4.2,
        strikeRate: 45.6,
        economyRate: 4.52,
        iccRanking: 2n,
      },
    },
  },
  {
    id: 'kane-williamson',
    profile: {
      name: 'Kane Williamson',
      nationality: 'New Zealand',
      role: 'Batsman',
      photo: '',
      stats: {
        totalRuns: 9205n,
        wickets: 38n,
        battingAverage: 54.8,
        strikeRate: 82.3,
        economyRate: 3.45,
        iccRanking: 4n,
      },
    },
  },
];

export const FANTASY_PLAYER_POOL = [
  { id: 'virat-kohli', name: 'Virat Kohli', role: 'BAT', team: 'India', credits: 10.5, points: 245 },
  { id: 'rohit-sharma', name: 'Rohit Sharma', role: 'BAT', team: 'India', credits: 10.0, points: 198 },
  { id: 'babar-azam', name: 'Babar Azam', role: 'BAT', team: 'Pakistan', credits: 10.5, points: 212 },
  { id: 'kane-williamson', name: 'Kane Williamson', role: 'BAT', team: 'New Zealand', credits: 9.5, points: 178 },
  { id: 'joe-root', name: 'Joe Root', role: 'BAT', team: 'England', credits: 9.5, points: 189 },
  { id: 'david-warner', name: 'David Warner', role: 'BAT', team: 'Australia', credits: 9.0, points: 156 },
  { id: 'ms-dhoni', name: 'MS Dhoni', role: 'WK', team: 'India', credits: 9.5, points: 167 },
  { id: 'quinton-de-kock', name: 'Quinton de Kock', role: 'WK', team: 'South Africa', credits: 9.0, points: 145 },
  { id: 'jos-buttler', name: 'Jos Buttler', role: 'WK', team: 'England', credits: 9.5, points: 178 },
  { id: 'jasprit-bumrah', name: 'Jasprit Bumrah', role: 'BOWL', team: 'India', credits: 10.0, points: 234 },
  { id: 'pat-cummins', name: 'Pat Cummins', role: 'BOWL', team: 'Australia', credits: 9.5, points: 198 },
  { id: 'shaheen-afridi', name: 'Shaheen Afridi', role: 'BOWL', team: 'Pakistan', credits: 9.0, points: 187 },
  { id: 'ben-stokes', name: 'Ben Stokes', role: 'AR', team: 'England', credits: 10.0, points: 221 },
  { id: 'hardik-pandya', name: 'Hardik Pandya', role: 'AR', team: 'India', credits: 9.5, points: 189 },
  { id: 'mitchell-starc', name: 'Mitchell Starc', role: 'BOWL', team: 'Australia', credits: 9.0, points: 176 },
  { id: 'trent-boult', name: 'Trent Boult', role: 'BOWL', team: 'New Zealand', credits: 8.5, points: 165 },
  { id: 'quinton-de-kock-2', name: 'Quinton de Kock', role: 'WK', team: 'South Africa', credits: 9.0, points: 145 },
  { id: 'shubman-gill', name: 'Shubman Gill', role: 'BAT', team: 'India', credits: 9.0, points: 167 },
];

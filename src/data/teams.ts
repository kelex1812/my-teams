export interface Team {
  id: string;
  name: string;
  shortName: string;
  league: string;
  leagueName: string;
  crestUrl: string;
  primaryColor: string;
  secondaryColor: string;
  nextMatch: Match;
  recentResults: Match[];
  standings: Standing[];
  news: NewsItem[];
}

export interface Match {
  date: string;
  opponent: string;
  venue: string;
  isHome: boolean;
  score?: { home: number; away: number };
  status: 'upcoming' | 'completed';
}

export interface Standing {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface NewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

// ============================================================================
// FC Barcelona (La Liga)
// ============================================================================
export const barcelona: Team = {
  id: 'barcelona',
  name: 'FC Barcelona',
  shortName: 'Barca',
  league: 'la-liga',
  leagueName: 'La Liga',
  crestUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/1200px-FC_Barcelona_%28crest%29.svg.png',
  primaryColor: '#A50044',
  secondaryColor: '#004D98',
  nextMatch: {
    date: '2026-06-20T20:00:00Z',
    opponent: 'Real Madrid',
    venue: 'Estadi Olmpic Lluís Companys, Barcelona',
    isHome: true,
    status: 'upcoming',
  },
  recentResults: [
    {
      date: '2026-06-14T19:00:00Z',
      opponent: 'Sevilla',
      venue: 'Estadi Olmpic Lluís Companys, Barcelona',
      isHome: true,
      score: { home: 3, away: 1 },
      status: 'completed',
    },
    {
      date: '2026-06-08T20:00:00Z',
      opponent: 'Atletico Madrid',
      venue: 'Metropolitano, Madrid',
      isHome: false,
      score: { home: 1, away: 2 },
      status: 'completed',
    },
    {
      date: '2026-06-01T21:00:00Z',
      opponent: 'Valencia',
      venue: 'Estadi Olmpic Lluís Companys, Barcelona',
      isHome: true,
      score: { home: 2, away: 0 },
      status: 'completed',
    },
  ],
  standings: [
    { position: 1, team: 'FC Barcelona', played: 32, won: 24, drawn: 5, lost: 3, goalsFor: 72, goalsAgainst: 24, goalDifference: 48, points: 77 },
    { position: 2, team: 'Real Madrid', played: 32, won: 23, drawn: 6, lost: 3, goalsFor: 68, goalsAgainst: 22, goalDifference: 46, points: 75 },
    { position: 3, team: 'Atletico Madrid', played: 32, won: 20, drawn: 7, lost: 5, goalsFor: 55, goalsAgainst: 28, goalDifference: 27, points: 67 },
    { position: 4, team: 'Athletic Bilbao', played: 32, won: 17, drawn: 8, lost: 7, goalsFor: 48, goalsAgainst: 30, goalDifference: 18, points: 59 },
    { position: 5, team: 'Villarreal', played: 32, won: 16, drawn: 6, lost: 10, goalsFor: 52, goalsAgainst: 40, goalDifference: 12, points: 54 },
    { position: 6, team: 'Real Sociedad', played: 32, won: 15, drawn: 7, lost: 10, goalsFor: 42, goalsAgainst: 35, goalDifference: 7, points: 52 },
    { position: 7, team: 'Real Betis', played: 32, won: 14, drawn: 8, lost: 10, goalsFor: 40, goalsAgainst: 38, goalDifference: 2, points: 50 },
    { position: 8, team: 'Sevilla', played: 32, won: 13, drawn: 6, lost: 13, goalsFor: 38, goalsAgainst: 42, goalDifference: -4, points: 45 },
  ],
  news: [
    {
      title: 'Barcelona demolish Sevilla 3-1 in thrilling Clasico prep match',
      source: 'FC Barcelona Official',
      url: 'https://www.fcbarcelona.com',
      publishedAt: '2026-06-14',
    },
    {
      title: 'Barcelona secure 2-0 win over Valencia at home',
      source: 'La Liga',
      url: 'https://www.laliga.com',
      publishedAt: '2026-06-01',
    },
    {
      title: 'Barcelona clinch La Liga title race with dominant season',
      source: 'ESPN',
      url: 'https://www.espn.com',
      publishedAt: '2026-05-25',
    },
  ],
};

// ============================================================================
// NYCFC (MLS)
// ============================================================================
export const nycfc: Team = {
  id: 'nycfc',
  name: 'New York City FC',
  shortName: 'NYCFC',
  league: 'mls',
  leagueName: 'Major League Soccer',
  crestUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/09/New_York_City_FC_2015.svg/1200px-New_York_City_FC_2015.svg.png',
  primaryColor: '#66ABDA',
  secondaryColor: '#FF6F00',
  nextMatch: {
    date: '2026-06-21T19:30:00Z',
    opponent: 'Atlanta United',
    venue: 'Yankee Stadium, Bronx, NY',
    isHome: true,
    status: 'upcoming',
  },
  recentResults: [
    {
      date: '2026-06-15T00:00:00Z',
      opponent: 'Philadelphia Union',
      venue: 'Yankee Stadium, Bronx, NY',
      isHome: true,
      score: { home: 2, away: 1 },
      status: 'completed',
    },
    {
      date: '2026-06-09T00:00:00Z',
      opponent: 'Inter Miami',
      venue: 'DRV PNK Stadium, Fort Lauderdale',
      isHome: false,
      score: { home: 2, away: 2 },
      status: 'completed',
    },
    {
      date: '2026-06-02T00:00:00Z',
      opponent: 'Charlotte FC',
      venue: 'Yankee Stadium, Bronx, NY',
      isHome: true,
      score: { home: 3, away: 0 },
      status: 'completed',
    },
  ],
  standings: [
    { position: 1, team: 'Inter Miami', played: 18, won: 12, drawn: 3, lost: 3, goalsFor: 38, goalsAgainst: 18, goalDifference: 20, points: 39 },
    { position: 2, team: 'New York City FC', played: 18, won: 11, drawn: 4, lost: 3, goalsFor: 34, goalsAgainst: 17, goalDifference: 17, points: 37 },
    { position: 3, team: 'New York Red Bulls', played: 18, won: 10, drawn: 5, lost: 3, goalsFor: 30, goalsAgainst: 19, goalDifference: 11, points: 35 },
    { position: 4, team: 'Atlanta United', played: 18, won: 10, drawn: 4, lost: 4, goalsFor: 32, goalsAgainst: 21, goalDifference: 11, points: 34 },
    { position: 5, team: 'Columbus Crew', played: 18, won: 9, drawn: 5, lost: 4, goalsFor: 28, goalsAgainst: 20, goalDifference: 8, points: 32 },
    { position: 6, team: 'FC Cincinnati', played: 18, won: 9, drawn: 4, lost: 5, goalsFor: 26, goalsAgainst: 22, goalDifference: 4, points: 31 },
    { position: 7, team: 'Charlotte FC', played: 18, won: 8, drawn: 3, lost: 7, goalsFor: 22, goalsAgainst: 24, goalDifference: -2, points: 27 },
    { position: 8, team: 'Philadelphia Union', played: 18, won: 7, drawn: 4, lost: 7, goalsFor: 24, goalsAgainst: 26, goalDifference: -2, points: 25 },
  ],
  news: [
    {
      title: 'NYCFC beat Philadelphia Union 2-1 at Yankee Stadium',
      source: 'NYCFC Official',
      url: 'https://www.nycfc.com',
      publishedAt: '2026-06-15',
    },
    {
      title: 'NYCFC draw 2-2 with Inter Miami in slope fight clash',
      source: 'MLS',
      url: 'https://www.mlssoccer.com',
      publishedAt: '2026-06-09',
    },
    {
      title: 'NYCFC cruise past Charlotte 3-0 in dominant display',
      source: 'ESPN',
      url: 'https://www.espn.com',
      publishedAt: '2026-06-02',
    },
  ],
};

// ============================================================================
// Richmond Kickers (USL League One)
// ============================================================================
export const richmond: Team = {
  id: 'richmond',
  name: 'Richmond Kickers',
  shortName: 'RKS',
  league: 'usl-l1',
  leagueName: 'USL League One',
  crestUrl: 'https://media.api-sports.io/soccer/teams/3955.png',
  primaryColor: '#8B0000',
  secondaryColor: '#FFFFFF',
  nextMatch: {
    date: '2026-06-21T23:00:00Z',
    opponent: 'Lubbock CRC',
    venue: 'City Stadium, Richmond, VA',
    isHome: true,
    status: 'upcoming',
  },
  recentResults: [
    {
      date: '2026-06-14T23:00:00Z',
      opponent: 'Greenville Triumph',
      venue: 'Education Credit Union Market, Greenville',
      isHome: false,
      score: { home: 1, away: 1 },
      status: 'completed',
    },
    {
      date: '2026-06-08T23:00:00Z',
      opponent: 'Birmingham Legion',
      venue: 'City Stadium, Richmond, VA',
      isHome: true,
      score: { home: 2, away: 0 },
      status: 'completed',
    },
    {
      date: '2026-06-01T23:00:00Z',
      opponent: 'Fort Lauderdale CF',
      venue: 'City Stadium, Richmond, VA',
      isHome: true,
      score: { home: 3, away: 1 },
      status: 'completed',
    },
  ],
  standings: [
    { position: 1, team: 'Lubbock CRC', played: 16, won: 11, drawn: 2, lost: 3, goalsFor: 30, goalsAgainst: 14, goalDifference: 16, points: 35 },
    { position: 2, team: 'Richmond Kickers', played: 16, won: 10, drawn: 3, lost: 3, goalsFor: 28, goalsAgainst: 15, goalDifference: 13, points: 33 },
    { position: 3, team: 'Birmingham Legion', played: 16, won: 9, drawn: 4, lost: 3, goalsFor: 25, goalsAgainst: 16, goalDifference: 9, points: 31 },
    { position: 4, team: 'Greenville Triumph', played: 16, won: 8, drawn: 3, lost: 5, goalsFor: 22, goalsAgainst: 18, goalDifference: 4, points: 27 },
    { position: 5, team: 'South Georgia Tormenta', played: 16, won: 7, drawn: 4, lost: 5, goalsFor: 20, goalsAgainst: 19, goalDifference: 1, points: 25 },
    { position: 6, team: 'FC Tulsa', played: 16, won: 6, drawn: 4, lost: 6, goalsFor: 18, goalsAgainst: 20, goalDifference: -2, points: 22 },
    { position: 7, team: 'Fort Lauderdale CF', played: 16, won: 5, drawn: 3, lost: 8, goalsFor: 16, goalsAgainst: 24, goalDifference: -8, points: 18 },
    { position: 8, team: 'Chattanooga Red Wolves', played: 16, won: 3, drawn: 2, lost: 11, goalsFor: 12, goalsAgainst: 30, goalDifference: -18, points: 11 },
  ],
  news: [
    {
      title: 'Richmond Kickers draw 1-1 away at Greenville Triumph',
      source: 'Richmond Kickers Official',
      url: 'https://www.richmondkickers.com',
      publishedAt: '2026-06-14',
    },
    {
      title: 'Richmond Kickers dominate Birmingham 2-0 at City Stadium',
      source: 'USL League One',
      url: 'https://www.uslleagueone.com',
      publishedAt: '2026-06-08',
    },
    {
      title: 'Richmond Kickers thrash Fort Lauderdale 3-1 in front of home crowd',
      source: 'Richmond Times-Dispatch',
      url: 'https://www.richmond.com',
      publishedAt: '2026-06-01',
    },
  ],
};

export const allTeams: Team[] = [barcelona, nycfc, richmond];

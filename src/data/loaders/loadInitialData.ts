import { Hackathon, HackathonDetail, Team, Leaderboard } from '../types';

const STORAGE_KEYS = {
  hackathons: 'hackathons',
  hackathonDetails: 'hackathonDetails',
  teams: 'teams',
  submissions: 'submissions',
  leaderboards: 'leaderboards',
};

export async function loadInitialData() {
  // Load from JSON files
  const [hackathoonsData, detailData, teamsData, leaderboardData] = await Promise.all([
    fetch('/data/public_hackathons.json').then(r => r.json()),
    fetch('/data/public_hackathon_detail.json').then(r => r.json()),
    fetch('/data/public_teams.json').then(r => r.json()),
    fetch('/data/public_leaderboard.json').then(r => r.json()),
  ]);

  // Initialize localStorage if empty
  if (!localStorage.getItem(STORAGE_KEYS.hackathons)) {
    localStorage.setItem(STORAGE_KEYS.hackathons, JSON.stringify(hackathoonsData));
  }

  if (!localStorage.getItem(STORAGE_KEYS.hackathonDetails)) {
    localStorage.setItem(STORAGE_KEYS.hackathonDetails, JSON.stringify(detailData));
  }

  if (!localStorage.getItem(STORAGE_KEYS.teams)) {
    localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(teamsData));
  }

  if (!localStorage.getItem(STORAGE_KEYS.leaderboards)) {
    const leaderboards = Array.isArray(leaderboardData) 
      ? leaderboardData 
      : [leaderboardData, ...(leaderboardData.extraLeaderboards || [])];
    localStorage.setItem(STORAGE_KEYS.leaderboards, JSON.stringify(leaderboards));
  }

  if (!localStorage.getItem(STORAGE_KEYS.submissions)) {
    localStorage.setItem(STORAGE_KEYS.submissions, JSON.stringify([]));
  }
}

export function getStorageKey(key: keyof typeof STORAGE_KEYS): string {
  return STORAGE_KEYS[key];
}

export function getHackathons(): Hackathon[] {
  const data = localStorage.getItem(STORAGE_KEYS.hackathons);
  return data ? JSON.parse(data) : [];
}

export function getHackathonDetails(slug: string): HackathonDetail | null {
  const data = localStorage.getItem(STORAGE_KEYS.hackathonDetails);
  if (!data) return null;
  
  const details = JSON.parse(data);
  if (Array.isArray(details)) {
    return details.find((d: HackathonDetail) => d.slug === slug) || null;
  }
  
  return details.slug === slug ? details : null;
}

export function getTeams(hackathonSlug?: string): Team[] {
  const data = localStorage.getItem(STORAGE_KEYS.teams);
  let teams = data ? JSON.parse(data) : [];
  
  if (hackathonSlug) {
    teams = teams.filter((t: Team) => t.hackathonSlug === hackathonSlug);
  }
  
  return teams;
}

export function addTeam(team: Omit<Team, 'createdAt'>): Team {
  const teams = getTeams();
  const newTeam: Team = {
    ...team,
    createdAt: new Date().toISOString(),
  };
  teams.push(newTeam);
  localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(teams));
  return newTeam;
}

export function getLeaderboards(hackathonSlug?: string): Leaderboard | Leaderboard[] {
  const data = localStorage.getItem(STORAGE_KEYS.leaderboards);
  const leaderboards = data ? JSON.parse(data) : [];

  if (hackathonSlug) {
    return leaderboards.find((l: Leaderboard) => l.hackathonSlug === hackathonSlug) || 
           { hackathonSlug, updatedAt: new Date().toISOString(), entries: [] };
  }

  return leaderboards;
}

export function updateLeaderboard(hackathonSlug: string, entries: any[]): Leaderboard {
  const leaderboards = getLeaderboards() as Leaderboard[];
  const index = Array.isArray(leaderboards) 
    ? leaderboards.findIndex(l => l.hackathonSlug === hackathonSlug) 
    : -1;

  const updated: Leaderboard = {
    hackathonSlug,
    updatedAt: new Date().toISOString(),
    entries,
  };

  if (index >= 0) {
    leaderboards[index] = updated;
  } else {
    leaderboards.push(updated);
  }

  localStorage.setItem(STORAGE_KEYS.leaderboards, JSON.stringify(leaderboards));
  return updated;
}

import {
  Hackathon,
  HackathonDetail,
  Team,
  Leaderboard,
  LeaderboardEntry,
  Submission,
} from '../types';

const STORAGE_KEYS = {
  hackathons: 'hackathons',
  hackathonDetails: 'hackathonDetails',
  teams: 'teams',
  submissions: 'submissions',
  leaderboards: 'leaderboards',
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetItem(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Keep app usable even when storage is unavailable or full.
    console.error(`Failed to persist localStorage key: ${key}`, error);
  }
}

function normalizeLeaderboardEntry(entry: Partial<LeaderboardEntry>, rankFallback: number): LeaderboardEntry {
  return {
    rank: Number.isFinite(entry.rank) ? Number(entry.rank) : rankFallback,
    teamName: typeof entry.teamName === 'string' ? entry.teamName : 'Unknown Team',
    score: Number.isFinite(entry.score) ? Number(entry.score) : 0,
    submittedAt: typeof entry.submittedAt === 'string' ? entry.submittedAt : new Date().toISOString(),
    scoreBreakdown: entry.scoreBreakdown,
    artifacts: entry.artifacts,
  };
}

function normalizeLeaderboards(raw: unknown): Leaderboard[] {
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];

  return list
    .map((item) => {
      const candidate = item as Partial<Leaderboard>;
      if (!candidate || typeof candidate.hackathonSlug !== 'string') {
        return null;
      }

      const entries = Array.isArray(candidate.entries)
        ? candidate.entries.map((entry, index) => normalizeLeaderboardEntry(entry, index + 1))
        : [];

      return {
        hackathonSlug: candidate.hackathonSlug,
        updatedAt: typeof candidate.updatedAt === 'string' ? candidate.updatedAt : new Date().toISOString(),
        entries,
      };
    })
    .filter((item): item is Leaderboard => item !== null);
}

function hasDetailSlug(item: unknown): item is HackathonDetail {
  return item !== null
    && item !== undefined
    && typeof item === 'object'
    && 'slug' in item
    && typeof (item as { slug?: unknown }).slug === 'string';
}

function normalizeHackathonDetails(raw: unknown): HackathonDetail[] {
  if (Array.isArray(raw)) {
    return raw.filter((item): item is HackathonDetail => hasDetailSlug(item));
  }

  if (!raw || typeof raw !== 'object') {
    return [];
  }

  const candidate = raw as { slug?: unknown; extraDetails?: unknown[] };
  const primary =
    typeof candidate.slug === 'string'
      ? [candidate as HackathonDetail]
      : [];
  const extras = Array.isArray(candidate.extraDetails)
    ? candidate.extraDetails.filter((item): item is HackathonDetail => hasDetailSlug(item))
    : [];

  return [...primary, ...extras];
}

function sameSlugSet(left: HackathonDetail[], right: HackathonDetail[]): boolean {
  if (left.length !== right.length) {
    return false;
  }

  const leftSlugs = new Set(left.map((item) => item.slug));
  for (const item of right) {
    if (!leftSlugs.has(item.slug)) {
      return false;
    }
  }

  return true;
}

async function fetchJson(path: string): Promise<unknown> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }

  return response.json();
}

export async function loadInitialData() {
  const [hackathonsData, detailData, teamsData, leaderboardData] = await Promise.all([
    fetchJson('/data/public_hackathons.json'),
    fetchJson('/data/public_hackathon_detail.json'),
    fetchJson('/data/public_teams.json'),
    fetchJson('/data/public_leaderboard.json'),
  ]);

  const normalizedLeaderboards = normalizeLeaderboards(
    Array.isArray(leaderboardData)
      ? leaderboardData
      : [leaderboardData, ...((leaderboardData as { extraLeaderboards?: unknown[] })?.extraLeaderboards ?? [])],
  );
  const normalizedDetails = normalizeHackathonDetails(detailData);

  // Initialize localStorage if empty
  if (!localStorage.getItem(STORAGE_KEYS.hackathons)) {
    safeSetItem(STORAGE_KEYS.hackathons, hackathonsData);
  }

  if (!localStorage.getItem(STORAGE_KEYS.hackathonDetails)) {
    safeSetItem(STORAGE_KEYS.hackathonDetails, normalizedDetails);
  } else {
    const currentDetails = normalizeHackathonDetails(
      safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.hackathonDetails), []),
    );

    if (!sameSlugSet(currentDetails, normalizedDetails)) {
      safeSetItem(STORAGE_KEYS.hackathonDetails, normalizedDetails);
    }
  }

  if (!localStorage.getItem(STORAGE_KEYS.teams)) {
    safeSetItem(STORAGE_KEYS.teams, teamsData);
  }

  if (!localStorage.getItem(STORAGE_KEYS.leaderboards)) {
    safeSetItem(STORAGE_KEYS.leaderboards, normalizedLeaderboards);
  }

  if (!localStorage.getItem(STORAGE_KEYS.submissions)) {
    safeSetItem(STORAGE_KEYS.submissions, []);
  }
}

export function getStorageKey(key: keyof typeof STORAGE_KEYS): string {
  return STORAGE_KEYS[key];
}

export function getHackathons(): Hackathon[] {
  const data = safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.hackathons), []);
  return Array.isArray(data) ? (data as Hackathon[]) : [];
}

export function getHackathonDetails(slug: string): HackathonDetail | null {
  const details = normalizeHackathonDetails(
    safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.hackathonDetails), []),
  );
  return details.find((detail) => detail.slug === slug) || null;
}

export function getTeams(hackathonSlug?: string): Team[] {
  const data = safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.teams), []);
  let teams = Array.isArray(data) ? (data as Team[]) : [];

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
  safeSetItem(STORAGE_KEYS.teams, teams);
  return newTeam;
}

export function getSubmissions(hackathonSlug?: string): Submission[] {
  const data = safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.submissions), []);
  const submissions = Array.isArray(data) ? (data as Submission[]) : [];

  if (!hackathonSlug) {
    return submissions;
  }

  return submissions.filter((submission) => submission.hackathonSlug === hackathonSlug);
}

export function addSubmission(submission: Submission): Submission {
  const submissions = getSubmissions();
  submissions.push(submission);
  safeSetItem(STORAGE_KEYS.submissions, submissions);
  return submission;
}

export function getLeaderboards(hackathonSlug?: string): Leaderboard[] {
  const parsed = safeParse<unknown>(localStorage.getItem(STORAGE_KEYS.leaderboards), []);
  const leaderboards = normalizeLeaderboards(parsed);

  if (hackathonSlug) {
    return leaderboards.filter((leaderboard) => leaderboard.hackathonSlug === hackathonSlug);
  }

  return leaderboards;
}

export function updateLeaderboard(hackathonSlug: string, submission: Submission): Leaderboard {
  const leaderboards = getLeaderboards();
  const index = leaderboards.findIndex((leaderboard) => leaderboard.hackathonSlug === hackathonSlug);
  const current = index >= 0
    ? leaderboards[index]
    : { hackathonSlug, updatedAt: new Date().toISOString(), entries: [] as LeaderboardEntry[] };

  const teamName = submission.teamName.trim();
  const nextEntry: LeaderboardEntry = {
    rank: 0,
    teamName,
    score: Number.isFinite(submission.score) ? Number(submission.score) : 0,
    submittedAt: submission.submittedAt,
    scoreBreakdown: submission.scoreBreakdown,
    artifacts: {
      webUrl: submission.webUrl || '',
      pdfUrl: submission.pdfUrl || '',
      planTitle: `${teamName} 기획서`,
    },
  };

  const existingIndex = current.entries.findIndex((entry) => entry.teamName === teamName);
  if (existingIndex >= 0) {
    current.entries[existingIndex] = nextEntry;
  } else {
    current.entries.push(nextEntry);
  }

  current.entries = current.entries
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    })
    .map((entry, order) => ({ ...entry, rank: order + 1 }));

  current.updatedAt = new Date().toISOString();

  if (index >= 0) {
    leaderboards[index] = current;
  } else {
    leaderboards.push(current);
  }

  safeSetItem(STORAGE_KEYS.leaderboards, leaderboards);
  return current;
}

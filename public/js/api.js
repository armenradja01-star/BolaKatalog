const BASE = 'https://www.thesportsdb.com/api/v1/json/123';

async function request(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`Gagal memuat data (HTTP ${res.status})`);
  return res.json();
}

export const LEAGUES = [
  'English Premier League',
  'Spanish La Liga',
  'Italian Serie A',
  'German Bundesliga',
  'French Ligue 1',
  'Dutch Eredivisie',
  'Portuguese Primeira Liga',
];

export async function getTeamsByLeague(league) {
  const data = await request(`/search_all_teams.php?l=${encodeURIComponent(league)}`);
  return data.teams || [];
}

export async function searchTeams(name) {
  const data = await request(`/searchteams.php?t=${encodeURIComponent(name)}`);
  return (data.teams || []).filter((t) => t.strSport === 'Soccer');
}

export async function getTeam(id) {
  const data = await request(`/lookupteam.php?id=${encodeURIComponent(id)}`);
  return data.teams?.[0] || null;
}

export async function getLastMatches(id) {
  try {
    const data = await request(`/eventslast.php?id=${encodeURIComponent(id)}`);
    return data.results || [];
  } catch {
    return [];
  }
}

export const badge = (t) => t.strBadge || t.strTeamBadge || '';

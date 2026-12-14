import { LEAGUES, getTeamsByLeague, searchTeams, badge } from './api.js';

const form = document.getElementById('search-form');
const input = document.getElementById('q');
const select = document.getElementById('league');
const grid = document.getElementById('grid');
const statusEl = document.getElementById('status');

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

select.innerHTML = LEAGUES.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join('');

function showSkeleton() {
  grid.innerHTML = Array.from({ length: 12 }, () => '<li class="skeleton" style="aspect-ratio:1/1"></li>').join('');
}

function cardHTML(t) {
  const meta = [t.strLeague, t.strCountry].filter(Boolean).join(', ');
  return `
    <li class="card">
      <a href="detail.html?id=${t.idTeam}">
        <div class="poster"><img src="${esc(badge(t))}" alt="Logo ${esc(t.strTeam)}" loading="lazy"></div>
        <div class="info"><h3>${esc(t.strTeam)}</h3><small>${esc(meta || 'Klub')}</small></div>
      </a>
    </li>`;
}

async function load(label, fetcher) {
  statusEl.className = '';
  statusEl.textContent = 'Memuat...';
  showSkeleton();
  try {
    const teams = await fetcher();
    if (!teams.length) {
      grid.innerHTML = '';
      statusEl.textContent = 'Klub tidak ditemukan. Coba nama lain, mis. "Arsenal" atau "Barcelona".';
      return;
    }
    grid.innerHTML = teams.map(cardHTML).join('');
    statusEl.textContent = `${label} (${teams.length} klub)`;
  } catch (err) {
    grid.innerHTML = '';
    statusEl.className = 'error';
    statusEl.textContent = `${err.message}. Cek koneksi lalu coba lagi.`;
  }
}

const loadLeague = () => load(select.value, () => getTeamsByLeague(select.value));

select.addEventListener('change', () => { input.value = ''; loadLeague(); });
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return loadLeague();
  load(`Hasil untuk "${q}"`, () => searchTeams(q));
});

loadLeague();

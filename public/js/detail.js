import { getTeam, getLastMatches, badge } from './api.js';

const root = document.getElementById('detail');
const id = new URLSearchParams(location.search).get('id');

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function matchesHTML(list) {
  if (!list.length) return '';
  const rows = list.slice(0, 5).map((m) => {
    const skor = m.intHomeScore != null ? `${m.intHomeScore} - ${m.intAwayScore}` : 'vs';
    return `<li><span>${esc(m.strHomeTeam)} vs ${esc(m.strAwayTeam)}</span><b>${esc(skor)}</b></li>`;
  }).join('');
  return `<h2 class="sub">Pertandingan terakhir</h2><ul class="matches">${rows}</ul>`;
}

function render(t, matches) {
  document.title = `${t.strTeam} - Bola Katalog`;
  const alt = t.strAlternate ? `<p class="alt">${esc(t.strAlternate)}</p>` : '<p class="alt"></p>';
  const banner = t.strBanner ? `<img class="banner" src="${esc(t.strBanner)}" alt="" loading="lazy">` : '';
  const kapasitas = t.intStadiumCapacity ? Number(t.intStadiumCapacity).toLocaleString('id-ID') : '-';
  const web = t.strWebsite
    ? `<p><a href="https://${esc(t.strWebsite.replace(/^https?:\/\//, ''))}" target="_blank" rel="noopener">Website resmi</a></p>` : '';
  root.innerHTML = `
    <img class="cover" src="${esc(badge(t))}" alt="Logo ${esc(t.strTeam)}">
    <div>
      ${banner}
      <h1>${esc(t.strTeam)}</h1>
      ${alt}
      <div class="facts">
        <div><b>${esc(t.intFormedYear || '-')}</b><span>Berdiri</span></div>
        <div><b>${esc(t.strLeague || '-')}</b><span>Liga</span></div>
        <div><b>${esc(t.strCountry || '-')}</b><span>Negara</span></div>
        <div><b>${esc(t.strStadium || '-')}</b><span>Stadion</span></div>
        <div><b>${kapasitas}</b><span>Kapasitas</span></div>
        <div><b>${esc(t.strLocation || '-')}</b><span>Lokasi</span></div>
      </div>
      <p class="synopsis">${esc(t.strDescriptionEN || 'Deskripsi belum tersedia.')}</p>
      ${web}
      ${matchesHTML(matches)}
    </div>`;
}

async function init() {
  if (!id) { root.innerHTML = '<p>ID klub tidak ditemukan. Kembali ke daftar dan pilih klub.</p>'; return; }
  root.innerHTML = '<p>Memuat detail...</p>';
  try {
    const [team, matches] = await Promise.all([getTeam(id), getLastMatches(id)]);
    if (!team) { root.innerHTML = '<p>Klub tidak ditemukan.</p>'; return; }
    render(team, matches);
  } catch (err) {
    root.innerHTML = `<p style="color:#c62828">${esc(err.message)}. Muat ulang halaman untuk mencoba lagi.</p>`;
  }
}
init();

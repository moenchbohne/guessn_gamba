// Gemeinsame Navigation und lokaler Spielstand.
const page = document.body.dataset.page;
const root = page === 'index' || page === '404' ? '' : '../';
const pages = root + 'pages/';
const icons = {
  home: '<path d="M3 10 12 3l9 7v10H15v-7H9v7H3z"/>',
  cards: '<rect x="9" y="5" width="12" height="16" rx="2"/><path d="M5 18 2 5l11-3M12 9h6"/>',
  game: '<path d="M8 6h8c4 0 5 6 6 11 0 3-3 4-5 1l-2-2H9l-2 2c-2 3-5 2-5-1C3 12 4 6 8 6Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2-2h.1"/>',
  pack: '<path d="M5 2h14v20H5zM5 5h14M5 19h14M12 8l3 4-3 4-3-4z"/>',
  play: '<path d="M6 4v16l13-8Z" fill="currentColor"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.2Q12 12 12 14m0 3h.01"/>',
  heart: '<path d="M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
}

document.querySelector('header').innerHTML = `
  <div class="bar">
    <a class="brand" href="${root}index.html">
      <svg viewBox="0 0 50 48" aria-hidden="true">
        <g stroke-width="3"><rect x="7" y="7" width="27" height="35" rx="5" fill="#61d9bb" transform="rotate(-16 20 25)"/>
        <rect x="17" y="5" width="27" height="36" rx="5" fill="#ffd95d" transform="rotate(13 30 23)"/></g>
        <path fill="currentColor" d="m32 11 1 9 7 5-9 1-5 8-1-9-6-5 9-1z"/>
      </svg>Guess’n Gamba
    </a>
    <nav aria-label="Hauptmenü">
      <a data-nav="index" href="${root}index.html">${icon('home')}Start</a>
      <a data-nav="collection" href="${pages}collection.html">${icon('cards')}Sammlung</a>
      <a data-nav="guess" href="${pages}guess.html">${icon('game')}Ratespiel</a>
      <a data-nav="opening" href="${pages}opening.html">${icon('pack')}Booster <b class="counter"></b></a>
    </nav>
    <div class="tools">
      <a data-nav="search" href="${pages}search.html" aria-label="Kartensuche">${icon('search')}</a>
      <a data-nav="info" href="${pages}info.html" aria-label="Spielhilfe">${icon('help')}</a>
    </div>
  </div>`;
document.querySelector('[data-nav="' + page + '"]')?.setAttribute('aria-current', 'page');
document.querySelectorAll('[data-icon]').forEach(item => item.innerHTML = icon(item.dataset.icon));
document.querySelector('footer').innerHTML = `
  <a href="${pages}info.html">Spielhilfe & Projektinfo</a>
  <span>Inoffizielles Fanprojekt · Kartendaten und Abbildungen von <a href="https://tcgdex.dev/">TCGdex</a></span>`;

const storageKey = 'guess-n-gamba-v1';
let state = { packs: 0, owned: {}, fresh: [], wishlist: [], holo: [] };
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    state = JSON.parse(saved);
  } else {
    // Einmalig das Booster-Guthaben der ersten Version übernehmen.
    const previousPacks = Number(localStorage.getItem('booster'));
    if (Number.isSafeInteger(previousPacks) && previousPacks > 0) state.packs = previousPacks;
  }
} catch {
  document.querySelector('footer').prepend('Lokaler Speicher ist nicht verfügbar.');
}

function save() {
  document.querySelectorAll('.counter').forEach(badge => badge.textContent = state.packs);
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    document.querySelector('footer').textContent = 'Dieser Browser kann deinen Spielstand nicht speichern.';
  }
}

const today = new Date().toDateString();
if (state.lastDay !== today) {
  state.lastDay = today;
  state.packs++;
}
save();

// Auch nach Zurück/Vorwärts den aktuellen Stand anzeigen.
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload();
});

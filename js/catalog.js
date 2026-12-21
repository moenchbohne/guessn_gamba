const api = 'https://api.tcgdex.net/v2/de/';
const grid = document.querySelector('.grid');
const message = document.querySelector('#message');
const empty = document.querySelector('#empty');
let tab = 'owned';
let form;

async function getData(path) {
  const response = await fetch(api + path, { signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw new Error('TCGdex nicht erreichbar');
  return response.json();
}

// API-Texte immer als Text einsetzen.
const details = document.createElement('dialog');
details.setAttribute('aria-label', 'Kartendetails');
details.innerHTML = `
  <button class="close" aria-label="Schließen">${icon('close')}</button>
  <div class="detail">
    <div class="preview"></div>
    <div><h2></h2><p></p><dl></dl><button class="button white" id="wish"></button></div>
  </div>`;
document.body.append(details);
details.querySelector('.close').onclick = () => details.close();
details.onclick = event => {
  if (event.target === details) details.close();
};

function cardImage(card, quality) {
  const frame = document.createElement('span');
  frame.className = 'card-face';
  frame.textContent = card.name;
  if (card.image?.startsWith('https://assets.tcgdex.net/')) {
    const img = new Image();
    img.alt = card.name;
    img.loading = 'lazy';
    img.src = card.image + '/' + quality + '.webp';
    img.onerror = () => img.remove();
    frame.append(img);
  }
  return frame;
}

async function toggleWish(card) {
  const { id, localId, name, image, types, rarity } = card;
  const entry = deck.find(c => c.id === id) || { id, localId, name, image, types, rarity };
  const saved = state.wishlist.some(c => c.id === id);
  if (saved) state.wishlist = state.wishlist.filter(c => c.id !== id);
  else state.wishlist.push(entry);
  save();
  if (page === 'collection') showCollection();
  refreshHearts();

  // Sofort merken, fehlende Filterdaten erst danach laden.
  if (!saved && !entry.rarity) {
    try {
      const data = await getData('cards/' + encodeURIComponent(id));
      entry.types = data.types;
      entry.rarity = data.rarity;
      save();
    } catch {
      // Der Eintrag bleibt auch ohne Filterdaten erhalten.
    }
  }
}

function refreshHearts() {
  document.querySelectorAll('[data-heart]').forEach(button => {
    const saved = state.wishlist.some(c => c.id === button.dataset.heart);
    button.setAttribute('aria-pressed', saved);
    button.title = saved ? 'Von Wunschliste entfernen' : 'Zur Wunschliste hinzufügen';
    if (button.id === 'wish') button.innerHTML = icon('heart') + button.title;
  });
}

function renderCards(list) {
  grid.replaceChildren();
  for (const card of list) {
    const box = document.createElement('article');
    const count = state.owned[card.id];
    const button = document.createElement('button');
    button.className = 'card';
    button.setAttribute('aria-label', 'Details zu ' + card.name);
    button.onclick = () => showDetails(card);
    const label = document.createElement('strong');
    label.textContent = card.name;
    const caption = document.createElement('span');
    caption.textContent = card.id;
    if (page === 'collection') {
      box.classList.toggle('missing', !count);
      caption.textContent = count ? count + '× im Besitz' : 'Fehlt';
      if (state.holo.includes(card.id)) caption.textContent += ' · Holo';
      if (state.fresh.includes(card.id)) caption.textContent += ' · Neu';
    }
    button.append(cardImage(card, 'high'), label, caption);
    const heart = document.createElement('button');
    heart.innerHTML = icon('heart');
    heart.dataset.heart = card.id;
    heart.setAttribute('aria-label', 'Wunschliste · ' + card.name);
    box.append(button, heart);
    grid.append(box);
  }
  refreshHearts();
}

async function showDetails(card) {
  const preview = details.querySelector('.preview');
  const status = details.querySelector('p');
  const list = details.querySelector('dl');
  const wish = details.querySelector('#wish');
  const owned = state.owned[card.id];
  details.querySelector('h2').textContent = card.name;
  preview.replaceChildren(cardImage(card, 'high'));
  status.textContent = owned ? owned + '× im Besitz' : 'Nicht in deiner Sammlung';
  if (!deck.some(c => c.id === card.id)) status.textContent = 'Katalogkarte · nicht im Spielset';
  list.textContent = 'Details werden geladen …';
  wish.dataset.heart = card.id;
  wish.onclick = () => toggleWish(card);
  refreshHearts();
  details.showModal();

  if (!card.set) {
    try {
      card = await getData('cards/' + encodeURIComponent(card.id));
    } catch {
      if (wish.dataset.heart === card.id) list.textContent = 'Details gerade nicht verfügbar. ' + card.id;
      return;
    }
  }
  if (wish.dataset.heart !== card.id) return;
  list.replaceChildren();
  const lines = {
    Edition: card.set?.name,
    Kartennummer: card.localId,
    Typ: card.types?.join(', ') || card.category,
    KP: card.hp,
    Stufe: card.stage,
    Seltenheit: card.rarity,
    Attacke: card.attacks?.[0]?.name,
    Illustration: card.illustrator
  };
  for (const [label, value] of Object.entries(lines)) {
    if (!value) continue;
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
}

function setupFilters() {
  const types = ['Elektro', 'Pflanze', 'Feuer', 'Wasser', 'Psycho', 'Drache', 'Kampf', 'Farblos', 'Unlicht', 'Metall', 'Fee'];
  const rarities = [...new Set(deck.map(c => c.rarity))];
  const options = values => values.map(value => '<option>' + value + '</option>').join('');
  document.querySelector('#filters').innerHTML = `
    <form class="filters">
      <label class="search">${icon('search')}<input type="search" aria-label="Kartenname" name="name" placeholder="Karten suchen …"></label>
      <select aria-label="Kartentyp" name="types"><option value="">Alle Typen</option>${options(types)}</select>
      <select aria-label="Seltenheit" name="rarity"><option value="">Alle Seltenheiten</option>${options(rarities)}</select>
      <select aria-label="Sortierung" name="sort">
        <option value="id">Kartennummer</option>
        <option value="asc">Name A–Z</option>
        <option value="desc">Name Z–A</option>
      </select>
      <button class="button yellow">Suchen</button>
    </form>`;
  form = document.querySelector('.filters');
  if (page === 'search') {
    form.elements.name.value = new URLSearchParams(location.search).get('name') || '';
    getData('rarities').then(values => {
      for (const value of values) {
        if (!rarities.includes(value)) form.elements.rarity.add(new Option(value));
      }
    }).catch(() => {}); // Die Standardfilter funktionieren auch offline.
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (page === 'collection') showCollection();
    else search(1);
  };
  form.onchange = event => {
    if (event.target.tagName === 'SELECT') form.requestSubmit();
  };
  if (page === 'collection') form.oninput = showCollection;
}

function filterLocal(cards) {
  const fields = form.elements;
  const name = fields.name.value.trim().toLowerCase();
  const type = fields.types.value;
  const rarity = fields.rarity.value;
  const sort = fields.sort.value;
  const results = cards.filter(card =>
    card.name.toLowerCase().includes(name) &&
    (!type || card.types?.includes(type)) &&
    (!rarity || card.rarity === rarity)
  );
  if (sort === 'id') results.sort((a, b) => a.id.localeCompare(b.id));
  else results.sort((a, b) => a.name.localeCompare(b.name, 'de') * (sort === 'asc' ? 1 : -1));
  return results;
}

function showCollection() {
  const owned = deck.filter(card => state.owned[card.id]);
  document.querySelector('#progress').textContent = owned.length + ' von ' + deck.length + ' Karten aus dem Spielset 151 gesammelt';
  document.querySelector('progress').value = owned.length;
  let cards = owned;
  if (tab === 'new') cards = owned.filter(card => state.fresh.includes(card.id));
  if (tab === 'all') cards = deck;
  if (tab === 'missing') cards = deck.filter(card => !state.owned[card.id]);
  if (tab === 'extra') cards = owned.filter(card => state.owned[card.id] > 1);
  if (tab === 'saved') cards = state.wishlist;
  const results = filterLocal(cards);
  renderCards(results);
  empty.hidden = results.length > 0;
  message.textContent = tab === 'new' ? 'Karten aus deinem letzten Booster' : '';
  if (results.length) return;
  if (cards.length) {
    empty.textContent = 'Keine Treffer. Versuche andere Filter oder einen kürzeren Namen.';
  } else if (tab === 'saved') {
    empty.innerHTML = 'Deine Wunschliste ist leer. <a href="search.html">Finde Karten und markiere sie mit dem Herz.</a>';
  } else if (tab === 'missing') {
    empty.textContent = 'Glückwunsch, du hast das Spielset komplett!';
  } else {
    empty.innerHTML = `<h2>${tab === 'extra' ? 'Noch keine doppelten Karten' : 'Noch keine Karten'}</h2>
      <p>Öffne einen kostenlosen Booster oder gewinne einen im Ratespiel.</p>
      <div class="actions"><a class="button yellow" href="opening.html">Zu den Boostern</a>
      <a class="button white" href="guess.html">Zum Ratespiel</a></div>`;
  }
}

let currentPage = 1;
let latestSearch = 0;
async function search(number) {
  const request = ++latestSearch;
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  prev.disabled = next.disabled = true;
  empty.hidden = true;
  message.textContent = 'Karten werden geladen …';
  const fields = form.elements;
  const params = new URLSearchParams({
    'pagination:page': number,
    'pagination:itemsPerPage': 20,
    'sort:field': fields.sort.value === 'id' ? 'id' : 'name',
    'sort:order': fields.sort.value === 'asc' ? 'ASC' : 'DESC'
  });
  if (fields.name.value.trim()) params.set('name', fields.name.value.trim());
  if (fields.types.value) params.set('types', fields.types.value);
  if (fields.rarity.value) params.set('rarity', 'eq:' + fields.rarity.value);
  try {
    const cards = await getData('cards?' + params);
    if (request !== latestSearch) return;
    if (!cards.length && number > 1) {
      message.textContent = 'Du bist am Ende der Trefferliste.';
      prev.disabled = currentPage === 1;
      return;
    }
    currentPage = number;
    renderCards(cards);
    document.querySelector('#page').textContent = 'Seite ' + number;
    message.textContent = cards.length ? '' : 'Keine Treffer. Prüfe den Namen oder ändere die Filter.';
    prev.disabled = number === 1;
    next.disabled = cards.length < 20;
  } catch {
    if (request !== latestSearch) return;
    renderCards(filterLocal(deck));
    document.querySelector('#page').textContent = 'Offline';
    message.textContent = 'TCGdex ist gerade nicht erreichbar. Die Suche zeigt nur das Spielset. Versuche es später erneut.';
  }
}

if (page === 'index') {
  const featured = ['173', '199', '166', '200', '201'];
  renderCards(featured.map(number => deck.find(card => card.localId === number)));
} else {
  setupFilters();
  if (page === 'collection') {
    const tabs = document.querySelectorAll('.tabs button');
    for (const button of tabs) {
      button.onclick = () => {
        tab = button.value;
        tabs.forEach(item => item.setAttribute('aria-pressed', item === button));
        showCollection();
      };
    }
    showCollection();
  } else {
    document.querySelector('#prev').onclick = () => search(currentPage - 1);
    document.querySelector('#next').onclick = () => search(currentPage + 1);
    search(1);
  }
}

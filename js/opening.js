const pack = document.querySelector('#pack');
const reveal = document.querySelector('#reveal');
const openButton = document.querySelector('#open');
const title = document.querySelector('#title');
const description = document.querySelector('#description');
const earn = document.querySelector('#earn');

function drawCard() {
  const roll = Math.random();
  let pool;
  if (roll < 0.60) pool = deck.filter(card => card.rarity === 'Häufig');
  else if (roll < 0.85) pool = deck.filter(card => card.rarity === 'Ungewöhnlich');
  else if (roll < 0.95) pool = deck.filter(card => card.rarity === 'Selten');
  else pool = deck.filter(card => !['Häufig', 'Ungewöhnlich', 'Selten'].includes(card.rarity));
  return randomItem(pool);
}

function showPack() {
  pack.hidden = false;
  reveal.hidden = true;
  pack.disabled = state.packs === 0;
  earn.hidden = state.packs > 0;
  openButton.hidden = !earn.hidden;
  openButton.textContent = 'Booster öffnen';
  if (!state.packs) {
    title.textContent = 'Alle Booster geöffnet';
    description.textContent = 'Gewinne im Ratespiel einen neuen Booster oder komm morgen wieder.';
  } else {
    title.textContent = state.packs === 1 ? 'Ein Booster wartet auf dich!' : state.packs + ' Booster verfügbar';
    description.textContent = 'Öffne dein Pack und entdecke fünf Karten aus der Edition 151.';
  }
}

function openPack() {
  if (state.packs < 1 || state.stack) return;
  state.packs--;
  state.stack = [];
  state.position = 0;
  state.fresh = [];
  // Sofort speichern, damit bei einem Seitenwechsel keine Karte verloren geht.
  for (let i = 0; i < 5; i++) {
    const card = drawCard();
    const id = card.id;
    const isNew = !state.owned[id];
    const holo = Math.random() < 0.1;
    if (holo && !state.holo.includes(id)) state.holo.push(id);
    state.owned[id] = (state.owned[id] || 0) + 1;
    state.fresh.push(id);
    state.stack.push({ id, isNew, holo });
  }
  save();
  showCard();
}

function showCard() {
  pack.hidden = true;
  reveal.hidden = false;
  earn.hidden = true;
  const item = state.stack[state.position];
  const card = deck.find(c => c.id === item.id);
  reveal.classList.toggle('holo', item.holo);
  reveal.innerHTML = `<span>151 · #${card.localId}</span><strong>${card.name}</strong>
    <span>${card.types[0]} · ${card.hp} KP</span>`;
  title.textContent = 'Karte ' + (state.position + 1) + ' von 5';
  description.textContent = [item.isNew ? 'Neu' : 'Doppelt', card.rarity, item.holo ? 'Holo' : 'Normal'].join(' · ');
  openButton.textContent = state.position < 4 ? 'Nächste Karte' : 'Fertig';
  reveal.setAttribute('aria-label', card.name + ' · ' + openButton.textContent);
}

function advance() {
  if (!state.stack) return openPack();
  if (state.position < 4) {
    state.position++;
    showCard();
  } else {
    delete state.stack;
    showPack();
  }
  save();
}

pack.onclick = openPack;
openButton.onclick = advance;
reveal.onclick = advance;
let touchX;
reveal.ontouchstart = event => touchX = event.touches[0].clientX;
reveal.ontouchend = event => {
  if (Math.abs(touchX - event.changedTouches[0].clientX) > 45) {
    event.preventDefault();
    advance();
  }
};
if (state.stack) showCard();
else showPack();

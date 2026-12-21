const form = document.querySelector('#answer');
const field = document.querySelector('#name');
const hint = document.querySelector('#hint');
const result = document.querySelector('#result');
const mystery = document.querySelector('#mystery');
const clues = document.querySelector('#clues');
const after = document.querySelector('#after');
let card;
let hints;

function startRound() {
  card = randomItem(deck.filter(item => item !== card));
  hints = [
    'Typ · ' + card.types[0],
    card.hp + ' KP · ' + card.stage,
    'Attacke · ' + card.attacks[0].name,
    'Name · ' + card.name.slice(0, 2) + ' _'.repeat(card.name.length - 2)
  ];
  clues.replaceChildren();
  document.querySelector('#question').textContent = 'Deine Hinweise';
  mystery.textContent = '?';
  mystery.classList.add('unknown');
  form.hidden = false;
  after.hidden = true;
  field.value = '';
  result.textContent = '';
  showHint();
}

function showHint() {
  const item = document.createElement('li');
  item.textContent = hints.shift();
  clues.append(item);
  hint.hidden = hints.length === 0;
}

function finish(won) {
  form.hidden = true;
  hint.hidden = true;
  after.hidden = false;
  mystery.textContent = card.name;
  mystery.classList.remove('unknown');
  document.querySelector('#question').textContent = won ? 'Richtig geraten!' : 'Es war ' + card.name + '.';
  document.querySelector('#reward').hidden = !won;
  if (won) {
    state.packs++;
    save();
    result.textContent = 'Du hast einen Booster gewonnen!';
  } else {
    result.textContent = 'Beim nächsten Versuch gibt es wieder einen Booster zu gewinnen.';
  }
}

function normalize(name) {
  return name.trim().toLowerCase().replace(/[- ]/g, '');
}

form.onsubmit = event => {
  event.preventDefault();
  if (form.hidden || !field.value.trim()) return;
  if (normalize(field.value) === normalize(card.name)) {
    finish(true);
  } else {
    result.textContent = 'Leider falsch. Versuche es noch einmal!';
    if (hints.length) showHint();
    field.select();
  }
};

hint.onclick = showHint;
document.querySelector('#skip').onclick = () => finish(false);
document.querySelector('#again').onclick = startRound;
startRound();

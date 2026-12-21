var allCards;

async function init() {
  allCards = await loadCards();
  var newBtn = document.getElementById("new");
  setActive(newBtn);
}

async function loadCards() {
  const res = await fetch("https://api.tcgdex.net/v2/de/sets/sv03.5");
  const set = await res.json();
  var rawCards = set.cards.slice(0, 30);
  const toAddForDouble = set.cards.slice(10, 20);
  rawCards.push(...toAddForDouble);
  for (let i = 0; i < 10; i++) {
    rawCards[i].isNew = true;
  }
  return rawCards;
}

function createCard(card) {
  const el = document.createElement("div");
  el.className = "card";

  const img = document.createElement("img");
  img.src = `${card.image}/low.webp`;
  img.alt = card.name;

  el.append(img);
  document.querySelector(".card-area").append(el);
}

function showAllCards() {
  allCards.forEach((crd) => {
    createCard(crd);
  });
}

function showNewCards() {
  allCards.forEach((crd) => {
    if (crd.isNew) {
      createCard(crd);
    }
  });
}
function showDoubleCards() {
  allCards.forEach((crd, i) => {
    const count = allCards.filter((c) => c.id === crd.id).length;
    const isFirst = allCards.findIndex((c) => c.id === crd.id) === i;
    if (count > 1 && isFirst) {
      createCard(crd);
    }
  });
}

function clearCardArea() {
  let cardArea = document.querySelector(".card-area");
  cardArea.replaceChildren();
}
/** @param {HTMLElement} el */
function setActive(el) {
  //gets NodeList instead of HtmlCollection (getelementsbyclass)
  var oldEl = document.querySelectorAll(".selected");
  oldEl.forEach((currentEl) => {
    currentEl.classList.remove("selected");
  });
  el.classList.add("selected");
  clearCardArea();

  if (el.id == "new") showNewCards();
  else if (el.id == "all") showAllCards();
  else if (el.id == "double") showDoubleCards();
}

init();

let booster = Number(localStorage.getItem("booster") ?? 0);

const display = document.getElementById("booster-not");

const noBoosterMessage = document.getElementById("no-booster");

function updateDisplay() {
  if (display) {
    display.textContent = booster;
    // display.hidden = booster === 0;
  }
  if (noBoosterMessage) {
    noBoosterMessage.hidden = booster > 0;
  }
}

function addBooster() {
  booster = booster + 1;
  localStorage.setItem("booster", booster);
  updateDisplay();
}

function removeBooster() {
  if (booster > 0) {
    booster = booster - 1;
    localStorage.setItem("booster", booster);
    updateDisplay();
  }
}

window.addEventListener("pageshow", () => {
  booster = Number(localStorage.getItem("booster") ?? 0);
  updateDisplay();
});

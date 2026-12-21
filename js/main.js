/** @param {HTMLElement} el */
function setActive(el) {
  //gets NodeList instead of HtmlCollection (getelementsbyclass)
  var oldEl = document.querySelectorAll(".selected");
  oldEl.forEach((currentEl) => {
    currentEl.classList.remove("selected");
  });
  el.classList.add("selected");
}

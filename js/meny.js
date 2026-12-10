// Hamburgermeny på mobil (under 820 px, se BYGGEPLAN.md «Toppmeny»).
// Lastes i <head>, slik at klassen "js" settes på <html> før siden tegnes.
// Da skjuler stilarket menyen fra start, og den blinker ikke fram.
// Uten skript vises menyen fullt ut som før, og knappen er skjult.
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    var knapp = document.querySelector(".meny-knapp");
    var header = document.querySelector("header");
    if (!knapp || !header) {
      return;
    }
    var tekst = knapp.querySelector(".meny-tekst");

    function settApen(apen) {
      knapp.setAttribute("aria-expanded", apen ? "true" : "false");
      // Synlig tekst = navnet skjermleseren leser opp (WCAG 2.5.3).
      tekst.textContent = apen ? "Lukk" : "Meny";
      header.classList.toggle("meny-apen", apen);
    }

    knapp.addEventListener("click", function () {
      settApen(knapp.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && knapp.getAttribute("aria-expanded") === "true") {
        settApen(false);
        knapp.focus();
      }
    });
  });
})();

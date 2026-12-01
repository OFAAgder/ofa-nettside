// Bildegalleri "Fra hverdagen vår" (om-ofa.html), med lenker fra andre sider.
// Bygger rutenettet fra window.GALLERI_DATA (se images/galleri/galleri-data.js)
// og håndterer en enkel, tilgjengelig lightbox-visning. Ingen eksterne biblioteker.
//
// Dette scriptet lastes på flere sider:
// - om-ofa.html: har selve rutenettet (#galleri-liste) og lightboxen.
// - fagene-vare.html, for-laerlinger.html: har kun lenker til galleriet
//   (klassen .galleri-lenke), som skal skjules når galleriet er tomt.
(function () {
  "use strict";

  var BASE_PATH = "images/galleri/";
  var DATA = window.GALLERI_DATA || [];
  var harBilder = DATA.length > 0;

  // Vis/skjul lenker til galleriet på alle sider (inkl. snarveiknappen på om-ofa.html).
  document.querySelectorAll(".galleri-lenke").forEach(function (el) {
    el.hidden = !harBilder;
  });

  var seksjon = document.getElementById("fra-hverdagen-var");
  var container = document.getElementById("galleri-liste");

  var lightbox = document.getElementById("galleri-lightbox");
  var lightboxBilde = document.getElementById("galleri-lightbox-bilde");
  var lightboxTekst = document.getElementById("galleri-lightbox-tekst");
  var lukkKnapp = lightbox ? lightbox.querySelector(".galleri-lightbox-lukk") : null;
  var sisteFokus = null;

  function apneLightbox(bilde, triggerKnapp) {
    if (!lightbox) return;

    sisteFokus = triggerKnapp;

    lightboxBilde.src = BASE_PATH + bilde.mappe + "/" + bilde.id + "-full.webp";
    lightboxBilde.alt = bilde.alt || "";

    var tekstDeler = [];
    if (bilde.bildetekst) tekstDeler.push(bilde.bildetekst);
    if (bilde.fotograf) tekstDeler.push("Foto: " + bilde.fotograf);

    if (tekstDeler.length > 0) {
      lightboxTekst.textContent = tekstDeler.join(" – ");
      lightboxTekst.hidden = false;
    } else {
      lightboxTekst.textContent = "";
      lightboxTekst.hidden = true;
    }

    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    settInert(true);

    if (lukkKnapp) lukkKnapp.focus();

    document.addEventListener("keydown", paTastetrykk);
  }

  function lukkLightbox() {
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    lightboxBilde.src = "";
    document.body.classList.remove("no-scroll");
    settInert(false);

    document.removeEventListener("keydown", paTastetrykk);

    if (sisteFokus) {
      sisteFokus.focus();
      sisteFokus = null;
    }
  }

  function paTastetrykk(e) {
    if (e.key === "Escape") {
      lukkLightbox();
    }
  }

  function settInert(skalVareInert) {
    ["header", "main", "footer"].forEach(function (tagNavn) {
      var el = document.querySelector(tagNavn);
      if (!el) return;
      if (skalVareInert) {
        el.setAttribute("inert", "");
      } else {
        el.removeAttribute("inert");
      }
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-galleri-lukk")) {
        lukkLightbox();
      }
    });
  }

  if (lukkKnapp) {
    lukkKnapp.addEventListener("click", lukkLightbox);
  }

  if (harBilder && container && seksjon) {
    seksjon.hidden = false;
    container.hidden = false;

    DATA.forEach(function (bilde) {
      var figur = document.createElement("figure");
      figur.className = "galleri-item";

      var knapp = document.createElement("button");
      knapp.type = "button";
      knapp.className = "galleri-miniatyr";

      var img = document.createElement("img");
      img.src = BASE_PATH + bilde.mappe + "/" + bilde.id + "-miniatyr.webp";
      img.alt = bilde.alt || "";
      img.loading = "lazy";
      knapp.appendChild(img);

      knapp.addEventListener("click", function () {
        apneLightbox(bilde, knapp);
      });

      figur.appendChild(knapp);

      if (bilde.bildetekst) {
        var figcap = document.createElement("figcaption");
        figcap.className = "photo-credit";
        figcap.textContent = bilde.bildetekst;
        figur.appendChild(figcap);
      }

      container.appendChild(figur);
    });
  }
})();

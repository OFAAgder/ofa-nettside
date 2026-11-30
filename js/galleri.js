// Bildegalleri "Lærlingenes hverdag" på fagene-vare.html.
// Bygger rutenettet fra window.GALLERI_DATA (se images/galleri/galleri-data.js)
// og håndterer en enkel, tilgjengelig lightbox-visning. Ingen eksterne biblioteker.
(function () {
  "use strict";

  var BASE_PATH = "images/galleri/";
  var DATA = window.GALLERI_DATA || { frisor: [], blomster: [] };

  var KATEGORIER = [
    { nokkel: "frisor", mappe: "frisor", containerId: "galleri-frisor", overskriftId: "galleri-frisor-heading" },
    { nokkel: "blomster", mappe: "blomster", containerId: "galleri-blomster", overskriftId: "galleri-blomster-heading" }
  ];

  var lightbox = document.getElementById("galleri-lightbox");
  var lightboxBilde = document.getElementById("galleri-lightbox-bilde");
  var lightboxTekst = document.getElementById("galleri-lightbox-tekst");
  var lukkKnapp = lightbox ? lightbox.querySelector(".galleri-lightbox-lukk") : null;
  var sisteFokus = null;

  function apneLightbox(mappe, bilde, triggerKnapp) {
    if (!lightbox) return;

    sisteFokus = triggerKnapp;

    lightboxBilde.src = BASE_PATH + mappe + "/" + bilde.id + "-full.webp";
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

  var harNoenBilder = false;

  KATEGORIER.forEach(function (kat) {
    var bilder = DATA[kat.nokkel] || [];
    if (bilder.length === 0) return;

    var container = document.getElementById(kat.containerId);
    var overskrift = document.getElementById(kat.overskriftId);
    if (!container || !overskrift) return;

    harNoenBilder = true;
    overskrift.hidden = false;
    container.hidden = false;

    bilder.forEach(function (bilde) {
      var figur = document.createElement("figure");
      figur.className = "galleri-item";

      var knapp = document.createElement("button");
      knapp.type = "button";
      knapp.className = "galleri-miniatyr";

      var img = document.createElement("img");
      img.src = BASE_PATH + kat.mappe + "/" + bilde.id + "-miniatyr.webp";
      img.alt = bilde.alt || "";
      img.loading = "lazy";
      knapp.appendChild(img);

      knapp.addEventListener("click", function () {
        apneLightbox(kat.mappe, bilde, knapp);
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
  });

  if (harNoenBilder) {
    var seksjon = document.getElementById("laerlingenes-hverdag");
    var snarvei = document.getElementById("galleri-snarvei");
    if (seksjon) seksjon.hidden = false;
    if (snarvei) snarvei.hidden = false;
  }
})();

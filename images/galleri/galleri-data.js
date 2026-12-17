// Datafil for bildegalleriet "Fra hverdagen vår" (om-ofa.html), med lenker
// fra fagene-vare.html og for-laerlinger.html.
//
// Legg til ett objekt per bilde i listen. "id" må stemme med filnavnene til
// de to ferdige bildefilene: <id>-miniatyr.webp (kvadratisk) og
// <id>-full.webp (ubeskåret, maks 1200 px på lengste side). Begge lages av
// Claude ut fra et originalbilde du gir – se CLAUDE.md for fremgangsmåten
// og kravet om samtykke fra alle som er avbildet.
//
// Felt:
//   id          - filnavn-stammen (uten "-miniatyr"/"-full" og filtype)
//   mappe       - hvilken undermappe bildet ligger i: "frisor" eller "blomster"
//                 (images/galleri/<mappe>/) – rent organisatorisk, påvirker
//                 ikke hvor bildet vises i galleriet (kun én liste nå)
//   alt         - påkrevd alt-tekst, kort beskrivelse av hva bildet viser
//   bildetekst  - valgfri bildetekst som vises under miniatyren og i visningen
//                 (kan gjerne nevne hvilket fag det gjelder)
//   fotograf    - valgfritt fotografnavn, vises i visningen ("Foto: ...")
//   forside     - valgfritt, sant/usant. Reservert for en fremtidig bildestripe
//                 på forsiden (ikke bygget ennå) – sett til true for bilder
//                 som skal kunne vises der.
//
// For å fjerne et bilde: slett linjen under og de to bildefilene.
window.GALLERI_DATA = [
  { id: "frisor-styling-kunde", mappe: "frisor", alt: "Lærling styler hår til kunde", bildetekst: "Lærling i sving hos Anne Margrethes Frisørsalong AS", fotograf: "Live Guttu" },
  { id: "blomster-bukett", mappe: "blomster", alt: "Rund bukett i sterke farger holdt frem", bildetekst: "Vakre farger og buketter er hverdagen for blomsterdekoratørene", fotograf: "OFA" },
  { id: "frisor-dukkehode-helform", mappe: "frisor", alt: "Dukkehode mot vegg", bildetekst: "Helform-frisyre på dukkehode", fotograf: "OFA" },
  { id: "frisor-ninas-kunde", mappe: "frisor", alt: "Smilende lærling med kunde i stolen", bildetekst: "God stemning hos Ninas Frisørsalong i Åseral", fotograf: "Nina Skeibrok Petersen" },
  { id: "blomster-harpynt", mappe: "blomster", alt: "Hårpynt av blomster på arbeidsbord", bildetekst: "Hårpynt i blomsterfaget", fotograf: "OFA" },
  { id: "frisor-barbering", mappe: "frisor", alt: "Lærling barberer kunde med kniv", bildetekst: "Lærling hos Barbereren AS jobber med skjegg", fotograf: "OFA" },
  { id: "frisor-krolltang", mappe: "frisor", alt: "Nærbilde av krølltang og langt hår", bildetekst: "Styling hos Anne Margrethes Frisørsalong AS", fotograf: "Live Guttu" },
  { id: "blomster-dekorasjon", mappe: "blomster", alt: "Blomsterdekorasjon i rosa og lilla på arbeidsbord", bildetekst: "Arbeidsprosessen dokumenteres", fotograf: "OFA" },
  { id: "frisor-permanent", mappe: "frisor", alt: "Kunde ved vasken med permanentruller", bildetekst: "Permanent / strukturomforming er en del av læreplanen i frisør", fotograf: "OFA" }
];

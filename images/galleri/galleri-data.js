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
window.GALLERI_DATA = [];

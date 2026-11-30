// Datafil for bildegalleriet "Lærlingenes hverdag" på fagene-vare.html.
//
// Legg til ett objekt per bilde, i riktig kategori (frisor/blomster).
// "id" må stemme med filnavnene til de to ferdige bildefilene i samme
// mappe: <id>-miniatyr.webp (kvadratisk) og <id>-full.webp (ubeskåret,
// maks 1200 px på lengste side). Begge lages av Claude ut fra et
// originalbilde du gir – se CLAUDE.md for fremgangsmåten og kravet om
// samtykke fra alle som er avbildet.
//
// Felt:
//   id          - filnavn-stammen (uten "-miniatyr"/"-full" og filtype)
//   alt         - påkrevd alt-tekst, kort beskrivelse av hva bildet viser
//   bildetekst  - valgfri bildetekst som vises under miniatyren og i visningen
//   fotograf    - valgfritt fotografnavn, vises i visningen ("Foto: ...")
//
// For å fjerne et bilde: slett linjen under og de to bildefilene.
window.GALLERI_DATA = {
  frisor: [],
  blomster: []
};

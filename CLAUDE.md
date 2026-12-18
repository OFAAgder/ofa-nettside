# OFA-nettside – prosjektregler

- Lageret er offentlig. Aldri commit originalbilder, personlige e-postadresser, private telefonnumre, interne notater eller andre personopplysninger som ikke skal vises på nettsiden. Spør hvis du er i tvil.
- Interne dokumenter skal være `.md`-filer. De holdes utenfor den publiserte nettsiden med `_config.yml` (se BYGGEPLAN.md «Interne dokumenter publiseres ikke»), men kan fortsatt leses av alle på github.com.
- Svar alltid på norsk bokmål, også i korte kommentarer.

## Arbeidsregler

- BYGGEPLAN.md er fasit for struktur. Endringer i rekkefølge eller innhold gjøres der først, deretter i koden.
- Alle sider bygges av de faste seksjonstypene i BYGGEPLAN.md. Ikke lag nye varianter uten å spørre.
- Før større endringer: legg fram en plan og vent på godkjenning.
- Etter hver godkjent endring: lag en git-commit med kort beskrivelse på norsk.
- Ikke kjør `git push` før bruker har gitt eksplisitt godkjenning for akkurat den endringen – en tidligere godkjenning gjelder ikke automatisk for nye endringer. Begge (Anne Lene og Tonje) kan godkjenne push for sine egne endringer, etter å ha sjekket mobil og PC. Unntak: nye sider, strukturendringer og alt som gjelder personvern skal i tillegg være godkjent av den andre personen – spør eksplisitt om dette er avklart før du pusher.
- Sjekk alltid mobilvisning først.
- Personvern: ingen tredjepartsinnhold eller ekstern sporing. Ingen CDN-er, eksterne fonter, eksterne skript, skjemaer eller innebygd innhold fra tredjeparter (f.eks. Instagram, YouTube, kart). Lenk til slike tjenester i stedet. Kontakt skjer via mailto.
- Sosiale medier: kun lenker, aldri innebygd innhold. Ikoner lagres lokalt.
- Plassholdertekst skrives alltid [Plassholder: ...].
- Alt faktainnhold som ikke er bekreftet (telefon, org.nr., priser, frister, prosesser) markeres med <!-- SJEKK -->.
- Bilder lagres som WebP. Unntak: favicon-ene og `apple-touch-icon.png` skal være PNG, og delingsbilder for forhåndsvisning (`images/deling/`) skal være JPG, uten metadata og under 300 kB.
- Nye sider skal ha beskrivelse (`<meta name="description">`) og felt for forhåndsvisning ved deling (`og:`-feltene), se «Forhåndsvisning ved deling» i BYGGEPLAN.md.
- Et nytt delingsbilde skal alltid få nytt filnavn (f.eks. `deling-2027.jpg`), fordi Facebook lagrer bilder etter adressen.

## Språk og begreper

- Skriv alltid «verdiskaping», aldri «verdiskapning».
- «Verdiskaping» brukes alltid sammen med «opplæring» (f.eks. «opplæring og verdiskaping»), slik at det ikke kan leses som at lærlingen er billig arbeidskraft.

## Design

- Brødtekst (avsnitt og lister) har maks bredde ca. 70 tegn. Bilder, bildetekster, knapperader, bokser og tidslinjer kan gå over hele innholdsbredden.
- Avstand: Elementer som hører sammen, står tett. Mellom ulike deler er det tydelig mer luft. Bruk alltid avstandsverdiene i stilarket, ikke egne verdier.
- Sideoppbygning: hovedoverskrift, innledning, snarveiknapper (hvis siden har dem), og deretter innholdet.
- Bildetekster (både fotokreditering og beskrivende bildetekster) bruker samme stil, `.photo-credit` i stilarket, slik at alle bildetekster på nettstedet ser like ut.
- Knappestiler: fylte terrakottaknapper (`.btn`) brukes til snarveier internt på siden (f.eks. hopp til en seksjon). Kantknapper (`.btn-ghost`) brukes til lenker som går ut av nettstedet, for eksempel kart.
- Unntak på mobil (under 700 px): snarveiknappene øverst på siden (`.snarveier`) vises som lyse grå knapper med mørk tekst og tydelig kant (minst 3:1 mot bakgrunnen), to i bredden. Knappeteksten skal være kort (maks ca. 20 tegn), og kan være en kortere versjon av seksjonsoverskriften. Seksjonsoverskriftene endres ikke.
- Boksgrupper (`.card-grid`) har maks 3 kolonner på stor skjerm.
- Unntak fra knappestilene: lenkene til sosiale medier i bunnteksten (Facebook, Instagram) er vanlige tekstlenker i Kontakt-spalten, i samme stil som de andre lenkene der – ingen knapperamme eller ikoner.

## Tilgjengelighet (WCAG 2.1, nivå AA)

Nettsiden skal følge WCAG 2.1 nivå AA. Dette gjelder alt arbeid fremover, ikke bare det som er fikset per 2026-11-18:

- Behold alltid logisk overskriftshierarki (ingen hopp fra `<h1>` til `<h3>` uten `<h2>` imellom).
- Nye sider skal ha en skip-link (`<a href="#main-content" class="skip-link">Hopp til hovedinnhold</a>`) rett etter `<body>`, og `<main>` skal ha `id="main-content"`.
- Tabeller skal bruke `<th scope="col">` for kolonneoverskrifter og `<th scope="row">` der første kolonne fungerer som radoverskrift.
- Scrollbare elementer (f.eks. `.table-wrap` ved brede tabeller) skal ha `tabindex="0"` og en beskrivende `aria-label`/`role="region"` slik at tastaturbrukere kan nå og forstå dem.
- Alle bilder skal ha beskrivende `alt`-tekst; rent dekorative bilder (ikoner med tekst ved siden av) skal ha `alt=""`.
- Tekst skal ha kontrast på minst 4,5:1 mot bakgrunnen (3:1 for stor tekst). Sjekk ved alle fargeendringer.
- Ikke fjern standard fokusmarkering (`outline`) uten å erstatte med en tydelig alternativ fokusstil.
- Lenker skal skilles fra vanlig tekst med mer enn bare farge (f.eks. understreking), og aktiv side i menyen skal markeres med mer enn bare farge (f.eks. også fet skrift).
- Dekorative tegn som piler (→) skal alltid ligge i `<span aria-hidden="true">`, slik at skjermlesere ikke leser dem opp.
- Lenketekster skal være unike og beskrivende for skjermlesere (WCAG 2.4.4). Korte synlige tekster som «Les mer» får en skjult forklaring rett etter, f.eks. `Les mer<span class="visually-hidden"> om fagene våre</span>`. Den synlige teksten skal stå først, slik at skjermleserens navn begynner med det som vises (WCAG 2.5.3).
- Lenker som åpnes i ny fane (`target="_blank"`) skal ha en skjult tekst for skjermlesere som sier det, f.eks. `<span class="visually-hidden"> (åpnes i ny fane)</span>` rett før `</a>`.
- Hvit tekst skal alltid stå på `--accent-dark`, aldri på `--accent` (gir 5,1:1 mot 3,6:1 – `--accent` alene er for lys til hvit tekst). Samme regel som i profilgrunnlaget.

## Bildegalleri (om-ofa.html, «Fra hverdagen vår»)

- **Samtykke (spør hver gang):** Før et bilde legges inn i galleriet, skal Claude bekrefte at alle personer på bildet (lærlinger og kunder) har gitt skriftlig samtykke. Spør bruker om dette hver gang et nytt bilde sendes inn – ikke anta at samtykke er avklart fra tidligere bilder.
- **Slik legger bruker til et bilde:**
  1. Send/last opp det uprosesserte originalbildet til Claude, og si hvilken mappe det skal ligge i (`frisor` eller `blomster` – kun organisatorisk, galleriet viser alle bilder samlet i én liste).
  2. Oppgi en kort alt-tekst (påkrevd – Claude finner aldri på en selv og spør hvis den mangler), og eventuelt en kort bildetekst (kan gjerne nevne hvilket fag bildet gjelder) og/eller fotografnavn.
  3. Bekreft skriftlig samtykke fra alle som er avbildet (se over).
  4. Claude beskjærer bildet kvadratisk (uten å kutte motivet), konverterer til WebP, lager en miniatyr og en større versjon (maks 1200 px), fjerner EXIF/GPS-metadata, og legger til én oppføring i `images/galleri/galleri-data.js`.
- **Slik fjerner bruker et bilde:** si fra til Claude hvilket bilde som skal fjernes (eller slett bildefilene og den tilhørende oppføringen i `images/galleri/galleri-data.js` selv).
- Er galleriet helt tomt, vises verken galleriseksjonen på om-ofa.html eller noen av lenkene til det (på fagene-vare.html, for-laerlinger.html og snarveiknappen på om-ofa.html) – det skjer automatisk ut fra datafilen.
- Originalbilder og samtykker ligger i OneDrive-mappen, se SAMARBEIDSRUTINE.md. Kopier bildet inn i `rabilder/galleri/frisor/` eller `rabilder/galleri/blomster/` lokalt før du ber Claude legge det inn (andre bilder enn galleribilder legges rett i `rabilder/`). Originaler skal aldri ligge i `images/`.

**Status og gjenstående arbeid:** se Gjenstår i BYGGEPLAN.md.

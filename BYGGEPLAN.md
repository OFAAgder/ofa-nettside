# BYGGEPLAN.md

Dette er byggeplanen for struktur på OFA-nettsiden. Den er fasiten: endringer i sidestruktur, rekkefølge eller seksjonstyper gjøres her først, deretter i koden.

## Sider (fasit for struktur)

### 1. index.html
Ny oppbygging besluttet 2026-12-10 (se LANSERING.md, «Innspill underveis»):
1. Hero – Sidetopp – forside (type 1), med dempet bakgrunnsbilde i full skjermbredde. Bildeteksten «Frisyre: Hanna Marie Sævold - Foto: OFA» (`.photo-credit`) står rett under bildeområdet, på vanlig bakgrunn.
2. "Våre tjenester" – Lenkekort (type 5) i rekkefølgen For lærlinger, For bedrifter, Fagene våre, med 2–3 setninger hver.
3. "Lurer du på noe?" – Kontaktboks (type 9), fylt variant (`.kontaktboks--fylt`, se type 9), med telefonnummer og tekstlenken «Ta kontakt →» til kontakt.html. Erstatter den tidligere CTA-knappen «Ta kontakt» (`.hero-cta`). Fra 2026-12-11 har boksen også lenkene «Vanlige spørsmål for lærlinger →» og «Vanlige spørsmål for bedrifter →» (til `#vanlige-sporsmal` på for-laerlinger.html og for-laerebedrifter.html), rett under innledningssetningen.

### 2. om-ofa.html
1. Sidetopp – underside (type 2), bygget som en egen grid-komponent (`.om-topp-grid`) for innledning og knapper:
   - H1 "Om OFA"
   - Innledning (to avsnitt, maks 70 tegn bredde), full bredde.
   - **Sitat (type 14, 2026-12-14):** sitatet fra Eva Moi, styreleder i OFA, står i en `.sitat-gruppe` i `.om-topp-grid`. På mobil (under 820 px) ligger det etter snarveiknappene, slik at sideoppbygningen (overskrift, innledning, snarveier, innhold) holdes. Fra 820 px står innledningen og knappene til venstre (3/5 av bredden) og sitatet til høyre (2/5), slik at den tomme høyre halvdelen er tatt i bruk.
   - Snarveier (type 7, 6 knapper: Hvem møter du?, Hva gjør vi?, Vår historie, Fra hverdagen vår, Vi samarbeider med, Her finner du oss) – ligger under innledningen, egen rad, full bredde. «Fra hverdagen vår»-knappen er skjult med `hidden` til bildegalleriet har minst ett bilde, se punkt 4b under.
   - Setningen "Vi holder til i Kartheia 5..." er fjernet fra innledningen – informasjonen ligger nå som ingress til kartknappen i "Her finner du oss" nederst på siden i stedet.
   - **Skiltbildet (`images/skilt-kartheia-web.jpg`) er fjernet fra sidetoppen (2026-11-23)**, og filen er slettet fra lageret 2026-12-14 (originalen ligger i `rabilder/`), etter brukers vurdering av at bildet ikke fungerte godt nok. Sidetoppen hadde tidligere et topartsoppsett (innledning + skiltbilde side om side fra 700px), som nå er forenklet til én kolonne siden skiltbildet er borte. Bildefilene (`images/skilt-kartheia-web.jpg` og originalen `images/Skilt kartheia.jpg`) er ikke slettet, kun tatt ut av siden, i tilfelle de får en annen bruk senere.
   - **Bildet av lokalene (`images/ofa-lokaler-web.webp`) og «Vis i kart»-knappen lå tidligere i sidetoppen, flyttet til egen "Her finner du oss"-seksjon nederst på siden (2026-11-23)** – se punkt 7 under.
2. "Hvem møter du?" – bilde av Anne Lene og Tonje (flyttet fra sidetoppen) + to profiltekster (Tonje, Anne Lene – samme overskriftsnivå og stil, `<h3>` uten egen klasse på begge) + lenke til kontaktsiden, i et topartsoppsett (`.bilde-tekst-grid`, ny klasse): bilde til venstre og tekst til høyre fra nettbrettbredde (≥700px), loddrett midtstilt (`align-items: center`) med `column-gap: 2rem`, stablet på mobil (uendret der: full bredde, `gap: 1.5rem`)
3. "Hva gjør vi?" – Tekstkort (type 4), fremhevet med grå bakgrunn (`.fremhevet-bakgrunn`/`.fremhevet-innhold`, 2026-11-23) – samme fremhevingsmønster som "Dette får dere som medlem" (for-laerebedrifter.html) og "Dette får du som lærling hos oss" (for-laerlinger.html), se ny regel under "Fremhevet bakgrunn" lenger ned
4. "Vår historie" – Tekstseksjon (type 10), enkel liste med årstall i fet skrift (samme listestil som "Andre veier til fag- og svennebrev" på for-laerlinger.html og for-laerebedrifter.html)
4b. "Fra hverdagen vår" (ny, 2026-12-01, flyttet hit fra fagene-vare.html) – Bildegalleri med lightbox (ny seksjonstype, se under), i fag-seksjon-ramme. Ligger mellom "Vår historie" og "Styret".
5. "Styret" – Tekstseksjon (type 10), lenke til styreoversikt i Brønnøysundregisteret (ingen navn/personopplysninger skrevet på siden selv – kun utgående lenke til offentlig register, samme mønster som lenkene i "Vi samarbeider med")
6. "Vi samarbeider med" – Tekstseksjon (type 10)
7. "Her finner du oss" (ny, 2026-11-23) – Tekstseksjon (type 10), speilet av knapp i snarveiene på toppen. Rekkefølge: H2 → bilde av lokalene (`images/ofa-lokaler-web.webp`, `.lokaler-foto`, full bredde, uten bildetekst/figcaption) → vanlig avsnitt med tekst om lokalene (tidligere bildetekst, nå en liten ingress foran kartknappen i stedet) → «Vis i kart»-knapp (`.btn-ghost`, samme Google Maps-søkelenke som før, `target="_blank"`, ingen innebygd kart). Siste seksjon på siden.

### 3. fagene-vare.html
1. H1 + intro («Vi har lærlinger i disse fagene:») + Snarveier (type 7, 3 knapper: Frisørfaget, Blomsterdekoratørfaget, Salgsfaget) – Sidetopp – underside (type 2)
2. Frisørfaget – Tekstseksjon (type 10) + bilde (4:5, `<figure>`/`.photo-credit`), i topartsoppsett (`.fagbilde-grid`, ny klasse: tekst venstre, bilde høyre fra 700px, toppjustert, bilde under teksten på mobil), i fag-seksjon-ramme (type 3)
3. Blomsterdekoratørfaget – samme oppsett (`.fagbilde-grid`) + bilde, i fag-seksjon-ramme
4. Salgsfaget – fagbrev nr. 2 – samme oppsett (`.fagbilde-grid`) + plassholderbilde, i fag-seksjon-ramme
5. "Veien til fag- og svennebrev" – samme Stegmodell (type 11) som for-laerlinger.html, med samme overskrift, tekst og fotnote (duplisert, ikke delt kildekode – se merknad under type 11), i fag-seksjon-ramme. **Flyttet 2026-12-14** fra plassen mellom blomsterdekoratørfaget og salgsfaget til etter salgsfaget, slik at de tre fagene står samlet og veien til fagbrev kommer rett før de avsluttende lenkene. Under overskriften står undertittelen «Slik er løpet for frisør og blomsterdekoratør» (`.stegmodell-undertittel`, samme stil som undertittelen i spørsmål og svar), slik at det er tydelig at modellen ikke gjelder salgsfaget. Overskriften er `<h2>` her (egen del av siden), men `<h3>` på for-laerlinger.html, der den hører inn under «Bli lærling».
6. Avsluttende lenker (til lærling-siden/kontakt) – Tekstseksjon (type 10). **Fra 2026-12-01:** en ren tekstlenke «Se bilder fra hverdagen vår» til `om-ofa.html#fra-hverdagen-var` er lagt til i samme seksjon, rett etter «Er disse fagene noe for deg?»-avsnittet. Skjult (`hidden`, klassen `galleri-lenke`) til galleriet har minst ett bilde. (Bildegalleriet selv flyttet til om-ofa.html 2026-12-01, se der.)

### 4. for-laerebedrifter.html
**Sidenavn endret 2026-11-27:** vises nå som «For bedrifter» i meny, bunntekst, `<title>` og `<h1>` på alle 8 sider (var «For lærebedrifter»). Filnavnet `for-laerebedrifter.html` er bevisst uendret. Alle lenketekster som viser til siden er oppdatert tilsvarende (bl.a. kryss-lenken på for-laerlinger.html).
1. H1 "For bedrifter" + intro (to avsnitt fra 2026-12-17: først lærlingen som investering, med «opplæring og verdiskaping», deretter et eget kort avsnitt om at OFA hjelper hele veien) + Snarveier (type 7, 5 knapper: Bli lærebedrift, Medlemsfordeler, Lærlingtilskudd, Andre veier til fagbrev, Vanlige spørsmål – kortere knappetekster fra 2026-12-14, se type 7) – Sidetopp – underside (type 2)
2. "Bli lærebedrift" – Tidslinje (type 8, 6 steg: Kontakt OFA, Søk godkjenning, Innføringskurs for faglig leder, Opplæringsplan, Finn lærling, Lærekontrakt), i fag-seksjon-ramme
3. "Dette får dere som medlem" – Tekstkort (type 4, 6 bokser i to rader på PC: Trygghet og kvalitet i opplæringen, Faglig støtte og vurdering, Kurs og fagdag for faglige ledere og instruktører / Modulprøver – frisørfaget, Modulprosjekter – blomsterdekoratørfaget, Teoridager og kurs for lærlingene. «Trygghet» og «Kvalitet i opplæringen» ble slått sammen 2026-12-14, og boksen om modulprosjekter i blomsterdekoratørfaget kom til samtidig. «Modulprøver med ekstern sensor – frisørfaget» fikk overskriften «Modulprøver – frisørfaget» samme dag, fordi sensor fra OFA er valgfritt), fremhevet med grå bakgrunn (`.fremhevet-bakgrunn`/`.fremhevet-innhold`), i fag-seksjon-ramme
4. "Lærlingtilskudd og andel til bedrift" – Tekstseksjon (type 10) – **ikke** i fag-seksjon-ramme (ingen `.fag-section`-klasse på denne seksjonen)
5. "Andre veier til fag- og svennebrev" – Tekstseksjon (type 10, liste med tre punkter), i fag-seksjon-ramme. Het «Opplæringsløp for voksne» til 2026-12-14, endret for å bruke samme navn som på for-laerlinger.html. `id="opplaeringslop-voksne"` er beholdt, slik at gamle lenker virker
6. "Lurer dere på noe?" – Spørsmål og svar (type 13), `id="vanlige-sporsmal"`, med undertittelen «Vanlige spørsmål og svar». Snarveiknappen «Vanlige spørsmål» ligger sist i knapperaden øverst. 9 spørsmål (innhold fra Anne Lene og Tonje, lagt inn og synlig fra 2026-12-11; spørsmålet «Hvem kan vi snakke med dersom det oppstår utfordringer?» kom til sist 2026-12-14). Henvisningene til «Lærlingtilskudd og andel til bedrift» i svarene lenker til `#hva-koster-det`.
7. "Kontakt oss" (`id="kontakt-oss"`) – Kontaktboks (type 9), egen avsluttende seksjon uten fag-seksjon-ramme. Det finnes ingen kryss-lenke til for-laerlinger.html på denne siden (motsatt vei – for-laerlinger.html har en kryss-lenke hit, se punkt 6 der).

### 5. for-laerlinger.html
**Sidenavn endret 2026-12-11:** vises nå som «For lærlinger» i meny, bunntekst, `<title>`, `<h1>` og kortet på forsiden på alle 8 sider (var «For lærling»), slik at det passer med «For bedrifter». Filnavnet `for-laerlinger.html` er bevisst uendret. Andre lenker til siden har egne beskrivende tekster og er ikke endret.
1. H1 + intro – Sidetopp – underside (type 2) + Snarveier (type 7, 4 knapper: Jeg vil bli lærling, Andre veier til fagbrev, Dette får du, Vanlige spørsmål – rekkefølgen følger seksjonene; kortere knappetekst fra 2026-12-14, se type 7)
2. "Bli lærling" – "Veien til fag- og svennebrev" (Stegmodell, type 11: 2+2-modellen) + 1+3-fotnote + Tekstseksjon ("Søk læreplass"), i fag-seksjon-ramme
3. "Andre veier til fag- og svennebrev" – Tekstseksjon (type 10), i fag-seksjon-ramme. **Flyttet opp, over "Dette får du som lærling hos oss" (2026-11-23)**, etter ønske fra bruker.
4. "Dette får du som lærling hos oss" – Tekstseksjon (intro) + Tekstkort (type 4, 6 bokser i to rader på PC: Vi følger deg opp, Noen å snakke med, Fagbrev.io / Teoridager, Modulprøver og modulprosjekter, Forberedelse til fag- og svenneprøven. Boksen «Modulprøver og modulprosjekter» kom til og rekkefølgen ble endret 2026-12-14; samme rekkefølge på mobil), fremhevet med grå bakgrunn (`.fremhevet-bakgrunn`/`.fremhevet-innhold`), i fag-seksjon-ramme
5. "Lurer du på noe?" – Spørsmål og svar (type 13), `id="vanlige-sporsmal"`, med undertittelen «Vanlige spørsmål og svar». Snarveiknappen «Vanlige spørsmål» ligger sist i knapperaden øverst. 11 spørsmål (innhold fra Anne Lene og Tonje, lagt inn og synlig fra 2026-12-11). «Kan jeg få stipend som lærling?» lagt til 2026-12-16, rett etter lønnsspørsmålet, med lenker til Lånekassen. «Hva forventer bedriften av meg?» lagt til 2026-12-17, rett etter «Må jeg jobbe med teori i læretiden?», og forklarer opplæring og verdiskaping i læretiden.
6. "Kontakt oss" (`id="kontakt-oss"`) – Tekstkort (type 4, kontaktpersoner) + Kontaktboks (type 9)
7. Avsluttende kryss-lenke (til for-laerebedrifter.html) – Tekstseksjon (type 10). **Fra 2026-12-01:** en ren tekstlenke «Se hvordan lærlinghverdagen ser ut» til `om-ofa.html#fra-hverdagen-var` ligger i samme seksjon, rett over kryss-lenken til for-laerebedrifter.html. Skjult (`hidden`, klassen `galleri-lenke`) til galleriet har minst ett bilde.

### 6. aktuelt.html (på egen branch `aktuelt`, ikke i main)
Ligger ikke i `main` – se "Aktuelt-siden" og "Lansering" for mekanikken. **Nytt oppsett (besluttet 2026-12-17)**, bygget på nytt fra dagens sider på branchen `aktuelt`:
1. H1 "Aktuelt" + intro – Sidetopp – underside (type 2)
2. Én Tekstseksjon (type 10) per sak, nyeste øverst. Rekkefølge i hver sak: H2 (overskriften på saken) → dato (`<p class="nyhet-dato">` med `<time datetime="ÅÅÅÅ-MM-DD">`, samme dempede stil som undertitlene på stegmodellen og i spørsmål og svar) → bilde (valgfritt, `.nyhet-bilde`, begrenset til tekstbredde ca. 70 tegn, også på PC) → bildetekst/fotograf (valgfritt, `.photo-credit`, like bred som bildet: `.nyhet-bilde + .photo-credit { max-width: 80ch; }`, som tilsvarer 70ch i brødteksten fordi bildeteksten har mindre skrift) → selve saken, ett eller flere avsnitt. Hele saken står på siden – ingen egen side per sak.
3. "Følg oss" – Tekstseksjon (type 10): vanlige tekstlenker til Facebook og Instagram (åpnes i ny fane), samme lenker som i bunnteksten. Erstatter den gamle Instagram-plassholderen.
- Tidligere oppsett ("Siste nytt" med to tekstkort, type 4) er erstattet fordi én sak i en boks så tom og liten ut.

### 7. kontakt.html
1. H1 "Kontakt" + intro – Sidetopp – underside (type 2)
2. "Kontaktpersoner" – Personkort (type 6), med kontaktområder som eget felt
3. "Sentralbord og e-post" – Kontaktboks (type 9) + Tekstseksjon (advarselstekst)
4. "Besøk oss" – Tekstseksjon (type 10): adresse + «Vis i kart»-knapp (`.btn-ghost`, samme stil og plassering som om-ofa.html, rett under adressen) til Google Maps-søk (åpnes i ny fane, ingen innebygd kart)

### 8. personvern.html
1. H1 + ingress – Sidetopp – underside (type 2)
2. Behandlingsansvarlig – Tekstseksjon (type 10)
3. E-post og telefon – Tekstseksjon (type 10)
4. Informasjonskapsler, statistikk og logger – Tekstseksjon (type 10)
5. Sosiale medier (gjennomført 2026-11-27) – Tekstseksjon (type 10), mellom "Informasjonskapsler, statistikk og logger" og "Dine rettigheter": lenker til Facebook/Instagram uten innebygd innhold/sporing, lenke til Metas personvernerklæring (`target="_blank"`, skjult "(åpnes i ny fane)"-tekst), og at OFA er felles behandlingsansvarlig med Meta for besøksstatistikk på sidene.
6. Dine rettigheter – Tekstseksjon (type 10)
7. Lærlinger og lærebedrifter – Tekstseksjon (type 10)
8. Sist oppdatert – Tekstseksjon (type 10)

### 9. 404.html (ny, gjennomført)
1. H1 "Siden finnes ikke" + forklarende tekst + to knapper (Til forsiden, Kontakt oss) – Sidetopp – underside (type 2) + Snarveier (type 7)

## Beslutninger lagt til grunn

1. To topptyper: forsidetopp (`.hero`) og en ny klasse for sidetopp på undersidene.
2. Tre korttyper med egne navn: tekstkort, lenkekort, personkort. Personkort viser alltid bilde, navn, rolle og telefon.
3. Kontaktsiden (kontakt.html) skal bruke `.kontaktboks` som de andre sidene.
4. Plassholdere skrives alltid `[Plassholder: ...]`. `<!-- SJEKK -->` brukes på alt faktainnhold, også telefon og org.nr.
5. Aktuelt-siden tas med i denne runden (se eget avsnitt).
6. Kontrasten på `.photo-credit` rettes nå til minst 4,5:1 – utsettes ikke lenger til fargepaletten er endelig valgt.

## Seksjonstyper (14 stk, hver skal kun finnes i én versjon)

### 1. Sidetopp – forside (`.hero`)
- Brukes: index.html.
- Endring: ingen. Blir stående som egen variant kun for forsiden.
- **Bakgrunnsbilde (2026-12-10):** `.hero` har et dempet bakgrunnsbilde (`images/forside-topp.webp`) i full skjermbredde, lagt inn med CSS (`.hero::before`). Bildet er gjort uskarpt og blandet 60 % med `--bg`, og glir over i `--bg` nederst. Teksten over bildet har kontrast på minst 5,2:1. Bildet er dekorativt for skjermlesere (CSS-bakgrunn, ingen alt-tekst); kreditering skjer i en synlig bildetekst rett under bildeområdet. Originalen og skriptene som lager bildet ligger lokalt i `rabilder/forside-bakgrunn/`, ikke i Git.

### 2. Sidetopp – underside (`.sidetopp`, gjennomført)
- Brukes nå på den første `<section>` på alle 7 undersider: om-ofa, fagene-vare, for-laerebedrifter, for-laerlinger, aktuelt, kontakt, personvern. `.snarveier` ligger fortsatt inni denne seksjonen der den finnes (de to lærer-sidene) – egen, valgfri komponent, ikke en egen toppvariant.
- Valgfritt element: bilde med bildetekst (`.about-photo` + `.photo-credit`) – flyttet på om-ofa.html fra sidetoppen til "Hvem møter du?".
- **`.om-topp-grid` (kun om-ofa.html):** enkel CSS Grid-komponent for innledning og knapper (`grid-template-areas: "tekst" "knapper"`, `row-gap: 1.5rem`), én kolonne på alle bredder. Teksten i `.om-topp-tekst` er vanlige `<p>`-avsnitt og følger derfor automatisk 70ch-regelen. Knapperaden (`.snarveier`) får `margin-top: 1.5rem` fra 700px og oppover. **Hadde tidligere et topartsoppsett** med et skiltbilde til høyre for innledningen fra 700px (egen `.om-topp-skilt`-grid-area og `.skilt-foto`-stil) – fjernet 2026-11-23, se punkt 1 under "om-ofa.html" over. **Hadde også et bilde av lokalene, bildetekst og kartknapp liggende sist i seksjonen** – flyttet ut til egen "Her finner du oss"-seksjon nederst på om-ofa.html (2026-11-23), se eget punkt om `.lokaler-foto` og kartknappen under "Tekstseksjon" (type 10) lenger ned.
- **`<figure>`/`<figcaption>` for bilder med bildetekst:** `.about-photo` i "Hvem møter du?" står i `<figure>` med `<figcaption class="photo-credit">`, i stedet for en vanlig `<div>`/`<p>`. Kobler bildeteksten semantisk til riktig bilde for skjermlesere. `main figure { margin: 0; }` nullstiller nettleserens standard-marginer på `<figure>`. De andre `.photo-credit`-instansene på nettsiden (kontakt.html, for-laerlinger.html sine personkort) er ikke endret til `<figure>`/`<figcaption>`. `.lokaler-foto` lå tidligere i et tilsvarende `<figure>`/`<figcaption>`-par i sidetoppen – bruker nå i stedet et vanlig `<img>` uten figcaption i "Her finner du oss", siden bildeteksten der er endret til en vanlig ingress foran kartknappen (se eget punkt under Tekstseksjon).
- **Skiltbilde (`images/skilt-kartheia-web.jpg`, fjernet fra siden 2026-11-23):** var konvertert fra `images/Skilt kartheia.jpg` (original beholdt, 4284×5712, brukerens eget bilde – ingen fotokreditering) med `sips`: beskjåret litt i kantene (ca. 4% sidene, ca. 1,5% topp/bunn, sentrert) for å fjerne litt av den grå kanten rundt skiltet uten å kutte i teksten, deretter skalert til 500px bredde (500×687, 54 kB). Lå i 180px bredde i sidetoppen. Både denne filen og originalen ligger fortsatt i `images/`, selv om de ikke lenger brukes på siden.
- CSS-regelen `.sidetopp` er foreløpig tom (ingen visuell endring nå) – reservert for avstands-/skriftstørrelsesskalaen i punkt 5.
- **To sider krevde reell oppdeling av `<section>`**, ikke bare et klassenavn, siden sidetopp-innholdet lå sammen med neste seksjon i samme tag:
  - **om-ofa.html**: H1+bilde+bildetekst skilt ut fra "OFA – Opplæringskontor..."-avsnittet (nå egen tekstseksjon).
  - **kontakt.html**: H1 skilt ut fra "Kontaktpersoner"-personkortene (nå egen seksjon). Fikk først en plassholder-ingress (`[Plassholder: Kort setning om hvordan man tar kontakt]`), som senere er erstattet med ekte tekst: «Lurer du på noe om læreplass, opplæring eller medlemskap? Ring den av oss som kan hjelpe deg, eller send en e-post.»
  - **Synlig avstandsendring som følge av oppdelingen (målt, ikke rettet nå – tas i punkt 5):** på om-ofa.html økte gapet mellom bildeteksten og "OFA – Opplæringskontor..."-overskriften fra ca. 20px til 40px. På kontakt.html er gapet mellom ingressen og "Kontaktpersoner"-overskriften tilsvarende 40px (mot et direkte H1→H2-gap på ca. 21px før oppdelingen, som nå i tillegg har fått en synlig tekstlinje mellom seg).

### 3. Fag-seksjon (`.fag-section`)
- Brukes: fagene-vare, for-laerebedrifter, for-laerlinger.
- Endring: ingen strukturell endring – allerede én versjon. Fungerer som ramme rundt andre seksjonstyper (tekstseksjon, tekstkort, tidslinje). Navnet vurderes på nytt, se "Gjenstår".
- **`.fagbilde-grid` (ny, fagene-vare.html):** samme prinsipp som `.om-topp-grid`/`.bilde-tekst-grid` på om-ofa.html – topartsoppsett med tekst og bilde. Tekst til venstre (`1fr`, følger 70ch-regelen automatisk), bilde til høyre (280px bredt, 4:5-format via `aspect-ratio`) fra 700px, toppjustert (`align-items: start`). Under 700px: tekst først, bilde under i full bredde, fortsatt 4:5. Brukt likt på alle tre fagene.
- **Plassholderbilder (midlertidig):** bilde mangler fortsatt for salgsfaget. Stedet har i dag en `<div class="hero-image-placeholder fagbilde-placeholder">[Plassholder: bilde ...]</div>` (gjenbruker den eksisterende `.hero-image-placeholder`-stilen, med en ny `.fagbilde-placeholder`-modifikator som bytter ut den faste 320px-høyden med 4:5-forhold). En HTML-kommentar rett over plassholderen viser hvilken `<img>`-tag den skal erstattes med (filnavn i `images/`, klassen `.fagbilde` – allerede ferdig stylet med `object-fit: cover` for 4:5-formatet). Se også Gjenstår/LANSERING.md.
- **Frisørfaget (2026-11-30, gjennomført):** plassholderen er erstattet med `<img src="images/frisorfaget-web.webp" class="fagbilde">`. Bildet (`images/Annicka smil FRISØR.jpeg`, 1536×2048) er beskåret til 4:5 og lagret som WebP (700×875, kvalitet 82) i tråd med regelen i CLAUDE.md. Alt-teksten er fortsatt en plassholder (`[Plassholder: alt-tekst for bilde av frisør som folierer hår hos Nina's]`) – bruker gir ordrett alt-tekst senere. Bildet er pakket i `<figure>` med `<figcaption class="photo-credit">Annicka Smedsland, lærling hos Ninas Frisørsalong i Åseral.<br>Foto: Nina Skeibrok Petersen</figcaption>` (samme mønster som `.about-photo`/`figcaption` på om-ofa.html, pluss fotokreditering, se under).
- **Blomsterdekoratørfaget (2026-11-30, gjennomført):** plassholderen er erstattet med `<img src="images/blomsterdekoratorfaget-web.webp" class="fagbilde">`. Bildet (`images/Fagene våre BLOMST.jpeg`, 2898×4168, nærbilde av en hånd som holder en rosa pion) er beskåret til 4:5 og lagret som WebP (700×875, kvalitet 82). Alt-teksten er fortsatt en plassholder (`[Plassholder: alt-tekst for bilde av blomsterdekoratør med rosa pion]`) – bruker gir ordrett alt-tekst senere. Bildeteksten («I blomsterdekoratørfaget lærer du gamle og nye teknikker.») og fotokrediteringen (Foto: OFA) er lagt til 2026-12-01. Samme `<figure>`/`<figcaption class="photo-credit">`-mønster som frisørfaget.
- **Salgsfaget (2026-12-01, gjennomført):** plassholderen er erstattet med `<img src="images/salgsfaget-web.webp" class="fagbilde">`. Bildet (et 2×2-fotokollasj, 1500×1500, av fire ansatte hos Majas Salong som har tatt salgsfaget) er lagret som WebP (kvalitet 82, ingen beskjæring – allerede kvadratisk/ferdig satt sammen). Samtykke fra alle fire avbildede er bekreftet av bruker. Figcaption: «Majas Salong AS har videreutdannet frisørene Kanitta, Katrine, Helene og Malene i salgsfaget.<br>Foto: Lina Gran».
- **Fotokreditering på fagbildene (2026-12-01):** alle tre fagbildene har nå, i tillegg til den beskrivende bildeteksten, en fotokreditering på en egen linje i samme `<figcaption class="photo-credit">`, atskilt med `<br>` (ikke eget element) – f.eks. «Annicka Smedsland, lærling hos Ninas Frisørsalong i Åseral.<br>Foto: Nina Skeibrok Petersen». Valgt fremfor to separate figcaption-elementer eller en ny stilklasse, siden CLAUDE.md sier at både fotokreditering og beskrivende bildetekster skal bruke samme `.photo-credit`-stil.
- **`.photo-credit` i kursiv (2026-11-30):** lagt til `font-style: italic` i `.photo-credit`-regelen i stilarket. Gjelder alle bildetekster på nettstedet (også «Foto: Mathilde Myre …»-kredittene), siden regelen i CLAUDE.md sier at alle bildetekster skal bruke samme stil. Fargen er uendret (`var(--muted-text)`, #6a675e på #FBF9F5 ≈ 5,4:1 – samme fargekombinasjon som før, godt over minstekravet på 4,5:1).
- **Avstand bilde→bildetekst i `.fagbilde-grid`:** `.fagbilde` har ingen `margin-bottom` (i motsetning til `.about-photo`, som har 0,4rem), så `.photo-credit`s negative `margin-top: -0.5rem` trakk bildeteksten inn over bildet. Lagt til en ny, avgrenset regel `.fagbilde + .photo-credit { margin-top: 0.4rem; }` som gir samme luft som på om-ofa.html. Gjelder kun bildetekster rett etter `.fagbilde`.

### 4. Tekstkort (navngitt `.card-grid`/`.card`-variant)
- Brukes: om-ofa ("Hva gjør vi?"), for-laerebedrifter, for-laerlinger. (Ikke lenger aktuelt.html – den bruker Tekstseksjon per sak fra 2026-12-17.)
- Endring: ingen markup-endring nødvendig. Gi varianten et offisielt navn i kodekommentar/dokumentasjon slik at den ikke blandes sammen med lenkekort eller personkort senere.
- **Maks 3 kolonner (regel, se CLAUDE.md, 2026-11-27):** `.card-grid` brukte `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`, som ga 4 kolonner på stor skjerm (≥ ca. 1150px) innenfor `--max-width` (1100px). Med et antall bokser som ikke er delelig med 4 (f.eks. 6, eller 5), ga dette en synlig ujevn siste rad med tomrom til høyre. Endret til `minmax(250px, 1fr)`, som gir maks 3 kolonner ved full `--max-width`. Gjelder alle boksgrupper på nettstedet (index.html, om-ofa.html, fagene-vare.html er ikke berørt – ingen card-grid der, for-laerebedrifter.html, for-laerlinger.html, kontakt.html). Løser ikke all ujevnhet (5 bokser blir fortsatt 3+2, ikke 100 % jevnt), men unngår 4+1/4+2-mønsteret og er konsekvent på tvers av sidene.

### 5. Lenkekort
- Brukes: kun index.html (3 kort med "Les mer →").
- Endring: ingen konsolidering nødvendig, men gi den et eget navn/modifikator-klasse så den ikke glir sammen med tekstkort senere.

### 6. Personkort (gjennomført)
- Brukes: kontakt.html og for-laerlinger.html sin kontaktperson-rad. Begge viser nå bilde + navn + rolle + telefon.
- Telefonnumre: Anne Lene Gabrielsen 902 27 388, Tonje Skomedal Ramse 911 41 299 – begge som klikkbare `tel:+47...`-lenker, bekreftet av bruker, ingen SJEKK-merking.
- Valgfritt felt: en kort beskrivelse av kontaktområder/hva personen kan hjelpe med, som eget avsnitt mellom rolle og telefon. Brukt på kontakt.html ("Kontaktområder: ...") og i lignende form på for-laerlinger.html ("Kontakt Tonje/Anne Lene om ...").

### 7. Snarveier (`.snarveier`)
- Brukes: fagene-vare, for-laerebedrifter, for-laerlinger, om-ofa (6 knapper: Hvem møter du?, Hva gjør vi?, Vår historie, Fra hverdagen vår, Vi samarbeider med, Her finner du oss).
- **PC og nettbrett (fra 700 px):** fylte terrakottaknapper (`.btn`), som før.
- **Mobil (under 700 px), besluttet 2026-12-14:** snarveiene vises som lyse knapper, to i bredden: grå bakgrunn (#e0dcd3), mørk tekst (`--text`, 11,3:1) og 1 px kant i `--muted-text` (ca. 5,3:1 mot sidebakgrunnen, over kravet på 3:1 for knappekanter), slik at de tydelig ser ut som knapper. Minst 44 px høye. Litt mindre skrift (0,9rem). Mye lavere enn de fylte knappene (f.eks. 167 mot 281 px på for-laerebedrifter.html), og konkurrerer ikke med innholdet.
- **Korte knappetekster:** knappeteksten kan være en kortere versjon av seksjonsoverskriften (maks ca. 20 tegn), slik at den får plass i halv bredde. Seksjonsoverskriftene endres ikke. Fra 2026-12-14: «Medlemsfordeler» (seksjonen «Dette får dere som medlem»), «Lærlingtilskudd» («Lærlingtilskudd og andel til bedrift») og «Dette får du» («Dette får du som lærling hos oss»). «Blomsterdekoratørfaget» har myke bindestreker (`&shy;`), slik at ordet kan deles på smale skjermer.

### 8. Tidslinje (`.tidslinje`)
- Brukes: for-laerebedrifter, for-laerlinger.
- Endring: ingen strukturell endring her. Skriftvekt-spørsmålet i `.tidslinje-steg` ligger under "Gjenstår".

### 9. Kontaktboks (`.kontaktboks`, gjennomført)
- Brukes: index.html ("Lurer du på noe?", fra 2026-12-10), for-laerebedrifter, for-laerlinger, kontakt.html. kontakt.html sin "Ta gjerne direkte kontakt"-seksjon er bygget om til `.kontaktboks` (telefon + e-post-knapp i ramme), med advarselsteksten om sensitive opplysninger stående som eget avsnitt rett utenfor boksen.
- **Fylt variant `.kontaktboks--fylt` (besluttet 2026-12-10, kun forsiden):** grå bakgrunn (#e0dcd3, samme som `.fremhevet-bakgrunn`), ingen terrakottastrek, sentrert tekst og sentrert overskrift over boksen. Maks bredde 600 px, midtstilt på PC; full innholdsbredde på mobil. Lenker i mørk tekstfarge (`--text`, 11,3:1) med understreking, fordi `--accent-dark` gir for lav kontrast på grått (3,7:1). Grunn: boksen skulle skille seg fra de tre lenkekortene over. Alternativet med terrakottabånd ble valgt bort fordi fargen krasjet med bakgrunnsbildet i toppdelen.
- Alle tre instansene bruker nå telefonnummeret som en klikkbar `tel:+4793490216`-lenke (internasjonalt format), ikke bare ren tekst.

### 10. Tekstseksjon (h2 + avsnitt/liste)
- Brukes: personvern.html (alle avsnitt), fagene-vare.html (fagtekstene), for-laerebedrifter.html ("Andre muligheter", "Hva koster det?"), for-laerlinger.html ("Andre veier" m.fl.), avsluttende kryss-lenker på lærer-sidene, aktuelt.html (én seksjon per sak + «Følg oss», på branchen `aktuelt`), om-ofa.html (brødteksten om OFA, uten egen overskrift, "Styret", "Vi samarbeider med" og "Her finner du oss"), m.fl.
- Endring: ingen strukturell endring – gi den et offisielt navn (Tekstseksjon) slik at den ikke forveksles med Sidetopp eller andre typer ved fremtidig arbeid.
- **Kulepunktstil (gjennomført):** vanlige `<ul>`-lister inni `<main>` (tidligere kun stylet inni `.tidslinje`) bruker nå samme lille, terrakotta-fargede kulepunkt overalt – `main ul` i style.css. Gjelder bl.a. "Vi samarbeider med" (om-ofa.html), "Søk læreplass" (for-laerlinger.html) og "E-post og telefon" (personvern.html).
- **Liste-semantikk for skjermlesere (gjennomført):** alle fire `<ul>`-elementene i `<main>` (om-ofa.html, for-laerlinger.html, for-laerebedrifter.html, personvern.html) har fått `role="list"`. Årsak: `list-style: none` er kjent for å fjerne liste-semantikken i VoiceOver/Safari (ikke i Chrome/NVDA/JAWS) med mindre rollen settes eksplisitt. Ikke testet med ekte VoiceOver, kun bekreftet via Chromiums eget tilgjengelighetstre. Gjelder foreløpig kun lister i `<main>` – `nav ul` og `.footer-col ul` har samme `list-style: none` og samme teoretiske risiko, men er bevisst holdt utenfor denne runden.
- **Lesebredde (gjennomført, gjelder alle sider):** `main p, main ul { max-width: 70ch; }` begrenser brødtekst og lister til ca. 70 tegn lesebredde, per designregelen i CLAUDE.md. Unntak (`max-width: none`) for `.snarveier` (knapperad), `.card p` (tekstkort), `.kontaktboks p` (kontaktboks), `.tidslinje p` og `.stegmodell-steg p` (tidslinjer), `.stegmodell-kategori`, `.photo-credit` (bildetekster) og `.hero-cta` – disse kan fortsatt gå over hele innholdsbredden. `.tidslinje` og `.stegmodell-liste` er `<ol>`, `.photo-credit` på `.about-photo` i "Hvem møter du?" er `<figcaption>` (se eget punkt) – ingen av disse er `<p>`/`<ul>` og er derfor ikke truffet av regelen i utgangspunktet uansett. Sider med egne, mer spesifikke bredde-regler (f.eks. `.hero p` på index.html) er upåvirket, siden disse har høyere CSS-spesifisitet.
  - **Feil funnet og rettet (gjennomført):** `.hero-cta` («Ta kontakt»-knappen på index.html) var ikke i unntakslisten da regelen først ble innført. Siden `.hero-cta` bare har `text-align: center` – ikke `margin: 0 auto` – ble den klemt sammen til en 70ch-bred boks som selv ikke er sentrert i sin forelder, slik at knappen havnet synlig til venstre i stedet for midtstilt under de tre lenkekortene. Synlig bare på bredere skjermer enn det som ble testet i forrige runde (derfor ikke oppdaget med én gang). `.stegmodell-kategori` var av samme grunn lagt til unntakslisten i samme omgang, selv om den i praksis ikke fikk noen synlig effekt (sitter allerede i en smalere grid-kolonne).
- **"Her finner du oss" (ny, om-ofa.html, 2026-11-23):** flyttet ned fra sidetoppen, siste seksjon på siden, speilet av en 5. snarveiknapp på toppen. H2 → `.lokaler-foto` (vanlig `<img>`, ikke lenger i `<figure>`/`<figcaption>`) → vanlig `<p>` med tekst om lokalene (tidligere bildetekst/`.photo-credit`, nå en liten ingress foran kartknappen – ikke lenger unntatt 70ch-regelen) → `<p class="kart-knapp">` med «Vis i kart»-knappen (`.btn-ghost`), uendret lenke og ny-fane-varsling. `.lokaler-foto` har nå `margin-top: 0` (følger rett under H2, som andre bildeplasseringer i `<main>`) og `margin-bottom: 1rem` ned til ingress-avsnittet. `.kart-knapp` beholder `margin-top: 0; margin-bottom: 2.5rem` (siste element før footer).

### 11. Stegmodell (`.stegmodell`, ny, gjennomført)
- Brukes: for-laerlinger.html og fagene-vare.html, begge under overskriften "Veien til fag- og svennebrev" (erstatter den gamle `.tidslinje`-bruken på for-laerlinger.html).
- **Duplisert, ikke delt kildekode:** nettsiden er ren statisk HTML uten noe bygge-steg eller inkluderingsmekanisme (ingen Jekyll, ingen JavaScript-maler). Det finnes derfor ingen måte å la teksten ligge i kun én fil og vises på to sider, uten å innføre noe nytt (f.eks. et lite JavaScript som henter inn innholdet, eller en overgang til en statisk nettstedsgenerator). Etter spørsmål, valgte brukeren å kopiere samme HTML/CSS-oppsett og tekst til fagene-vare.html i stedet (samme mønster som alle andre "gjenbrukte" komponenter på siden i dag, f.eks. `.card`/`.kontaktboks`). Konsekvens: endres modell-teksten, må den endres i begge filer.
- Visuell modell i ren HTML/CSS (ingen bilder/ikoner): fire trinn på rad i en `<ol role="list">`, med en pil (ren CSS-trekant via `::after`, uten tekstinnhold) mellom hvert trinn. Hvert trinn har egen etikett (f.eks. "År 1"), tittel (f.eks. "Vg1") og beskrivelse. Beskrivelsen av læretiden (år 3–4) er fra 2026-12-17 «2 år i lærebedrift med lærlinglønn: opplæring og verdiskaping.» (var «2 år i lærebedrift, med lærlinglønn»), se regelen om «verdiskaping» i CLAUDE.md.
- To kategorietiketter ("Skole", "Lærebedrift") vises i en egen rad over trinnene på desktop, og spenner visuelt over flere trinn ved hjelp av CSS Grid (`grid-column: span 2` for "Skole"). Trinn 4 ("Mål") har ingen kategorietikett og skiller seg i stedet ut med en lysere bakgrunnsfarge (`#e0dcd3`, samme verdi som ellers på siden – se Gjenstår).
- **Mobil:** trinnene stables under hverandre, og pilene snur til å peke nedover. Kategorietikett-raden skjules på mobil (`display: none` under 700px), siden den todelte kolonne-spennet ("Skole" over to trinn) ikke har noen naturlig oversettelse til ett enkelt, stablet kolonne – trinnenes egne etiketter/titler ("Vg1", "Vg2", "Læretid") bærer fortsatt den informasjonen alene. Si fra dersom kategorietikettene bør vises på mobil på en annen måte (f.eks. gjentatt per trinn).
- **Tilgjengelighet:** selve rekkefølgen leses som en ordnet liste (`<ol role="list">`, samme `role="list"`-mønster som resten av `<main>` pga. den kjente Safari/VoiceOver-list-style:none-bugen). Pilene er bygget som rene CSS-trekanter uten noe `content`-tekst, så de finnes ikke i tilgjengelighetstreet i det hele tatt – ikke bare visuelt skjult, men fysisk fraværende for skjermlesere.

### 12. Bildegalleri med lightbox (`.galleri-grid`, ny 2026-11-30, flyttet/forenklet 2026-12-01)
- **Brukes:** om-ofa.html, seksjonen "Fra hverdagen vår" (mellom "Vår historie" og "Styret") – selve rutenettet og lightboxen. Flyttet hit fra fagene-vare.html 2026-12-01. **Lenker til galleriet** (ren tekstlenke, ikke knapp, med klassen `galleri-lenke`) finnes også på fagene-vare.html (etter «Er disse fagene noe for deg?») og for-laerlinger.html (over kryss-lenken til for-laerebedrifter.html), pluss en snarveiknapp i om-ofa.html sin egen snarveier-rad øverst på siden.
- **Nettstedets første JavaScript.** All annen funksjonalitet på nettstedet er ren HTML/CSS. Dette er vanilla JS, lokalt, ingen eksterne biblioteker/CDN-er – i tråd med personvernregelen, men et prinsipielt unntak fra "ingen skript"-praksisen siden starten. `js/galleri.js` og `images/galleri/galleri-data.js` lastes nå på alle tre sidene (om-ofa.html, fagene-vare.html, for-laerlinger.html) – på de to sistnevnte kun for å vise/skjule `.galleri-lenke`-elementene, ikke for å bygge noe rutenett.
- **Datadrevet, ikke hånd-skrevet HTML:** rutenettet bygges av `js/galleri.js` fra `window.GALLERI_DATA`, som **fra 2026-12-01 er én flat liste** (ikke lenger delt i frisør/blomster-kategorier, etter brukerønske). Ett objekt per bilde: `id`, `mappe` ("frisor" eller "blomster" – kun organisatorisk, påvirker ikke visningen), `alt`, `bildetekst` (kan nevne faget), `fotograf`, og valgfritt `forside` (reservert for en fremtidig bildestripe på forsiden, se "Forslag til rekkefølge" – ikke bygget ennå). Se forklaringen i CLAUDE.md for hvordan bilder legges til/fjernes, inkludert kravet om samtykke.
- **Bildefiler:** hvert bilde trenger to ferdige WebP-filer med samme `id`, i mappen angitt av `mappe`-feltet (`images/galleri/frisor/` eller `images/galleri/blomster/` – selve mappestrukturen er beholdt uendret, kun datamodellen er forenklet): `<id>-miniatyr.webp` (kvadratisk 1:1, beskåret pent uten at motivet kuttes, til rutenettet) og `<id>-full.webp` (ubeskåret, maks 1200 px på lengste side, til lightbox-visningen). Begge uten EXIF/GPS-metadata.
- **Status 2026-12-14:** 9 ekte bilder er lagt inn (6 frisør, 3 blomster), i rekkefølgen som gir blandede fag i hver rad på PC (3 per rad). Miniatyrene er 700 × 700 px og de store versjonene maks 1200 px, alle WebP uten metadata. Bildetekstene har ikke punktum på slutten, fordi visningen setter « – Foto: …» etter teksten. Originaler ligger i `rabilder/galleri/` (holdes utenfor lageret).
- **Skjules helt når tomt:** ingen plassholdertekst på publisert side. Er `GALLERI_DATA` tom, skjules seksjonen `#fra-hverdagen-var` på om-ofa.html, **og alle `.galleri-lenke`-elementer på alle tre sidene** (inkl. snarveiknappen på om-ofa.html). `galleri.js` fjerner `hidden` kun der det faktisk finnes bilder. Siden `GALLERI_DATA` starter tom, er galleriet og alle lenkene usynlige til første bilde er lagt inn.
- **Rutenett:** samme auto-fit/minmax-teknikk som `.card-grid` (`minmax(250px, 1fr)`, maks 3 kolonner på stor skjerm), men kvadratiske miniatyrer (`aspect-ratio: 1/1`, `object-fit: cover`) i stedet for 4:5. 2 kolonner på nettbrett, 1–2 på mobil – uten faste brytningspunkter.
- **Lightbox (tilgjengelig modal, ingen bibliotek, kun på om-ofa.html):** hver miniatyr er en `<button>` (naturlig tastaturbetjent). Klikk/Enter/mellomrom åpner en delt dialog (`role="dialog"`, `aria-modal="true"`) med `-full.webp`-bildet og bildetekst/fotograf. Lukkes med Esc, klikk på mørk bakgrunn, eller egen lukkeknapp. `<header>`, `<main>` og `<footer>` settes `inert` mens dialogen er åpen (native fokus-felle, ingen egen trap-kode nødvendig), bakgrunnen låses mot scroll (`.no-scroll`), og fokus flyttes inn i dialogen ved åpning og tilbake til miniatyren som åpnet den ved lukking. Ingen neste/forrige-navigasjon (ikke etterspurt).
- **Standard fokusmarkering er ikke fjernet** noe sted i galleriet/lightboxen (gjelder knappene for miniatyr og lukk), i tråd med regelen i CLAUDE.md.
- **Forslag til rekkefølge (fremtidig, ikke bygget):** en smal bildestripe på forsiden (index.html), 3–4 kvadratiske miniatyrer + lenke til galleriet. Hvilke bilder som vises styres manuelt med `forside: true`-feltet i datafilen, valgt av bruker – ikke automatisk (f.eks. nyeste N).

### 13. Spørsmål og svar (`.sporsmal-seksjon`, ny 2026-12-10, godkjent av begge)
- **Brukes:** for-laerlinger.html («Lurer du på noe?») og for-laerebedrifter.html («Lurer dere på noe?»), nederst rett før «Kontakt oss». Ikke på kontakt.html. Spørsmål som gjelder begge målgruppene, står på begge sider.
- **Oppbygging:** `<h2>` + undertittel `<p class="sporsmal-undertittel">Vanlige spørsmål og svar</p>` (samme ord som snarveiknappen «Vanlige spørsmål») + `<div class="sporsmal-liste">` med én `<details class="sporsmal">` per spørsmål: spørsmålet i `<summary>`, svaret i `<div class="sporsmal-svar">` (kan ha avsnitt, lister og lenker). Seksjonen avsluttes med `<p class="sporsmal-slutt">Fant du ikke svaret? <a href="#kontakt-oss">Ta kontakt med oss</a></p>`, som hopper til «Kontakt oss» på samme side.
- **Ingen JavaScript.** Alle spørsmål er lukket når siden åpnes (ingen `open`-attributt). Ingen animasjon.
- **Utseende:** spørsmålene står under hverandre, skilt med tynne grå streker (#e0dcd3). Spørsmålsteksten er fet, med et «+» i `--accent-dark` til høyre som blir «−» når svaret er åpent. Hver spørsmålslinje er minst 44 px høy. Svarteksten har maks bredde ca. 70 tegn.
- **Tilgjengelighet:** spørsmålene er ikke overskrifter (en overskrift inni `<summary>` kan gjøre at skjermlesere ikke oppfatter den som en knapp). «+»/«−» er skjult for skjermlesere. Standard fokusmarkering beholdes. Enter og mellomrom åpner og lukker.
- **Status 2026-12-11:** ekte innhold er lagt inn på begge sidene, og `hidden` er fjernet. Fagbrev.io lenkes første gang det nevnes i hvert svar (ny fane, skjult tekst for skjermlesere), og eksterne lenker følger samme mønster.
- **Skjult til ekte innhold finnes (regel for nye seksjoner av denne typen):** så lenge seksjonen bare har plassholdere (`[Plassholder: ...]`), har både seksjonen og snarveiknappen `hidden` i HTML-en. `hidden` fjernes når det ekte innholdet legges inn. Ikke finn på spørsmål eller svar – innholdet kommer fra Anne Lene og Tonje, og ubekreftet innhold merkes `<!-- SJEKK -->`.
- **Lenker fra forsiden (gjennomført 2026-12-11):** «Lurer du på noe?» på forsiden lenker til begge seksjonene (se index.html, punkt 3).

### 14. Sitat (`.sitat-gruppe` med `.sitat`, ny 2026-12-14)
- **Brukes:** om-ofa.html, i sidetoppen (se side 2, punkt 1).
- **Oppbygging:** `<div class="sitat-gruppe">` med 1–3 `<figure class="sitat">`. Hvert sitat har et dekorativt «-tegn (`<span class="sitat-tegn" aria-hidden="true">«</span>`), selve sitatet i `<blockquote><p>…</p></blockquote>` og avsenderen i `<figcaption class="sitat-avsender">` med portrett, navn (`.sitat-navn`) og rolle (`.sitat-rolle`).
- **Flere sitater:** `.sitat-gruppe` legger sitatene side om side når det er plass (minst ca. 16rem per sitat), ellers under hverandre. Maks 3 sitater.
- **Utseende:** grå bakgrunn (#e0dcd3, samme som `.kontaktboks--fylt`), sitatteksten i kursiv og litt større enn brødteksten, det dekorative tegnet i `--accent-dark`. Tekst i `--text` (11,3:1 mot den grå bakgrunnen).
- **Portrett:** lite, rundt bilde (96 px) ved navnet, `<img class="sitat-portrett" src="…" alt="" width="96" height="96">`. Tom alt-tekst, fordi navnet står i teksten ved siden av. Bildet lagres som WebP (ca. 192 px, kvadratisk, uten metadata). Portrettet er valgfritt: uten bilde vises bare navn og rolle. Eva Moi portrett kommer mest sannsynlig senere (se LANSERING.md). Stilen `.sitat-portrett--plassholder` finnes i stilarket for bruk under arbeid, men skal ikke publiseres.
- **Tilgjengelighet:** ingen anførselstegn som bilder. Det dekorative tegnet er skjult for skjermlesere. Sitatet leses opp som sitat (`<blockquote>`), og avsenderen som bildetekst til sitatet (`<figcaption>`).
- **Samtykke:** hvert sitat, navn og portrett skal være skriftlig godkjent av personen før publisering.

## Footer – sosiale medier (gjennomført, tekstlenker)

- Footeren på alle 8 sider har fått lenker til OFAs Facebook- og Instagram-konto, i logo-spalten (venstre spalte) rett under ingressen «Vi følger opp lærlinger...»: `https://www.facebook.com/frisoragder` og `https://www.instagram.com/ofagder/` (bekreftet av bruker 2026-11-27, ingen SJEKK-merking).
- **Én linje, tekstlenker, ikke ikoner:** «Følg oss på Facebook og Instagram», der «Facebook» og «Instagram» er lenkene (samme lenkestil som resten av footeren, `.footer-col a` – ingen ny CSS-klasse trengtes). Lå først som to egne linjer i Kontakt-spalten, flyttet til logo-spalten og slått sammen til én linje 2026-11-27, etter ønske fra bruker.
- **Hvorfor tekstlenker i stedet for logoer:** Metas offisielle brand-portal (meta.com/brand/resources) tillater ikke at Facebook-logoen omfarges eller forenkles til nettsidens egen palett ("DON'T change the color of the logo", "DON'T use just the 'f' from our logo"), og nedlasting av logopakkene krever at noen eksplisitt godtar Metas vilkår for merkevarebruk. Bruker valgte derfor rene tekstlenker i stedet for både offisielle logoer og selvtegnede ikoner.
- Ingen innebygd innhold fra Facebook/Instagram – kun utgående lenker, ingen embeds/widgets.
- Lenkene har skjult tekst for skjermlesere rett før hver `</a>` (`<span class="visually-hidden"> (åpnes i ny fane)</span>`), samme mønster som andre `target="_blank"`-lenker på nettstedet.
- **personvern.html** har fått et tilhørende avsnitt (se "Sider" → personvern.html, punkt 5), gjennomført 2026-11-27.
- Footerens kontaktspalte ("Kontakt") har fra før en linje med org.nr. (983 572 073) på alle 8 sider, rett under e-postadressen. Bekreftet av bruker, ingen SJEKK-merking.
- **Telefonnummeret i Kontakt-spalten (gjennomført, 2026-11-27):** er nå en klikkbar `tel:+4793490216`-lenke på alle 8 sider, samme format som i `.kontaktboks` og personkortene (se "Kontaktboks", type 9). Tidligere ren tekst.

## Toppmeny – hamburgermeny på mobil (besluttet 2026-12-10, gjelder alle sider)

- **Hvorfor:** menyen gikk over to linjer på mobil og tok ca. 165 px før innholdet startet (se LANSERING.md).
- **Under 820 px skjermbredde:** logoen til venstre og knappen `.meny-knapp` til høyre, på én linje. Knappen har ikon (tre streker, laget i CSS) og teksten «Meny». Trykk åpner menyen som en liste rett under toppen; innholdet skyves ned, ingenting legger seg oppå. Når menyen er åpen, blir ikonet et kryss og teksten «Lukk». Grensen er satt slik at hele menyen får plass på én linje på PC også når Aktuelt-lenken kommer tilbake ved lansering.
- **Fra 820 px og oppover:** menyen er som før, på én linje.
- **Menypunktene på mobil:** under hverandre, minst 44 px høye. Aktiv side: fet skrift, `--accent-dark` og en terrakottastrek til venstre (mer enn bare farge). Fagbrev.io står sist, skilt fra resten med en tynn strek over fordi det er et eksternt verktøy, og har «(åpnes i ny fane)» for skjermlesere som før.
- **Tilgjengelighet:** vanlig `<button>` med `aria-expanded` og `aria-controls`. Navnet skjermleseren leser opp er den synlige teksten («Meny»/«Lukk»), ingen `aria-label` med annen tekst (WCAG 2.5.3). Esc lukker menyen og flytter fokus tilbake til knappen. Standard fokusmarkering beholdes.
- **Toppen følger ikke med når man blar** (ikke `position: sticky/fixed`).
- **Ingen animasjon:** menyen vises og skjules med en gang. Da er det heller ingen bevegelse å slå av for dem som har valgt «Reduser bevegelse» (`prefers-reduced-motion`). Legges det til animasjon senere, skal den slås av der.
- **Skript:** `js/meny.js` (lokalt, ingen eksterne skript). Lastes i `<head>` på alle sider, slik at klassen `js` settes på `<html>` før siden tegnes – det hindrer at hele menyen blinker fram før den lukkes. Uten skript vises menyen fullt ut som før, og knappen er skjult.
- **Test før push:** mobil (375 og 320 px), nettbrett (768 px), PC (1280 px), 200 % zoom på PC (gir hamburgermeny, som er riktig), tastatur (Tab/Enter/Esc), uten skript, alle 8 sider med riktig aktiv side. Deretter på ekte telefoner (minst én iPhone og én Android) før begge godkjenner.
- **Ved lansering av Aktuelt (forberedt 2026-12-17 på branchen `aktuelt`):** Aktuelt-lenken står mellom «For lærlinger» og «Kontakt» i menyen og i bunnteksten på alle sider, og aktuelt.html har knappen og skriptlinjen. Grensen for hamburgermenyen er hevet fra 820 px til **880 px** (`@media (max-width: 879px)`) på branchen. Målt 2026-12-17: menyen med Aktuelt er 659 px bred; ved 820 px ville det bare vært ca. 28 px ledig, ved 880 px er det 89–95 px ledig på alle sider, også med synlig rullefelt (15 px). I `main` er grensen fortsatt 820 px til branchen flettes inn. Sitatoppsettet på om-ofa.html (`@media (min-width: 820px)`) er ikke en del av menyen og er ikke endret.

## Knapper og eksterne lenker (gjennomført, gjelder alle sider)

- **Knappestiler (regel, se CLAUDE.md):** fylte terrakottaknapper (`.btn`) brukes til snarveier internt på siden (hopp til en seksjon). Kantknapper (`.btn-ghost`, gjennomsiktig bakgrunn, terrakotta kant/tekst, fylles ved hover) brukes til lenker som går ut av nettstedet, f.eks. kart. Brukt på om-ofa.html og kontakt.html sine «Vis i kart»-knapper i dag.
- **«(åpnes i ny fane)» for skjermlesere (regel, se CLAUDE.md):** alle lenker med `target="_blank"` har fått en skjult `<span class="visually-hidden"> (åpnes i ny fane)</span>` rett før `</a>`, slik at skjermlesere varsler om dette (synlig tekst og lenkeadresse er uendret). Gjennomført på alle forekomster i dag:
  - Fagbrev.io-lenken i toppmenyen (alle 8 sider).
  - «Vis i kart» (om-ofa.html, kontakt.html).
  - Agder fylkeskommune, Tangen, Eilert Sundt og Sam Eyde videregående skole (om-ofa.html, "Vi samarbeider med").
  - «Les alle kravene hos Agder fylkeskommune» og «Søk om godkjenning» (for-laerebedrifter.html, "Bli lærebedrift"), samt Utdanningsdirektoratet (for-laerebedrifter.html, "Lærlingtilskudd og andel til bedrift").
  - vigo.no og Fagbrev.io (for-laerlinger.html).
  - GitHubs personvernerklæring (personvern.html).
  - Fremtidige lenker med `target="_blank"` skal følge samme mønster.

## Fremhevet bakgrunn – `.fremhevet-bakgrunn`/`.fremhevet-innhold` (regel, delvis gjennomført)

- **Full bredde uten sidelengs rulling (rettet 2026-12-11):** båndene og bakgrunnsbildet på forsiden (seksjonstype 1) brukte `100vw`, som inkluderer rullefeltet. På PC-er med synlig rullefelt (de fleste Windows-maskiner) ble siden da ca. 8 px for bred og kunne skyves sidelengs. Nå er `<body>` satt som målestokk (`container-type: inline-size`), og elementene bruker `100cqw` / `50cqw`, som er bredden av det synlige området uten rullefelt. `100vw` står igjen som reserve for eldre nettlesere, sammen med `overflow-x: clip` på `body:has(.hero-bilde)` og `body:has(.fremhevet-bakgrunn)`. Nye elementer i full bredde skal bruke samme teknikk.

- **Regel (2026-11-23):** seksjoner med tekstbokser som har en vertikal terrakotta-linje til venstre (`.card` – Tekstkort, og `.kontaktboks` – Kontaktboks, begge `border-left: 3px solid var(--accent)`) skal fremheves likt med grå full-bredde bakgrunn (`.fremhevet-bakgrunn` på `<section>`, `.fremhevet-innhold` på en `<div>` rundt innholdet, se CSS-klassene – allerede i bruk på for-laerebedrifter.html og for-laerlinger.html).
- **Gjennomført:**
  - for-laerebedrifter.html: "Dette får dere som medlem" (allerede fra før).
  - for-laerlinger.html: "Dette får du som lærling hos oss" (allerede fra før).
  - om-ofa.html: "Hva gjør vi?" (2026-11-23, ny).
- **Besluttet (2026-11-23): ikke utvidet videre nå.** Bruker valgte å kun fremheve "Hva gjør vi?" denne runden, og la resten stå som i dag. Regelen over gjelder derfor foreløpig kun Tekstkort-seksjoner av samme type som allerede er fremhevet – ikke automatisk Kontaktboks, Personkort eller Lenkekort. Kandidater som ble vurdert og bevisst holdt utenfor denne runden, til en eventuell senere avklaring:
  - for-laerebedrifter.html: "Lærlingtilskudd og andel til bedrift" (inneholder en `.kontaktboks`).
  - for-laerlinger.html: "Kontakt oss" (inneholder både Personkort-kort og en `.kontaktboks` i samme seksjon).
  - kontakt.html: "Kontaktpersoner" (Personkort) og "Sentralbord og e-post" (Kontaktboks) – ville gitt to tilstøtende grå bokser rett etter hverandre dersom begge fremheves.
  - index.html: "Våre tjenester" (Lenkekort – gjenbruker i dag samme `.card`-klasse som Tekstkort, se uløst punkt i "Beslutninger lagt til grunn" om eget navn på lenkekort-varianten).

## Plassholder- og SJEKK-konvensjon (gjelder alle sider)

- All plassholdertekst skal skrives `[Plassholder: ...]`. Aktuelt.html sin avvikende notasjon ("[Overskrift på nyhet]", "[Kort tekst om nyheten. Dato kommer her.]") er rettet til samme format da siden ble bygget på nytt 2026-12-17.
- `<!-- SJEKK -->` skal merkes på alt faktainnhold, ikke bare lønn/frister/kostnader på lærer-sidene. Nye markeringer trengs på:
  - Telefonnumre og organisasjonsnummer i personvern.html ("Behandlingsansvarlig")
  - Telefonnumre i kontakt.html (personkort + ny kontaktboks)
  - Telefonnummer i footer på alle 8 sider
  - Adresse (Kartheia 5) der den forekommer
  - Lenke-adressene til Instagram/Facebook i footer

## Kontrastfiks – `.photo-credit` (gjennomført)

- `.photo-credit` står alltid på vanlig side-/kortbakgrunn (`--bg`, #FBF9F5), rett under bildet – aldri oppå selve bildet.
- Den tidligere vurderingen (~3,25–3,6:1) gjaldt en eldre fargeverdi (`rgba(28,28,28,0.5)`, satt under WCAG-revisjonen 2026-11-18) som senere ble endret til `rgba(44,34,30,0.68)` i en urelatert commit samme dag, uten at kontrasten ble regnet på nytt. Reelt målt kontrast for den nyere verdien var 5,29:1 – allerede over AA-kravet.
- Løsning: i stedet for å innføre en ny gråtone, gjenbrukes den eksisterende `#6a675e` (fra footer-teksten, målt 5,38:1 mot `--bg`) som ny CSS-variabel `--muted-text` i `:root`. Både `.photo-credit` og `footer` bruker nå `color: var(--muted-text);`.
- Ingen andre farger er rørt.

## Kontrastsjekk – knapper og flere elementer (gjennomført)

Full gjennomgang av alle farge-/bakgrunnskombinasjoner i style.css (regnet ut WCAG-kontrastforhold for hver `color`-deklarasjon mot sin faktiske bakgrunn). Fire kombinasjoner var under kravet (4,5:1 normal tekst / 3:1 stor/fet tekst):

1. **`.btn` og `.btn-ghost:hover`:** hvit tekst på `--accent` (#C86D51) = 3,64:1. Rettet: `.btn` sin standardbakgrunn er nå `--accent-dark` (#A8573F, 5,12:1). `.btn:hover` bruker nå `--accent-dark` → `var(--text)` (nesten svart, 14,7:1) som hover-mørkning, siden `--accent-dark` nå er standardfargen. `.btn-ghost:hover` sin bakgrunn er nå `--accent-dark` i stedet for `--accent` (matcher nå `.btn` sin standardfarge).
2. **`.hero-image-placeholder`:** tekstfarge `#8a8477` på `#e8e3d8` = 2,91:1. Rettet: tekstfargen er nå `var(--text)` (12,1:1). Gjelder de tre plassholderbildene på fagene-vare.html (midlertidig innhold, se Gjenstår/LANSERING.md).
3. **Vanlig lenkefarge (`--accent-dark`) inni `.fremhevet-innhold`:** på `#e0dcd3`-bakgrunnen der ble det 3,74:1 (mot 4,87:1 på vanlig sidebakgrunn, som fortsatt gjelder ellers). Gjaldt i dag kun "Fagbrev.io"-lenken i kortet på for-laerlinger.html sin "Dette får du som lærling hos oss". Rettet med en avgrenset regel: `.fremhevet-innhold a:not(.btn):not(.btn-ghost) { color: var(--text); }` (11,3:1) – `:not()`-delen er bevisst, slik at regelen ikke også ville truffet en eventuell fremtidig `.btn`/`.btn-ghost`-knapp plassert i en fremhevet-seksjon (som ellers ville fått mørk tekst på mørk bakgrunn ved hover, ca. 3,0:1 – en ny feil). Lenken er fortsatt skilt fra brødtekst med understreking (standard lenkestil), som er nok etter WCAG siden farge ikke er eneste kjennetegn.
4. **`.stegmodell-etikett` ("Mål") på `.stegmodell-steg--mal`:** `--muted-text` på `#e0dcd3` = 4,13:1. Rettet med en avgrenset regel: `.stegmodell-steg--mal .stegmodell-etikett { color: var(--text); }` (11,3:1). Gjelder kun "Mål"-steget i stegmodellen (for-laerlinger.html og fagene-vare.html) – de tre andre stegene står på vanlig sidebakgrunn og er upåvirket.

**Tatt med etter brukers vurdering (opprinnelig valgfritt punkt):** `.tidslinje > li::before` (den runde tallsirkelen, for-laerebedrifter.html sin "Bli lærebedrift"-tidslinje) besto allerede (3,64:1), men kun fordi tallet er stort og fett (20px fet = "stor tekst" i WCAG, krever da bare 3:1, ikke 4,5:1). Bakgrunnen er nå endret til `var(--accent-dark)` likevel, slik at den ikke lenger er avhengig av dette unntaket, og for å være konsekvent med knappene.

**Ny fast regel (lagt i CLAUDE.md under Tilgjengelighet):** hvit tekst skal alltid stå på `--accent-dark`, aldri på `--accent` – `--accent` alene er for lys til hvit tekst (3,6:1), uansett hvor den brukes senere.

**Fortsatt i orden, ingen endring:**
- Vanlig lenkefarge (`--accent-dark`) på normal sidebakgrunn (`--bg`): 4,87:1 – består, men med relativt liten margin. Ikke endret, siden den allerede er over kravet og brukes svært mange steder; nevnes her slik at fremtidige mørkere bakgrunner bak lenketekst sjekkes på samme måte som punkt 3 og 4 over.
- All brødtekst, overskrifter, `--muted-text` på vanlig bakgrunn (5,38:1), navigasjon, tabelltekst, footer-tekst/-lenker og korttekst – alt dette var allerede godt over kravet.

## Aktuelt-siden (samlet – på egen branch, nytt oppsett 2026-12-17)

- aktuelt.html er tatt ut av `main` (`git rm`) og ligger nå kun på en egen branch kalt `aktuelt`, opprettet fra `main` før filen ble fjernet. Menylenkene (header-nav og footer-sidelenker) til Aktuelt er fjernet på alle 7 gjenværende sider.
- **Hvorfor en branch, ikke bare fjerning:** siden GitHub Pages bygger hele `main` ved push, er dette den eneste måten å garantere at siden ikke er nåbar på sin direkte URL før den skal være det – å bare fjerne menylenkene er ikke nok (se "Lansering" under).
- **Ved lansering:** når lanseringsbetingelsen er oppfylt (**minst én ekte sak**, endret fra to saker 2026-12-17 – saken skrives inn på `aktuelt`-branchen når innholdet er klart, uavhengig av når selve lanseringen skjer), flettes `aktuelt`-branchen inn i `main`. Menylenkene og den nye menygrensen ligger allerede klar på branchen, så alt publiseres i samme push.
- **Branchen bygget på nytt 2026-12-17:** `aktuelt` er oppdatert fra `main` (den hadde ingen egne endringer), og aktuelt.html er laget på nytt med dagens topp, bunntekst, logoer og menyknapp, og med nytt oppsett (se "Sider" → aktuelt.html). Den gamle Instagram-plassholderen er erstattet av «Følg oss» med vanlige lenker, så konflikten med regelen om sosiale medier er løst.
- **Første sak (lagt inn 2026-12-17 på branchen):** «Fotokonkurranse for lærlingene 2027! Tema: «Under havet»», med havkollasj (`images/aktuelt/havkollasj.webp`, 1120 × 1120 px, uten metadata, ingen personer på bildet), bildetekst og «Foto: OFA». Datoen står som plassholder til publiseringsdatoen er bestemt.
- **Andre sak (lagt inn 2026-12-17 på branchen, står øverst):** «God jul fra OFA», med julebildet av Anne Lene og Tonje (`images/aktuelt/julehilsen.webp`, 1120 × 1680 px, uten metadata; julepynt lagt til med KI, opplyst i bildeteksten sammen med «Foto: Mathilde Myre / Kreathilde Foto»). Datoen står som plassholder.
- **Før fletting:** endres stilarket, skriptene eller menyen i `main` mens saken skrives, må `main` flettes inn i `aktuelt` først (og `?v=`-merket settes til dagens dato), slik at branchen ikke tar med seg gamle versjoner.

## Lansering – noindex og publiseringsmekanikk

- **404.html (gjennomført):** egen feilside i OFAs utseende ("Siden finnes ikke" + lenker til forsiden og kontaktsiden), lagt i prosjektroten. GitHub Pages viser denne automatisk for alle ugyldige adresser, i stedet for GitHubs standard enhjørning-side. Bruker samme relative lenker (`css/style.css`, `index.html` osv.) som resten av sidene, for konsistens med resten av prosjektet.
  - **Kjent begrensning:** relative lenker i `404.html` løses av nettleseren ut fra adressen som faktisk ble forsøkt besøkt, ikke ut fra hvor filen ligger. For feilsider på toppnivå (f.eks. en gammel lenke til `aktuelt.html`, eller en feilstavet sidenavn) fungerer dette likt som på alle andre sider i prosjektet. For en adresse med ekstra mapper i stien (f.eks. `/ofa-nettside/noe/som-ikke-finnes/`) vil lenkene og stilarket kunne brytes, selv om selve teksten "Siden finnes ikke" fortsatt vises. Vurder absolutte stier senere dersom dette blir et reelt problem – men ikke før endelig domene er valgt, siden en sti som `/ofa-nettside/...` uansett må endres ved overgang til eget domene (se under).

- Alle 8 sider har fått `<meta name="robots" content="noindex, nofollow">` i `<head>`, og det er lagt til en `robots.txt` ved prosjektroten som disallower alt (`Disallow: /`). Dette hindrer søkemotorer i å indeksere siden mens den er under arbeid.
- **Fjernes ved lansering:** `noindex`-taggen på de 7 innholdssidene og `robots.txt` må fjernes/oppdateres idet siden lanseres for alvor – ellers forblir siden usynlig i søk permanent. **Unntak:** `noindex` på `404.html` skal *stå* for alltid, også etter lansering – det er vanlig praksis for feilsider, og hindrer at feilsiden selv dukker opp som treff i søk.
- **Viktig forbehold:** `noindex`/`robots.txt` hindrer kun *ny* indeksering fra søkemotorer. De gjør ikke siden utilgjengelig for noen som har den direkte URL-en, og fjerner ikke allerede indeksert innhold retroaktivt.
- **Aktuelt.html og "push = publisering" (gjennomført):** GitHub Pages bygger hele `main`-branchen ved hver push, så det er ikke mulig å pushe resten av nettsiden uten at aktuelt.html blir med, med mindre filen (og nav-/footer-lenkene til den) fysisk er fjernet fra det som pushes. Løsningen: aktuelt.html er flyttet til en egen branch (`aktuelt`), fjernet fra `main`, og menylenkene er fjernet på alle 7 gjenværende sider. Se "Aktuelt-siden" for detaljer om fletting ved lansering.
- **Tidligere funn, nå løst (gjennomført):** aktuelt.html hadde vært en del av `main`-branchen – og dermed trolig allerede live på https://ofaagder.github.io/ofa-nettside/aktuelt.html – siden lenge før denne byggeplanen, med plassholderinnhold. Fjerningen er pushet, og filen er ikke lenger en del av den live siden.
- **Versjonsmerke på stilark og skript (regel, 2026-12-10):** alle sider laster `css/style.css`, `js/meny.js`, `js/galleri.js` og `images/galleri/galleri-data.js` med `?v=ÅÅÅÅ-MM-DD`. GitHub Pages lar nettlesere bruke lagrede filer i opptil 10 minutter, så uten merket kan en besøkende få ny side med gammelt stilark (sett 2026-12-10: menyknappen vistes som en grå standardknapp). **Når en av disse filene endres, oppdateres merket til dagens dato på alle 8 sider i samme commit.** Endres en fil flere ganger samme dag, legges en bokstav til (f.eks. `2026-12-10b`). Gjelder også aktuelt.html når den flettes inn.
- **Ved overgang til eget domene:** avklar om nettsiden fortsatt driftes av GitHub Pages (eget domene peker dit) eller flyttes til et webhotell. Ved flytting skal avsnittet om logger i personvern.html skrives om med ny driftsleverandør, og avsnittet om overføring til USA vurderes på nytt.

## Forhåndsvisning ved deling (besluttet 2026-12-17)

Når en lenke til nettsiden deles på Facebook, i Messenger, WhatsApp, SMS o.l., skal det vises en ryddig forhåndsvisning med tittel, beskrivelse og bilde. Gjelder også søkeresultater (beskrivelsen).

- **Felt i `<head>`, rett etter `<title>`, på alle sider unntatt 404.html:** `<meta name="description">` og `og:type` (`website`), `og:site_name` («Opplæringskontor for FBIE i Agder»), `og:locale` (`nb_NO`), `og:title`, `og:description`, `og:url`, `og:image`, `og:image:type` (`image/jpeg`), `og:image:width` (`1200`), `og:image:height` (`630`) og `og:image:alt`. `description` og `og:description` har samme tekst. Ren tekst – ingen skript, sporing eller tredjepartsinnhold.
- **Fulle adresser:** `og:url` og `og:image` bruker `https://ofagder.no/...` (forsiden: `https://ofagder.no/`). Feltene virker derfor først når domenet er koblet til.
- **Tittel og beskrivelse per side** (fanetitlene i `<title>` endres ikke; nettstedets navn vises separat og gjentas ikke i titlene):

| Side | og:title | Beskrivelse |
|---|---|---|
| index.html | Opplæringskontor for FBIE i Agder (OFA) | Vi følger opp lærlinger og lærebedrifter i frisør- og blomsterdekoratørfaget i hele Agder – fra læreplass til fag- og svennebrev. |
| om-ofa.html | Om OFA | Hvem vi er, hva vi gjør, og hvordan vi følger lærlingene tett gjennom hele læretiden. |
| fagene-vare.html | Fagene våre | Les om frisørfaget og blomsterdekoratørfaget, salgsfaget som fagbrev nr. 2, og veien til fag- og svennebrev. |
| for-laerebedrifter.html | For bedrifter | En lærling er en investering i fremtidige fagarbeidere. Slik blir dere lærebedrift, og dette får dere som medlem i OFA. |
| for-laerlinger.html | For lærlinger | Slik blir du lærling, dette får du hos oss, og svar på vanlige spørsmål om teori og fag- og svenneprøven. |
| kontakt.html | Kontakt OFA | Ring eller send e-post til Anne Lene eller Tonje. Vi holder til i Kartheia 5 i Kristiansand. |
| personvern.html | Personvern | Slik behandler OFA personopplysninger når du bruker nettsiden eller kontakter oss. |
| aktuelt.html | Aktuelt | Nyheter og oppdateringer fra OFA. |

  - «Fagene våre»: OFA skal ikke fremstå som opplæringskontor for salgsfaget – salgsfaget omtales som fagbrev nr. 2.
- **Delingsbilde:** ett felles bilde for alle sider, `images/deling/deling-2026.jpg`, laget av det opprinnelige ansattbildet av Anne Lene og Tonje (ikke julevarianten), beskåret til 1200 × 630 px slik at ansiktene er med. JPG uten metadata, under 300 kB (slik at forhåndsvisningen også vises i WhatsApp). `og:image:alt`: «Anne Lene og Tonje i OFA» (samme alt-tekst som bildet på om-ofa.html). Avtalen med fotografen dekker denne bruken (bekreftet av Anne Lene og Tonje 2026-12-17).
- **Nytt delingsbilde = nytt filnavn** (f.eks. `deling-2027.jpg`), fordi Facebook lagrer bilder etter adressen. Se CLAUDE.md.
- **Publisering:** feltene og bildet ligger på en egen branch, `deling`, slik at de ikke blir med i vanlige pusher før lansering. Branchen flettes inn i `main` i samme push som `noindex` fjernes (steg 3 i LANSERING.md). aktuelt.html får sine felt når både `aktuelt` og `deling` er flettet inn.
- **Ikke nå:** egne sider per Aktuelt-sak. Enkeltsaker deles foreløpig ved å laste opp bildet direkte i Facebook-innlegget, med lenke til nettsiden.

## Interne dokumenter publiseres ikke (besluttet 2026-12-17)

- GitHub Pages publiserte alle `.md`-filer i lageret, både som `.md` og som egne `.html`-sider (f.eks. `BYGGEPLAN.html`). Funnet 2026-12-17.
- Løsning: `_config.yml` i roten med `exclude` for `*.md` og de konkrete dokumentene (BYGGEPLAN, CLAUDE, LANSERING, DNS-OPPSETT, SAMARBEIDSRUTINE, PROSJEKTBRIEF). Godkjent av Anne Lene og Tonje 2026-12-17.
- Dokumentene ligger fortsatt i det offentlige lageret på github.com. Regelen om at ingenting privat skal ligge i lageret gjelder derfor fullt ut.
- Nye interne dokumenter skal være `.md`-filer, slik at de dekkes automatisk. Legg dem gjerne også inn med navn i `_config.yml`.

## Mulig fremtidig utvidelse: hudterapifaget (notert 2026-12-14)

OFA kan på sikt bli opplæringskontor også for hudterapifaget. Ikke besluttet, og ingenting skal gjøres før det blir aktuelt. Dette er en strukturendring: BYGGEPLAN.md oppdateres først, og begge (Anne Lene og Tonje) må godkjenne før push.

**Slik passer det inn (ingen ny side):**
- Ny fagseksjon på fagene-vare.html med samme oppsett som de andre fagene (tekst, bilde, «I læretiden»), og ny snarveiknapp «Hudterapi» øverst på siden.
- Rekkefølgen av seksjonene og plasseringen av stegmodellen må vurderes på nytt (se fagene-vare.html under «Sider»).

**Tekst rundt om på nettstedet:** frisør og blomsterdekoratør nevnes sammen ca. 30 steder på alle 8 sider (bl.a. beskrivelsen av OFA i bunnteksten, forsidetoppen, innledningene på For lærlinger og For bedrifter, spørsmål og svar, personvernsiden). Hvert sted må vurderes: noen skal ha med hudterapi, andre gjelder bare de to fagene.

**Må avklares først:**
- Opplæringsløpet: følger hudterapi 2+2-modellen, eller trengs en egen stegmodell? Stegmodellen gjelder i dag bare frisør og blomsterdekoratør.
- Svennebrev eller fagbrev, og hvilken prøvenemnd.
- Om faget hører under FBIE eller et annet utdanningsprogram. Det påvirker beskrivelsen av OFA og ev. navnet «Opplæringskontor for FBIE i Agder».
- Hvilke bedrifter som blir medlemmer, og om noe i medlemskapet er annerledes.

**Må skaffes:** tekst om faget, minst ett bilde til fagseksjonen (med samtykke fra de som er avbildet), og ev. galleribilder.

**Omfang:** et par arbeidsøkter når fakta, tekst og bilde er klare. Det meste av arbeidet er gjennomgangen av stedene fagene nevnes, og testing på mobil og PC.

## Avstand og størrelse – observasjoner til punkt 5

- om-ofa.html: gapet mellom bildeteksten (`.photo-credit`) og den påfølgende h2 ("OFA – Opplæringskontor...") økte fra ca. 20px til 40px da sidetopp-seksjonen ble delt ut.
- kontakt.html: gapet mellom den nye ingressen i sidetoppen og "Kontaktpersoner"-overskriften er 40px.

## Gjenstår (teknisk rydding, egen runde)

- **Gjennomført 2026-12-14 – WebP-konvertering og rydding:**
  - Bilder i bruk er konvertert til WebP uten metadata: `ansatte-gruppe-web.webp` (1400 × 933, 168 → 48 KB) og `ofa-lokaler-web.webp` (1400 × 787, 179 → 66 KB) på om-ofa.html.
  - Logoene er WebP (tapsfri, med gjennomsiktig bakgrunn): `ofa-logo-sort.webp` (1200 × 724, 34 KB) brukes nå både i toppen, bunnteksten og forsidetoppen. Forsiden brukte før en PNG på 5119 × 3090 px (216 KB). `fagbrev-logo.webp` (400 × 400) brukes i Fagbrev.io-knappen.
  - **Unntak:** favicon-ene (`favicon-16.png`, `favicon-32.png`) og `apple-touch-icon.png` er beholdt som PNG, fordi nettlesere og iPhone forventer PNG for slike ikoner.
  - Ubrukte filer slettet fra `images/`: de hvite logoene, de gamle PNG-logoene, `ansatte-moro-harklipp-web.jpg` og `skilt-kartheia-web.jpg`. Originalene til «moro»-bildet og skiltbildet ligger i `rabilder/`, og alle filene finnes i git-historikken.
  - Dødt CSS fjernet: `form`/`form label`/`form input, textarea` og `.hero-image-placeholder`.
- `#6a675e` er nå samlet i `--muted-text` (se Kontrastfiks over). Gjør `#e0dcd3` (border-/bakgrunnsfargen, 7 hardkodede forekomster per nå) om til en tilsvarende CSS-variabel (f.eks. `--border`).
- Rett skriftvekt i `.tidslinje-steg` slik at den bruker samme font (Poppins) som resten av de fete elementene i komponenten, eller dokumenter bevisst hvorfor den skal bruke brødtekstfonten.
- Vurder nytt navn på `.fag-section`, siden den i praksis brukes som en generell rammeseksjon (ikke bare for "fag"-sider) rundt flere seksjonstyper (tekstseksjon, tekstkort, tidslinje).

## Forslag til rekkefølge (ikke bindende)

1. Kontrastfiks `.photo-credit` – liten og isolert, kan gjøres først og alene.
2. Sidetopp-underside – ny klasse på de 7 undersidene.
3. Personkort – legg til telefon i for-laerlinger.html.
4. Kontaktboks på kontakt.html.
5. Felles skala for avstander og skriftstørrelser: egne CSS-variabler for avstander (f.eks. `--space-xs/sm/md/lg/xl`) og for skriftstørrelser (h1, h2, h3, brødtekst, små tekster), brukt av `.snarveier`, `.tidslinje`, `.tidslinje ul`, `.card-grid`, `.kontaktboks`, `.footer-inner` og overskrifter/tekst generelt i stedet for frittstående rem-verdier.
   - Når vi kommer hit: bruker gir en liste over hva som ikke er bra med dagens avstander/skriftstørrelser. Basert på den listen foreslås konkrete skalaverdier, forslaget vises, og det ventes på godkjenning før noe endres.
6. Footer: sosiale medier-tekstlenker (alle 8 sider, gjennomført) + nytt avsnitt i personvern.html (gjennomført).
7. Plassholder/SJEKK-opprydding (aktuelt.html, personvern.html, kontakt.html, footer).
8. Teknisk rydding (dødt CSS – gjennomført 2026-12-14; skriftvekt i tidslinje, navn på `.fag-section`).
9. WebP-konvertering – gjennomført 2026-12-14.
10. Rett før lansering: sjekk om `aktuelt`-branchen har minst én ekte sak (endret fra to 2026-12-17). Hvis ja: flett branchen inn i `main` (menylenkene og ny menygrense ligger klar på branchen, så alt kommer med i samme push). Hvis nei: la branchen stå urørt og ikke flett den inn ennå.
11. Ved selve lanseringen: fjern `noindex`-taggen fra alle 8 sider og oppdater `robots.txt`, samtidig som punkt 10 sjekkes – de to bør gjøres i samme push.

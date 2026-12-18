# Sjekkliste for lansering

Dette er oppgavene som må gjøres idet nettsiden lanseres for alvor (blir synlig og søkbar for publikum). Se også BYGGEPLAN.md, særlig seksjonene "Lansering – noindex og publiseringsmekanikk" og "Aktuelt-siden", for bakgrunn og begrunnelse.

## Rekkefølge for lansering (besluttet 2026-12-14)

1. **Avklar og flytt til eget domene** (se punktet om eget domene under).
   - **Domenet er kjøpt (notert 2026-12-14):** `ofagder.no`, kjøpt hos domene.no.
   - **Drift besluttet 2026-12-14:** nettsiden blir liggende på GitHub Pages (ikke webhotell). `ofagder.no` skal pekes dit. Gjenstår: koble domenet til nettsiden. **Oppskrift: se DNS-OPPSETT.md.**
   - **Tidspunkt (notert 2026-12-17):** DNS-endringen (steg 2 og 3 i DNS-OPPSETT.md) gjøres **dagen før lansering**, fordi både DNS og HTTPS kan ta opptil 24 timer. Ta skjermbilde av DNS-oppsettet først (steg 0).
2. **Oppdater personvernsiden** med ny driftsleverandør/domene, hvis det endres.
   - **Sjekket 2026-12-17:** siden sier allerede at GitHub drifter nettsiden og logger IP-adressen til alle besøkende. Den nevner ikke at GitHub eies av Microsoft. Forslag til ny første setning i avsnittet om logger: «Nettsiden driftes av det amerikanske selskapet GitHub, Inc., som eies av Microsoft, gjennom tjenesten GitHub Pages.» Endringen gjelder personvern, så begge må godkjenne før push. Oppdater også «Sist oppdatert».
   - **Overføring til USA (sjekket 2026-12-17):** GitHubs personvernerklæring (gjeldende fra 27.04.2026) sier at GitHub vanligvis bruker EU-kommisjonens standard personvernbestemmelser (2021/914), og at GitHub i tillegg er sertifisert under EU–USA Data Privacy Framework. Den offisielle deltakerlisten (dataprivacyframework.gov/list) viser «GitHub», San Francisco, som aktiv deltaker i EU–USA-rammeverket, med neste fornyelse 03.08.2027.
   - **Sjekk hvert år etter august** at GitHub fortsatt står som aktiv i listen. Står GitHub ikke der lenger, må setningen om rammeverket på personvernsiden endres.
3. **Fjern `noindex` og oppdater `robots.txt`.** Søkemotorene skal ikke slippes inn før siden ligger på det endelige domenet.

**Testen med referansegruppen er gjennomført** (2026-12-02–10), og resultatene er tatt hensyn til i endringene som er gjort etter testen.

**Hindrer ikke lansering:** Aktuelt, flere sitater og oppdatering av teksten om Tonje. Disse kan gjøres før eller etter lansering.

- [x] **Steg 3 – gjennomført 2026-12-18:** fjernet `noindex, nofollow` fra alle 8 innholdssider (index.html, om-ofa.html, fagene-vare.html, for-laerebedrifter.html, for-laerlinger.html, kontakt.html, personvern.html, aktuelt.html), slik at nettstedet blir synlig i søkemotorer.
  - **Unntak:** `404.html` beholder `noindex, nofollow` for alltid. Det er vanlig praksis for feilsider, og hindrer at feilsiden selv dukker opp som treff i søk.
- [x] **Steg 3 – gjennomført 2026-12-18:** `robots.txt` tillater nå alt (`Allow: /`) og henviser til ny `sitemap.xml`.
- [x] **Steg 3, samme push – gjennomført 2026-12-18:** flettet branchen `deling` inn i `main` (beskrivelse og felt for forhåndsvisning på alle sider, og delingsbildet `images/deling/deling-2026.jpg`). aktuelt.html fikk de samme feltene i samme push, se under.
- [x] **Felt for forhåndsvisning på aktuelt.html – gjennomført 2026-12-18.** og:title «Aktuelt», beskrivelse «Nyheter og oppdateringer fra OFA.», `og:url` `https://ofagder.no/aktuelt.html`, samme delingsbilde.
- [x] **`sitemap.xml` – lagt til 2026-12-18 (bestilt av Anne Lene).** Egen fil i prosjektroten med de 8 innholdssidene (ikke 404). `robots.txt` henviser til den.
- [x] **Steg 3, etter push – testet 2026-12-18 av Anne Lene.** Facebook Sharing Debugger (developers.facebook.com/tools/debug) gir **kjent, akseptert avvik: 403-feil ved henting av forsiden**, selv etter flere forsøk på «Scrape Again».
  - **Årsak (bekreftet via nettsøk):** dette er et kjent problem med nettsteder bak Fastly (CDN-en GitHub Pages bruker for egne domener). Fastlys automatiske bot-beskyttelse blokkerer Facebooks ekte skrape-trafikk med 403, uavhengig av `robots.txt` – feilmeldingen i Debugger om robots.txt-blokkering er misvisende. Blokkeringen skjer på CDN-nivå, før forespørselen når selve nettsiden.
  - **Bekreftet at det ikke er noe galt med nettsiden:** samme adresse testet med samme brukeragent via `curl` ga 200 OK (riktig innhold). Blokkeringen rammer altså Facebooks faktiske IP-adresser/trafikkmønster, ikke noe i koden eller `robots.txt` (som allerede tillater alt).
  - **Ingen fiks tilgjengelig uten å bryte personvernregelen:** å løse dette ville kreve et tredjeparts-CDN foran siden (f.eks. Cloudflare), noe CLAUDE.md eksplisitt ikke tillater (ingen tredjepartstjenester/CDN-er).
  - **Praktisk konsekvens:** forhåndsvisningen må testes ved å dele en ekte lenke i Messenger eller WhatsApp, ikke med Debugger-verktøyet.
  - **Bekreftet 2026-12-18 av Anne Lene:** delingsbildet (Anne Lene og Tonje) vises riktig ved deling i Messenger. Forhåndsvisningen fungerer altså i praksis, selv om Debugger-verktøyet feiler.
- [x] **`ofagder.no` registrert i Google Search Console – gjennomført 2026-12-18.** (search.google.com/search-console). Da kan dere se om Google har funnet sidene, hvilke søk som gir treff, og få varsel om feil.
  - **Verifisert via «Domene»-egenskap med en TXT-oppføring hos domene.no.** Den dekker alle varianter av adressen på én gang (http, https og www), og krever ingen endring i nettsiden: ingen kode fra Google i sidene og ingen ekstra fil i det offentlige lageret. **TXT-oppføringen skal stå permanent** hos domene.no, på samme måte som GitHub-oppføringen. Ikke slett den eller GitHub-oppføringen.
  - **Google-konto opprettet for OFA 2026-12-18** med `post@frisor-agder.no` som pålogging (ikke en privat konto), slik at både Anne Lene og Tonje kan bruke den samme kontoen.
  - Search Console legger ikke inn sporing på nettsiden, så personvernsiden trenger ikke endres.
  - `sitemap.xml` sendt inn i Search Console (Sitemaps-menyen) 2026-12-18 (med full adresse `https://ofagder.no/sitemap.xml`, siden bare filnavnet ga feilmelding i skjemaet).
- [x] **Den gamle adressen frisor-agder.no – besluttet 2026-12-17: valg B foreløpig. Hindrer ikke lansering.** Domenet og e-posten forblir som i dag. Videresending vurderes etter lansering.
  - **I dag:** domenet har ingen nettside. Adressen peker til en server som ikke svarer, så besøkende får en feilmelding. Domenet brukes til e-post (`post@frisor-agder.no` via Microsoft 365), og DNS styres et annet sted enn domene.no.
  - **Viktig:** domenet må beholdes og fornyes så lenge e-posten bruker det, og e-postoppføringene (MX) må ikke røres.
  - **Det går ikke** å koble frisor-agder.no direkte til GitHub Pages i tillegg, fordi en GitHub Pages-side bare kan ha ett eget domene.
  - **Til vurdering etter lansering – videresending:** be den som styrer DNS for frisor-agder.no sette opp en fast videresending (301) av `frisor-agder.no` og `www.frisor-agder.no` til `https://ofagder.no`. Sjekk at den også virker for `https://`, ellers får besøkende en sikkerhetsadvarsel. Mange enkle videresendinger hos domeneleverandører virker bare for `http://`.
  - **Senere, eget spørsmål:** om e-posten skal flyttes til `@ofagder.no`. Det vil kreve endring av e-postadressen på alle sidene og i personvernsiden.
- [ ] **Etter lansering: oppdater adressen til `https://ofagder.no` disse stedene** (Anne Lene og Tonje):
  - [ ] Facebook: nettsted under «Om»
  - [ ] Instagram: lenken i profilen
  - [ ] E-postsignaturer (begge, også på mobil)
  - [ ] Word-malen (brevmalen)
  - [ ] Google-bedriftsprofil, hvis OFA har en
  - Andre steder å vurdere: Enhetsregisteret (hjemmeside-feltet) <!-- SJEKK -->, profilen i Fagbrev.io, Agder fylkeskommunes oversikt over opplæringskontor, oppføringer i 1881/Gule sider, brosjyrer og presentasjoner.
- [x] **Aktuelt publisert 2026-12-18, godkjent av Anne Lene og Tonje.** `aktuelt`-branchen flettet inn i `main` og pushet: nytt oppsett (én seksjon per sak, nyeste øverst, valgfritt bilde i tekstbredde, «Følg oss» med vanlige lenker), Aktuelt i menyen og bunnteksten på alle sider, og menygrensen hevet fra 820 til 880 px (verifisert i ekte vindu, 879/880 px). Se BYGGEPLAN.md «Aktuelt-siden» og «Toppmeny».
  - Fotokonkurransen «Under havet» og «God jul fra OFA» har begge fått publiseringsdato 18. desember 2026 (julehilsenen ligger øverst inntil den erstattes med en ny sak etter jul).
- [x] Gå gjennom alle `<!-- SJEKK -->`-markeringer i kodebasen og bekreft at informasjonen stemmer (telefon, org.nr., priser, frister, prosesser), eller rett den. Fjern markeringen når innholdet er bekreftet.
  - **Gjennomført 2026-12-14, bekreftet av Anne Lene:** alle fire merkene er fjernet.
    - Læretid «2 år i lærebedrift» (stegmodellen på fagene-vare.html og for-laerlinger.html) stemmer for begge fagene. Innledningen sier nå «Opplæringen følger vanligvis 2+2-modellen».
    - Søknadsfrist (for-laerlinger.html): 1. mars for de fleste, 1. februar for noen søkere.
    - Lønn i tidslinjen «Lærekontrakt» (for-laerebedrifter.html) er skrevet om i tråd med FAQ-svaret: lønnen avtales i arbeidsavtalen og følger vanligvis tariffsatsene.
  - Nytt faktainnhold som ikke er bekreftet, skal fortsatt merkes `<!-- SJEKK -->` (se CLAUDE.md).
- [x] Skriv ordentlig alt-tekst for frisørfaget- og blomsterdekoratørfaget-bildene på fagene-vare.html. **Gjennomført 2026-12-14:** «Frisørlærling legger folie i håret til en kunde» og «Nærbilde av stifteteknikk på peon».
- [x] **Gjennomført 2026-12-14:** 9 bilder (6 frisør, 3 blomster) er lagt inn, med alt-tekst, bildetekst og fotograf. Samtykke foreligger. Galleriet og lenkene til det vises nå. Legg inn bilder i galleriet «Fra hverdagen vår» på om-ofa.html (minst noen bilder, for å vise det tiltenkte resultatet). Galleriet og alle lenkene til det (fagene-vare.html, for-laerlinger.html, snarveiknappen på om-ofa.html) er bevisst skjult til da – se CLAUDE.md for fremgangsmåte og krav om samtykke.
- [ ] **Steg 1 og 2:** domenet `ofagder.no` er kjøpt hos domene.no (2026-12-14). **Besluttet 2026-12-14: nettsiden blir liggende på GitHub Pages, og domenet skal pekes dit.** Personvernsiden nevner GitHub Pages som driftsleverandør, men ikke domenet, og trenger derfor trolig ingen endring. Les den likevel gjennom ved overgangen. (Opprinnelig punkt: avklar om nettsiden fortsatt driftes av GitHub Pages eller flyttes til et webhotell.) Ved flytting skal avsnittet om logger i personvern.html skrives om med ny driftsleverandør, og avsnittet om overføring til USA vurderes på nytt.
- [x] **Publisert 2026-12-16 (godkjent av Anne Lene og Tonje):** portrettet av Eva Moi står ved sitatet på om-ofa.html. Samtykke foreligger for både sitatet og portrettet.
- [x] **Avklart 2026-12-14:** WebP-konverteringen og fjerning av ubrukte filer og dødt CSS er gjort før lansering. Resten av «Gjenstår» i BYGGEPLAN.md (CSS-variabel for `#e0dcd3`, skriftvekt i tidslinjen, navn på `.fag-section`, felles skala for avstander) er teknisk rydding som ikke synes for besøkende, og hindrer ikke lansering. Vurder om gjenstående punkter i BYGGEPLAN.md ("Gjenstår" og "Forslag til rekkefølge") bør fullføres før lansering, eller kan tas etterpå.
- [ ] **Hindrer ikke lansering.** Oppdater beskrivelsen av Tonje på om-ofa.html: hun tar i dag (2026-12) utdanning som yrkesfaglærer i FBIE. Når hun er ferdig utlært (juni 2027), må teksten «og tar utdanning som yrkesfaglærer i frisør, blomster, interiør og eksponeringsdesign (FBIE)» rettes til at hun er ferdig utdannet yrkesfaglærer.

## Etter testen: forslag fra designgjennomgangen

Designgjennomgang gjort 2026-12-02 (i Claude Design) på versjonen som ble sendt ut på test. Ingenting av dette skal gjøres før testresultatene foreligger 2026-12-10. Vurder forslagene sammen med testresultatene og velg hvilke som skal gjennomføres. Store endringer (meny, knappereglene) må godkjennes av begge, og regler som endres skal oppdateres i CLAUDE.md/BYGGEPLAN.md først.

**Design, viktigste først:**

- [x] **Høy – Forsiden mangler bilder og mennesker.** **Gjennomført 2026-12-10:** bakgrunnsbilde i toppdelen og mer tekst i lenkekortene (se «Innspill underveis»). Toppen er bare logoen i stort format, og de tre boksene har én kort setning hver. Forslag: ta inn den planlagte bildestripen (`forside: true`) eller ett stort bilde fra hverdagen, og gi boksene litt mer innhold.
- [x] **Høy – Menyen tar mye plass på mobil.** **Gjennomført 2026-12-10:** hamburgermeny med «Meny»-knapp under 820 px (se punktet under «Innspill underveis» og BYGGEPLAN.md «Toppmeny»). Den går over to linjer og bruker ca. 165 px øverst på hver side før innholdet starter. Forslag: vurder en kompakt meny, f.eks. en «Meny»-knapp.
- [x] **Gjennomført 2026-12-14 (godkjent av Anne Lene og Tonje):** på mobil vises snarveiene som lyse grå knapper med kant, to i bredden, med kortere knappetekster (Medlemsfordeler, Lærlingtilskudd, Dette får du). Knappereglen i CLAUDE.md og type 7 i BYGGEPLAN.md er oppdatert. **Middels – Snarveiknappene blir tunge på mobil.** For bedrifter har fire fylte knapper i fire rader, Om OFA fem knapper i tre rader. Forslag: en lettere stil på mobil (f.eks. en lenkeliste). Krever endring av knappereglen i CLAUDE.md.
- [x] **Avsluttet 2026-12-14:** Anne Lene og Tonje har bestemt at ujevn høyde på boksene er greit. **Middels – Boksene har mye luft og ujevn tekstmengde.** I «Dette får dere som medlem» (for-laerebedrifter.html) varierer tekstene fra to til tolv linjer, så noen bokser blir nesten tomme på PC. Forslag: jevnere tekstlengde og litt mindre luft over overskriftene i `.card`.
- [x] **Gjennomført 2026-12-14:** `.photo-credit` er økt fra 12 til ca. 14 px (0,875rem) på hele nettstedet. **Middels – Bildetekstene er små.** `.photo-credit` er 12 px grå kursiv, også for beskrivende bildetekster med navn. Kontrasten holder, men størrelsen gjør dem tunge å lese på mobil. Forslag: ca. 14 px for hele stilen.
- [x] **Gjennomført 2026-12-14:** flyttet til etter salgsfaget, med `<h2>`-overskrift. **Lav – Stegmodellen står midt mellom fagene** på fagene-vare.html («Veien til fag- og svennebrev» ligger mellom blomsterdekoratør og salgsfaget). Forslag: flytt den etter salgsfaget, eller før fagene.
- [x] **Gjennomført 2026-12-14:** kontaktkortene på kontakt.html og for-laerlinger.html er venstrejustert (regelen `.contact-card { text-align: center }` er fjernet). Kontaktboksen på forsiden er fortsatt sentrert med vilje. **Lav – Sentrert tekst i kontaktkortene** på kontakt.html og for-laerlinger.html, mens resten av nettstedet er venstrejustert. Forslag: venstrejuster.
- [x] **Gjennomført 2026-12-14:** sitatet fra Eva Moi står nå i den høyre delen (se sitatpunktet under). **Lav – Tom høyre halvdel øverst på Om OFA (PC).** Innledningen står i venstre halvdel. Forslag: bruk plassen, f.eks. til snarveiknappene.
- [x] **Lav – Knappestil for lenker til andre sider.** **Løst for forsiden 2026-12-10:** «Ta kontakt»-knappen er erstattet av tekstlenken «Ta kontakt →» i «Lurer du på noe?». «Ta kontakt» på forsiden er en fylt knapp (`.btn`), men reglene sier at fylte knapper er snarveier på samme side. Avklar hvilken stil interne lenker til andre sider skal ha.

**Tekst som ikke henger helt sammen (oppdaget under gjennomgangen):**

- [x] **Gjennomført 2026-12-14:** heter nå «Andre veier til fag- og svennebrev» (snarvei: «Andre veier til fagbrev»), og punktet «Andre veier til fag/svennebrev» i listen heter «Lærlinger som ikke kommer rett fra Vg2?». for-laerebedrifter.html: snarveiknappen og overskriften het «Opplæringsløp for voksne», mens for-laerlinger.html nå sier «Andre veier til fagbrev». Vurder samme ordlyd.
- [x] **Gjennomført 2026-12-14:** endret til «Valgte du en annen vei på videregående, eller har du jobbet med noe annet? Du kan fortsatt bli frisør eller blomsterdekoratør.» fagene-vare.html: teksten under stegmodellen sa «Har du tatt andre fag på videregående og/eller er voksen?» – samme tema som endringene på For lærling.
- [x] **Gjennomført 2026-12-14:** begge e-postadressene i teksten og telefonnummeret er nå lenker. personvern.html: e-postadressen i teksten var ikke en lenke, slik den er ellers på nettstedet.

### Innspill underveis

Tips til endringer som dukker opp mens testen pågår. Nye punkter legges nederst, med dato. Lageret er offentlig: ikke skriv navn, personopplysninger eller interne vurderinger her – slike notater legges i OneDrive-mappen.

<!-- Nye innspill under denne linjen, f.eks.: - [ ] 2026-12-03: Kort beskrivelse av endringen. -->

- [x] 2026-12-02: **Gjennomført 2026-12-10 (lys forside med innhold fra forslag C).** Vurder de tre forsideforslagene fra Claude Design (lerretet fra designgjennomgangen) sammen med testresultatene, og velg ett av dem eller en blanding.
  - **Forslag A – «To innganger»:** overskrift og bilde øverst, deretter to store bokser, «For lærling og foresatte» og «For bedrifter», med tre fordeler hver. Så følger fagene med bilder, kortversjon av stegmodellen og «Lurer du på noe?» med kontaktpersonene. Krever ny seksjonstype og ny mobilmeny («Meny»-knapp).
  - **Forslag B – «Trygghet og fortelling»:** stor overskrift og bildestripe med de tre fagene øverst. Deretter «Hva gjør et opplæringskontor?» i tre spalter (lærlingen, foresatte, bedriften), fagene som liste og «Hvem møter du?». Krever ny seksjonstype og ny mobilmeny. Teksten til foresatte er ny og må sjekkes, blant annet hva som kan sies til foresatte når lærlingen er over 18 år.
  - **Forslag C – samme struktur:** meny, sider og tone som i dag. Logo og innledning står ved siden av et bilde fra hverdagen. Boksene får lys bakgrunn, mer tekst og rekkefølgen For lærling, For bedrifter, Fagene våre. Nederst står «Lurer du på noe?» med telefonnummer og «Ta kontakt». Krever ingen nye seksjonstyper. Vist i tre fargevarianter: mørk (dagens palett snudd), salvie og sand, og plomme og rosé.
  - **Den mørke varianten av forslag C ble vurdert** (2026-12-02). Salvie- og plommevariantene er lagt bort. Mørk variant: bakgrunn `--text` (#2C221E), lys tekst `--bg` (#FBF9F5), hvit logo, terrakotta (`--accent`) bare i streker og knapper fordi den er for svak som tekstfarge på mørk bakgrunn (4,3:1), og knapper i `--accent-dark` med hvit tekst. Må godkjennes av begge før den bygges.
  - Felles for alle: bildetekster ca. 14 px, og bare bilder som allerede ligger på nettsiden.
  - **Besluttet 2026-12-10:** Den mørke varianten er forkastet. Designet fra testen beholdes, og forsiden bygges lys. Fra forslag C tas med: lenkekortene i rekkefølgen For lærling, For bedrifter, Fagene våre, med 2–3 setninger hver, og «Lurer du på noe?» med kontaktboks, telefonnummer og lenken «Ta kontakt →» i stedet for dagens «Ta kontakt»-knapp. Bildet ved siden av logoen erstattes av bakgrunnsbildet i toppdelen (se punktet 2026-12-10 under). Forslag A og B er lagt bort.
- [x] 2026-12-02: **Gjennomført 2026-12-10 (forsiden og bunnteksten på alle sider).** Rett ingressen under logoen på forsiden (index.html). Salgsfaget skal ut: OFA er et kontor for frisører og blomsterdekoratører, ikke for salg generelt. Salgsfaget som fagbrev nr. 2 kommer godt nok fram på de andre sidene.
  - Ny tekst: «Vi følger opp lærlinger og lærebedrifter innen blomsterdekoratør og frisørfaget i hele Agder - fra læreplass til fag-/svennebrev.»
  - Samme tekst skal også rettes i bunnteksten (`.footer-tagline`) på alle sider, inkludert 404.html.
- [x] 2026-12-02: **Forkastet 2026-12-10 – designet fra testen beholdes på alle sider.** Vurder mørk bakgrunn på forsiden (index.html) og kontaktsiden (kontakt.html), og lys bakgrunn på de andre sidene. Toppteksten (header) og bunnteksten (footer) får mørk kontrast på alle sider, slik at sidene henger sammen. Designforslag for Om OFA med lys side og mørk topp- og bunntekst ligger i lerretet fra designgjennomgangen. Må godkjennes av begge (gjelder alle sider).
- [x] 2026-12-02: **Gjennomført 2026-12-10, godkjent av begge og testet på egne telefoner.** Toppen på mobil er nå 77 px (før ca. 165 px). Knappen skifter mellom «Meny» og «Lukk», Fagbrev.io står sist med en tynn strek over, Esc lukker, og uten skript vises menyen som før. Samtidig rettet: overskriften «Blomsterdekoratørfaget» på fagene-vare.html deles nå med orddeling på smale mobiler. Menyen på mobil må endres slik at den ikke går over to linjer (i dag ca. 165 px øverst på hver side). (Mørk topptekst er forkastet 2026-12-10, men menyen skal fortsatt endres.) Forslag: kompakt meny med «Meny»-knapp, se forslag A i lerretet. Gjelder alle sider – må godkjennes av begge.
  - Ønsket løsning (2026-12-02): hamburgermeny med ikonet (tre streker) og ordet «Meny» ved siden av, som i forslag A. Knappen skal fungere med tastatur og fortelle skjermlesere om menyen er åpen eller lukket (`aria-expanded`). På PC beholdes menyen som i dag.
- [ ] **Hindrer ikke lansering (flere sitater).** 2026-12-07: Legg inn sitater fra bedriftsledere og lærlinger om hva de får hos OFA. Plassering er ikke bestemt (f.eks. forsiden, For bedrifter eller For lærling). Innhent skriftlig godkjenning fra hver person før sitatet publiseres.
  - Sitatet fra Eva Moi, styreleder i OFA, er publisert på om-ofa.html. Samtykke foreligger.
  - **Seksjonstype 14 «Sitat» laget 2026-12-14** (se BYGGEPLAN.md). Eva Moi sitat står øverst på om-ofa.html: på mobil etter snarveiknappene, på PC i den høyre delen. Avsender vises som «Eva Moi» med «Styreleder og salongeier» under.
  - **Portrettet er publisert 2026-12-16.** Samtykke foreligger.
  - Flere sitater (inntil 3) kan legges i samme seksjon senere, eller i en ny seksjon av samme type på en annen side. Hvert sitat skal være skriftlig godkjent.
- [x] 2026-12-10: **Gjennomført 2026-12-10.** Bakgrunnsbilde i toppdelen på forsiden (index.html). Bildet av øvingshodet med flette og blomster («Forside»-bildet) ligger dempet bak logoen og ingressen, i full skjermbredde, og glir mykt over i lys bakgrunn nederst. Boksene og resten av siden står på vanlig bakgrunn. Lys versjon er valgt.
  - Testet først med bildet bak hele siden (lys og mørk variant), men på mobil ble motivet forstørret så mye at det ikke kjentes igjen. Derfor bare bak toppdelen.
  - Bakgrunnen rundt hodet er redigert bort på begge sider (stativ, øvingshode, søyle, skilt) og erstattet med en rolig, lys flate. Omrisset følger siluetten nøyaktig (laget med macOS sin innebygde motivgjenkjenning), så det blir ingen synlig redigeringskant.
  - Bildet gjøres litt uskarpt og blandes 60 % med `--bg`. Teksten over bildet har da kontrast på minst 5,2:1. Lagres som WebP (ca. 20 kB) uten metadata. Originalbildet skal ikke inn i lageret.
  - Bildet viser et øvingshode, ikke en person, så samtykke trengs ikke.
  - Frisyren er laget til en konkurranse og kan være et åndsverk. Samtykke foreligger, også til at navnet står på nettsiden.
  - Bildetekst (synlig, med `.photo-credit`, nederst i toppdelen eller rett under ingressen): «Frisyre: Hanna Marie Sævold - Foto: OFA». Navnet skal ikke ligge i alt-tekst, fordi bakgrunnsbildet ikke har alt-tekst og navnet skal være synlig for alle. Sjekk kontrasten mot bildet når det bygges.
  - Det rensede bildet, den ferdige WebP-filen og skriptene ligger lokalt i `rabilder/forside-bakgrunn/` (ikke i Git).
  - Lys forside er valgt (2026-12-10). Må godkjennes av begge.
- [x] 2026-12-10: **Gjennomført 2026-12-10, godkjent av begge.** «Lurer du på noe?» på forsiden skal skille seg fra de tre lenkekortene over (før hadde alle samme terrakottastrek). Valgt variant: fylt grå boks (`.kontaktboks--fylt`) uten strek, med sentrert tekst og overskrift. På PC er boksen 600 px bred og midtstilt; på mobil fyller den bredden rett etter «Fagene våre». Lenkene er mørke og understreket, fordi terrakotta blir for svakt mot grått.
  - Vurdert og valgt bort: grått bånd i full bredde (lignet fortsatt på kortene) og terrakottabånd med hvit tekst (fargen krasjet med bakgrunnsbildet i toppdelen).
  - Ny variant av Kontaktboks, ført inn i BYGGEPLAN.md (type 9). Gjelder kun forsiden.
- [x] 2026-12-10: **Gjennomført 2026-12-11.** Vurder «Vanlige spørsmål» (FAQ) for bedrifter og for lærlinger.
  - **Oppsettet er bygget 2026-12-10, godkjent av begge** (seksjonstype 13 «Spørsmål og svar» i BYGGEPLAN.md): «Lurer du på noe?» på for-laerlinger.html og «Lurer dere på noe?» på for-laerebedrifter.html, rett før «Kontakt oss», med undertittelen «Vanlige spørsmål og svar», snarveiknappen «Vanlige spørsmål» og avslutningen «Fant du ikke svaret? Ta kontakt med oss» (hopper til «Kontakt oss» på samme side). Én plassholder per side. **Seksjonene og knappene er skjult (`hidden`) til det ekte innholdet er lagt inn.**
  - **Innhold lagt inn 2026-12-11:** 9 spørsmål for lærlinger og 8 for bedrifter, tekst fra Anne Lene og Tonje. `hidden` er fjernet på seksjonene og snarveiknappene. Fagbrev.io og Udir-lenkene åpnes i ny fane. Henvisningene til «Lærlingtilskudd og andel til bedrift» lenker til den seksjonen.
  - Samtidig rettet: «Basistilskudd II» beskrives nå som tilskudd for lærlinger som ikke kommer rett fra videregående (ikke «voksne»), og «Ta kontakt» i innledningen på for-laerlinger.html hopper til «Kontakt oss» (gikk før til «Andre veier»).
  - Sjekket 2026-12-11: «Lærlingtilskudd og andel til bedrift» nevner ikke regelen om at det ikke gis tilskudd ved to sluttkompetanser (faller bort i Agder fra 2027), og regelen står ingen andre steder på nettsiden. Ingenting å endre.
  - Lenker fra «Lurer du på noe?» på forsiden (2026-12-11): «Vanlige spørsmål for lærlinger →» og «Vanlige spørsmål for bedrifter →», rett under innledningssetningen i boksen.
  - Anbefalt plassering: én FAQ på hver av sidene for-laerebedrifter.html og for-laerlinger.html, nederst rett før «Kontakt oss», med en snarveiknapp «Vanlige spørsmål» øverst. Ikke på kontakt.html – målgruppene lurer på ulike ting, og svarene bør stå der spørsmålene oppstår. Spørsmål som gjelder begge, står på begge sider (samme mønster som stegmodellen).
  - «Lurer du på noe?» på forsiden får lenker til begge FAQ-ene når de finnes. kontakt.html kan få én linje som viser vei til dem.
  - Krever ny seksjonstype («Vanlige spørsmål», `<details>`/`<summary>` uten JavaScript), som må inn i BYGGEPLAN.md og godkjennes av begge.
  - Koden er en liten jobb. Innholdet er den store: 5–8 spørsmål per målgruppe, med svar som er sjekket (ubekreftet innhold merkes `<!-- SJEKK -->`). Unngå å gjenta det som allerede står på siden. Svarene i testskjemaet kan være en kilde til spørsmål.
  - Rekkefølge: forsiden først, deretter hamburgermenyen på mobil (mens FAQ-tekstene skrives), og FAQ når tekstene er klare. Ikke nødvendig før lansering.

# Sjekkliste for lansering

Dette er oppgavene som må gjøres idet nettsiden lanseres for alvor (blir synlig og søkbar for publikum). Se også BYGGEPLAN.md, særlig seksjonene "Lansering – noindex og publiseringsmekanikk" og "Aktuelt-siden", for bakgrunn og begrunnelse.

- [ ] Fjern `noindex, nofollow` fra alle sider unntatt 404, slik at nettstedet blir synlig i søkemotorer.
  - Gjelder de 7 innholdssidene (index.html, om-ofa.html, fagene-vare.html, for-laerebedrifter.html, for-laerlinger.html, kontakt.html, personvern.html) – og aktuelt.html når den er flettet inn igjen, se under.
  - **Unntak:** `404.html` skal beholde `noindex, nofollow` for alltid. Det er vanlig praksis for feilsider, og hindrer at feilsiden selv dukker opp som treff i søk.
- [ ] Oppdater eller fjern `robots.txt` (ligger i prosjektroten og disallower i dag alt med `Disallow: /`).
- [ ] Sjekk `aktuelt`-branchen: er lanseringsbetingelsen oppfylt (minst to ekte, publiserte saker)?
  - Hvis ja: flett `aktuelt`-branchen inn i `main`, og legg tilbake menylenkene (header-nav og footer-sidelenker) til Aktuelt på alle 8 sider, i samme push.
  - Rett plassholderteksten i aktuelt.html om Instagram-innhold til en ren lenke før fletting – den er i strid med regelen om at sosiale medier kun skal lenkes til, aldri innebygges (se CLAUDE.md).
  - Hvis nei: la aktuelt.html bli liggende på egen branch, og vent til neste lanseringsvurdering.
- [ ] Gå gjennom alle `<!-- SJEKK -->`-markeringer i kodebasen og bekreft at informasjonen stemmer (telefon, org.nr., priser, frister, prosesser), eller rett den. Fjern markeringen når innholdet er bekreftet.
- [ ] Bytt ut det gjenstående plassholderbildet på fagene-vare.html (salgsfaget) med et ekte bilde (samtykke og bruksrett avklart med bedriften). Frisørfaget og blomsterdekoratørfaget er ferdig (2026-11-30). Bruk samme oppsett: bildet i `<figure>` med en bildetekst (`<figcaption class="photo-credit">`) under, f.eks. navn og lærebedrift/rolle.
- [ ] Skriv ordentlig alt-tekst for frisørfaget- og blomsterdekoratørfaget-bildene på fagene-vare.html (står foreløpig som `[Plassholder: ...]`).
- [ ] Skriv ordentlig bildetekst for blomsterdekoratørfaget-bildet på fagene-vare.html (står foreløpig som `[Plassholder: bildetekst blomsterdekoratørfaget]`).
- [ ] Legg inn bilder i galleriet «Fra hverdagen vår» på om-ofa.html (minst noen bilder, for å vise det tiltenkte resultatet). Galleriet og alle lenkene til det (fagene-vare.html, for-laerlinger.html, snarveiknappen på om-ofa.html) er bevisst skjult til da – se CLAUDE.md for fremgangsmåte og krav om samtykke.
- [ ] Ved overgang til eget domene: avklar om nettsiden fortsatt driftes av GitHub Pages (eget domene peker dit) eller flyttes til et webhotell. Ved flytting skal avsnittet om logger i personvern.html skrives om med ny driftsleverandør, og avsnittet om overføring til USA vurderes på nytt.
- [ ] Vurder om gjenstående punkter i BYGGEPLAN.md ("Gjenstår" og "Forslag til rekkefølge") bør fullføres før lansering, eller kan tas etterpå.

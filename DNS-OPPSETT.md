# Oppskrift: koble ofagder.no til nettsiden (GitHub Pages)

Besluttet 2026-12-14: nettsiden blir liggende på GitHub Pages, og domenet `ofagder.no` (kjøpt hos domene.no) skal pekes dit. Etter oppsettet vises nettsiden på `https://ofagder.no`, og `www.ofagder.no` sendes automatisk videre dit.

Verdiene under er hentet fra GitHubs dokumentasjon 2026-12-14 («Managing a custom domain for your GitHub Pages site» og «Verifying your custom domain for GitHub Pages» på docs.github.com). Sjekk dem raskt der før dere legger dem inn, i tilfelle GitHub har endret noe.

**Hvem gjør hva:** stegene krever innlogging hos GitHub (som eier av organisasjonen OFAAgder) og hos domene.no, så de må gjøres av Anne Lene eller Tonje. Claude kan sjekke underveis om oppføringene er riktige og om nettsiden svarer.

**Rekkefølgen er viktig.** GitHub anbefaler å verifisere domenet og legge det inn i lageret *før* DNS-oppføringene som peker til GitHub legges inn. Ellers kan i verste fall andre koble egne GitHub-sider til underdomener av ofagder.no.

**Tidspunkt: gjør steg 2 og 3 dagen før lansering.** Både DNS-endringene og sikkerhetssertifikatet for HTTPS kan ta opptil 24 timer (ofte går det mye raskere). Da rekker alt å komme på plass før lanseringsdagen, og dere har tid til å rette feil. Steg 0 (skjermbilde) og steg 1 (verifisering) endrer ingenting på nettsiden og kan gjøres når som helst før.

**Gjør steg 2 og 3 samme dag, rett etter hverandre.** Så snart domenet er lagt inn i lagerets Pages-innstillinger (steg 2), sender GitHub alle som besøker den gamle adressen `ofaagder.github.io/ofa-nettside` videre til `ofagder.no`. Er DNS-oppføringene hos domene.no (steg 3) ikke på plass da, får de en feilside i stedet for nettsiden – også alle som har den gamle lenken. Velg en dag dere har tid til å følge med.

## Steg 0: Ta skjermbilde av DNS-oppsettet før dere endrer noe

1. Logg inn på domene.no og åpne DNS-innstillingene for `ofagder.no`.
2. Ta skjermbilde av **hele** listen med oppføringer (rull ned hvis den er lang, og ta flere bilder ved behov).
3. Lagre skjermbildene i OneDrive-mappen for nettsiden, merket med dato. **Ikke** legg dem i lageret.
4. Da kan dere sette alt tilbake slik det var hvis noe går galt.

**Slik så oppsettet ut utenfra 2026-12-17** (domene.no sitt standardoppsett, slått opp av Claude). Skjermbildet kan vise flere oppføringer enn dette:

| Type | Navn (vert) | Verdi |
|---|---|---|
| A | `@` | `151.249.121.25` (domene.no sin parkeringsside) |
| A | `www` | `151.249.121.25` |
| MX | `@` | `mx1.no1.essentialhosting.net` (e-post hos domene.no) |
| TXT | `@` | `v=spf1 a mx include:_spf.reliablemail.org ~all` (regel for e-post) |

OFA bruker ikke e-post på `ofagder.no` i dag (e-posten går på frisor-agder.no). MX- og TXT-oppføringene for e-post kan likevel bli stående. De påvirker ikke nettsiden.

## Steg 1: Verifiser domenet i GitHub-organisasjonen

1. Logg inn på github.com.
2. Klikk på profilbildet øverst til høyre → **Organizations** → **OFAAgder** → **Settings** (ligger fanen skjult, finnes den under «…»).
3. I menyen til venstre, under «Code, planning, and automation»: velg **Pages**.
4. Klikk **Add a domain**, skriv `ofagder.no` og klikk **Add domain**.
5. GitHub viser nå en **TXT-oppføring** med et navn og en verdi. La siden stå åpen.
6. Logg inn på domene.no i en ny fane, åpne DNS-innstillingene for `ofagder.no` og legg inn TXT-oppføringen:

   | Type | Navn (vert) | Verdi |
   |---|---|---|
   | TXT | `_github-pages-challenge-OFAAgder` | (kopier verdien GitHub viser) |

   Noen DNS-paneler vil ha hele navnet, `_github-pages-challenge-OFAAgder.ofagder.no`. Andre legger til `.ofagder.no` selv. Sjekk hva domene.no forventer, slik at navnet ikke blir dobbelt.
7. Gå tilbake til GitHub og klikk **Verify**. Det kan ta fra noen minutter til 24 timer før GitHub ser oppføringen. Har du lukket siden: klikk på de tre prikkene ved domenet → **Continue verifying** → **Verify**. Claude kan sjekke om oppføringen er synlig utenfra før du klikker.
8. **TXT-oppføringen skal stå permanent.** GitHub sier at den må bli liggende for at domenet skal forbli verifisert. Den beviser at domenet er vårt og hindrer at andre kobler egne GitHub-sider til ofagder.no. Ikke slett den, heller ikke ved senere opprydding i DNS.
9. **Ikke gå videre til steg 2 før GitHub viser domenet som verifisert.** GitHub anbefaler å verifisere domenet før det legges inn i lageret.

## Steg 2: Legg inn domenet i lageret

**Gjør steg 3 rett etter dette steget** (se advarselen øverst).

1. Gå til lageret **OFAAgder/ofa-nettside** → **Settings** → **Pages** (i menyen til venstre).
2. Under **Custom domain**: skriv `ofagder.no` og klikk **Save**.
3. GitHub lager da selv en commit som legger til en fil som heter `CNAME` i lageret. **Si fra til Claude etterpå**, så henter Claude den ned (`git pull`) før neste endring. Ellers kan neste push feile.
4. GitHub vil vise en feilmelding om at DNS ikke er riktig satt opp. Det er ventet: den forsvinner etter steg 3.

## Steg 3: Legg inn DNS-oppføringene hos domene.no

Åpne DNS-innstillingene for `ofagder.no` hos domene.no.

**Først: fjern standardoppføringer.** domene.no legger ofte inn oppføringer som peker til en «parkeringsside» eller et webhotell. Slett eksisterende A-, AAAA- og CNAME-oppføringer for `@` (selve domenet, kan også stå tomt eller som `ofagder.no`) og for `www`. Per 2026-12-17 gjelder det de to A-oppføringene som peker til `151.249.121.25` (se steg 0). **Ikke** slett TXT-oppføringen fra steg 1, og ikke slett MX-oppføringer hvis det er satt opp e-post på domenet.

**Legg deretter inn disse ni oppføringene** (i tillegg til TXT-oppføringen fra steg 1, som skal bli liggende):

| Type | Navn (vert) | Verdi |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `ofaagder.github.io` |

- **Navnet `@`** betyr selve domenet. Hos noen leverandører skal feltet stå tomt i stedet.
- **CNAME for `www`** er det som gjør at `www.ofagder.no` sendes videre til `https://ofagder.no`. GitHub lager videresendingen selv når både `@`-oppføringene og `www`-oppføringen er riktige. Det skal bare være **én** oppføring for `www`: ekstra A-, AAAA- eller CNAME-oppføringer for `@` eller `www` kan hindre GitHub i å lage sikkerhetssertifikatet (HTTPS).
- **CNAME-verdien** er `ofaagder.github.io` – uten `/ofa-nettside` og uten `https://`. Noen paneler vil ha et punktum til slutt (`ofaagder.github.io.`); det er i så fall riktig.
- **TTL** (levetid) kan stå på standardverdien.
- **Ikke** legg inn en jokeroppføring (`*`). GitHub advarer sterkt mot det, fordi det gjør det mulig for andre å overta underdomener.

## Steg 4: Vent, og slå på HTTPS

1. DNS-endringer kan ta opptil 24 timer før de virker overalt (ofte går det mye raskere).
2. Gå til lageret → **Settings** → **Pages**. Når GitHub melder at DNS-sjekken er godkjent, og valget **Enforce HTTPS** blir tilgjengelig, **huk av for Enforce HTTPS**. Det kan ta opptil 24 timer før valget kan velges, fordi GitHub først må lage et sikkerhetssertifikat for domenet. Er valget grått: vent og prøv igjen senere.
3. Har valget ikke kommet etter 24 timer: si fra til Claude før dere endrer noe. Den vanligste årsaken er en ekstra oppføring for `@` eller `www` (se steg 3).
4. **Si fra til Claude**, så sjekker Claude:
   - at DNS-oppføringene er riktige, og at TXT-oppføringen fra steg 1 fortsatt står
   - at `https://ofagder.no` viser nettsiden, med stilark og bilder, og med gyldig sertifikat (hengelås i nettleseren)
   - at alle disse adressene havner på `https://ofagder.no`:

     | Adresse | Skal havne på |
     |---|---|
     | `http://ofagder.no` | `https://ofagder.no` |
     | `http://www.ofagder.no` | `https://ofagder.no` |
     | `https://www.ofagder.no` | `https://ofagder.no` |
     | `https://ofaagder.github.io/ofa-nettside/` | `https://ofagder.no` |

   - at undersider, galleri og menyen virker på mobil og PC

## Etterpå

- **Steg 2 i lanseringsrekkefølgen (LANSERING.md):** les gjennom personvernsiden. Den nevner GitHub Pages som driftsleverandør. Forslag om å nevne Microsoft som eier av GitHub ligger i LANSERING.md.
- **Steg 3:** fjern `noindex` og oppdater `robots.txt` – først når nettsiden virker på `https://ofagder.no`.
- Nettsiden har ingen lenker som avhenger av den gamle adressen (sjekket 2026-12-14), så koden trenger ikke endres for overgangen.

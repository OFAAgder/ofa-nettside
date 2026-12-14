# Oppskrift: koble ofagder.no til nettsiden (GitHub Pages)

Besluttet 2026-12-14: nettsiden blir liggende på GitHub Pages, og domenet `ofagder.no` (kjøpt hos domene.no) skal pekes dit. Etter oppsettet vises nettsiden på `https://ofagder.no`, og `www.ofagder.no` sendes automatisk videre dit.

Verdiene under er hentet fra GitHubs dokumentasjon 2026-12-14 («Managing a custom domain for your GitHub Pages site» og «Verifying your custom domain for GitHub Pages» på docs.github.com). Sjekk dem raskt der før dere legger dem inn, i tilfelle GitHub har endret noe.

**Hvem gjør hva:** stegene krever innlogging hos GitHub (som eier av organisasjonen OFAAgder) og hos domene.no, så de må gjøres av Anne Lene eller Tonje. Claude kan sjekke underveis om oppføringene er riktige og om nettsiden svarer.

**Rekkefølgen er viktig.** GitHub anbefaler å verifisere domenet og legge det inn i lageret *før* DNS-oppføringene som peker til GitHub legges inn. Ellers kan i verste fall andre koble egne GitHub-sider til underdomener av ofagder.no.

**Gjør steg 2 og 3 samme dag, rett etter hverandre.** Så snart domenet er lagt inn i lagerets Pages-innstillinger (steg 2), sender GitHub alle som besøker den gamle adressen `ofaagder.github.io/ofa-nettside` videre til `ofagder.no`. Er DNS-oppføringene hos domene.no (steg 3) ikke på plass da, får de en feilside i stedet for nettsiden – også alle som har den gamle lenken. Velg en dag dere har tid til å følge med, og regn med at nettsiden kan være utilgjengelig i opptil noen timer mens DNS-endringene sprer seg. Steg 1 (verifiseringen) endrer ingenting på nettsiden og kan gjøres når som helst før.

## Steg 1: Verifiser domenet i GitHub-organisasjonen

1. Logg inn på github.com.
2. Klikk på profilbildet øverst til høyre → **Your organizations** → **OFAAgder** → **Settings**.
3. I menyen til venstre, under «Code, planning, and automation»: velg **Pages**.
4. Klikk **Add a domain**, skriv `ofagder.no` og klikk **Add domain**.
5. GitHub viser nå en **TXT-oppføring** med et navn og en verdi. La siden stå åpen.
6. Logg inn på domene.no i en ny fane, åpne DNS-innstillingene for `ofagder.no` og legg inn TXT-oppføringen:

   | Type | Navn (vert) | Verdi |
   |---|---|---|
   | TXT | `_github-pages-challenge-OFAAgder` | (kopier verdien GitHub viser) |

   Noen DNS-paneler vil ha hele navnet, `_github-pages-challenge-OFAAgder.ofagder.no`. Andre legger til `.ofagder.no` selv. Sjekk hva domene.no forventer, slik at navnet ikke blir dobbelt.
7. Gå tilbake til GitHub og klikk **Verify**. Det kan ta fra noen minutter til 24 timer før GitHub ser oppføringen. Har du lukket siden: klikk på de tre prikkene ved domenet → **Continue verifying** → **Verify**.
8. **TXT-oppføringen skal ligge der for alltid.** Den beviser at domenet er vårt. Ikke slett den.

## Steg 2: Legg inn domenet i lageret

**Gjør steg 3 rett etter dette steget** (se advarselen øverst).

1. Gå til lageret **OFAAgder/ofa-nettside** → **Settings** → **Pages** (i menyen til venstre).
2. Under **Custom domain**: skriv `ofagder.no` og klikk **Save**.
3. GitHub lager da selv en commit som legger til en fil som heter `CNAME` i lageret. **Si fra til Claude etterpå**, så henter Claude den ned (`git pull`) før neste endring. Ellers kan neste push feile.
4. GitHub vil vise en feilmelding om at DNS ikke er riktig satt opp. Det er ventet: den forsvinner etter steg 3.

## Steg 3: Legg inn DNS-oppføringene hos domene.no

Åpne DNS-innstillingene for `ofagder.no` hos domene.no.

**Først: fjern standardoppføringer.** domene.no legger ofte inn oppføringer som peker til en «parkeringsside» eller et webhotell. Slett eksisterende A-, AAAA- og CNAME-oppføringer for `@` (selve domenet, kan også stå tomt eller som `ofagder.no`) og for `www`. **Ikke** slett TXT-oppføringen fra steg 1, og ikke slett MX-oppføringer hvis det er satt opp e-post på domenet.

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
- **CNAME-verdien** er `ofaagder.github.io` – uten `/ofa-nettside` og uten `https://`. Noen paneler vil ha et punktum til slutt (`ofaagder.github.io.`); det er i så fall riktig.
- **TTL** (levetid) kan stå på standardverdien.
- **Ikke** legg inn en jokeroppføring (`*`). GitHub advarer sterkt mot det, fordi det gjør det mulig for andre å overta underdomener.

## Steg 4: Vent, og slå på HTTPS

1. DNS-endringer kan ta opptil 24 timer før de virker overalt (ofte går det mye raskere).
2. Gå til lageret → **Settings** → **Pages**. Når GitHub melder at DNS-sjekken er godkjent, kryss av for **Enforce HTTPS**. Det kan ta opptil 24 timer før valget blir tilgjengelig, fordi GitHub først må lage et sikkerhetssertifikat for domenet.
3. **Si fra til Claude**, så sjekker Claude:
   - at DNS-oppføringene er riktige
   - at `https://ofagder.no` viser nettsiden, med stilark og bilder
   - at `www.ofagder.no` og den gamle adressen `ofaagder.github.io/ofa-nettside` sendes videre til `https://ofagder.no`
   - at undersider, galleri og menyen virker på mobil og PC

## Etterpå

- **Steg 2 i lanseringsrekkefølgen (LANSERING.md):** les gjennom personvernsiden. Den nevner GitHub Pages som driftsleverandør, men ikke domenet, og trenger trolig ingen endring.
- **Steg 3:** fjern `noindex` og oppdater `robots.txt` – først når nettsiden virker på `https://ofagder.no`.
- Nettsiden har ingen lenker som avhenger av den gamle adressen (sjekket 2026-12-14), så koden trenger ikke endres for overgangen.

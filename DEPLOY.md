# Deploy — Bäckvägens samfällighet

Engångsuppsättning av hostingen. När det är klart uppdateras sajten automatiskt
varje gång någon sparar en ändring.

Webbplatsen är helt statisk: inga servrar, ingen databas, inga hemligheter,
inga miljövariabler. Det enda som behövs är ett bygge och ett filträd.

## Överblick

```
GitHub repo (main)
    │   push
    ▼
GitHub Actions  (.github/workflows/deploy.yml: pnpm check + pnpm build → dist/)
    │   deploy
    ▼
asabackvag.se   (statisk HTML från GitHub Pages)
```

## 1. GitHub Pages

1. Gå till repot `joakimlarsson-a11y/backvagen-website` på GitHub
2. **Settings → Pages**
3. Under **Build and deployment → Source**, välj **GitHub Actions**
4. Kör arbetsflödet en gång: **Actions → Deploy to GitHub Pages → Run workflow**
   (eller pusha till `main`)

Inga miljövariabler eller hemligheter behöver konfigureras.

> GitHub Pages är gratis för publika repon. För privata repon krävs ett betalt
> GitHub-konto.

## 2. Anpassad domän (DNS kvar hos Loopia)

1. I GitHub: **Settings → Pages → Custom domain**, skriv `asabackvag.se` och spara.
2. I Loopia: **Domännamn → asabackvag.se → DNS-editor** och lägg till:

   | Typ | Värdnamn | Värde |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `joakimlarsson-a11y.github.io` |

   Ta bort eventuella gamla A/AAAA/CNAME-poster för `@` och `www`.
   Rör inte MX/TXT-poster (mejl).
3. Vänta tills GitHub visar att DNS-kontrollen gått igenom och kryssa sedan i
   **Enforce HTTPS**. SSL-certifikat skapas automatiskt (kan ta upp till ett dygn).
4. Rekommenderat: verifiera domänen under kontots
   **Settings → Pages → Verified domains** så att ingen annan kan ta över den.

## 3. Klart

Därefter är löpande drift bara detta:

- **Innehåll:** se [REDIGERA.md](./REDIGERA.md)
- **Teknisk uppdatering:** `pnpm install && pnpm build` lokalt, commit + push

Varje push till `main` bygger om och publicerar. Varje pull request byggs och
typkontrolleras (men publiceras inte — GitHub Pages har inga förhandsvisningar).
Kör `pnpm build && pnpm preview` lokalt för att se en ändring innan den slås ihop.

## Kostnad

| Tjänst | Tier | Kostnad |
|---|---|---|
| GitHub Pages + Actions | Free | 0 kr |
| Domän `asabackvag.se` | Befintlig | (era kostnader sedan tidigare) |

## Felsökning

**Bygget misslyckas**
→ Öppna byggloggen under **Actions** i repot. Nästan alltid ett formatfel i en
markdown-fil — kontrollera att `---`-raderna finns kvar och att datum skrivs
som `ÅÅÅÅ-MM-DD`.

**En ändring syns inte**
→ Kontrollera att arbetsflödet är klart (grön bock under **Actions**). GitHub
Pages cachar sidor i upp till 10 minuter — vänta en stund och ladda om med Ctrl+F5.

**Sidan visar 404**
→ GitHub Pages serverar `404.html` automatiskt. Kontrollera att adressen är rätt
stavad; sidornas adresser styrs av filnamnen i `src/pages/`.

**Den anpassade domänen försvinner**
→ Domänen ställs in under **Settings → Pages**, inte i en `CNAME`-fil. Lägg in
den igen där.

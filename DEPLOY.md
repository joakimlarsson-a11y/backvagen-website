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
Vercel build  (pnpm build → dist/)
    │   deploy
    ▼
asabackvag.se   (statisk HTML från Vercels nät)
```

## 1. Vercel

1. Logga in på https://vercel.com med GitHub
2. **Add New → Project** och välj repot `joakimlarsson-a11y/backvagen-website`
3. Inställningar (upptäcks normalt automatiskt):

   | Fält | Värde |
   |---|---|
   | Framework preset | `Astro` |
   | Build command | `pnpm build` |
   | Output directory | `dist` |
   | Root directory | `./` |
   | Node version | `22.x` |

4. **Deploy**

Inga miljövariabler behöver konfigureras.

## 2. Anpassad domän (DNS kvar hos Loopia)

1. I Vercel: **Project → Settings → Domains → Add** `asabackvag.se`
   (lägg även till `www.asabackvag.se`).
2. I Loopia: **Domännamn → asabackvag.se → DNS-editor** och lägg till:

   | Typ | Värdnamn | Värde |
   |---|---|---|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Ta bort eventuella gamla A/AAAA/CNAME-poster för `@` och `www`.
   Rör inte MX/TXT-poster (mejl).
3. Vänta tills Vercel visar grön bock. SSL-certifikat skapas automatiskt.

Vercel kan visa andra, projektspecifika värden under Domains. Använd i så fall dem.

## 3. Klart

Därefter är löpande drift bara detta:

- **Innehåll:** se [REDIGERA.md](./REDIGERA.md)
- **Teknisk uppdatering:** `pnpm install && pnpm build` lokalt, commit + push

Varje push till `main` bygger om och publicerar. Varje pull request får en egen
förhandsvisnings-URL.

## Kostnad

| Tjänst | Tier | Kostnad |
|---|---|---|
| Vercel | Hobby | 0 kr (gäller icke-kommersiellt bruk) |
| GitHub | Free | 0 kr |
| Domän `asabackvag.se` | Befintlig | (era kostnader sedan tidigare) |

## Felsökning

**Bygget misslyckas**
→ Öppna byggloggen i Vercel (Deployments). Nästan alltid ett formatfel i en
markdown-fil — kontrollera att `---`-raderna finns kvar och att datum skrivs
som `ÅÅÅÅ-MM-DD`.

**En ändring syns inte**
→ Kontrollera att bygget är klart (status "Ready" i Vercel) och ladda om med Ctrl+F5.

**Sidan visar 404**
→ Vercel serverar `404.html` automatiskt. Kontrollera att adressen är rätt
stavad; sidornas adresser styrs av filnamnen i `src/pages/`.

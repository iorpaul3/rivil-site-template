# Site pe Rivil (starter)

Un site Astro care își ia tot conținutul din ERP-ul Rivil, modulul Site: pagini, articole, meniuri, setări, redirecturi, formulare. Lucrezi local, cu datele reale, și faci un singur deploy când arată bine.

## Pornire

1. În ERP, Site: creează site-ul, apoi în fișa lui o **cheie de site** și, dacă vrei să se actualizeze singur, un **webhook** spre `<adresa site-ului>/api/hooks/rivil` cu evenimentele `content.*`.
2. Copiază `.env.example` în `.env` și completează `ERP_URL`, `ERP_SITE_KEY` (și `ERP_WEBHOOK_SECRET` pentru webhook).
3. `npm install`, apoi `npm run dev` și deschide http://localhost:4321.

Ce apare unde:

- **Prima pagină**: intrarea de tip `page` cu slug-ul `acasa` (se schimbă în `src/site.config.ts`).
- **Orice altă pagină**: după tiparul de adresă al tipului din ERP. Un tip cu `/{slug}` dă pagini la rădăcină (`/despre`), unul cu `/blog/{slug}` dă articole (`/blog/salut`) și lista lor la `/blog`.
- **Meniurile**: cele cu cheia `header` și `footer` din ERP, Site, Meniuri.
- **Contact**: pagina cu slug-ul `contact` primește formularul; cererile ajung în ERP, Site, Cereri.
- **Limbi**: `site.locales` din `src/site.config.ts`, aceleași ca limbile active ale site-ului în ERP. A doua limbă are prefix (`/en/...`).

## Module

Programări, cazare, cariere, recenzii, evenimente și newsletter se adaugă cu o comandă, care copiază paginile și componentele în proiect:

```
npx rivil list
npx rivil add booking
npx rivil theme cabana
```

Comanda spune ce drepturi trebuie să aibă cheia de site și ce adrese în engleză să pui în `src/site.config.ts`. Fișierele copiate sunt ale tale; logica (ore libere, rezervări, trimitere) rămâne în `@rivil-solutions/site-kit` și se actualizează cu el.

## Cu un asistent AI (Claude Code, Cursor)

`AGENTS.md` are regulile proiectului; asistentul le citește singur. Ca să vadă și ce e în ERP (tipuri, câmpuri, intrări), pune în mediu `RIVIL_API_KEY` (ERP, Setări, API: o cheie cu drepturi doar pe Site) și deschide proiectul: `.mcp.json` și `.cursor/mcp.json` îl leagă de ERP.

## Publicare

`npm run build`, apoi `node dist/server/entry.mjs` (sau imaginea din `Dockerfile`). Pe server se pun aceleași variabile ca în `.env`, plus `SITE_INDEX=true` doar pe domeniul final.

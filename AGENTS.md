# Site pe Rivil: reguli pentru asistentul AI

Site Astro (server, Node) peste ERP-ul Rivil. Conținutul (pagini, articole, meniuri, setări, redirecturi, formulare) se scrie în ERP, modulul Site, și vine prin API-ul de site (`/api/site/v1`). Codul de aici doar îl arată.

## Ce e unde

- `src/site.config.ts`: limbile, prima pagină, cheile meniurilor, formularul de contact. Primul loc de schimbat.
- `src/lib/rivil.ts`: clientul ERP (`content`, `modules`), limba (`t`, `lp`, `lang`), datele comune ale paginilor (`chrome()`).
- `src/middleware.ts`: redirecturile din ERP, `/en/...`, adresa vizitatorului, anteturile de securitate. Nu ocoli middleware-ul.
- `src/pages/[...path].astro`: orice adresă de conținut, după tiparul de adresă al tipului din ERP (`/blog/{slug}`). O pagină cu design propriu = fișier nou în `src/pages` (are prioritate) care citește intrarea cu `content.one(tip, slug, lang())`.
- `src/components`: `EntryView`, `EntryCard`, `Picture`, `Menu`, `ContactForm`. `src/styles/global.css`: aspectul, din variabile; `src/styles/theme.css` le înlocuiește (culori, fonturi).
- `src/pages/api/rivil/[...path].ts`: proxy-ul spre modulele ERP (formulare, programări, cazare, cariere, recenzii, evenimente, newsletter). Browserul cheamă `/api/rivil/<modul>/...`, la fel ca `/api/site/v1/<modul>/...` din ERP.
- `@rivil-solutions/site-kit`: clientul API, memoria, limbile, SEO, poze, webhook. Nu îl copia în proiect și nu scrie alt client `fetch` spre ERP.

## Module (programări, cazare, cariere, recenzii, evenimente, newsletter)

- Le adaugi cu `npx rivil add <modul>` (`npx rivil list` le arată): copiază paginile în `src/pages` și componentele în `src/components/rivil`. Fișierele sunt ale site-ului: le schimbi liber, design inclus.
- Logica (pași, ore libere, rezervare temporară, validări, trimitere) stă în kit: `@rivil-solutions/site-kit/react` (`useBooking`, `useStay`, `useApplication`, `useReview`, `useEventCheckout`). Componentele copiate doar o arată. Nu rescrie logica în componentă și nu chema ERP-ul direct din browser.
- Comanda spune ce drepturi îi trebuie cheii de site și ce segmente de adresă în engleză să pui în `site.config.ts` (`segments`).
- Aspect de pornire: `npx rivil theme <nume>` (aer, cabana, curte, lumen, miez, solvar).
- Magazinul nu e bloc: pornește de la demo-ul Casa Lumen.

## Reguli

- **Cheia de site stă doar pe server.** Nu o pune în cod de client, în `PUBLIC_*` sau în HTML. Browserul vorbește doar cu rutele din `src/pages/api`.
- **Datele vin din ERP, nu din cod.** Nu scrie în cod texte, prețuri, program, telefoane sau liste care există în ERP. Dacă lipsește un câmp, spune ce câmp trebuie adăugat în ERP (Site, Tipuri), nu îl inventa în cod.
- **Nu atinge** fără motiv clar: `src/pages/api/hooks/rivil.ts` (webhook-ul care golește memoria), `src/pages/api/rivil/[...path].ts`, `src/middleware.ts`, semnăturile și cheile.
- **Texte în ambele limbi:** `t('Română', 'English')`, în ordinea din `site.locales`. Linkurile interne se scriu fără prefix (`/contact`); middleware-ul pune `/en`.
- **Poze:** `Picture` sau `<Image>` din `astro:assets` cu adresa din ERP; ERP-ul are deja variantele, nu adăuga prelucrare de imagini.
- **HTML din ERP** (`entry.body`) vine curățat; arată-l cu `set:html`. Nu randa HTML venit din altă parte.
- **Erori de la ERP:** `RivilApiError` are `code` (stabil, pentru decizii) și `message` (pentru om). La formulare, `error.details` are câmpurile greșite.
- Fără em dash (`—`) în texte. Fără mesaje tehnice către vizitatori.

## Comenzi

- `npm run dev`: site-ul local pe http://localhost:4321, cu datele reale din ERP.
- `npm run check`: tipurile. Rulează-l înainte să spui că e gata.
- Nu face deploy din editor: lucrezi local până arată bine, apoi un singur deploy.

## MCP

`.mcp.json` (Claude Code) și `.cursor/mcp.json` (Cursor) leagă asistentul de ERP-ul firmei, cu `RIVIL_API_KEY`. Îl folosești ca să vezi ce tipuri, câmpuri și intrări există. Nu crea și nu șterge conținut prin MCP fără să întrebi.

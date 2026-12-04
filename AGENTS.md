# Rivil site: rules for the AI assistant

An Astro site (server, Node) on top of Rivil ERP. The content (pages, posts, menus, settings, redirects, forms) is written in the ERP, Site module, and comes through the site API (`/api/site/v1`). The code here only displays it.

## What is where

- `src/site.config.ts`: languages, home page, menu keys, contact form. The first place to change.
- `src/lib/rivil.ts`: the ERP client (`content`, `modules`), the language (`t`, `lp`, `lang`), the data shared by all pages (`chrome()`).
- `src/middleware.ts`: ERP redirects, `/en/...`, the visitor's address, security headers. Do not bypass the middleware.
- `src/pages/[...path].astro`: any content URL, following the URL pattern of its type in the ERP (`/blog/{slug}`). A page with its own design = a new file in `src/pages` (it takes priority) that reads the entry with `content.one(type, slug, lang())`.
- `src/components`: `EntryView`, `EntryCard`, `Picture`, `Menu`, `ContactForm`. `src/styles/global.css`: the look, from variables; `src/styles/theme.css` overrides them (colors, fonts).
- `src/pages/api/rivil/[...path].ts`: the proxy to the ERP modules (forms, booking, stay, careers, reviews, events, newsletter). The browser calls `/api/rivil/<module>/...`, the same paths as `/api/site/v1/<module>/...` in the ERP.
- `@rivil-solutions/site-kit`: the API client, cache, languages, SEO, images, webhook. Do not copy it into the project and do not write another `fetch` client for the ERP.

## Modules (booking, stay, careers, reviews, events, newsletter, shop, courses)

- Add them with `npx rivil add <module>` (`npx rivil list` shows them): it copies the pages into `src/pages` and the components into `src/components/rivil`. The files belong to the site: change them freely, design included.
- The logic (steps, free slots, temporary hold, validation, submitting) lives in the kit: `@rivil-solutions/site-kit/react` (`useBooking`, `useStay`, `useApplication`, `useReview`, `useEventCheckout`, `useCart`, `useCheckout`, `useShopAccount`, `useStudentAuth`, `useCourse`, `useLessonProgress`, `useQuiz`). The copied components only display it. Do not rewrite the logic in a component and do not call the ERP directly from the browser.
- The command prints the scopes the site key needs and the URL segments for other languages to add to `site.config.ts` (`segments`).
- Starting theme: `npx rivil theme <name>` (aer, cabana, curte, lumen, miez, solvar).
- `shop` (scope `site:shop`, the Shop channel linked to the site) adds the catalog, product page, cart, checkout, order page and customer account. The cart and the customer session live in httpOnly cookies; the browser calls `/api/rivil-shop/...`.
- `courses` (scope `site:account`, the customer portal linked to the site) adds the course catalog, course page, lessons with video, files and quiz, and the student account. The browser calls `/api/rivil-courses/...`; lesson video and files are streamed through the site.

## Statistics (Rivil Analytics)

Set `PUBLIC_ANALYTICS_KEY` and the layout loads the script; nothing else is needed for page views, outbound links, downloads, forms and 404 pages. The contact form and the module hooks send the visit with each request, so the ERP knows which visit it came from. For your own form, add `visit_id: window.rivil?.visitId?.()` to the body. For video views, put `data-rivil-video={video.id}` on the `<video>` (or on the box of an embed). A/B tests: `content.experiments()` with `assignVariant`, see the kit README. Do not cache pages with a variant.

`ANALYTICS_SERVER_KEY` (secret, server only) makes `src/middleware.ts` count page views of visitors who did not accept statistics, with `reportPageview` from the kit. Keep that call in the middleware and do not await it. Prerendered pages skip the middleware, so they are not counted this way.

## Rules

- **The site key stays on the server.** Never put it in client code, in `PUBLIC_*` or in HTML. The browser only talks to the routes in `src/pages/api`.
- **Data comes from the ERP, not from code.** Do not hardcode texts, prices, opening hours, phone numbers or lists that exist in the ERP. If a field is missing, say which field to add in the ERP (Site, Types); do not invent it in code.
- **Do not touch** without a clear reason: `src/pages/api/hooks/rivil.ts` (the webhook that clears the cache), `src/pages/api/rivil/[...path].ts`, `src/middleware.ts`, signatures and keys.
- **Texts in every site language:** `t('Română', 'English')`, in the order of `site.locales`. Internal links are written without a prefix (`/contact`); the middleware adds `/en`.
- **Images:** `Picture` or `<Image>` from `astro:assets` with the ERP address; the ERP already has the variants, do not add image processing.
- **HTML from the ERP** (`entry.body`) comes sanitized; render it with `set:html`. Never render HTML from anywhere else.
- **ERP errors:** `RivilApiError` has `code` (stable, for decisions) and `message` (for people). For forms, `error.details` lists the invalid fields.
- No em dashes (`—`) in texts. No technical messages shown to visitors.

## Documentation

- First read https://docs.rivil.app/llms-full.txt (all Rivil docs in one file).
- Pack-specific trial guides: https://docs.rivil.app/start/incearca/ and the matching `guides/incercare-*` page.
- When you do not know a field or route, read the docs or call `GET /api/site/v1/types` and OpenAPI. Do not guess paths or field names.

## Commands

- `npm run dev`: the site locally on http://localhost:4321, with the real ERP data.
- `npm run check`: types. Run it before saying something is done.
- Do not deploy from the editor: work locally until it looks right, then deploy once.

## MCP

`.mcp.json` (Claude Code) and `.cursor/mcp.json` (Cursor) connect the assistant to the company's ERP with `RIVIL_API_KEY`. Use it to see which types, fields and entries exist. Do not create or delete content through MCP without asking.

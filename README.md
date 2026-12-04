# Rivil site starter

An Astro site that takes all its content from Rivil ERP, Site module: pages, posts, menus, settings, redirects, forms. You work locally, on the real data, and deploy once when it looks right.

[Rivil](https://rivil.app) · [Documentation](https://docs.rivil.app/) · [AI assistant guide](https://docs.rivil.app/start/asistent-ai/) · [`@rivil-solutions/site-kit`](https://github.com/iorpaul3/rivil-site-kit)

For AI assistants: read https://docs.rivil.app/llms-full.txt first, then `AGENTS.md` in this repo. Do not invent API fields or routes.

## Getting started

0. A new site: **Use this template** on GitHub, or without GitHub:
   ```
   npx degit iorpaul3/rivil-site-template my-site
   ```
1. In the ERP, Site: create the site, then on its page a **site key** and, if you want it to update by itself, a **webhook** to `<site address>/api/hooks/rivil` with the `content.*` events.
2. Copy `.env.example` to `.env` and fill in `ERP_URL`, `ERP_SITE_KEY` (and `ERP_WEBHOOK_SECRET` for the webhook).
3. `npm install`, then `npm run dev` and open http://localhost:4321.

What shows up where:

- **Home page**: the `page` entry with the slug `acasa` (change it in `src/site.config.ts`).
- **Any other page**: follows the URL pattern of its content type in the ERP. A type with `/{slug}` gives root pages (`/about`), one with `/blog/{slug}` gives posts (`/blog/hello`) and their list at `/blog`.
- **Menus**: the ones with the keys `header` and `footer` in ERP, Site, Menus.
- **Contact**: the page with the slug `contact` gets the form; submissions land in ERP, Site, Submissions.
- **Languages**: `site.locales` in `src/site.config.ts`, the same as the site's active languages in the ERP. The first one has no prefix, the others do (`/en/...`).

## Modules

Booking, stay, careers, reviews, events, newsletter, the shop and online courses are added with one command, which copies the pages and components into the project:

```
npx rivil list
npx rivil add booking
npx rivil theme cabana
```

The command prints the scopes the site key needs and the URL segments for other languages to add to `src/site.config.ts`. The copied files are yours; the logic (free slots, holds, submitting) stays in [`@rivil-solutions/site-kit`](https://github.com/iorpaul3/rivil-site-kit) and is updated with it.

## Statistics

Optional: put the site's Rivil Analytics key in `PUBLIC_ANALYTICS_KEY` (in the ERP, Site, the site's page, "Statistics"). Cookieless; a cookie is used only with the visitor's consent and when an A/B test is running. Say so in your privacy and cookie pages.

Also optional: the server key in `ANALYTICS_SERVER_KEY` (same page, "Generate key"), so the server counts page views of visitors who did not accept statistics. Without a choice in the banner they are counted with a daily hash; those who refused only as a page view, with no identifier; browsers sending Global Privacy Control or Do Not Track not at all. Mention it in your privacy policy.

## With an AI assistant (Claude Code, Cursor)

`AGENTS.md` holds the project rules; the assistant reads it by itself. To let it also see what is in the ERP (types, fields, entries), set `RIVIL_API_KEY` in your environment (ERP, Settings, API: a key with access to Site only) and open the project: `.mcp.json` and `.cursor/mcp.json` connect it to the ERP.

## Deploying

`npm run build`, then `node dist/server/entry.mjs` (or the image from the `Dockerfile`). On the server, set the same variables as in `.env` as runtime variables (they are read on each request, not at build time), plus `SITE_INDEX=true` on the final domain only.

## License

MIT

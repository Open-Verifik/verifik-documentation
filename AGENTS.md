# AGENTS.md

## Cursor Cloud specific instructions

This is a **Docusaurus v3** static documentation site (Verifik / Zelf Name Service). There is a single service — no backend, no database, no Docker.

### Quick reference

- **Dev server:** `npm start` (port 3000, hot-reloading). **Navbar search does not work** in this mode — `@easyops-cn/docusaurus-search-local` only loads indexes from a production build.
- **Search files:** `src/plugins/compact-search.js` wraps that plugin. At the end of `npm run build`, `scripts/build-search-index.js` replaces its large `search-index*.json` with smaller files that `src/search/worker.js` reads (format: `src/search/compactIndex.js`). Chinese, Japanese and Korean are indexed as pairs of characters (`src/search/cjk.js`). Running `docusaurus build` alone leaves the site without search. The build fails if the smaller files would give different results or come near the host's 25 MiB limit per file. After updating `docusaurus-search-local` or `lunr`, compare `src/search/worker.js` and `src/search/searchByWorker.js` with the plugin's own files.
- **Local preview with search:** `npm run preview:search` (runs `build`, then serves on port 3001). Re-run after doc changes so the Lunr index updates.
- **Production build:** `npm run build` (outputs to `build/`, including `search-titles*.json` and `search-content*.json`)
- **All scripts:** see `package.json` `"scripts"` section
- **Endpoint inventory (i18n seeding):** `npm run inventory-docs-i18n` writes `internal/docs-i18n-inventory.{md,json}`. Rollout chunks: `docs-i18n-CHUNKS.md`.

### Notes

- The Docusaurus config uses ESM (`import`/`export`); the file is `docusaurus.config.js`.
- Spanish docs are served at `/verifik-es/` (not `/es/`). The i18n prefix was intentionally removed.
- Partial locales (fr, pt, ko, ja, zh) are served at `/verifik-fr/`, `/verifik-pt/`, `/verifik-ko/`, `/verifik-ja/`, `/verifik-zh/` (currently small trees + `intro` stub; expand sidebars as content grows).
- **Partial-locale rollout:** use a **single URL prefix** per locale (`/verifik-{locale}/category/page/`). Do not use `slug: /fr-docs/...` or other `*-docs` segments — see `internal/PARTIAL_LOCALE_DOCS_PLAYBOOK.md` and `.cursor/rules/partial-locale-docs.mdc`.
- If `npm start` / `npm run build` fails with **ENOENT** under `.docusaurus/` (missing `blog-tags-*.json`, `site-metadata.json`, etc.), the cache is corrupted or permissions are wrong. Run `npm run clear`. If that cannot remove `.docusaurus` (**EACCES**), fix ownership: `sudo chown -R "$(whoami)" .docusaurus` (or delete the folder with the same user that runs npm), then `npm run clear` again and restart the dev server.
- `onBrokenLinks` is set to `"warn"` and `onDuplicateRoutes` is `"ignore"` — some warnings during build are expected.
- The `future.v4: true` flag is enabled for forward compatibility with Docusaurus v4.
- Dev dependencies `puppeteer` and `sharp` are only used for social card generation scripts (`npm run generate-social-cards`), not for the dev server.

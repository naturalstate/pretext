# Pretext — Project Rules

Pretext is an authorized social-engineering simulation toolkit (single-file SPA in `dashboard.html`, packaged with Electron). These are standing rules for working in this repo.

## Email templates — use the original HTML as-is

**Never rebuild an email template from extracted or scraped text, and never re-create one from scratch.** The email HTML in `docs/email-samples/` is hand-built (real logos, images, inline styling, layout) and that work must be preserved.

- Start from the original source HTML. Keep its markup, inline styles, and structure intact.
- The app injects the body via `innerHTML` into `.ep-gmail-body` / `.ep-outlook-body`, so strip only `<style>` / `<script>` / `<head>` blocks (they leak into the dashboard globally). Keep everything else.
- Save externally-referenced images locally under `gmail_graphics/email-assets/<tpl-id>/` and rewrite `src` to the relative path. Don't drop images or swap them for text.
- If something is broken, fix that specific thing **in place**. Do not discard the HTML and start over.

## Versioning

- Bump `APP_VERSION` (top of the `<script>` in `dashboard.html`) **and** `package.json` `"version"` together on every commit — patch for small changes, minor for feature batches.
- Start every commit subject with the version, e.g. `v2.13.1 — <summary>`. This lets the running build (shown in the nav bar and Settings) be verified against the repo.

## Filenames

- Before committing any sample/import file, scan filenames for Windows-illegal characters (`< > : " | ? *`). They break `git clone` on Windows. macOS allows them, so they slip through unnoticed.

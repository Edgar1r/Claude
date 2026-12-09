# Presencia Digital — sales site

Bilingual (Spanish `/`, English `/en/`) sales page for Presencia Digital packages.
No frameworks, no dependencies. Just Node.

## Change things

| Want to change…          | Edit this file           |
|--------------------------|--------------------------|
| Phone, WhatsApp, email   | `src/config.mjs`         |
| Any price                | `src/pricing.mjs`        |
| Any words (ES or EN)     | `src/content.mjs`        |
| Colors / look            | `src/styles.css`         |
| Quote calculator / form  | `src/app.js`             |
| Page layout / sections   | `build.mjs`              |

Prices live in ONE place. Change `pricing.mjs`, rebuild, and the package cards,
memberships, comparison box and quote calculator all update together.

## Build and preview

```bash
node build.mjs          # writes dist/
npx serve dist          # or any static server
```

`dist/single.html` is one self-contained file with both languages (used for the
Claude artifact preview).

## Deploy (Netlify)

`netlify.toml` at the repo root is already set up. Connect the repo in Netlify and
it builds automatically. The contact form uses **Netlify Forms**: submissions show
up in the Netlify dashboard under Forms (turn on email notifications there).
If the form can't reach Netlify, it opens WhatsApp with the lead's info instead,
so no lead gets lost.

## Before going live

- [ ] Add your email in `src/config.mjs`
- [ ] Confirm the WhatsApp number in `src/config.mjs`
- [ ] Set `siteUrl` once you have a domain (turns on canonical, hreflang, sitemap)

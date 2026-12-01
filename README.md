# Moses Kim — Portfolio

Personal branding site (English default + Korean toggle). Static, no build step.

## Edit content

All content lives in **`data.js`**. Each text field accepts `{ en, ko }`; the header
toggle switches language. No code changes needed to update the site.

GitHub Pages lets browsers cache files for 10 minutes. After changing `data.js`, `app.js`
or `styles.css`, bump `?v=` on their links in every `*.html` so visitors get the new files.

## Deploy to GitHub Pages

1. Create a repo (e.g. `portfolio`) and push this folder.
2. GitHub → Settings → Pages → **Deploy from a branch** → `main` / root.
3. Live at `https://<your-username>.github.io/portfolio/`.

Works on Cloudflare Pages / Netlify / Vercel too (no build command, publish dir = repo root).

## Files

| File | Purpose |
| --- | --- |
| `data.js` | All content — edit this |
| `index.html` | Landing page |
| `about.html`, `experience.html`, `projects.html`, `publications.html`, `hobbies.html`, `contact.html` | One page each (same shell, `data-page` picks the content) |
| `styles.css` | Styling |
| `app.js` | Renders `data.js` into the page |

# Harsh Balaji · Portfolio (Cloudflare version)

React + Vite + Tailwind, served as static files from Cloudflare Workers. No server code.

## Try it on your laptop first

```bash
npm install
npm run dev        # opens the site with live reload
npm run build      # must finish without errors before deploying
```

## Deploy

```bash
npx wrangler login     # skip if you're already logged in from Attrack
npm run deploy         # builds, then uploads ./dist
```

It prints the live address, e.g. `https://portfolio.<your-name>.workers.dev`.

**Auto-deploy from GitHub (optional, replaces the old GitHub Pages workflow):** push this folder to a repo, then Cloudflare dashboard → Workers & Pages → portfolio → Settings → Build → connect the repo. Build command `npm run build`, deploy command `npx wrangler deploy`. The GitHub Pages workflow was removed from this copy so the two don't both deploy.

**Custom domain:** Workers & Pages → portfolio → Settings → Domains & Routes.

## After the first deploy

1. In `index.html`, change `og:image` to the full address (`https://…/og-image.jpg`) so LinkedIn and WhatsApp show the preview picture.
2. When the new Attrack is live, put its address in `src/data/portfolioData.js` (`attrackLive` and the Attrack project's `liveUrl`).
3. Update the portfolio link on your CV and LinkedIn, then turn off GitHub Pages for the old repo.

## What changed from the GitHub Pages version

- Cloudflare config (`wrangler.jsonc`), security headers and long caching for built files (`public/_headers`), `robots.txt`, `npm run deploy`.
- Go-kart image: PNG 321 KB → WebP 49 KB. New 1200×630 link-preview image (`og-image.jpg`).
- Removed six unused space photos (about 4.1 MB) and two unused template icons. They're still in the original folder.
- Intro rocket loader: about 1.4 s instead of 2.3 s, shown once per visit, and skipped for people who turn off animations.
- Attrack entry rewritten for the Cloudflare rebuild; its "Visit live" button now reads the link from the data file.
- `Harsh_Balaji_Resume.pdf` replaced with the CV from 20 Nov 2026.

Optional clean-up: `canvas-confetti` is in package.json but not used anywhere. `npm uninstall canvas-confetti` removes it.

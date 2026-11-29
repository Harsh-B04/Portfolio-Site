# Harsh Balaji · Portfolio

**Live:** https://portfolio.balajiharshw12.workers.dev

My personal portfolio as a mechanical engineering student working on lightweight composites, aerospace materials and manufacturing strategy. Most portfolios list what someone did. This one lets you try it: the engineering decisions from my internships and projects are built in as small working tools you can play with.

## What's on the site

- **Research and publications:** a filed patent on a sustainable bio-composite, a review paper on lightweight polymer composites for defence and aerospace, and two book chapters.
- **Experience:** procurement and manufacturing strategy at Hero MotoCorp, and research at DRDO.
- **Projects:** Attrack (an exam-analytics web app) and the SAE go-kart braking system.
- **Skills, education and certifications,** with a CV you can read in the page or download.

## Interactive parts

| Tool | Where it comes from | What you can do |
|---|---|---|
| **OEE calculator** | Hero MotoCorp internship | Change downtime, cycle time and scrap rate, and see overall equipment effectiveness update |
| **Make-vs-buy matrix** | Hero MotoCorp internship | Weight cost, quality, lead time and capacity, and see which way the decision tips |
| **Capacity break-even chart** | Hero MotoCorp internship | Compare in-house tooling and unit costs against outsourcing, and find the break-even volume |
| **Part development flow** | Hero MotoCorp internship | Step through process flow, PFMEA, control plan and ISIR |
| **Brake bias calculator** | SAE go-kart | Set weight distribution, target deceleration and tyre friction, and get the front/rear brake split |
| **Go-kart hotspots** | SAE go-kart | Tap parts of the kart (brakes, chassis, steering) to see what was designed and built |
| **Attrack demos** | Attrack | See a test timeline (time per question, confidence vs correctness), and two students with the same score but very different behaviour |

## How it's built

- **React 19, Vite and Tailwind CSS,** with all content kept in one data file (`src/data/portfolioData.js`), so updating the site doesn't mean touching components.
- **Hosted on Cloudflare Workers** as static files, with security headers and long-term caching for built assets (`public/_headers`).
- **Kept light:** images are WebP, and the go-kart photo went from 321 KB to 49 KB. The intro animation plays once per visit and is skipped for anyone who turns off animations.
- **Link previews** for LinkedIn and WhatsApp, with a 1200×630 preview image.

## Project layout

```
src/data/portfolioData.js     all text, links and numbers on the site
src/components/               page sections (Hero, Research, Experience, Projects...)
src/components/simulation/    the interactive tools
public/                       CV, images, favicon, headers, robots.txt
wrangler.jsonc                Cloudflare settings
```

## Running it

```bash
npm install
npm run dev      # local preview with live reload
npm run build    # production build into ./dist
```

It deploys automatically: Cloudflare Workers Builds watches this repo and runs `npm run build` then `npx wrangler deploy` on every push.

## License

© 2026 Harsh Balaji. All rights reserved.

You're welcome to read the code and learn from it. Please ask before reusing any part of it, and the content (text, CV, images) is not for reuse.

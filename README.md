# Harsh Balaji · Portfolio

**Live:** https://portfolio.balajiharshw12.workers.dev

My portfolio as a mechanical engineering student working on lightweight composites and manufacturing. Most portfolios list what someone did. This one puts seven working engineering calculators right below the introduction, built from my internship and project work, so you can try the decisions yourself.

## The engineering bench

| Tool | From | What it does |
|---|---|---|
| T-01 OEE calculator | Hero MotoCorp | Downtime, cycle time and scrap → availability × performance × quality, good parts per shift, biggest loss |
| T-02 Make-vs-buy matrix | Hero MotoCorp | Weight cost, quality, lead time and capacity; see when the decision flips (illustrative scores) |
| T-03 Capacity break-even | Hero MotoCorp | Tooling investment vs per-part cost; break-even volume and yearly saving on a live chart |
| T-04 Part development flow | Hero MotoCorp | Process flow → PFMEA → control plan → ISIR, with each step's output and gate |
| T-05 Brake bias calculator | SAE go-kart | Ideal front brake split from weight distribution, deceleration and tyre grip |
| T-06 Go-kart walkthrough | SAE go-kart | Tap hotspots on the kart for steering, chassis and brakes |
| T-07 Attrack demo | Attrack | Two students with the same score who need opposite advice |

## How it's built

- **React 19 + Tailwind CSS 3**, with design tokens in `tailwind.config.js` and all text in `src/data/site.js`.
- **The maths is separate from the UI.** All formulas are pure functions in `src/lib/calc.ts`, unit-tested with Node's built-in test runner (`npm test`).
- **Accessible by default:**
  - the bench follows the WAI-ARIA tabs pattern (arrow keys, Home and End)
  - every slider is a labelled range input
  - the CV dialog traps focus and closes on Esc
  - all touch targets are at least 44 px
  - motion is switched off for anyone who turns animations off
- **Light:** about 73 KB of JavaScript and 5 KB of CSS gzipped. The starfield and blueprint grid are pure CSS, and the charts are hand-written SVG.
- **Hosted on Cloudflare Workers** as static files, with security headers and long-term caching (`public/_headers`).

## Layout

```
src/data/site.js        all text and links ([brackets] = still to fill in)
src/data/tools.js       the tool list: id, code, name, area, blurb, component
src/lib/calc.ts         formulas + calc.test.ts
src/components/         Nav, Hero, Bench, Research, Experience, Projects, Credentials, Contact, CvModal
src/components/tools/   one component per tool
src/components/ui/      Panel, Label, Button, Tag, Slider, Meter
```

## Running it

```bash
npm install
npm run dev      # local preview
npm test         # formula tests
npm run build    # production build into ./dist
```

Cloudflare Workers Builds deploys every push to this repo (`npm run build`, then `npx wrangler deploy`).

## License

© 2026 Harsh Balaji. All rights reserved. You're welcome to read the code and learn from it. Please ask before reusing any part of it. The content (text, CV, images) is not for reuse.


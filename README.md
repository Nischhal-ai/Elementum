# Elementum — Landing Page

React + Vite implementation of the "Elementum" landing page Figma design.

## Structure

```
src/
  components/
    Navbar/
    Hero/
    ImageTextSection/   (reused for the two alternating image/text sections)
    OfferSection/
    TestimonialSection/
    Newsletter/
    Footer/
  styles/index.css      (design tokens: colors, fonts, spacing)
```

Colors, fonts, and spacing are defined once as CSS variables in
`src/styles/index.css` and reused everywhere, so the palette or type scale
can be changed from a single place.

Photos are pulled from pravatar.cc / unsplash.com placeholder URLs — swap
the `src` values in `Hero.jsx`, `ImageTextSection` calls (in `App.jsx`), and
`TestimonialSection.jsx` for real assets whenever you have them.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build in /dist
npm run preview     # preview the production build
```

## Deploy to Vercel (for the live link)

**Option A — Vercel CLI**
```bash
npm i -g vercel
vercel        # follow prompts, first deploy
vercel --prod # promote to production URL
```

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`
   (Vercel usually auto-detects these).
4. Click Deploy — you'll get a live `*.vercel.app` URL to submit.

## Responsiveness

Breakpoints used throughout: ~460px, ~760/860px, ~900px. Test with your
browser's device toolbar (mobile, tablet, desktop) to confirm — every
section reflows (stacked columns, hidden decorative elements, adjusted
type scale via `clamp()`) rather than just shrinking.

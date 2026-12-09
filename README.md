# Azraa Group

The holding-company site for **azraa.org**. It introduces Azraa Group and
links out to its two operating companies:

- **Azraa**: international fashion wholesale and retail (azraa.store)
- **AIIT**: Azraa Institute of Information Technology (aiit.network)

## Why this is static, frontend-only

This site doesn't take orders, enrol learners, or store any user data. That
all happens on the two companies' own sites. It only has to present fixed
corporate content (mission, the two companies, how to get in touch), so it's
built as a fully static [Astro](https://astro.build) site: no server, no
database, no client-side framework runtime. Every page ships as plain HTML/CSS
with a few dozen lines of vanilla JS (mobile nav, scroll reveals, hero
parallax), none of it required for the content to work.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build       # outputs to dist/
npm run preview
```

## Structure

```
src/
  layouts/BaseLayout.astro   head/meta/SEO/JSON-LD, Header + Footer, the
                             site-wide scroll-reveal observer
  components/Header.astro   nav + mobile menu
  components/Footer.astro
  pages/
    index.astro      Home: full-bleed hero photo, both companies, group pillars
    companies.astro   Our Companies: a full section per company, each with a
                       real product/campus photo
    about.astro        About: how the group operates, what it looks for
    contact.astro       Contact: group email + direct links to each company's
                         own contact page
    404.astro
  styles/global.css   design tokens + base styles + the reveal-on-scroll rule
public/
  images/            real photography pulled from the azraa and azraa-aiit
                     repos (see below), processed to web-ready sizes
  brand/             Azraa Group wordmark (light/dark) + each subsidiary's
                     own logo, used as a small badge on its photo
  favicon.svg
  robots.txt
brand-source/         original delivered Azraa Group logo/photo files (not served)
```

## Imagery

Every photo on the site is real, not a stock photo or a placeholder:

- **Home hero** (`public/images/hero-office.webp`): the branded office scene
  you supplied, used as a full-bleed background with a dark scrim, a slow
  Ken Burns zoom, and a light parallax tied to scroll and pointer movement
  (all skipped under `prefers-reduced-motion`).
- **Azraa card/section** (`public/images/azraa-collection.webp`): the real
  `hero-range.jpg` from the `azraa` repo (`public/textures/`), its own
  homepage hero photograph.
- **AIIT card/section** (`public/images/aiit-students.webp`): the real
  `aiit-student-class.webp` from the `azraa-aiit` repo
  (`apps/web/public/assets/courses/`).
- Each photo carries a small badge of that company's own logo
  (`public/brand/azraa-mark.png`, `public/brand/aiit-wordmark.png`), both
  pulled from the companies' own brand assets.

All three were resized and re-encoded as `.webp` for the web (176 KB, 82 KB
and 94 KB respectively) rather than served at their original multi-megabyte
size.

## Interaction

- Hero: Ken Burns zoom (CSS), scroll + pointer parallax on the background
  photo (vanilla JS, rAF-throttled), staggered text reveal on load, a
  scroll-cue link down to the companies section.
- Every page: sections fade/rise into view on scroll via a single shared
  `IntersectionObserver` in `BaseLayout.astro` (elements marked
  `data-reveal`). Without JavaScript, or under `prefers-reduced-motion`,
  content is simply visible immediately, nothing depends on the animation.
- Company photos zoom in slightly on hover; cards lift with a soft shadow.

## Deployment

- **Hosting**: Vercel. The "Astro" framework preset is auto-detected; no
  adapter is needed since the whole site is static output
  (`astro build` to `dist/`).
- **Domain**: `azraa.org`, DNS on Cloudflare, pointed at Vercel the same way
  `azraa.store` already is (see the `azraa` repo's `CLAUDE.md` for that
  pattern: the apex redirect is handled by Vercel, not a Cloudflare rule.
  Watch for Cloudflare's "Proxy Detected" warning in Vercel's domain
  settings if the orange-cloud proxy is left on; the same fix applies here).
- **SEO**: per-page `<title>`/description/canonical, Open Graph + Twitter
  card tags, an `Organization` JSON-LD block listing both companies as
  `subOrganization`s, and an auto-generated `sitemap-index.xml`
  (`@astrojs/sitemap`) referenced from `robots.txt`.

## Still needs real data

- `hello@azraa.org` on the Contact page is a placeholder mailbox. Swap it
  once a real one exists.
- Leadership names and the group's formal registration/address info (About
  page) are marked "to be finalised". Replace with real copy once decided.
- No analytics are wired in. Add Vercel Analytics or similar if you want
  traffic data (still frontend-only, no backend required).

# Delight: café website

A multi-page site for **Delight**, a burger café at Dubal Mall. The home page hero is a scroll-scrubbed image sequence: the ingredients float in a row and stack into the finished burger as you scroll down, and come apart again as you scroll up.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

---

## Quick start

Requires **Node.js 20.9 or newer** (22 recommended; see `.nvmrc`).

```bash
npm install
cp .env.example .env.local      # then fill in the values (see "Environment variables")
npm run dev                     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build (server: Vercel or any Node host) / serve it |
| `npm run build:pages` | Static export for GitHub Pages, written to `out/` |
| `npm run typecheck` | TypeScript check |
| `npm run prepare-frames` | Converts the hero frames to WebP (see below) |
| `npm run make-placeholders` | Regenerates the placeholder photos and ingredient crops |

---

## Before launch: replace the placeholders

Search the code for `PLACEHOLDER` to find every one. The main ones:

| What | Where |
| --- | --- |
| City, opening year, address, phone, WhatsApp number, email, hours, map pin, Swiggy/Zomato/Instagram links, FSSAI number, delivery note | `lib/site-config.ts` |
| Menu items and prices (then set `MENU_IS_PLACEHOLDER = false`) | `data/menu.ts` |
| Customer reviews (then set `REVIEWS_ARE_PLACEHOLDER = false`) | `data/reviews.ts` |
| Our-story text | `components/sections/OurStory.tsx` |
| Photos | `public/food/`: add the new photo under a **new file name** and update the path in `data/menu.ts` / `data/gallery.ts`. Reusing an old name can show a stale cached image. |

**Map pin:** until `coordinates` is set in `lib/site-config.ts`, the map searches for "Dubal Mall". Google currently resolves that to *Dubai Mall* (UAE), so set `coordinates: { lat, lng }` to the café's real location.

**Food photos:** these are free stock photos used under the [Unsplash License](https://unsplash.com/license) (free for commercial use; attribution not required but appreciated). They are stand-ins: replace them with photos of the café's own dishes before launch so customers see what they'll actually get.

| File | Photo | Photographer |
| --- | --- | --- |
| `public/food/firecracker-chicken-v2.jpg` | [Chicken sandwich on black](https://unsplash.com/photos/sxapiJ8zbq0) | David Foodphototasty |
| `public/food/classic-cheeseburger.jpg` | [Cheeseburger on black](https://unsplash.com/photos/VkGmu8UBb0Q) | David Foodphototasty |
| `public/food/garden-crunch.jpg` | [Veggie burger](https://unsplash.com/photos/5poC5yyVUNY) | Hamburguesa Casera |
| `public/food/loaded-cheese-fries.jpg` | [Cheese fries](https://unsplash.com/photos/Yk-PH1wFHQU) | Christine von Raesfeld |
| `public/food/fries-basket.jpg` | [Fries basket](https://unsplash.com/photos/ChXHveqrb28) | Mitchell Luo |

`signature-burger.jpg`, `burger-detail.jpg` and the other burger crops come from the hero frames. The interior, team, shake and dessert images are still labelled placeholder cards.

**Reviews:** use only genuine reviews, copied with the reviewer's permission (for example from the café's Google reviews). Never invent reviews or star ratings.

---

## Pages

| Route | What's on it | Main files |
| --- | --- | --- |
| `/` | Scroll hero, signature picks, menu tabs, ingredients, story and history teasers, reviews, ordering, visit info | `app/page.tsx` |
| `/menu` | Full menu, every category on one page, with a sticky category bar | `app/menu/page.tsx`, `components/sections/FullMenu.tsx` |
| `/about` | Our story, values, ingredients, gallery | `app/about/page.tsx`, `components/sections/Values.tsx` |
| `/history` | A short history of the burger, plus "anatomy of a burger" | `app/history/page.tsx`, **`data/history.ts`** |
| `/order` | Swiggy / Zomato / WhatsApp, how ordering works | `app/order/page.tsx` |
| `/visit` | Address, hours, map, FAQ | `app/visit/page.tsx`, **`data/faq.ts`** |
| `/contact` | Reservation / party-order form | `app/contact/page.tsx` |

Each page sets its own title, description and canonical URL with `pageMeta()` from `lib/page-meta.ts`. When you add a page, also add it to the nav (`components/ui/Nav.tsx`), the footer and `app/sitemap.ts`.

**Content to confirm before launch:** `data/faq.ts` holds sample answers (set `FAQ_IS_PLACEHOLDER = false` once confirmed), and the values in `components/sections/Values.tsx` are placeholder promises. `data/history.ts` is general burger history; where historians disagree it says so rather than picking a winner.

---

## Hero frames

### Preparing frames

1. Put the raw sequence (JPG/PNG/WebP, numbered in order) in `public/frames/burger/`.
2. Put the clean finished-burger still at `public/finished.jpg`. It must have the same framing as the last frame.
3. Run:

   ```bash
   npm run prepare-frames
   ```

The script:

- sorts the frames in natural numeric order (`frame-2` comes before `frame-10`);
- **checks the bottom-right corner of every frame for the sparkle watermark** and lists the affected frames. Frames are never cropped, zoomed or retouched;
- samples the background colour from the first frame. This becomes the page background, so the sequence has no visible edges;
- writes `public/frames/burger/desktop/frame-0001.webp…` (source resolution, quality 90) and `public/frames/burger/mobile/frame-0001.webp…` (960 px wide, quality 86);
- converts `finished.jpg` the same way into `public/finished.webp` and `public/finished-mobile.webp` (used for Open Graph), plus content-hashed copies in `public/hero/` that the hero uses. A new image gets a new URL, so browsers never show a stale cached copy;
- moves the originals into `source-frames/`, which is gitignored;
- writes `lib/frames-manifest.json` with the frame count, sizes and background colour. The site reads everything from this file; no frame count is hard-coded.

You can re-run it at any time. It reads the originals back from `source-frames/` when `public/frames/burger/` has none.

> **Current status:** all 240 supplied frames still contain the sparkle watermark (bottom-right), and `public/finished.jpg` was not supplied, so `finished.webp` is currently the last frame. Add clean frames and the still, then re-run `npm run prepare-frames`.

### How the hero works

- `components/hero/Hero.tsx` renders a section 350vh tall (100vh visible plus 250vh of scroll) with a sticky, full-viewport stage.
- `lib/frame-sequence.ts` loads frame 1 first, then fetches the rest outward from the current position. It decodes with `createImageBitmap` and keeps only a window of decoded frames in memory (all 240 decoded would be about 900 MB).
- `components/hero/HeroCanvas.tsx` draws on `requestAnimationFrame`, scaled for `devicePixelRatio` with `object-fit: cover` behaviour. Fractional positions blend two neighbouring frames, so scrubbing never snaps. During the last 8% of the scroll it crossfades into `finished.webp`, drawn at exactly the same position and size.
- The mobile frame set is used below 768 px. On narrow screens the burger is centred near the top and the text sits below it.
- With `prefers-reduced-motion`, the scrub is replaced by `finished.webp` with simple fades (`StaticHero.tsx`).

---

## Editing the menu

All menu data is in **`data/menu.ts`**:

```ts
{
  id: "delight-stack",           // unique, lowercase, no spaces
  name: "The Delight Stack",
  description: "Double-smashed patty, …",
  price: 449,                    // rupees, number only
  veg: false,                    // true = green veg mark, false = red/brown non-veg mark
  tags: ["Bestseller"],          // optional: "Spicy" | "Bestseller" | "New"
  image: "/food/signature-burger.jpg", // optional
  featured: true,                // show in "Signature picks" (keep 3–4; needs an image)
}
```

The categories (tabs) are the top-level entries: Burgers, Sides, Shakes & Drinks, Desserts, Combos. The burger shown at the end of the hero is chosen by `signatureItemId` in `lib/site-config.ts`.

---

## Contact / party-order form

- The form validates in the browser (react-hook-form + zod) and again on the server, using the shared schema in `lib/contact-schema.ts`.
- `app/api/contact/route.ts` emails each enquiry to `CONTACT_TO_EMAIL` via [Resend](https://resend.com), with the customer's email as reply-to.
- Spam protection: a hidden honeypot field, plus a simple per-IP rate limit (5 messages per 10 minutes). The limiter is in memory, so on Vercel each server instance counts separately. It's a speed bump; for a strict limit, swap in a shared store such as Upstash Redis.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key |
| `CONTACT_TO_EMAIL` | yes | Inbox that receives enquiries (comma-separate for several) |
| `CONTACT_FROM_EMAIL` | recommended | Sender, e.g. `Delight Website <hello@yourdomain.in>`. The domain must be verified in Resend. If unset, Resend's test sender `onboarding@resend.dev` is used. |
| `NEXT_PUBLIC_SITE_URL` | recommended | Live URL, used for canonical links, sitemap, Open Graph and JSON-LD |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the form shows a friendly error and keeps everything the customer typed.

---

## Deploying to Vercel

1. Push the repo to GitHub, GitLab or Bitbucket. `source-frames/` is gitignored; the WebP frames in `public/` are committed.
2. In Vercel, choose **Add New → Project** and import the repo. The framework preset is Next.js; keep the default build settings.
3. Under **Settings → Environment Variables**, add the four variables above.
4. Deploy, then add your domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match.
5. In Resend, verify the sending domain and set `CONTACT_FROM_EMAIL` to an address on it.

If you deploy with the Vercel CLI, `.vercelignore` already excludes `source-frames/`.

---

## Deploying to GitHub Pages

GitHub Pages only serves static files, so `npm run build:pages` produces a **static export** in `out/`:

- every page is pre-rendered to HTML (`/menu/index.html`, …), with a `404.html`;
- the site works under a sub-path such as `https://<user>.github.io/<repo>/`. `next/link` handles the prefix, and asset URLs go through `asset()` in `lib/base-path.ts`;
- images are served as-is (Pages has no image optimizer; they're already compressed);
- **`/api/contact` is not included**, because Pages has no server (`app/api/contact/route.server.ts` is only built in server mode). On Pages, the contact form posts to `NEXT_PUBLIC_FORM_ENDPOINT` if you set one (any service that accepts a JSON POST, e.g. [Formspree](https://formspree.io)). Otherwise it opens WhatsApp with the enquiry pre-filled and the button reads "Send via WhatsApp".

### Setup

1. Push the project to a GitHub repository (branch `main`). `source-frames/` and `out/` are gitignored.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Optional: **Settings → Secrets and variables → Actions → Variables**, add `NEXT_PUBLIC_FORM_ENDPOINT`.
4. Push to `main`. `.github/workflows/deploy-pages.yml` builds and deploys automatically; the URL appears in the workflow run and under Settings → Pages.

The workflow reads the sub-path and site URL from GitHub (`actions/configure-pages`), so it works for project sites, `<user>.github.io` repos and custom domains without changes.

### Preview the Pages build locally

```bash
NEXT_PUBLIC_BASE_PATH=/demo-restaurants npm run build:pages
mkdir -p /tmp/pages && ln -sfn "$PWD/out" /tmp/pages/demo-restaurants
cd /tmp/pages && python3 -m http.server 4321   # open http://localhost:4321/demo-restaurants/
```

---

## SEO

- Title, description, keywords, Open Graph and Twitter metadata: `app/layout.tsx`. The OG image is `finished.webp`.
- `app/sitemap.ts` produces `/sitemap.xml`; `app/robots.ts` produces `/robots.txt`.
- Restaurant JSON-LD (address, hours, menu URL, cuisine, price range) is generated from `lib/site-config.ts` in `components/JsonLd.tsx`.
- Favicon: `app/icon.svg`.

---

## Project structure

```
app/
  layout.tsx            fonts, metadata, nav, footer, WhatsApp button
  page.tsx              home page section order
  menu/ about/ history/ order/ visit/ contact/   one folder per page
  api/contact/route.server.ts  form handler (Resend), server builds only
  sitemap.ts, robots.ts, icon.svg, globals.css
components/
  hero/                 Hero, HeroCanvas, HeroOverlays, HeroPoster, StaticHero
  sections/             SignaturePicks, MenuSection, FullMenu, OurStory, Values,
                        IngredientsBand, HistoryTimeline, HistoryTeaser, OrderOnline,
                        HowToOrder, Gallery, Reviews, VisitUs, Faq, Contact, CtaBand, Footer
  ui/                   Nav (+ mobile bar), PageHeader, WhatsAppButton, Button, VegMark, Tag,
                        Lightbox, Reveal, SectionHeading, icons
data/                   menu.ts, reviews.ts, gallery.ts, history.ts, faq.ts   ← client-editable content
lib/                    site-config.ts, frame-sequence.ts, frames-manifest.json, base-path.ts,
                        page-meta.ts, contact-schema.ts, rate-limit.ts, motion.ts, use-media.ts
.github/workflows/      deploy-pages.yml (GitHub Pages)
scripts/                prepare-frames.mjs, make-placeholders.mjs
public/                 frames/burger/{desktop,mobile}, finished*.webp, food/, ingredients/
```

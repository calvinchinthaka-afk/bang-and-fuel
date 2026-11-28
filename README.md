# Bang and Fuel — website

Static site for the Bang and Fuel podcast and studio, built with [Astro](https://astro.build) + Tailwind CSS. Everything you'll update regularly — episodes, packages, merch, journal articles — is a Markdown file.

## Run it on your computer

```bash
npm install        # first time only
npm run dev        # http://localhost:4321, live-reloads as you edit
npm run build      # builds the finished site into dist/
```

## Where things live

| What | Where |
|---|---|
| Address, phone, email, socials, listen links, form address, Shopify keys, videos | `src/data/site.json` |
| Podcast episodes | `src/content/episodes/` |
| Studio, training and activation packages | `src/content/packages/` |
| Brand logos ("brands we've worked with") | `src/content/partners/` |
| Merch | `src/content/products/` |
| Journal articles | `src/content/journal/` |
| Photos | `src/assets/images/…` (resized and converted to WebP automatically) |
| Brand red | `--color-red` at the top of `src/styles/global.css` |
| Logo | `src/components/Logo.astro` |
| Studio kit list | top of `src/pages/studio.astro` |
| Training capacities | top of `src/pages/training.astro` |
| Size charts | `src/components/SizeGuide.astro` |

The **file name becomes the web address**: `episodes/003-jdm-special.md` → `/podcast/003-jdm-special`. Use lowercase and dashes. Files starting with `_` are templates and are ignored.

---

## How to add…

### An episode

Create `src/content/episodes/003-guest-name.md`:

```markdown
---
title: Building a 700bhp Supra in a single garage
number: 3
date: 2027-01-20
guest: Guest name
car: 1998 Toyota Supra
summary: One or two lines. Shown on cards and in Google.
cover: ../../assets/images/episodes/ep-003.jpg
coverAlt: Guest and their Supra in the studio
youtube: https://www.youtube.com/watch?v=XXXXXXXXXXX
spotify: https://open.spotify.com/episode/XXXXXXXX   # optional
apple: https://podcasts.apple.com/...                # optional
duration: "1:04:12"                                   # optional
---

## Show notes

- 00:00 Intro
- 06:15 The build

## Transcript

Paste the transcript here (YouTube's auto-captions are a good start).
```

Each episode gets its own page with the player, show notes and transcript — good for Google. The newest episode appears on the home page automatically. Players only load when someone presses play, which keeps pages fast and counts as an `episode_play` event in Analytics.

### A package (studio hire, training or activation)

Create `src/content/packages/studio-evening.md`:

```markdown
---
title: Evening session
kind: studio            # studio | training | activation
price: "From £XXX"      # any text, e.g. "POA"
duration: 3 hours       # optional
order: 4                # position on the page
featured: false         # true = red border + "Popular" tag
summary: One line.
includes:
  - Bullet one
  - Bullet two
---
```

The example packages all say `From £XXX` or `POA` — put your real prices in.

### A brand logo

Put the logo in `src/assets/images/partners/`, then create `src/content/partners/brand-name.md`:

```markdown
---
name: Brand Name
logo: ../../assets/images/partners/brand-name.png
url: https://brand.com
---
```

### A merch product

1. Set the product up in Printful and push it to your Shopify store.
2. In Shopify, copy the product ID (the number at the end of the product's admin URL).
3. Create `src/content/products/hoodie.md`:

```markdown
---
title: Bang and Fuel Hoodie
price: "£45"
order: 3
summary: One line.
images:
  - src: ../../assets/images/merch/hoodie-front.jpg
    alt: Hoodie, front
  - src: ../../assets/images/merch/hoodie-back.jpg
    alt: Hoodie, back
sizeGuide: tee          # tee | shirt | none
shopifyId: "1234567890"
---

Longer description, materials, fit.
```

### A journal article

Create `src/content/journal/my-article.md`:

```markdown
---
title: "How to Prepare as a Podcast Guest"
description: "~150 characters. Shown on Google and when shared."
date: 2027-02-01
cluster: podcasting     # podcasting | filming-cars | studio-hire | activations | training | episodes
pillar: false           # true for the one big guide in each cluster
cover: ../../assets/images/journal/guest-prep.jpg
coverAlt: Describe the photo
cta: podcast            # box at the end: studio | training | activations | podcast
target: ["how to prepare for a podcast interview"]   # notes only
draft: true             # visible in `npm run dev`, hidden on the live site
---

The article.
```

The **5 launch articles** are written as drafts with `[CALVIN: …]` notes for real experience, photos and **prices** (the cost article needs real numbers before it goes live). Fill them in and set `draft: false`. Two articles link to each other, so publish "Podcast studio hire in Chelmsford" and "How much does it cost" together.

Aim for 1–2 a week. Every article gets a byline, date, Article schema, related posts, the RSS feed (`/rss.xml`) and the sitemap automatically.

### Videos

- **Home page loop:** a short muted MP4 (10–20 s, 1080p, under ~8 MB) in `public/video/`, then set `heroVideo` in `site.json` to `/video/your-file.mp4`. Slow connections and reduced-motion users get the photo.
- **Studio walkthrough / 360:** paste a YouTube link into `walkthroughVideo`. Until then the studio page shows a photo gallery.

### Photos

Every image is a placeholder. Replace any file in `src/assets/images/` with a real photo **of the same file name**. `public/og-default.jpg` (1200×630) is the preview used when the site is shared.

---

## Forms (free)

All forms — studio booking, training, guest application, brand activation, and the general Book page — post to [Formspree](https://formspree.io). Create a free form there and paste its endpoint into `formEndpoint` in `site.json`. The free plan covers 50 submissions a month; each email says which form it came from.

`/book?type=training` (or `studio`, `podcast`, `activations`) opens the Book page with that option already picked — handy for Instagram bio links.

## Merch checkout (Shopify + Printful)

GitHub Pages and Cloudflare Pages can't take payments, so checkout runs through Shopify buy buttons:

1. Connect Printful to your **Shopify Starter** store (Printful does the printing and shipping, so there's no stock to hold).
2. In Shopify admin → Sales channels → add **Buy Button**. It gives you a domain (`your-store.myshopify.com`) and a **storefront access token**.
3. Put both in `shopify` in `site.json`, and add `shopifyId` to each product file.

Until then, product pages show "Coming soon". Each buy-button click is tracked as `merch_click`.

## Deploying (free)

Push the project to a GitHub repo, then pick one:

**Option A — Cloudflare Pages (recommended):** Workers & Pages → Create → Pages → Connect to Git. Build command `npm run build`, output `dist`. Add your domain under Custom domains.

**Option B — GitHub Pages:** Settings → Pages → Source: GitHub Actions. `.github/workflows/deploy.yml` deploys every push to `main`.

When the domain is live, update `site:` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`.

## Local search: Google Business Profile

This puts the studio on Google Maps and in "podcast studio near me" searches.

1. Go to [business.google.com](https://business.google.com) and add **Bang and Fuel** as a business with a location.
2. Use the studio's Chelmsford address (the same one in `site.json` — keep them identical).
3. Category: *Recording studio* (add *Video production service* as a second category).
4. Add the website URL, opening hours, and plenty of studio photos — especially with a car inside.
5. Verify (Google will post a code or ask for a video).
6. Ask happy clients for reviews.

The site already includes LocalBusiness schema with the address from `site.json`, which helps Google match the two.

## Google Analytics and Search Console

**GA4:** create a property at [analytics.google.com](https://analytics.google.com), then set its ID (`G-XXXXXXXXXX`) as `PUBLIC_GA_ID` — Cloudflare: Settings → Variables; GitHub Pages: Settings → Variables → Actions. Analytics only loads when this is set.

| Event | When |
| --- | --- |
| `studio_enquiry` | Studio booking form sent (or Book page, type "Studio hire") |
| `training_enquiry` | Training form sent |
| `guest_application` | Be-a-guest form sent |
| `activation_enquiry` | Brand activation form sent |
| `merch_click` | Shopify buy button clicked |
| `episode_play` | Play pressed on an episode |
| `package_click` | A package's button clicked |

Mark the four enquiry events as **key events** in GA4 (Admin → Events).

**Search Console:** [search.google.com/search-console](https://search.google.com/search-console) → Add property → Domain → add the TXT record at your registrar → Verify → submit `sitemap-index.xml` → check pages are indexed after launch. Link it to GA4 under Admin → Product links.

**Where to find reports**
- Visitors and top pages: GA4 → Reports → Engagement → Pages and screens.
- Enquiries, plays, merch clicks: GA4 → Reports → Engagement → Events.
- Google searches that found you: Search Console → Performance.
- Map and local search views: Google Business Profile → Performance.

**Privacy:** `/privacy` explains analytics, the shop and embeds, and lets visitors turn analytics off. No cookie banner, as the brief asks — UK rules on analytics cookies are changing, so check the ICO's current guidance before launch.

## Still to fill in

- Domain (`astro.config.mjs`, `public/robots.txt`)
- Logo files and exact red hex (`Logo.astro`, `global.css`)
- Studio address, phone, email (`site.json`) — and the same details in Google Business Profile
- Formspree endpoint, social handles, listen links (`site.json`)
- Package prices, kit list, training capacities, size charts
- Real episodes (delete the two examples), photos, hero video, walkthrough
- Shopify keys and product IDs
- `[CALVIN: …]` notes on the About page and in the 5 draft articles
- `PUBLIC_GA_ID`

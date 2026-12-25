# Bang & Fuel website: handoff

_Last updated 25 December 2026_

**Live at https://bangandfuel.com.** The site and all its services are set up, but most of the content is still placeholder. The forms don't work yet, and the shop has nothing for sale.

## At a glance

| What | Where | Status |
|---|---|---|
| Website | https://bangandfuel.com | ✅ Live, HTTPS enforced |
| Code | https://github.com/calvinchinthaka-afk/bang-and-fuel (public) | ✅ Every push to `main` redeploys automatically |
| Hosting | GitHub Pages | ✅ Free |
| Domain and DNS | one.com | ✅ Points at GitHub Pages; email records unchanged |
| Search | Google Search Console | ✅ Verified, sitemap submitted |
| Analytics | Google Analytics 4, `G-ZRSRNTZTT6` | ✅ Recording; only runs after cookie consent |
| Merch | Printify Pop-Up Store https://bang-fuel.printify.me | ⚠️ Store is live, but the one product is an unpublished draft |
| Enquiry forms | Formspree | ❌ Not connected: pages show "Online booking opens soon" |
| Content | `src/content/`, `src/data/site.json` | ⚠️ 8 guides live; no real photos, prices or episodes yet |

## Do these first

1. **Connect the forms.** This is the most urgent. Sign up at formspree.io (free), create a form, and put its ID in `formEndpoint` in `src/data/site.json`. Quicker stopgap: put a booking address in `email` in the same file, and the forms open a ready-written email instead. Until one of these is set, nobody can book through the site.
2. **Add the studio address, postcode, phone and email** to `src/data/site.json`. They appear in the footer, on the Book page and in the business details Google reads. Then set up a **Google Business Profile**, which brings in most local search traffic.
3. **Fix the Printify UK shipping setting.** Printify → Settings → Store name → GPSR is currently "Non-EU", which removes the UK from shipping for some products.
4. **Launch the tee.** Set its price in Printify, publish it, then put its Pop-Up Store link in `buyUrl` and the price in `src/content/products/bang-and-fuel-tee.md`.
5. **Add the logo to the Pop-Up Store.** Printify → More → Customize store → Brand → Add Logo, using `brand/logo-white-transparent.png`, then Publish changes.
6. **Mark key events in GA4** once events have arrived (Admin → Events → star the event): `studio_enquiry`, `guest_application` and `book_click`. GA only lets you star an event after it has received it, so the enquiry events can't be starred until the forms work.

## Still needed from Calvin

- Studio street address, postcode, phone and email
- Formspree form ID
- Social handles (Instagram, YouTube, TikTok, Facebook) and podcast links (Spotify, Apple Podcasts, YouTube)
- Package prices (currently `From £XXX` or `POA`), the studio kit list and size charts
- Merch prices, and any more merch designs
- Real podcast episodes, so the two example episodes can be deleted
- Real photos, a hero video loop and a studio walkthrough video

## Services and accounts

### Domain (one.com)

Domain → DNS settings → DNS records, under Personal DNS settings:

- 4 A records for `bangandfuel.com`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME `www` → `calvinchinthaka-afk.github.io`

one.com switched off its own standard website records automatically. The email records (MX, SPF and the DKIM CNAMEs) are untouched. There's an unpaid one.com invoice on the account; check it, because the domain depends on that account.

### Hosting (GitHub Pages)

- The custom domain is set in repo → Settings → Pages, with **Enforce HTTPS** on. The certificate covers `bangandfuel.com` and `www`, and renews itself.
- If GitHub ever shows no certificate, remove the custom domain and save it again. That's what got the first one issued.
- `.github/workflows/deploy.yml` builds with `SITE_URL=https://bangandfuel.com` and reads `PUBLIC_GA_ID` from the repository variables.

### Google Search Console

- `https://bangandfuel.com/` is verified (URL-prefix property) under Calvin's personal Google account. It is not under the Brand Human account; it was removed from there.
- The sitemap `sitemap-index.xml` is submitted, and indexing of the home page was requested on 30 November 2026.
- Verification relies on `public/google4d38e0ee8fab78fa.html`. **Don't delete that file.**

### Google Analytics 4

- Property **"Bang & Fuel - bangandfuel.com"** (ID 566307796, Measurement ID `G-ZRSRNTZTT6`), in Calvin's existing Analytics account. It's separate from his other properties. UK time zone, GBP.
- The ID is the `PUBLIC_GA_ID` repository variable (GitHub → Settings → Secrets and variables → Actions → Variables).
- **Consent:** GA loads only after a visitor clicks Accept on the cookie banner (`src/components/CookieBanner.astro`), as UK PECR/GDPR require. Accept and Decline are equally prominent. Visitors can change their choice on /cookies, and turning analytics off deletes the `_ga` cookies.
- **Events sent by the site** (also listed in the README):

| Event | When |
|---|---|
| `studio_enquiry`, `guest_application` | An enquiry form is sent successfully. Can't happen until Formspree is connected |
| `book_click` | Any link to the Book page |
| `package_click` | A package's button |
| `phone_click`, `email_click` | Phone number or email address clicked |
| `social_click` | Instagram, TikTok, Facebook, YouTube, Spotify or Apple Podcasts link |
| `store_click` | Link to the Printify store from the Shop page |
| `merch_click` | "Buy now" on a product page |
| `episode_play` | Play pressed on an episode |

`book_click`, `package_click` and page views were tested on the live site, and GA Realtime showed the visits.

### Printify (merch)

- Store **"Bang & Fuel"**, sold through the free **Pop-Up Store** at https://bang-fuel.printify.me (Minimal template, Dark palette, United Kingdom). Printify takes the payment, prints and ships, so there's no stock to hold.
- **Bang & Fuel Logo Tee:** Gildan 5000 heavy cotton, black and red, S–5XL, white logo across the chest. Printed in the UK by Shirt Monkey. Costs about £7.09 (S–XL) to £8.35 (2XL+), with shipping charged to the buyer. **Unpublished draft, no price set.**
- The product editor shows prices in USD, although the store was switched to GBP. Check the price shown on the live Pop-Up Store after publishing.
- On the website, each product page's "Buy now" goes to `buyUrl`. With no `buyUrl`, the page says "Coming soon" and is hidden from Google.

## Brand

- **Logo:** the white version is used in the header and footer (`src/assets/images/logo.png`, via `src/components/Logo.astro`).
- **Colours:** black, white and red `#d0021b` (`--color-red`; the logo artwork's red is `#bb002d`), at the top of `src/styles/global.css`.
- **Font:** headings use Roboto Condensed Black Italic, the closest free match to the logo's English lettering (Calvin's choice; he rejected the squarer Chakra Petch). If the original logo font file turns up, use that. Body text is Inter. 
- **Icons and share image:** `public/favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `icon-512.png` and `og-default.jpg`, all generated from the logo.
- **`brand/` folder** (for merch, Printify and socials):
  - `logo-white-transparent.png`, `logo-black-transparent.png`, `logo-red-transparent.png`: for screens
  - `logo.svg`: a vector traced from the logo
  - `print-logo-white-4500.png`, `-black-`, `-red-`: 4500px print files, 300 DPI at 15 inches
  - `logo-square-red.jpg`: the original artwork

  The black and white versions were made from the red artwork. Swap in the original files if you have them.

## SEO

- Every page has a unique title, a description, a canonical link, Open Graph and Twitter tags, and valid structured data:
  - LocalBusiness on every page, with logo and area served (Chelmsford, Essex)
  - WebSite on the home page
  - Service, PodcastSeries, PodcastEpisode or Product on their own pages
- The brand name is **"Bang & Fuel"**, with "Bang and Fuel" as `alternateName`.
- **Hidden from Google until real:** the example episodes (title contains "replace me"), products without a `buyUrl`, and the 404 page. They get `noindex` and are dropped from the sitemap after each build (`dropNoindexFromSitemap` in `astro.config.mjs`). This lifts automatically once the content is real.
- **Placeholder links are hidden:** social and listen links still containing `YOUR_…` aren't shown and aren't in the schema (`src/lib/links.ts`). They appear once filled in.
- **Biggest SEO wins still to come:** the real address, a Google Business Profile, real photos and real prices.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Node v26 is installed with Homebrew. If `node` isn't found, run `export PATH=/opt/homebrew/bin:$PATH` first. To test analytics locally, build with `PUBLIC_GA_ID=G-ZRSRNTZTT6 npm run build`.

## What's on the site

| Page | Path | Notes |
|---|---|---|
| Home | `/` | The car podcast first: topics, be a guest, guides. Studio hire is a smaller section at the end |
| Studio hire | `/studio` | Kit list, packages and booking form. The kit list is at the top of `studio.astro` |
| Podcast | `/podcast`, `/podcast/[id]` | Episode list, a be-a-guest form, show notes and transcripts |
| Shop | `/shop`, `/shop/[id]` | "Buy now" goes to the Printify Pop-Up Store. Shows "Coming soon" until a product has a `buyUrl` |
| Book | `/book` | General enquiry form. `?type=studio\|podcast` preselects the type |
| About | `/about` | Linked from the footer |
| Reviews & articles | `/journal`, `/journal/[id]` | 8 articles live, no car reviews yet |
| Policies | `/privacy`, `/cookies`, `/terms`, `/accessibility`, `/images-and-ai` | Analytics is switched on or off on `/cookies` |
| Also | `/rss.xml`, sitemap, robots.txt, llms.txt, 404 | |

## Key files

- `src/data/site.json`: name, description, address, contact details, Formspree endpoint, socials, listen links, shop link and videos
- `src/content/`: episodes, packages, products and journal articles, one Markdown file each
- `src/layouts/Base.astro`: head tags, schema, the GA loader and site-wide click tracking
- `src/components/CookieBanner.astro`: the consent banner
- `src/lib/links.ts`: hides placeholder links
- `src/styles/global.css`: colours and fonts
- `astro.config.mjs`: site URL, sitemap and the noindex filter
- `public/google4d38e0ee8fab78fa.html`: Search Console verification (keep it)
- `brand/`: logo and print files
- `README.md`: the full how-to for adding content, forms, merch, GA4, Search Console and Google Business Profile

## Design (black and red, December 2026)

- Calvin's direction: premium, black with a little red, led by big photos like bugatti.com. The car podcast comes first, reviews and articles second, studio hire third. Things he turned down: a line-drawn car, Japanese neon, an industrial concrete look, square lettering and rows of card boxes.
- **Photos** (`src/assets/images/photos/`) come from the Team Calvin Racing site (originally Instagram), graded to black and red. In `impreza-night.jpg` the Midnight Run event text and the number plate were removed. Who took each photo is not recorded: confirm with Calvin. `studio.jpg` keeps its real colours and is used on the Studio hire page. Article covers are crops of the same photos.
- More studio photos exist in `Claude/Squarespace/bang-photos/owner/` (a black MR2 and a 350Z in the studio), but they belong to the owner of Bang Custom Paintworks. Get their OK before using them here.
- The menu is Podcast, Reviews & articles and Studio hire, plus Be a guest. `/training`, `/activations` and `/car-reviews` redirect to `/studio` (`astro.config.mjs`). The shop page still exists but nothing links to it.
- **Car reviews:** add an article with `cluster: reviews`. The newest ones then lead the home page list and the "first reviews are on the way" notice disappears.
- **Until an email or Formspree form is set** (`canBook` in `src/lib/links.ts`), the booking buttons are hidden, forms show "opens soon", prices say "Price to be confirmed" and the privacy page says there are no working forms. All of this switches over by itself.
- **Unconfirmed, so kept off the site:** cameras, microphones, headphones, edit suite, same-day files, the "Record + edit" package (`draft: true`) and Calvin's job title.
- **Articles** need `question`, `answer` (40 to 60 words) and `faqs` in the front matter. They fill the short answer, the Common questions section and the FAQ data for Google. Change `updated` only when the article really changes.
- **FAQ questions** came from Google UK "People also ask" and search suggestions on 25 December 2026. Search Console and Google Ads were not available. Do not answer the same question on two pages.
- **Policies:** `privacy`, `cookies`, `terms`, `accessibility` and `images-and-ai`, using `src/layouts/Policy.astro`. Update the date at the top of each file when it changes.
- **`/policies`** follows the layout of chinthaka.co.uk/policies. Insurance, ICO registration, DBS and first aid details are left out until Calvin confirms them for Bang & Fuel.
- **Footer links** live in `src/data/footer.ts`, which also feeds the site map page. Confirmed events go in `events` in `site.json`. The events and contact pages stay out of Google until there is an event or a working contact method.
- `robots.txt` and `llms.txt` are generated from `src/pages/`.
- Example episodes and products without a `buyUrl` only show on `npm run dev`. Prices containing `XXX` or `POA` show as "Price to be confirmed" or "Ask for a price".
- The cost guide quotes two local studios' published prices, checked in December 2026. Recheck them now and then.

## History

- **25 Dec 2026 (site check):** Phone and iPad fixes, short answers and FAQs on all articles, policy pages, llms.txt, unconfirmed studio claims removed.
- **25 Dec 2026:** Redesign, car reviews page, 8 guides published, placeholder images and prices removed.

- **25 Dec 2026 (final):** Black and red photo-led redesign using real photos. Team Calvin Racing link corrected to teamracing.uk.
- **25 Dec 2026 (latest):** Industrial garage redesign, logo-matched heading font, car podcast first, reviews and articles section.
- **25 Dec 2026 (later):** Neon redesign; car drawing, training, activations and car reviews pages removed.

- **28 Nov 2026:**
  - Built in the "Team Calvin Racing website" Claude session, then moved to the "Bang & Fuel website" session, which is now the only session for this site.
  - Pushed to GitHub, deployed on GitHub Pages, and connected bangandfuel.com through one.com DNS.
- **29 Nov 2026:**
  - HTTPS enforced.
  - Printify Pop-Up Store created, and the shop switched from Shopify to Printify.
  - Real logo, brand red and matching heading font added.
- **30 Nov 2026:**
  - First tee drafted in Printify.
  - SEO pass done, Search Console verified and the sitemap submitted.
  - GA4 set up behind a consent banner.
  - Click-event tracking added, and all tags checked.

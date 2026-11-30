# Bang and Fuel website: handoff

_Last updated 30 November 2026_

## Current state

- **Built and live.** It's a static Astro 7 + Tailwind 4 site, and `npm run build` passes (15 pages).
- **Checked** at mobile and desktop widths with no console errors.
- **Live at https://bangandfuel.com** on GitHub Pages. The repo is https://github.com/calvinchinthaka-afk/bang-and-fuel (public), and every push to `main` redeploys the site. `www.bangandfuel.com` and the old `calvinchinthaka-afk.github.io/bang-and-fuel` address both redirect to it. HTTPS is on and enforced (GitHub's certificate covers both names and renews itself).
- **DNS** is at one.com (Domain → DNS settings → DNS records). Under Personal DNS settings there are 4 A records for `bangandfuel.com` (185.199.108.153, .109.153, .110.153 and .111.153) and a CNAME making `www` point to `calvinchinthaka-afk.github.io`. one.com switched off its own standard website A records automatically. The email records (MX, SPF and DKIM) are still on and haven't been changed.
- **Brand:** headings use Roboto Condensed Black Italic, the closest free match to the logo's English lettering. The real logo is in (header, footer, favicon, home-screen icon and the default share image). The brand red is `#bb002d`; red text uses a brighter tint, `#ef2a52`, so it's readable on black. Logo files are in `brand/`: white, black and red on transparent, plus the original red square, a traced vector (`logo.svg`) and 4500px print files (`print-logo-*.png`).
- **Google Search Console:** `https://bangandfuel.com/` is verified under Calvin's personal Google account (30 November 2026), the sitemap is submitted and home page indexing was requested. Verification uses `public/google4d38e0ee8fab78fa.html`: **don't delete that file**.
- **Google Analytics 4:** property "Bang & Fuel - bangandfuel.com" (Measurement ID `G-ZRSRNTZTT6`) under Calvin's Google Analytics account. The ID is the `PUBLIC_GA_ID` repository variable on GitHub (Settings → Secrets and variables → Actions → Variables). GA only loads after a visitor clicks Accept on the cookie banner (`src/components/CookieBanner.astro`), and the choice can be changed on /privacy.
- **SEO:** placeholder pages (example episodes, products without a `buyUrl`, the 404) are `noindex` and left out of the sitemap, and placeholder social links are hidden. Both come back automatically once the real content is filled in.
- **Placeholder content:** every photo, the two example episodes, the address, the socials and the prices.
- **Untested:** the forms (Formspree), because its key isn't set.
- **Shop:** merch checkout runs on the free Printify Pop-Up Store https://bang-fuel.printify.me (Printify store "Bang & Fuel", Minimal template, Dark palette). Products so far: "Bang & Fuel Logo Tee" (Gildan 5000, black and red, S–5XL, printed in the UK by Shirt Monkey, cost about £7.09–£8.35), saved as an **unpublished draft with no price set**. To launch it: set the price in Printify, publish it, then put its Pop-Up Store link in `buyUrl` and the price in `src/content/products/bang-and-fuel-tee.md`. Until then the website says "Coming soon". The Pop-Up Store logo still needs adding by hand: More → Customize store → Brand → Add Logo, using `brand/logo-white-transparent.png`. Its GPSR setting is "Non-EU", which restricts UK shipping for some products: check it in Printify → Settings before selling.
- **Brief:** the "Bang and Fuel" tab of the Claude Doc https://claude.ai/artifact/5WtJoiLRbVY6bJAQUdNXuS

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Node v26 is installed with Homebrew. If `node` isn't found, run `export PATH=/opt/homebrew/bin:$PATH` first.

## What's on the site

| Page | Path | Notes |
|---|---|---|
| Home | `/` | Hero with a video slot, four audience "doors", the latest episode and a merch strip |
| Studio hire | `/studio` | Kit list, packages and booking form. The kit list is at the top of `studio.astro` |
| Training | `/training` | Packages and an enquiry form |
| Activations | `/activations` | Brand activation packages and a form |
| Podcast | `/podcast`, `/podcast/[id]` | Episode list, a be-a-guest form, show notes and transcripts |
| Shop | `/shop`, `/shop/[id]` | "Buy now" links to the Printify Pop-Up Store, and a size guide. Shows "Coming soon" until a product has a `buyUrl` |
| Book | `/book` | General enquiry form. `?type=studio\|training\|podcast\|activations` preselects the type |
| About | `/about` | Has `[CALVIN: …]` notes to fill in |
| Journal | `/journal`, `/journal/[id]` | 5 launch articles, all `draft: true` |
| Privacy | `/privacy` | Analytics opt-out |
| Also | `/rss.xml`, sitemap, 404 | |

There's LocalBusiness schema on every page, plus PodcastSeries, PodcastEpisode and Product schema on their own pages. GA4 loads only when `PUBLIC_GA_ID` is set. The README lists the tracked events.

## Key files

- `src/data/site.json`: address, contact details, the Formspree endpoint, socials, listen links, the shop link and videos
- `src/content/`: episodes, packages, partners, products and journal articles, one Markdown file each
- `src/styles/global.css`: the brand red `--color-red` and the text tint `--color-red-bright`
- `src/components/Logo.astro`: the logo (`src/assets/images/logo.png`)
- `brand/`: logo files for merch, Printify and socials
- `astro.config.mjs`: the site URL (`SITE_URL`, set in the deploy workflow) and optional `BASE_PATH`
- `src/pages/robots.txt.ts`: generates robots.txt with the sitemap URL
- `scripts/make-placeholders.mjs`: generates the placeholder images
- `.github/workflows/deploy.yml`: deploys to GitHub Pages
- `README.md`: the full how-to for adding content, deploying, forms, merch, Google Business Profile, GA4 and Search Console

## Still needed from Calvin

1. ~~Domain name~~ (bangandfuel.com, connected)
2. ~~Logo files and the exact red hex~~ (done 29 November 2026)
3. Studio street address, postcode, phone and email
4. Package prices (they currently say `From £XXX` or `POA`), the studio kit list, training capacities and size charts
5. Real episodes, so the two example episodes can be deleted
6. Real photos, a hero video loop and a studio walkthrough video
7. Account keys: the Formspree form ID, social handles, Spotify/Apple/YouTube links, merch designs for Printify, and a GA4 ID
8. Answers to the 24 `[CALVIN: …]` notes across the About page and the 5 draft articles. The cost article needs real prices.

## Next steps

1. ~~Make a git repo and deploy it~~ (done 28 November 2026, on GitHub Pages).
2. ~~Connect bangandfuel.com~~ (done 28 November 2026). HTTPS enforced 29 November 2026. If GitHub ever shows no certificate, remove and re-save the custom domain in repo → Settings → Pages.
3. Put in the real content as it arrives.
4. Set up Formspree and GA4, add products in Printify and set each `buyUrl`, then test each form and a checkout.
5. Publish the drafts by setting `draft: false`. Publish "Podcast studio hire in Chelmsford" and "How much does it cost" together, because they link to each other.
6. ~~Search Console~~ (done 30 November 2026). Set up a Google Business Profile once the studio address is confirmed.

## History

The site was built in the "Team Calvin Racing website" Claude session. It was moved to the "Bang & Fuel website" session on 28 November 2026, which is now the only session for this site.

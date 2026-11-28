# Bang and Fuel website: handoff

_Last updated 28 November 2026_

## Current state

- **Built, not live.** It's a static Astro 7 + Tailwind 4 site, and `npm run build` passes (15 pages).
- **Checked** at mobile and desktop widths with no console errors.
- **Live on GitHub Pages** at https://calvinchinthaka-afk.github.io/bang-and-fuel/. The repo is https://github.com/calvinchinthaka-afk/bang-and-fuel (public), and every push to `main` redeploys the site. There's no custom domain yet: when there is one, set `SITE_URL` to it and delete `BASE_PATH` in `.github/workflows/deploy.yml`.
- **Placeholder content:** every image, the brand red (`#e1261c`), the text logo, the two example episodes, the address, the socials and the prices.
- **Untested:** the forms (Formspree), Shopify checkout and GA4, because none of their keys are set.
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
| Shop | `/shop`, `/shop/[id]` | Shopify Buy Button and a size guide. Shows "Coming soon" until the keys are set |
| Book | `/book` | General enquiry form. `?type=studio\|training\|podcast\|activations` preselects the type |
| About | `/about` | Has `[CALVIN: …]` notes to fill in |
| Journal | `/journal`, `/journal/[id]` | 5 launch articles, all `draft: true` |
| Privacy | `/privacy` | Analytics opt-out |
| Also | `/rss.xml`, sitemap, 404 | |

There's LocalBusiness schema on every page, plus PodcastSeries, PodcastEpisode and Product schema on their own pages. GA4 loads only when `PUBLIC_GA_ID` is set. The README lists the tracked events.

## Key files

- `src/data/site.json`: address, contact details, the Formspree endpoint, socials, listen links, Shopify keys and videos
- `src/content/`: episodes, packages, partners, products and journal articles, one Markdown file each
- `src/styles/global.css`: the brand red, set as `--color-red`
- `src/components/Logo.astro`: the placeholder text logo
- `astro.config.mjs`: `site:` must be changed to the real domain
- `public/robots.txt`: its `Sitemap:` line must be changed to the real domain
- `scripts/make-placeholders.mjs`: generates the placeholder images
- `.github/workflows/deploy.yml`: deploys to GitHub Pages
- `README.md`: the full how-to for adding content, deploying, forms, Shopify, Google Business Profile, GA4 and Search Console

## Still needed from Calvin

1. Domain name
2. Logo files and the exact red hex
3. Studio street address, postcode, phone and email
4. Package prices (they currently say `From £XXX` or `POA`), the studio kit list, training capacities and size charts
5. Real episodes, so the two example episodes can be deleted
6. Real photos, a hero video loop and a studio walkthrough video
7. Account keys: the Formspree form ID, social handles, Spotify/Apple/YouTube links, the Shopify domain and token with product IDs, and a GA4 ID
8. Answers to the 24 `[CALVIN: …]` notes across the About page and the 5 draft articles. The cost article needs real prices.

## Next steps

1. ~~Make a git repo and deploy it~~ (done 28 November 2026, on GitHub Pages).
2. Buy the domain and point it at GitHub Pages (repo → Settings → Pages → Custom domain), then update the workflow as described above.
3. Put in the real content as it arrives.
4. Set up Formspree, Shopify and GA4, then send a test through each form and checkout.
5. Publish the drafts by setting `draft: false`. Publish "Podcast studio hire in Chelmsford" and "How much does it cost" together, because they link to each other.
6. After launch, set up Google Business Profile and Search Console.

## History

The site was built in the "Team Calvin Racing website" Claude session. It was moved to the "Bang & Fuel website" session on 28 November 2026, which is now the only session for this site.

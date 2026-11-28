// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// SITE_URL and BASE_PATH are set by .github/workflows/deploy.yml for GitHub Pages
// (https://<user>.github.io + /bang-and-fuel). Locally, and on a custom domain, they're unset:
// the site lives at the root. When the real domain is live, set SITE_URL to it and remove
// BASE_PATH from the workflow.
const site = process.env.SITE_URL || 'https://bangandfuel.pages.dev';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

/**
 * Pages and Markdown link to "/studio", "/podcast#be-a-guest" and so on. When the site is
 * served under a sub-path, prefix those root links with the base after the build, so the
 * source can stay simple. Links already under the base (Astro's own assets) are left alone.
 * @returns {import('astro').AstroIntegration}
 */
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const prefix = base.slice(0, -1); // "/bang-and-fuel"
        const attr = /(\s(?:href|src|action|poster)=["'])\/(?!\/)/g;
        const walk = async (/** @type {string} */ d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              const out = html.replace(attr, (m, start, offset) =>
                html.startsWith(prefix + '/', offset + start.length) ? m : `${start}${prefix}/`,
              );
              if (out !== html) await writeFile(p, out);
            }
          }
        };
        await walk(fileURLToPath(dir));
      },
    },
  };
}

export default defineConfig({
  site,
  base,
  integrations: [sitemap(), prefixRootLinks()],
  vite: { plugins: [tailwindcss()] },
});

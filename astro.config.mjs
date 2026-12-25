// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// SITE_URL (and BASE_PATH, only if served under a sub-path such as https://<user>.github.io/<repo>/)
// come from .github/workflows/deploy.yml. The live site is https://bangandfuel.com, at the root.
const site = process.env.SITE_URL || 'https://bangandfuel.com';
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

/**
 * Pages marked noindex (placeholder episodes and products, the 404) are taken out of the
 * sitemap after the build, so Google is only pointed at real pages.
 * @returns {import('astro').AstroIntegration}
 */
function dropNoindexFromSitemap() {
  return {
    name: 'drop-noindex-from-sitemap',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const hidden = [];
        const walk = async (/** @type {string} */ d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html') && (await readFile(p, 'utf8')).includes('data-noindex')) {
              const rel = p.slice(root.length).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '/');
              hidden.push(new URL(base.slice(0, -1) + '/' + rel.replace(/^\//, ''), site).toString());
            }
          }
        };
        await walk(root);
        for (const e of await readdir(root)) {
          if (!/^sitemap-\d+\.xml$/.test(e)) continue;
          const p = join(root, e);
          let xml = await readFile(p, 'utf8');
          for (const url of hidden) xml = xml.replace(`<url><loc>${url}</loc></url>`, '');
          await writeFile(p, xml);
        }
      },
    },
  };
}

export default defineConfig({
  site,
  base,
  // Pages removed in the December 2026 redesign send visitors to studio hire.
  redirects: { '/training': '/studio/', '/activations': '/studio/', '/car-reviews': '/studio/' },
  integrations: [sitemap(), prefixRootLinks(), dropNoindexFromSitemap()],
  vite: { plugins: [tailwindcss()] },
});

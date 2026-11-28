import type { APIContext } from 'astro';
import { withBase } from '../lib/url';

// Generated so the sitemap line always matches the live address.
export function GET({ site }: APIContext) {
  const sitemap = new URL(withBase('/sitemap-index.xml'), site);
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, { headers: { 'Content-Type': 'text/plain' } });
}

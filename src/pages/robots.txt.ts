import type { APIContext } from 'astro';
import { withBase } from '../lib/url';

// Everyone may read the site. Search and AI tools are named so the choice is clear.
const bots = ['Googlebot', 'Bingbot', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];

export function GET({ site }: APIContext) {
  const sitemap = new URL(withBase('/sitemap-index.xml'), site);
  const text = [...bots.map((b) => `User-agent: ${b}`), 'Allow: /', '', 'User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

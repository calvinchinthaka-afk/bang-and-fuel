import type { APIContext } from 'astro';
import { withBase } from '../lib/url';
import { getJournal } from '../lib/content';
import { canBook } from '../lib/links';
import site from '../data/site.json';

// A short, true summary for AI tools. The article list updates itself.
export async function GET(ctx: APIContext) {
  const url = (p: string) => new URL(withBase(p), ctx.site).toString();
  const posts = await getJournal();
  const text = `# ${site.name}

> ${site.name} (also written ${site.alternateName}) is a car podcast and podcast studio near Chelmsford, Essex, UK. ${site.host} hosts the podcast. The studio has room for a car beside the podcast set and can be hired by the half day (4 hours) or full day (8 hours).${canBook ? '' : ' Online booking is not open yet and prices are not published.'}

## Main pages

- [Home](${url('/')})
- [Podcast](${url('/podcast/')}): about the show and being a guest
- [Studio hire](${url('/studio/')}): what the studio has and how it can be hired
- [Reviews and articles](${url('/journal/')}): all articles
- [About](${url('/about/')}): who runs it
- [Our mission](${url('/mission/')})
- [Partnerships](${url('/partnerships/')}): for car brands, builders, clubs and creators
- [Help](${url('/help/')})

## Articles

${posts.map((p) => `- [${p.data.title}](${url(`/journal/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Policies

- [All policies](${url('/policies/')}): safety, cars in the studio, under-18s, being filmed, honest reviews, complaints and more
- [Privacy](${url('/privacy/')})
- [Cookies](${url('/cookies/')})
- [Terms of use](${url('/terms/')})
- [Accessibility](${url('/accessibility/')})
- [Images and AI](${url('/images-and-ai/')})
- [Environmental responsibility](${url('/environmental-responsibility/')})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

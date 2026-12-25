import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection is a folder of Markdown files in src/content/<name>/.
// The file name becomes the URL, e.g. episodes/001-first-guest.md -> /podcast/001-first-guest
// Files starting with _ are templates and are ignored.
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${dir}` });

const episodes = defineCollection({
  loader: md('episodes'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      number: z.number(),
      date: z.coerce.date(),
      guest: z.string(),
      car: z.string().optional(), // the car featured in the studio
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      youtube: z.string().url().optional(),
      spotify: z.string().url().optional(),
      apple: z.string().url().optional(),
      duration: z.string().optional(), // e.g. "1:12:30"
    }),
});

const packages = defineCollection({
  loader: md('packages'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['studio']),
    price: z.string(), // free text, e.g. "From £XXX" or "POA"
    duration: z.string().optional(),
    summary: z.string(),
    includes: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false), // true keeps it off the site
    order: z.number().default(99),
  }),
});

const products = defineCollection({
  loader: md('products'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      price: z.string(), // shown on the site, e.g. "£25"
      images: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      summary: z.string(),
      // The product's page on the Printify Pop-Up Store. Until it's set, the page shows "Coming soon".
      buyUrl: z.string().url().optional(),
      sizeGuide: z.enum(['tee', 'shirt', 'none']).default('tee'),
      order: z.number().default(99),
    }),
});

const journal = defineCollection({
  loader: md('journal'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('Bang & Fuel'),
      cluster: z.enum(['reviews', 'podcasting', 'filming-cars', 'studio-hire', 'activations', 'training', 'episodes']),
      pillar: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      // Page to send readers to at the end: studio | podcast
      cta: z.enum(['studio', 'podcast']).default('studio'),
      // Shorter browser-tab title, when the heading is too long for Google.
      seoTitle: z.string().optional(),
      // Shown near the top: the main question and a 40 to 60 word answer.
      question: z.string(),
      answer: z.string(),
      faqs: z.array(z.object({ q: z.string(), a: z.string(), url: z.string().url().optional(), source: z.string().optional() })).default([]),
      target: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { episodes, packages, products, journal };

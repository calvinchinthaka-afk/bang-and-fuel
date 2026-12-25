import { getCollection } from 'astro:content';
import { canBook } from './links';

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });

// The example episodes and products that can't be bought yet only show on your own computer.
export const getEpisodes = async () =>
  (await getCollection('episodes', (e) => import.meta.env.DEV || !/replace me/i.test(e.data.title))).sort((a, b) => b.data.number - a.data.number);

export const getPackages = async (kind: 'studio') =>
  (await getCollection('packages', (p) => p.data.kind === kind && !p.data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getProducts = async () =>
  (await getCollection('products', (p) => import.meta.env.DEV || !!p.data.buyUrl)).sort((a, b) => a.data.order - b.data.order);

export const clusters: Record<string, string> = {
  reviews: 'Car reviews',
  'filming-cars': 'Filming cars',
  podcasting: 'Podcasting',
  'studio-hire': 'Studio hire',
  activations: 'For car brands',
  training: 'Training & workshops',
  episodes: 'Episode write-ups',
};

export const getJournal = async () =>
  (await getCollection('journal', (j) => import.meta.env.DEV || !j.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

/** Prices still holding a placeholder ("From £XXX") read as a prompt to ask instead. */
export const showPrice = (p: string) => (/X{2,}|POA/i.test(p) ? (canBook ? 'Ask for a price' : 'Price to be confirmed') : p);

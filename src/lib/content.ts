import { getCollection } from 'astro:content';

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });

export const getEpisodes = async () =>
  (await getCollection('episodes')).sort((a, b) => b.data.number - a.data.number);

export const getPackages = async (kind: 'studio' | 'training' | 'activation') =>
  (await getCollection('packages', (p) => p.data.kind === kind)).sort((a, b) => a.data.order - b.data.order);

export const getProducts = async () =>
  (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);

export const clusters: Record<string, string> = {
  podcasting: 'Podcasting',
  'filming-cars': 'Filming cars',
  'studio-hire': 'Studio hire',
  activations: 'Brand activations',
  training: 'Training & workshops',
  episodes: 'Episode write-ups',
};

export const getJournal = async () =>
  (await getCollection('journal', (j) => import.meta.env.DEV || !j.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

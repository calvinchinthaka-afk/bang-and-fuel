// Prefixes a root path ("/studio") with the site's base path, so the site works both at a
// domain root and under a sub-path such as GitHub Pages' /bang-and-fuel. Links written as
// plain "/studio" in pages and Markdown are rewritten after the build (see astro.config.mjs);
// use this only where a full URL is built in code (schema, OG image, RSS).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => (path.startsWith('/') ? base + path : path);

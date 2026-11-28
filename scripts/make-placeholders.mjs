// Generates studio-style placeholder photos (hexagon lights, red accent) + a favicon.
// Run: node scripts/make-placeholders.mjs   (never overwrites existing files unless --force)
// Replace any image with a real photo of the same file name whenever you're ready.
import sharp from 'sharp';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const esc = (s) => s.replace(/&/g, '&amp;');

const images = [
  ['src/assets/images/hero-studio.jpg', 1920, 1080, 'BANG AND FUEL', 'STUDIO HERO'],
  ['src/assets/images/studio/car-bay.jpg', 1600, 1000, 'DRIVE-IN CAR BAY', 'THE STUDIO'],
  ['src/assets/images/studio/set.jpg', 1600, 1000, 'PODCAST SET', 'THE STUDIO'],
  ['src/assets/images/studio/lights.jpg', 1600, 1000, 'HEXAGON LIGHTS', 'THE STUDIO'],
  ['src/assets/images/studio/edit-suite.jpg', 1600, 1000, 'EDIT SUITE', 'THE STUDIO'],
  ['src/assets/images/doors/hire.jpg', 1200, 1500, 'HIRE', 'THE STUDIO'],
  ['src/assets/images/doors/training.jpg', 1200, 1500, 'TRAINING', 'DAYS & WORKSHOPS'],
  ['src/assets/images/doors/podcast.jpg', 1200, 1500, 'PODCAST', 'BE A GUEST'],
  ['src/assets/images/doors/activations.jpg', 1200, 1500, 'ACTIVATIONS', 'FOR BRANDS'],
  ['src/assets/images/training/session-1.jpg', 1600, 1000, 'PAINT TRAINING', 'PAST SESSION'],
  ['src/assets/images/training/session-2.jpg', 1600, 1000, 'DETAILING DEMO', 'PAST SESSION'],
  ['src/assets/images/activations/launch.jpg', 1600, 1000, 'PRODUCT LAUNCH', 'ACTIVATION'],
  ['src/assets/images/episodes/ep-001.jpg', 1600, 900, 'EPISODE 001', 'GUEST + CAR'],
  ['src/assets/images/episodes/ep-002.jpg', 1600, 900, 'EPISODE 002', 'GUEST + CAR'],
  ['src/assets/images/merch/tee.jpg', 1200, 1200, 'TEE', 'MERCH'],
  ['src/assets/images/merch/shirt.jpg', 1200, 1200, 'SHIRT', 'MERCH'],
  ['src/assets/images/about/calvin.jpg', 1200, 1500, 'CALVIN', 'HOST'],
  ['src/assets/images/journal/studio-hire-essex.jpg', 1600, 900, 'STUDIO HIRE', 'CHELMSFORD + ESSEX'],
  ['src/assets/images/journal/start-a-podcast.jpg', 1600, 900, 'START A PODCAST', 'BEGINNER GUIDE'],
  ['src/assets/images/journal/studio-cost.jpg', 1600, 900, 'STUDIO HIRE', 'WHAT IT COSTS'],
  ['src/assets/images/journal/film-a-car.jpg', 1600, 900, 'FILM A CAR', 'LIGHTING INDOORS'],
  ['src/assets/images/journal/activations.jpg', 1600, 900, 'BRAND ACTIVATIONS', 'IDEAS'],
  ['public/og-default.jpg', 1200, 630, 'BANG AND FUEL', 'THE STUDIO YOU CAN DRIVE INTO'],
];

const hex = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const svg = (w, h, title, sub) => {
  const r = w / 22, dx = r * Math.sqrt(3), dy = r * 1.5;
  let hexes = '';
  for (let row = 0; row * dy < h * 0.55; row++)
    for (let col = -1; col * dx < w + dx; col++)
      hexes += `<polygon points="${hex(col * dx + (row % 2) * dx / 2, row * dy + r, r * 0.86)}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c20"/><stop offset="1" stop-color="#050506"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="m"><rect width="100%" height="${h * 0.6}" fill="url(#fade)"/></mask>
    <filter id="glow"><feGaussianBlur stdDeviation="${w / 260}"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g mask="url(#m)" fill="none" stroke="#fff" stroke-width="${w / 420}" filter="url(#glow)">${hexes}</g>
  <g mask="url(#m)" fill="none" stroke="#fff" stroke-width="${w / 900}">${hexes}</g>
  <rect x="${w * 0.06}" y="${h * 0.68}" width="${w * 0.05}" height="${w / 160}" fill="#e1261c"/>
  <text x="${w * 0.06}" y="${h * 0.68 + w / 14}" font-family="Arial Black, Helvetica, sans-serif" font-weight="900"
        font-size="${Math.round(w / 15)}" fill="#fff">${esc(title)}</text>
  <text x="${w * 0.06}" y="${h * 0.68 + w / 14 + w / 26}" font-family="Helvetica, Arial, sans-serif" font-weight="700"
        font-size="${Math.round(w / 45)}" fill="#e1261c" letter-spacing="${w / 300}">${esc(sub)}</text>
  <text x="${w * 0.06}" y="${h * 0.95}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w / 75)}" fill="#ffffff55">PLACEHOLDER — REPLACE WITH REAL PHOTO</text>
</svg>`;
};

for (const [path, w, h, title, sub] of images) {
  const file = out(path);
  mkdirSync(new URL('.', new URL(`../${path}`, import.meta.url)), { recursive: true });
  if (existsSync(file) && !process.argv.includes('--force')) continue;
  await sharp(Buffer.from(svg(w, h, title, sub))).jpeg({ quality: 82 }).toFile(file);
  console.log('wrote', path);
}

const fav = out('public/favicon.svg');
if (!existsSync(fav))
  writeFileSync(fav, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0a0a0b"/><polygon points="16,4 26.4,10 26.4,22 16,28 5.6,22 5.6,10" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="16" cy="16" r="4.2" fill="#e1261c"/></svg>`);

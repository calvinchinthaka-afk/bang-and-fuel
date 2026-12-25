// Makes the garage materials (concrete, painted concrete), the article covers and the share image.
// Run: node scripts/make-textures.mjs
// To use a real photo as an article cover, replace the JPG of the same name in src/assets/images/journal/.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
mkdirSync(root('src/assets/textures'), { recursive: true });

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const N = 1000;
// Seamless noise, 0 to 1. `cells` sets the size of the blotches.
function noise(cells) {
  const g = Array.from({ length: cells * cells }, rnd), out = new Float32Array(N * N), s = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const fx = (x / N) * cells, fy = (y / N) * cells, x0 = fx | 0, y0 = fy | 0, u = s(fx - x0), v = s(fy - y0), x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
    out[y * N + x] = (g[y0 * cells + x0] * (1 - u) + g[y0 * cells + x1] * u) * (1 - v) + (g[y1 * cells + x0] * (1 - u) + g[y1 * cells + x1] * u) * v;
  }
  return out;
}
const [a, b, c, d, e] = [4, 11, 34, 120, 420].map(noise);
const clamp = (v) => Math.max(0, Math.min(255, v));
const chips = b.map((_, i) => b[i] * .2 + c[i] * .35 + d[i] * .35 + e[i] * .1);
const sorted = Float32Array.from(chips).sort(), top = (share) => sorted[Math.floor(sorted.length * (1 - share))];
const textChip = top(.02), wallChip = top(.004);
const concrete = Buffer.alloc(N * N * 3), paint = Buffer.alloc(N * N * 3), wear = Buffer.alloc(N * N);
for (let i = 0; i < N * N; i++) {
  const n = (a[i] - .5) * 10 + (b[i] - .5) * 8 + (c[i] - .5) * 8 + (d[i] - .5) * 7 + (e[i] - .5) * 9;
  const pit = d[i] > .93 && c[i] > .55 ? -26 : 0;
  wear[i] = chips[i] > textChip ? 0 : 255;
  for (let k = 0; k < 3; k++) {
    concrete[i * 3 + k] = clamp([217, 216, 211][k] + n + pit);
    paint[i * 3 + k] = clamp(chips[i] > wallChip ? [132, 2, 26][k] : [190, 4, 40][k] + n * (k ? .35 : 1));
  }
}
const raw = { raw: { width: N, height: N, channels: 3 } };
await sharp(concrete, raw).webp({ quality: 62 }).toFile(root('src/assets/textures/concrete.webp'));
await sharp(paint, raw).webp({ quality: 62 }).toFile(root('src/assets/textures/paint.webp'));

// Covers: big words painted on the wall. file: [line 1, line 2, wall]
const covers = {
  'studio-hire-essex': ['Studio', 'hire', 'red'],
  'start-a-podcast': ['Start', 'a podcast', 'concrete'],
  'studio-cost': ['What it', 'costs', 'concrete'],
  'film-a-car': ['Light', 'the car', 'steel'],
  'activations': ['Launch', 'day', 'red'],
  'car-review': ['Car', 'review', 'red'],
  'car-podcast': ['Car', 'podcast', 'steel'],
  'prepare-car': ['Clean', 'the car', 'concrete'],
};
const W = 1600, H = 900;
const tile = async (buf) => sharp({ create: { width: W, height: H, channels: 3, background: '#000' } }).composite([{ input: await sharp(buf, raw).extract({ left: 0, top: 0, width: N, height: H }).png().toBuffer(), tile: true }]).png().toBuffer();
let slats = '';
for (let y = 0; y < H; y += 60) slats += `<rect y="${y}" width="${W}" height="60" fill="url(#s)"/>`;
const walls = {
  concrete: await tile(concrete), red: await tile(paint),
  steel: await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#6a7076"/><stop offset=".3" stop-color="#4b5056"/><stop offset=".85" stop-color="#33373c"/><stop offset="1" stop-color="#1d2023"/></linearGradient></defs>${slats}</svg>`)).png().toBuffer(),
};
const fontfile = root('node_modules/@fontsource/roboto-condensed/files/roboto-condensed-latin-900-italic.woff');
for (const [name, [l1, l2, wall]] of Object.entries(covers)) {
  const fill = wall === 'concrete' ? [190, 4, 40] : [250, 249, 246];
  const line = async (t) => sharp({ text: { text: t.toUpperCase(), font: 'Roboto Condensed Black Italic', fontfile, dpi: 72 * 28, rgba: true } }).png().toBuffer();
  const imgs = await Promise.all([l1, l2].map(line)), metas = await Promise.all(imgs.map((x) => sharp(x).metadata()));
  // Both lines share one letter height
  const k = Math.min(1380 / Math.max(...metas.map((m) => m.width)), 310 / Math.max(...metas.map((m) => m.height)));
  const layers = await Promise.all(imgs.map(async (x, i) => ({ input: await sharp(x).resize({ width: Math.round(metas[i].width * k) }).toBuffer(), left: 110, top: i ? 480 : 420 - Math.round(metas[0].height * k) })));
  const a4 = await sharp({ create: { width: W, height: H, channels: 4, background: '#0000' } }).composite(layers).raw().toBuffer(), out = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    out.set(fill, i); out[i + 3] = wear[(y % N) * N + (x % N)] ? a4[i + 3] : 0; // chipped paint
  }
  await sharp(walls[wall]).composite([{ input: out, raw: { width: W, height: H, channels: 4 } }]).jpeg({ quality: 84 }).toFile(root(`src/assets/images/journal/${name}.jpg`));
}
await sharp(walls.red).resize(1200, 630).composite([{ input: await sharp(root('brand/logo-white-transparent.png')).resize({ width: 820 }).toBuffer() }]).jpeg({ quality: 86 }).toFile(root('public/og-default.jpg'));

// Draws the guide cover images (no text, no stand-in photos).
// Run: node scripts/make-covers.mjs. To use a real photo instead, replace the JPG of the same name.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const RED = '#bb002d';

const src = readFileSync(path('src/components/CarTrace.astro'), 'utf8');
const shapes = [...src.matchAll(/<path [^{}]*? d="[^"]+"[^>]*\/>|<path d="[^"]+"[^>]*\/>|<path fill=\{fill\} d="[^"]+" \/>/g)].map((m) => m[0]);
const wheels = [262, 950].map((x) => `<circle cx="${x}" cy="272" r="66"/><circle cx="${x}" cy="272" r="48" stroke-width="3"/><circle cx="${x}" cy="272" r="9"/>` +
  [0, 72, 144, 216, 288].map((a) => `<path d="M${x} 263V226" transform="rotate(${a} ${x} 272)" stroke-width="8"/>`).join('')).join('');
const car = (x, y, s, c, fill = 'none', tail = c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">` +
  shapes.map((p) => p.replace('fill={fill}', `fill="${fill}"`).replace('stroke={tail}', `stroke="${tail}"`)).join('') + wheels + '</g>';
const mic = (x, y, s, c, bg) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"><rect x="-70" y="-190" width="140" height="260" rx="70" fill="${bg}"/><path d="M-70 -90H70M-70 -40H70M-70 10H70" stroke-width="8"/><path d="M-120 -10V0A120 120 0 0 0 120 0V-10M0 120V230M-80 230H80"/></g>`;
const hexes = (c, w = 5) => { let o = ''; const r = 95, dx = r * Math.sqrt(3); for (let row = 0; row < 3; row++) for (let i = -1; i < 11; i++) { const cx = i * dx + (row % 2) * dx / 2, cy = row * r * 1.5 + 10; o += `<polygon points="${[0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${cx + r * .9 * Math.cos(a)},${cy + r * .9 * Math.sin(a)}`; }).join(' ')}"/>`; } return `<g fill="none" stroke="${c}" stroke-width="${w}">${o}</g>`; };
const slab = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" transform="skewX(-10) rotate(-1.2)"/>`;

const covers = {
  'studio-hire-essex': ['#000', slab(560, 0, 760, 960, RED) + car(130, 410, 1.1, '#fff') ],
  'start-a-podcast': [RED, mic(1130, 470, 1.5, '#fff', '#000') + mic(500, 560, 1.15, '#fff', RED)],
  'studio-cost': ['#fff', slab(300, 330, 420, 700, '#000') + slab(800, 210, 420, 800, '#000') + slab(1300, 60, 420, 950, RED)],
  'film-a-car': ['#000', hexes('#fff') + car(170, 500, 1.05, '#fff')],
  'activations': ['#fff', slab(-100, 520, 1900, 500, RED) + car(170, 330, 1.05, '#000', '#fff')],
  'car-review': [RED, car(-560, 60, 2.1, '#fff', '#000')],
  'car-podcast': ['#fff', car(420, 390, 1.1, '#000', 'none', RED) + mic(330, 520, 1.35, '#000', RED)],
  'prepare-car': ['#000', slab(-100, 600, 1900, 400, RED) + car(-1250, 10, 2.3, '#fff', '#000')],
};
for (const [name, [bg, art]] of Object.entries(covers)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><rect width="1600" height="900" fill="${bg}"/>${art}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(path(`src/assets/images/journal/${name}.jpg`));
}

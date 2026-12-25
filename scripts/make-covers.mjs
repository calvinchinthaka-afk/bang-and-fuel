// Draws the guide covers as Japanese neon signs. Uses the Hiragino font, so run it on a Mac.
// Run: node scripts/make-covers.mjs. To use a real photo instead, replace the JPG of the same name.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const out = (n) => fileURLToPath(new URL(`../src/assets/images/journal/${n}.jpg`, import.meta.url));
const R = '#ff0a3c', P = '#ff2fa0', C = '#00c8ff';
// file: [sign, colour 1, colour 2]   (meaning)
const covers = {
  'studio-hire-essex': ['スタジオ', P, C],   // studio
  'start-a-podcast': ['録音中', R, P],       // recording
  'studio-cost': ['料金', C, P],             // price
  'film-a-car': ['照明', P, R],              // lighting
  'activations': ['新発売', R, C],           // new release
  'car-review': ['試乗', C, R],              // test drive
  'car-podcast': ['クルマ', P, C],           // car
  'prepare-car': ['洗車', C, P],             // car wash
};
const W = 1600, H = 900;
let k = 0;
for (const [name, [word, a, b]] of Object.entries(covers)) {
  k++;
  const size = Math.min(430, 1240 / word.length);
  // Speed lines racing to a vanishing point, different on every cover
  const vx = k % 2 ? 1250 : 350, vy = 330;
  let lines = '';
  for (let i = 0; i < 46; i++) {
    const t = Math.PI * (0.02 + 0.96 * ((i * 0.618 + k * 0.17) % 1)), r1 = 120 + ((i * 97) % 260), r2 = 1900;
    lines += `<path d="M${vx + Math.cos(t) * r1} ${vy + Math.sin(t) * r1 * .7}L${vx + Math.cos(t) * r2} ${vy + Math.sin(t) * r2 * .7}" stroke="${[a, b, '#fff'][i % 3]}" stroke-width="${2 + (i % 5) * 2}" opacity="${.35 + (i % 4) * .15}"/>`;
  }
  const txt = (extra) => `<text x="800" y="${450 + size * .36}" text-anchor="middle" font-family="Hiragino Kaku Gothic StdN, Hiragino Sans" font-weight="800" font-size="${size}" ${extra}>${word}</text>`;
  const w = size * word.length + 130, h = size + 130;
  const box = (extra) => `<rect x="${800 - w / 2}" y="${450 - h / 2}" width="${w}" height="${h}" rx="46" ${extra}/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a0b7a"/><stop offset=".55" stop-color="#5b0a78"/><stop offset="1" stop-color="#a3065f"/></linearGradient>
    <filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter><filter id="l" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="42"/></filter></defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/><g filter="url(#s)">${lines}</g><g>${lines}</g>
    ${box(`fill="#1a0538" fill-opacity=".82"`)}
    <g filter="url(#l)">${box(`fill="none" stroke="${a}" stroke-width="40"`)}${txt(`fill="${b}" stroke="${b}" stroke-width="20"`)}</g>
    <g filter="url(#s)">${box(`fill="none" stroke="${a}" stroke-width="22"`)}${txt(`fill="${b}" stroke="${b}" stroke-width="16"`)}</g>
    ${box(`fill="none" stroke="#fff" stroke-width="9"`)}${txt('fill="#fff"')}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toFile(out(name));
}

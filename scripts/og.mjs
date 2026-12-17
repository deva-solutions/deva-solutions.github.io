// Renders public/og.png (1200×630) — the social preview image.
import sharp from 'sharp';

const W = 1200, H = 630;
const curves = [[430, 360, 490, 250, 0.5], [460, 390, 510, 290, 1], [490, 420, 530, 330, 0.7], [520, 450, 550, 370, 0.5], [550, 480, 580, 410, 0.35]]
  .map(([a, b, c, d, o]) => `<path d="M-50 ${a} C 300 ${b}, 650 ${c}, 1250 ${d}" opacity="${o}"/>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(10)">
    <stop offset="0" stop-color="#0b1218"/><stop offset=".45" stop-color="#072538"/>
    <stop offset=".85" stop-color="#035b8a"/><stop offset="1" stop-color="#0284c7"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="none" stroke="#7dd3fc" stroke-width="1.2" opacity=".4">${curves}</g>
  <text x="80" y="110" font-family="Helvetica Neue, Arial, sans-serif" font-weight="600" font-size="34" letter-spacing="3.4" fill="#fff">DEVA</text>
  <text x="80" y="300" font-family="Helvetica Neue, Arial, sans-serif" font-weight="300" font-size="78" letter-spacing="-2" fill="#fff">Dati estratti.</text>
  <text x="80" y="390" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="78" letter-spacing="-2" fill="#fff">Dati verificati.</text>
  <text x="80" y="540" font-family="Menlo, monospace" font-size="20" letter-spacing="1.5" fill="#7dd3fc">ESTRAZIONE · VALIDAZIONE · QUALITÀ DEL DATO</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
const { width, height } = await sharp('public/og.png').metadata();
console.log(`public/og.png ${width}x${height}`);

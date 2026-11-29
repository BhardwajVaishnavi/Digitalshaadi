// Generates tests/fixtures/scene-pack: a sample illustrated set with a scene per function.
// The art is deliberately textured and busy (fractal noise), standing in for painted artwork,
// so the layouts and the importer's readability checks are tried on something realistic.
//
//   node tests/fixtures/make-scene-pack.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'scene-pack');
await mkdir(out, { recursive: true });

/** A painterly scene: gradient sky, textured ground, a few soft blobs, all washed with noise. */
function scene({ sky, ground, horizon, blobs, seed }) {
  const blobSvg = blobs.map(([cx, cy, r, color, o]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${o}" filter="url(#soft)"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${sky.map((c, i) => `<stop offset="${i / (sky.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">${ground.map((c, i) => `<stop offset="${i / (ground.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="28"/></filter>
    <filter id="paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="${seed}" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.55 0" />
    </filter>
  </defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <path d="M0 ${horizon} C 260 ${horizon - 70}, 520 ${horizon + 50}, 1080 ${horizon - 30} L1080 1920 L0 1920 Z" fill="url(#ground)"/>
  ${blobSvg}
  <rect width="1080" height="1920" filter="url(#paper)" style="mix-blend-mode:multiply"/>
</svg>`;
}

const files = {
  'garden-main.png': scene({ sky: ['#f6e6c8', '#efc9a4'], ground: ['#9fb07a', '#5f7a4a'], horizon: 1250, seed: 3, blobs: [[180, 1500, 160, '#e58aa0', 0.7], [900, 1580, 190, '#f2c14e', 0.6], [540, 1750, 220, '#c2586c', 0.5]] }),
  'garden-haldi.png': scene({ sky: ['#8fc6e8', '#f8e3a4'], ground: ['#f0d29a', '#d9a75f'], horizon: 1150, seed: 7, blobs: [[540, 980, 260, '#ffd34d', 0.85], [160, 1600, 170, '#f29b38', 0.7], [930, 1660, 200, '#f2c14e', 0.7]] }),
  'garden-sangeet.png': scene({ sky: ['#1d1f4b', '#4a3a7a', '#c86a7a'], ground: ['#3a2a52', '#1b1530'], horizon: 1350, seed: 11, blobs: [[200, 300, 90, '#ffd98a', 0.8], [480, 220, 70, '#ffd98a', 0.7], [820, 330, 100, '#ffd98a', 0.75], [540, 1600, 260, '#e05a8a', 0.45]] }),
  'garden-wedding.png': scene({ sky: ['#f3d6d8', '#f7e9e0'], ground: ['#e9b7b9', '#b8566a'], horizon: 1300, seed: 19, blobs: [[120, 220, 200, '#d9516e', 0.65], [960, 260, 220, '#e88aa0', 0.6], [160, 1720, 240, '#d9516e', 0.6], [940, 1700, 230, '#8fae8b', 0.6]] }),
  'garden-reception.png': scene({ sky: ['#2b2a5e', '#c77a5e', '#f2c179'], ground: ['#6b3b3b', '#2e1a24'], horizon: 1180, seed: 23, blobs: [[860, 820, 150, '#ffe1a3', 0.8], [300, 1550, 260, '#f2a65a', 0.5]] }),
};
for (const [name, svg] of Object.entries(files)) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, name));
}

const manifest = [
  {
    slug: 'garden-celebration',
    title: 'Garden Celebration',
    style: 'ILLUSTRATED',
    traditions: 'ALL',
    background: 'garden-main.png',
    palette: { ink: '#3b2414', soft: '#6b4a30', accent: '#a8324a', accent2: '#e8c8a0' },
    textZone: { x: 12, y: 8, w: 76, h: 56 },
    lettering: 'script',
    emphasis: 'names',
    backdrop: 'soft',
    scenes: [
      {
        functions: ['HALDI'],
        background: 'garden-haldi.png',
        textZone: { x: 10, y: 6, w: 80, h: 40 },
        palette: { ink: '#3a2a10', soft: '#6b4e1e', accent: '#c2410c', accent2: '#ffd34d' },
        lettering: 'playful',
        emphasis: 'event',
        backdrop: 'soft',
      },
      {
        functions: ['SANGEET', 'MEHENDI'],
        background: 'garden-sangeet.png',
        textZone: { x: 10, y: 22, w: 80, h: 44 },
        palette: { ink: '#fdf3e3', soft: '#f1d9b5', accent: '#ffcf70', accent2: '#e05a8a' },
        lettering: 'royal',
        emphasis: 'event',
        backdrop: 'none',
      },
      {
        functions: ['WEDDING'],
        background: 'garden-wedding.png',
        textZone: { x: 14, y: 16, w: 72, h: 66 },
        palette: { ink: '#4a1d26', soft: '#7a4550', accent: '#a8324a', accent2: '#f3d6d8', panel: '#fff8f2' },
        lettering: 'script',
        emphasis: 'names',
        backdrop: 'panel',
      },
      {
        functions: ['RECEPTION'],
        background: 'garden-reception.png',
        textZone: { x: 8, y: 7, w: 64, h: 40 },
        palette: { ink: '#fff4e6', soft: '#f3d9bd', accent: '#ffd27a', accent2: '#c77a5e' },
        lettering: 'bold',
        emphasis: 'event',
        align: 'left',
        backdrop: 'none',
      },
    ],
  },
  {
    // A deliberately broken set, so the report shows scene-level errors.
    slug: 'broken-set',
    title: 'Broken Set',
    style: 'ILLUSTRATED',
    traditions: 'ALL',
    background: 'garden-main.png',
    palette: { ink: '#3b2414', soft: '#6b4a30', accent: '#a8324a', accent2: '#e8c8a0' },
    textZone: { x: 12, y: 8, w: 76, h: 56 },
    scenes: [
      // Too small a text zone, and HALDI given two scenes.
      { functions: ['HALDI'], background: 'garden-haldi.png', emphasis: 'event', textZone: { x: 10, y: 6, w: 80, h: 20 } },
      { functions: ['haldi', 'RECEPTION'], background: 'garden-reception.png' },
    ],
  },
  {
    // A function name that does not exist, and a scene whose file is missing.
    slug: 'unknown-function',
    title: 'Unknown Function',
    style: 'ILLUSTRATED',
    traditions: 'ALL',
    background: 'garden-main.png',
    palette: { ink: '#3b2414', soft: '#6b4a30', accent: '#a8324a', accent2: '#e8c8a0' },
    textZone: { x: 12, y: 8, w: 76, h: 56 },
    scenes: [{ functions: ['BARAAT'], background: 'garden-haldi.png' }],
  },
  {
    slug: 'missing-scene-file',
    title: 'Missing Scene File',
    style: 'ILLUSTRATED',
    traditions: 'ALL',
    background: 'garden-main.png',
    palette: { ink: '#3b2414', soft: '#6b4a30', accent: '#a8324a', accent2: '#e8c8a0' },
    textZone: { x: 12, y: 8, w: 76, h: 56 },
    scenes: [{ functions: ['SANGEET'], background: 'nope.png' }],
  },
  {
    // Light text on light art with no backdrop: the readability check should warn.
    slug: 'hard-to-read',
    title: 'Hard To Read',
    style: 'ILLUSTRATED',
    traditions: 'ALL',
    background: 'garden-wedding.png',
    palette: { ink: '#fff6f0', soft: '#ffe9e0', accent: '#ffd7d7', accent2: '#e8c8a0' },
    textZone: { x: 12, y: 8, w: 76, h: 56 },
  },
];
await writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('scene pack written to', out);

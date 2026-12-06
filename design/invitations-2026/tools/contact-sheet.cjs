// Tile images into one labelled contact sheet so many references can be viewed at once.
// Usage: node contact-sheet.cjs <out.png> <cols> <cellWidth> img1 img2 ...   (labels = file names)
const sharp = require('/home/user/Digitalshaadi/node_modules/sharp');
const path = require('path');
(async () => {
  const [out, colsArg, cellArg, ...files] = process.argv.slice(2);
  const cols = +colsArg || 4, cw = +cellArg || 300, ch = Math.round(cw * 16 / 9), label = 28;
  const rows = Math.ceil(files.length / cols);
  const tiles = [];
  for (const [i, f] of files.entries()) {
    try {
      const img = await sharp(f).resize(cw, ch, { fit: 'contain', background: '#ffffff' }).png().toBuffer();
      const name = path.basename(f).replace(/&/g, '&amp;').replace(/</g, '&lt;').slice(0, 40);
      const tag = Buffer.from(`<svg width="${cw}" height="${label}"><rect width="100%" height="100%" fill="#222"/><text x="6" y="20" font-family="sans-serif" font-size="16" fill="#fff">${name}</text></svg>`);
      tiles.push({ input: img, left: (i % cols) * cw, top: Math.floor(i / cols) * (ch + label) });
      tiles.push({ input: tag, left: (i % cols) * cw, top: Math.floor(i / cols) * (ch + label) + ch });
    } catch (e) { console.error('skip ' + f + ': ' + e.message); }
  }
  await sharp({ create: { width: cols * cw, height: rows * (ch + label), channels: 3, background: '#ffffff' } }).composite(tiles).png().toFile(out);
  console.log(out);
})();

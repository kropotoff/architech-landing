// Downloads the self-hosted font files (woff2) into public/fonts. Run: node scripts/download-fonts.mjs
// URLs come from https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Bebas+Neue
// (fetched with a modern browser user agent so it lists woff2). Both fonts are SIL Open Font License.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const FONTS_DIR = path.resolve(import.meta.dirname, '../public/fonts');

const fontFiles = [
  { name: 'bebas-neue-latin.woff2', url: 'https://fonts.gstatic.com/s/bebasneue/v16/JTUSjIg69CK48gW7PXoo9WlhyyTh89Y.woff2' },
  { name: 'bebas-neue-latin-ext.woff2', url: 'https://fonts.gstatic.com/s/bebasneue/v16/JTUSjIg69CK48gW7PXoo9WdhyyTh89ZNpQ.woff2' },
  { name: 'space-mono-400-latin.woff2', url: 'https://fonts.gstatic.com/s/spacemono/v17/i7dPIFZifjKcF5UAWdDRYEF8RXi4EwQ.woff2' },
  { name: 'space-mono-400-latin-ext.woff2', url: 'https://fonts.gstatic.com/s/spacemono/v17/i7dPIFZifjKcF5UAWdDRYE98RXi4EwSsbg.woff2' },
  { name: 'space-mono-700-latin.woff2', url: 'https://fonts.gstatic.com/s/spacemono/v17/i7dMIFZifjKcF5UAWdDRaPpZUFWaHi6WZ3Q.woff2' },
  { name: 'space-mono-700-latin-ext.woff2', url: 'https://fonts.gstatic.com/s/spacemono/v17/i7dMIFZifjKcF5UAWdDRaPpZUFuaHi6WZ3S_Yg.woff2' },
];

const WOFF2_SIGNATURE = 'wOF2';

mkdirSync(FONTS_DIR, { recursive: true });
for (const { name, url } of fontFiles) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${name}: HTTP ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  const isWoff2 = bytes.subarray(0, 4).toString('latin1') === WOFF2_SIGNATURE;
  if (!isWoff2) {
    throw new Error(`${name}: not a woff2 file`);
  }
  writeFileSync(path.join(FONTS_DIR, name), bytes);
  console.log(`${name.padEnd(32)} ${Math.round(bytes.length / 1024)} KB`);
}

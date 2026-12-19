// Converts the site's photos and logo in src/assets to resized WebP copies.
// Needs `cwebp` (brew install webp) and macOS `sips`. Run: node scripts/convert-images.mjs
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve(import.meta.dirname, '../src/assets');

const ENCODING = {
  PHOTO: { maxLongEdge: 1600, quality: 80 },
  LOGO: { maxLongEdge: 900, quality: 90 },
};

const images = [
  { file: 'feels.jpg', encoding: ENCODING.PHOTO },
  { file: 'black_and_white.jpg', encoding: ENCODING.PHOTO },
  { file: 'architech_playing.jpg', encoding: ENCODING.PHOTO },
  { file: 'dancing.jpg', encoding: ENCODING.PHOTO },
  { file: 'lineup.jpg', encoding: ENCODING.PHOTO },
  { file: 'arcane_flyer.jpg', encoding: ENCODING.PHOTO },
  { file: 'architech_picture.jpg', encoding: ENCODING.PHOTO },
  { file: 'profile2.jpg', encoding: ENCODING.PHOTO },
  { file: 'micromusic_thumb.jpg', encoding: ENCODING.PHOTO },
  { file: 'fridayHappyness_thumb.jpg', encoding: ENCODING.PHOTO },
  { file: 'architech_logo.png', encoding: ENCODING.LOGO },
];

// ---

/** Reads an image's pixel size with macOS sips. */
const readPixelSize = (filePath) => {
  const output = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', filePath], { encoding: 'utf8' });
  const width = Number(output.match(/pixelWidth: (\d+)/)[1]);
  const height = Number(output.match(/pixelHeight: (\d+)/)[1]);
  return { width, height };
};

/** Returns cwebp -resize arguments that fit the long edge, or none when the image is already small enough. */
const buildResizeArgs = ({ width, height }, maxLongEdge) => {
  const isLandscape = width >= height;
  const longEdge = isLandscape ? width : height;
  if (longEdge <= maxLongEdge) {
    return [];
  }
  // cwebp keeps the aspect ratio when one side is 0
  return isLandscape ? ['-resize', String(maxLongEdge), '0'] : ['-resize', '0', String(maxLongEdge)];
};

const toKilobytes = (filePath) => Math.round(statSync(filePath).size / 1024);

/** Encodes one image as WebP next to its original and returns the before and after sizes. */
const convertToWebp = ({ file, encoding }) => {
  const sourcePath = path.join(ASSETS_DIR, file);
  const targetPath = sourcePath.replace(/\.(jpe?g|png)$/i, '.webp');
  const resizeArgs = buildResizeArgs(readPixelSize(sourcePath), encoding.maxLongEdge);
  execFileSync('cwebp', ['-quiet', '-q', String(encoding.quality), '-m', '6', '-metadata', 'none', ...resizeArgs, sourcePath, '-o', targetPath]);
  return { file, beforeKb: toKilobytes(sourcePath), afterKb: toKilobytes(targetPath), size: readPixelSize(targetPath) };
};

const results = images.map(convertToWebp);
for (const { file, beforeKb, afterKb, size } of results) {
  console.log(`${file.padEnd(28)} ${String(beforeKb).padStart(6)} KB -> ${String(afterKb).padStart(4)} KB  ${size.width}x${size.height}`);
}
const totalBeforeKb = results.reduce((sum, r) => sum + r.beforeKb, 0);
const totalAfterKb = results.reduce((sum, r) => sum + r.afterKb, 0);
console.log(`Total: ${totalBeforeKb} KB -> ${totalAfterKb} KB`);

// Fills #root in dist/index.html with the server-rendered page and its MUI styles.
// Runs after `vite build` and `vite build --ssr`; see the build script in package.json.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Not import.meta.dirname: this runs in the deploy build, which may be on Node 18
const PROJECT_DIR = fileURLToPath(new URL('..', import.meta.url));
const CLIENT_INDEX = path.join(PROJECT_DIR, 'dist/index.html');
const SERVER_BUILD_DIR = path.join(PROJECT_DIR, 'dist-ssr');
const SERVER_ENTRY = path.join(SERVER_BUILD_DIR, 'entry-server.js');

const EMPTY_ROOT = '<div id="root"></div>';
const HEAD_END = '</head>';

const { renderPage } = await import(pathToFileURL(SERVER_ENTRY).href);
const { appHtml, styleTags } = renderPage();

const template = readFileSync(CLIENT_INDEX, 'utf8');
const hasEmptyRoot = template.includes(EMPTY_ROOT);
if (!hasEmptyRoot) {
  throw new Error(`${CLIENT_INDEX} has no empty ${EMPTY_ROOT}; was it already pre-rendered?`);
}

const prerenderedHtml = template
  .replace(HEAD_END, `${styleTags}\n  ${HEAD_END}`)
  .replace(EMPTY_ROOT, `<div id="root">${appHtml}</div>`);
writeFileSync(CLIENT_INDEX, prerenderedHtml);
rmSync(SERVER_BUILD_DIR, { recursive: true });

console.log(`Pre-rendered ${CLIENT_INDEX}: ${Math.round(appHtml.length / 1024)} KB of HTML, ${Math.round(styleTags.length / 1024)} KB of styles`);

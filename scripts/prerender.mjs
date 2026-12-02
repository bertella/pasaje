import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, '.ssr-tmp');

const DEFAULT_SITE_URL = 'https://pasaje-lime.vercel.app';

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const result = {};
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    result[key] = val;
  }
  return result;
}

async function run() {
  const localEnv = {
    ...readEnvFile(path.join(rootDir, '.env')),
    ...readEnvFile(path.join(rootDir, '.env.local')),
  };
  const siteUrl = (
    process.env.SITE_URL ||
    process.env.VITE_SITE_URL ||
    localEnv.SITE_URL ||
    localEnv.VITE_SITE_URL ||
    DEFAULT_SITE_URL
  ).replace(/\/+$/, '');

  const ssrFiles = fs.existsSync(ssrDir)
    ? fs
        .readdirSync(ssrDir)
        .filter((f) => f.endsWith('.js') || f.endsWith('.mjs'))
    : [];

  if (ssrFiles.length === 0) {
    throw new Error('No se encontró el bundle SSR en .ssr-tmp');
  }

  const entryFile =
    ssrFiles.find((f) => f.startsWith('entry-server')) ?? ssrFiles[0];
  const {render} = await import(
    pathToFileURL(path.join(ssrDir, entryFile)).href
  );

  const indexPath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(indexPath, 'utf8');
  const appHtml = render();

  if (!template.includes('<!--app-html-->')) {
    throw new Error('Falta el marcador <!--app-html--> en dist/index.html');
  }

  const finalHtml = template
    .replace('<!--app-html-->', appHtml)
    .replace(/__SITE_URL__/g, siteUrl);

  fs.writeFileSync(indexPath, finalHtml, 'utf8');

  for (const staticFile of ['robots.txt', 'sitemap.xml']) {
    const filePath = path.join(distDir, staticFile);
    if (fs.existsSync(filePath)) {
      const updated = fs
        .readFileSync(filePath, 'utf8')
        .replace(/https:\/\/pasaje-lime\.vercel\.app/g, siteUrl);
      fs.writeFileSync(filePath, updated, 'utf8');
    }
  }

  fs.rmSync(ssrDir, {recursive: true, force: true});
  console.log(`SSG prerender completado en dist/index.html (${siteUrl})`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

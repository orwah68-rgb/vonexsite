// Build-time prerender.
// 1. `vite build` produces the client bundle in dist/.
// 2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` produces a
//    Node-renderable copy of the app.
// 3. This script renders every route to real HTML (so visitors see content
//    instantly and Google/link previews read the actual page), injects the
//    correct <head> tags, and writes one file per route:
//      /             -> dist/index.html
//      /about        -> dist/about.html          (served by Netlify at /about)
//      /blog/slug    -> dist/blog/slug.html
//      anything else -> dist/404.html            (real 404 status, noindex)

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { getStructuredData } from './structured-data.js';
import { routeMeta, notFoundMeta } from './src/constants/routeMeta.js';
import { shareImage } from './src/constants/shareImage.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distPath = join(__dirname, 'dist');
const ssrEntry = join(__dirname, 'dist-ssr', 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);

const esc = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let template = readFileSync(join(distPath, 'index.html'), 'utf-8');
// Strip anything the prerender manages so nothing is duplicated.
template = template
  .replace(/<title>.*?<\/title>/s, '')
  .replace(/<meta name="description"[^>]*>\s*/g, '')
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
  .replace(/<meta name="robots"[^>]*>\s*/g, '')
  .replace(/<meta name="geo\.[^"]*" content="[^"]*"\s*\/?>\s*/g, '')
  .replace(/<meta name="ICBM" content="[^"]*"\s*\/?>\s*/g, '')
  .replace(/<meta property="og:(title|description|url|image|type)" content="[^"]*"\s*\/?>\s*/g, '')
  .replace(/<meta name="twitter:(title|description|image)" content="[^"]*"\s*\/?>\s*/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '');

const DEFAULT_GEO = { placename: 'Saskatoon, Saskatchewan', position: '52.1332;-106.6700', region: 'CA-SK', icbm: '52.1332, -106.6700' };

function buildHead(route, meta, { indexable }) {
  const canonical = route === '/' ? 'https://vonex.ca/' : `https://vonex.ca${route}`;
  const geo = meta.geo || DEFAULT_GEO;
  // data-rh="true" lets react-helmet-async take these tags over after load
  // instead of adding duplicates.
  let head =
    `  <title>${esc(meta.title)}</title>\n` +
    `  <meta data-rh="true" name="description" content="${esc(meta.description)}">\n` +
    (indexable
      ? `  <meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">\n` +
        `  <link data-rh="true" rel="canonical" href="${canonical}">\n`
      : `  <meta data-rh="true" name="robots" content="noindex, follow">\n`) +
    `  <meta name="geo.placename" content="${geo.placename}">\n` +
    `  <meta name="geo.position" content="${geo.position}">\n` +
    `  <meta name="geo.region" content="${geo.region}">\n` +
    `  <meta name="ICBM" content="${geo.icbm}">\n` +
    `  <meta data-rh="true" property="og:title" content="${esc(meta.title)}">\n` +
    `  <meta data-rh="true" property="og:description" content="${esc(meta.description)}">\n` +
    `  <meta data-rh="true" property="og:url" content="${canonical}">\n` +
    `  <meta data-rh="true" property="og:image" content="${shareImage(route)}">\n` +
    `  <meta data-rh="true" property="og:type" content="${route.startsWith('/blog/') ? 'article' : 'website'}">\n` +
    `  <meta data-rh="true" name="twitter:title" content="${esc(meta.title)}">\n` +
    `  <meta data-rh="true" name="twitter:description" content="${esc(meta.description)}">\n` +
    `  <meta data-rh="true" name="twitter:image" content="${shareImage(route)}">\n`;
  if (indexable) {
    head += `  <script type="application/ld+json">\n${JSON.stringify(getStructuredData(route), null, 2)}\n  </script>\n`;
  }
  return head;
}

function renderPage(route, meta, opts) {
  const appHtml = render(route);
  return template
    .replace('</head>', `${route === '/' ? '<link rel="preload" as="image" href="/hero-office-copier-sm.webp">' : ''}${buildHead(route, meta, opts)}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

console.log('Prerendering pages...\n');
let failures = 0;

for (const [route, meta] of Object.entries(routeMeta)) {
  try {
    const html = renderPage(route, meta, { indexable: !meta.noindex });
    const file = route === '/' ? join(distPath, 'index.html') : join(distPath, `${route.slice(1)}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html, 'utf-8');
    console.log(`  ok  ${route}`);
  } catch (err) {
    failures++;
    console.error(`  FAIL ${route}: ${err.message}`);
  }
}

// Real 404 page — Netlify serves this with a 404 status for unknown URLs.
writeFileSync(join(distPath, '404.html'), renderPage('/404', notFoundMeta, { indexable: false }), 'utf-8');
console.log('  ok  404.html');

// Sitemap — generated from routeMeta so it always lists every indexable page.
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = Object.entries(routeMeta)
  .filter(([, m]) => !m.noindex)
  .map(([route]) => {
    const priority = route === '/' ? '1.0' : route.startsWith('/blog/') ? '0.6' : '0.8';
    return `  <url><loc>https://vonex.ca${route}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join('\n');
writeFileSync(
  join(distPath, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
  'utf-8'
);
console.log('  ok  sitemap.xml');

rmSync(join(__dirname, 'dist-ssr'), { recursive: true, force: true });

if (failures) {
  console.error(`\n${failures} page(s) failed to prerender.`);
  process.exit(1);
}
console.log(`\nDone — ${Object.keys(routeMeta).length} pages + 404.`);

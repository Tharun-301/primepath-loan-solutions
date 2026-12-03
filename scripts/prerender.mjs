/**
 * Build step: turns the single-page app into one static HTML file per route, so every page
 * has its own title, description, canonical URL and readable content before JavaScript runs.
 * Also writes 404.html, sitemap.xml and robots.txt. Runs after `vite build` and the SSR build.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, PUBLIC_ROUTES, SITE_URL, canonicalUrl } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const hasOgImage = existsSync(join(dist, 'og-image.png'));

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html, selectorRe, value) {
  if (!selectorRe.test(html)) throw new Error(`Template is missing ${selectorRe}`);
  return html.replace(selectorRe, (_m, start) => `${start}${escapeAttr(value)}"`);
}

function buildPage(route, { noindex = false } = {}) {
  const { html, title, description } = render(route);
  if (!title || !description) throw new Error(`No page meta for ${route}`);
  if (!html.includes('<h1')) throw new Error(`No <h1> rendered for ${route}`);

  let page = template;
  page = page.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`);
  page = setMeta(page, /(<meta\s+name="description"\s+content=")[^"]*"/, description);
  page = setMeta(page, /(<meta\s+property="og:title"\s+content=")[^"]*"/, title);
  page = setMeta(page, /(<meta\s+property="og:description"\s+content=")[^"]*"/, description);

  const url = canonicalUrl(route);
  const extra = [
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${escapeAttr(url)}" />`,
    noindex ? '' : `<meta property="og:url" content="${escapeAttr(url)}" />`,
    hasOgImage ? `<meta property="og:image" content="${SITE_URL}/og-image.png" />` : '',
    hasOgImage ? '<meta property="og:image:width" content="1200" />' : '',
    hasOgImage ? '<meta property="og:image:height" content="630" />' : '',
    hasOgImage
      ? '<meta property="og:image:alt" content="PrimePath Loan Solutions: Personal Loan and Home Loan assistance" />'
      : '',
    `<meta name="twitter:card" content="${hasOgImage ? 'summary_large_image' : 'summary'}" />`,
  ]
    .filter(Boolean)
    .map((line) => `    ${line}`)
    .join('\n');
  page = page.replace(/\s*<\/head>/, `\n${extra}\n  </head>`);

  if (!page.includes('<div id="root"></div>')) throw new Error('Template is missing <div id="root"></div>');
  page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return page;
}

const written = [];
for (const route of PUBLIC_ROUTES) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  writeFileSync(join(dist, file), buildPage(route), 'utf8');
  written.push(file);
}

// A top-level 404.html makes Cloudflare Pages return a real 404 status for unknown paths
// (instead of serving the home page with status 200).
writeFileSync(join(dist, '404.html'), buildPage('/404', { noindex: true }), 'utf8');
written.push('404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_ROUTES.map((r) => `  <url><loc>${canonicalUrl(r)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');
written.push('sitemap.xml', 'robots.txt');

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${written.length} files for ${SITE_URL}:\n  ${written.join('\n  ')}`);

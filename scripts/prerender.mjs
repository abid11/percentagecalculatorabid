// Build-time prerender: writes dist/<route>/index.html with full static
// content inside #root so crawlers/no-JS visitors see the real page.
// React replaces #root content on mount (createRoot), so no duplication.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { render } from '../dist-server/entry-server.js';

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const origin = urls[0].origin;
const unesc = s => s.replace(/\\'/g, "'").replace(/\\\\/g, '\\');

// Article meta from data file(s)
const articles = {};
for (const f of ["src/data/articlesPart1.ts", "src/data/articlesPart2.ts"]) {
  const dataSrc = readFileSync(f, 'utf8');
  for (const m of dataSrc.matchAll(/slug:\s*'([^']+)',\s*\n\s*title:\s*'(?:[^'\\]|\\.)*',\s*\n\s*metaTitle:\s*'((?:[^'\\]|\\.)*)',\s*\n\s*metaDescription:\s*\n?\s*'((?:[^'\\]|\\.)*)'/g)) {
    articles[m[1]] = [unesc(m[2]) + " \u2014 Percentage Calculator", unesc(m[3])];
  }
}
// Tool-page meta (non-blog sitemap routes), if any
const toolMeta = {};
// (none)
const staticMeta = {
  "/blog": [
    "Percentage Guides & Articles — Percentage Calculator",
    "Read 10 practical, step-by-step guides on calculating percentages, discounts, tax, tips, percentage change vs. difference, and fraction conversions."
  ],
  "/about": [
    "About — Percentage Calculator",
    "Learn about Percentage Calculator: a fast, free, client-side percentage tool built for clarity, accuracy, step-by-step math explanations, and privacy."
  ],
  "/privacy": [
    "Privacy Policy — Percentage Calculator",
    "Learn how Percentage Calculator handles privacy, browser localStorage history, cookies, future AdSense placeholders, and affiliate link disclosures."
  ],
  "/contact": [
    "Contact — Percentage Calculator",
    "Contact Percentage Calculator with feedback, formula questions, or guide suggestions using our simple email form."
  ]
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let count = 0;
for (const u of urls) {
  const path = u.pathname === '/' ? '/' : u.pathname.replace(/\/$/, '');
  let html = template;
  const slug = path.startsWith('/blog/') ? path.slice(6) : null;
  const meta = slug && articles[slug] ? articles[slug] : (toolMeta[path] || staticMeta[path]);
  if (!meta && path !== '/') console.warn('WARN no meta for', path);
  if (meta) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta[0])}</title>`);
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(meta[0])}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
    html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(meta[0])}$2`);
    html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
  }
  const canonical = origin + (path === '/' ? '/' : path);
  if (/<link rel="canonical"/.test(html)) html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
  else html = html.replace('</head>', `<link rel="canonical" href="${canonical}" /></head>`);
  if (/<meta\s+property="og:url"/.test(html)) html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${canonical}$2`);
  else html = html.replace('</head>', `<meta property="og:url" content="${canonical}" /></head>`);
  const appHtml = render(path);
  if (!/<div id="root"><\/div>/.test(html)) throw new Error('root div not found in template');
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const outFile = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);
  count++;
  console.log('prerendered', path, appHtml.length, 'chars');
}
console.log(`prerender done: ${count} routes`);

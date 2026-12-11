/**
 * Runs after `vite build` and `vite build --ssr src/entry-server.tsx` (see package.json "build").
 *
 * For every real URL on the site it writes dist/<path>/index.html containing:
 *  - that page's own <title>, meta description, canonical, Open Graph / Twitter tags and JSON-LD;
 *  - the page body itself, server-rendered from the React app (dist-ssr/entry-server.js), which the
 *    client then hydrates. Crawlers that do not run JavaScript (GPTBot, ClaudeBot, PerplexityBot…)
 *    therefore see the full content, and first paint no longer waits for the JS bundle.
 *
 * It also generates sitemap.xml (lastmod = git date of each page's source files), 404.html
 * (noindex), llms.txt / llms-full.txt, and checks that vercel.json carries every redirect.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { getAllPaths, getMetaForPath, REDIRECTS, type RouteMeta } from '../src/seo/routeMeta';
import { SITE_URL, SITE_NAME, SITE_PHONE_DISPLAY, SITE_EMAIL, absUrl } from '../src/seo/siteConfig';
import { TOUR_PACKAGES } from '../src/data/packages';
import { DESTINATIONS } from '../src/data/destinations';
import { ALL_OFFERS } from '../src/data/offers';
import { BLOG_POSTS } from '../src/data/blogs';
import { ALL_FAQS } from '../src/data/faqs';
import { LANDING_PAGES } from '../src/data/landingPages';
import { OG_LOCALE, HTML_LANG, alternatesFor } from '../src/seo/hreflang';

const DIST = path.resolve('dist');
const { render: renderApp } = (await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)) as {
  render: (url: string) => string;
};
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------- 0. vercel.json must serve every redirect as a real 301 ---------- */
const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8')) as {
  redirects?: { source: string; destination: string }[];
};
const missing = Object.entries(REDIRECTS).filter(
  ([from, to]) => !vercel.redirects?.some(r => r.source === from && r.destination === to)
);
if (missing.length) {
  throw new Error(
    `[seo] vercel.json is missing these redirects from src/seo/routeMeta.ts REDIRECTS:\n${missing
      .map(([f, t]) => `  ${f} -> ${t}`)
      .join('\n')}`
  );
}

/* ---------- lastmod from git history ---------- */
const gitDateCache = new Map<string, string | undefined>();
const gitDate = (files: string[]): string | undefined => {
  const key = files.join('|');
  if (!gitDateCache.has(key)) {
    let out: string | undefined;
    try {
      out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim() || undefined;
    } catch {
      out = undefined;
    }
    gitDateCache.set(key, out);
  }
  return gitDateCache.get(key);
};
// Hosts like Vercel often build without git history: fall back to the dates in the committed
// public/sitemap.xml (written by the last local build), and only then to today.
const committedLastmod = new Map<string, string>(
  fs.existsSync('public/sitemap.xml')
    ? [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(
        m => [m[1], m[2]] as [string, string]
      )
    : []
);
const today = new Date().toISOString().slice(0, 10);
const lastmodFor = (m: RouteMeta): string =>
  m.lastmod ||
  (m.sourceFiles && gitDate(m.sourceFiles)) ||
  committedLastmod.get(`${SITE_URL}${m.canonicalPath === '/' ? '/' : m.canonicalPath}`) ||
  gitDate(['src']) ||
  today;

/* ---------- HTML ---------- */
const seoBlock = (m: RouteMeta): string => {
  const canonical = absUrl(m.canonicalPath);
  const robots = m.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(m.noindex ? [] : [`<link rel="canonical" href="${canonical}" />`]),
    ...m.alternates.map(a => `<link rel="alternate" hreflang="${a.hreflang}" href="${absUrl(a.path)}" />`),
    ...(m.preloadImage ? [`<link rel="preload" as="image" href="${esc(m.preloadImage)}" fetchpriority="high" />`] : []),
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:type" content="${m.ogType}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${esc(m.ogImage)}" />`,
    `<meta property="og:image:alt" content="${esc(m.h1)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[m.lang]}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(m.ogImage)}" />`
  ].join('\n    ');
};

const jsonLdBlock = (m: RouteMeta): string =>
  m.jsonLd
    .map(o => `<script type="application/ld+json" data-seo="route">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');

// Replacements use functions, not strings: in a replacement string "$$", "$&", "$'" and "$`" are special
// patterns, which silently corrupted content containing "$" (e.g. "$$$" became "$$", "US$" text could break).
const render = (m: RouteMeta, appHtml: string): string =>
  template
    .replace('<html lang="en-IN">', () => `<html lang="${HTML_LANG[m.lang]}">`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => `<!--seo:start-->\n    ${seoBlock(m)}\n    <!--seo:end-->`)
    // No structured data on error pages
    .replace('<!--seo:jsonld-->', () => (m.noindex ? '' : jsonLdBlock(m)))
    .replace('<!--seo:noscript-->', '')
    // Real page content in the HTML, hydrated by src/main.tsx
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

const write = (urlPath: string, html: string) => {
  const target = urlPath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, urlPath, 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
};

/* 1. One prerendered HTML file per real URL */
const paths = getAllPaths();
const metas = paths.map(getMetaForPath);
metas.forEach(m => write(m.path, render(m, renderApp(m.path))));

/* 2. Fallback stubs for redirected URLs (vercel.json serves the real 301 first) */
Object.entries(REDIRECTS).forEach(([from, to]) => {
  const target = absUrl(to);
  write(
    from,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title><meta name="robots" content="noindex"><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">Continue</a></body></html>`
  );
});

/* 3. 404 page (noindex, no structured data). Vercel serves it with a real 404 status. */
fs.writeFileSync(path.join(DIST, '404.html'), render(getMetaForPath('/__404__'), renderApp('/__404__')));

/* 4. sitemap.xml: only canonical, indexable URLs */
const urls = metas
  .filter(m => m.inSitemap && !m.noindex)
  .map(m => {
    // Language alternates: the same groups as the hreflang <link> tags in each page head
    const alts = alternatesFor(m.canonicalPath)
      .map(a => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${absUrl(a.path)}" />`)
      .join('');
    return `  <url>\n    <loc>${SITE_URL}${m.canonicalPath === '/' ? '/' : m.canonicalPath}</loc>\n    <lastmod>${lastmodFor(m)}</lastmod>${alts}\n  </url>`;
  })
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.resolve('public/sitemap.xml'), sitemap); // keep the committed copy in sync

/* 5. llms.txt (link index) and llms-full.txt (plain-text content) for AI assistants */
const link = (name: string, p: string, note?: string) => `- [${name}](${absUrl(p)})${note ? `: ${note}` : ''}`;
const llms = [
  `# ${SITE_NAME}`,
  '',
  '> India tour and travel agency offering private, chauffeur-driven Rajasthan tours, Golden Triangle tours (Delhi, Agra, Jaipur), Taj Mahal sunrise trips and same-day tours from Delhi, with verified hotels and licensed monument guides.',
  '',
  `Phone / WhatsApp: ${SITE_PHONE_DISPLAY}. Email: ${SITE_EMAIL}. Website: ${SITE_URL}/`,
  '',
  '## Tour listings',
  link('All tour packages', '/tour-packages'),
  link('Rajasthan tours', '/rajasthan-tours', 'Jaipur, Jodhpur, Udaipur, Jaisalmer, Ranthambore'),
  link('Golden Triangle tours', '/golden-triangle-tour', 'Delhi, Agra, Jaipur, with Udaipur or Varanasi extensions'),
  link('Agra & Taj Mahal tours', '/agra-tour-packages'),
  link('Delhi sightseeing tours', '/delhi-tour-packages'),
  link('Same-day tours from Delhi', '/same-day-tours'),
  '',
  '## Tour packages',
  ...TOUR_PACKAGES.map(p => link(p.title, `/tour-packages/${p.slug}`, `${p.duration}, ${p.destination}`)),
  '',
  '## Private cab routes and car with driver',
  ...LANDING_PAGES.filter(p => p.kind === 'cab' && (p.lang ?? 'en') === 'en').map(p => link(p.h1, `/${p.slug}`, p.intro.split('. ')[0])),
  '',
  '## Tour guides by region',
  ...LANDING_PAGES.filter(p => p.kind === 'tour' && (p.lang ?? 'en') === 'en').map(p => link(p.h1, `/${p.slug}`, p.intro.split('. ')[0])),
  '',
  '## En français',
  ...LANDING_PAGES.filter(p => p.lang === 'fr').map(p => link(p.h1, `/${p.slug}`)),
  '',
  '## Auf Deutsch',
  ...LANDING_PAGES.filter(p => p.lang === 'de').map(p => link(p.h1, `/${p.slug}`)),
  '',
  '## Destinations',
  ...DESTINATIONS.map(d => link(d.name, `/destinations/${d.slug}`, d.tagline)),
  '',
  '## Offers',
  link('All offers', '/offers'),
  ...ALL_OFFERS.map(o => link(o.title, `/offers/${o.slug}`, o.duration)),
  '',
  '## Travel guides',
  ...BLOG_POSTS.map(b => link(b.title, `/travel-blog/${b.slug}`)),
  link('Travel FAQs', '/travel-faqs'),
  '',
  '## Company',
  link('About us', '/about-us'),
  link('Contact', '/contact'),
  link('Cancellation policy', '/cancellation-policy'),
  link('Terms and conditions', '/terms-and-conditions'),
  '',
  '## Optional',
  link('Full text of tours, guides and FAQs', '/llms-full.txt'),
  ''
].join('\n');
fs.writeFileSync(path.join(DIST, 'llms.txt'), llms);

const full = [
  `# ${SITE_NAME}: full content`,
  '',
  ...TOUR_PACKAGES.flatMap(p => [
    `## ${p.title}`,
    `URL: ${absUrl(`/tour-packages/${p.slug}`)}`,
    `Duration: ${p.duration}. Route: ${p.destination}. Best time: ${p.bestTimeToVisit}.`,
    '',
    p.overview,
    '',
    ...p.itinerary.map(d => `- Day ${d.day}: ${d.title}. ${d.description}`),
    '',
    `Included: ${p.inclusions.join('; ')}.`,
    `Not included: ${p.exclusions.join('; ')}.`,
    ''
  ]),
  ...BLOG_POSTS.flatMap(b => [`## ${b.title}`, `URL: ${absUrl(`/travel-blog/${b.slug}`)}`, '', b.content.trim(), '']),
  '## Travel FAQs',
  ...ALL_FAQS.flatMap(f => [`### ${f.question}`, f.answer, '']),
  ''
].join('\n');
fs.writeFileSync(path.join(DIST, 'llms-full.txt'), full);

console.log(
  `[seo] prerendered ${metas.length} pages, ${Object.keys(REDIRECTS).length} redirects, sitemap with ${
    sitemap.split('<url>').length - 1
  } URLs (${TOUR_PACKAGES.length} packages), llms.txt + llms-full.txt`
);

/**
 * Tells Bing, Yandex, Seznam, Naver etc. (via IndexNow) that the site's URLs changed.
 * Run after a deploy has gone live:  npm run indexnow
 * Google does not use IndexNow; it reads sitemap.xml.
 */
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../src/seo/siteConfig';

const keyFile = fs.readdirSync('public').find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('IndexNow key file (public/<32 hex chars>.txt) not found');
const key = keyFile.replace('.txt', '');

const sitemap = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation: `${SITE_URL}/${keyFile}`, urlList })
});
console.log(`[indexnow] submitted ${urlList.length} URLs: HTTP ${res.status} ${res.statusText}`);

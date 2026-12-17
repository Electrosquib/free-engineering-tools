// Submits every URL in dist/sitemap.xml to IndexNow (Bing, Yandex and other
// participating engines). Run after each deploy:  node scripts/indexnow.mjs
import { readFileSync, readdirSync } from 'node:fs';

const HOST = 'freeengineeringtools.com';
const keyFile = readdirSync('dist').find(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('No IndexNow key file (32 hex chars + .txt) found in dist/');
const key = keyFile.replace(/\.txt$/, '');
const urls = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (!urls.length) throw new Error('No URLs found in dist/sitemap.xml — run npm run build first');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URLs`);
if (!res.ok) process.exit(1);

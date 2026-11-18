// Prévient Bing (et les moteurs IndexNow : Yandex, Seznam, Naver…) que les pages du site ont changé.
// À lancer après chaque mise en ligne sur OVH : npm run indexnow
// La clé est publique par conception : le fichier public/3cc2d152daa3ac034ea4346076a79cdd.txt prouve que le site nous appartient.
import { readFileSync } from 'node:fs';

const HOST = 'www.brunierobadia.com';
const KEY = '3cc2d152daa3ac034ea4346076a79cdd';
const xml = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
urlList.push('https://' + HOST + '/llms.txt', 'https://' + HOST + '/llms-full.txt');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList }),
});
console.log('IndexNow', res.status, res.statusText, '·', urlList.length, 'adresses envoyées');
// 200 ou 202 = reçu. 403 = clé introuvable en ligne (site pas encore à jour sur OVH).

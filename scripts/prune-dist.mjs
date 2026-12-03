// Après le build : retire de dist/ les originaux d'images que le site n'utilise pas
// (un .jpg / .png / .gif dont la version .webp existe, et que rien ne référence).
// Le dossier public/ n'est pas touché : seuls les fichiers envoyés sur OVH s'allègent.
import { readdirSync, readFileSync, statSync, existsSync, unlinkSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const DIST = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(DIST);
const TEXT = ['.html', '.xml', '.txt', '.css', '.js', '.mjs', '.json', '.webmanifest', '.svg'];
const corpus = files.filter((f) => TEXT.includes(extname(f)) || basename(f) === '.htaccess').map((f) => readFileSync(f, 'utf8')).join('\n');

let n = 0, bytes = 0;
for (const f of files) {
  const ext = extname(f).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.gif'].includes(ext)) continue;
  if (!existsSync(f.slice(0, -ext.length) + '.webp')) continue;   // pas de remplaçant : on garde
  if (corpus.includes(basename(f))) continue;                     // référencé quelque part : on garde
  bytes += statSync(f).size; unlinkSync(f); n++;
}
// logos clients : le site affiche leur version normalisée (/logos/norm/), jamais l'original ; un original
// que rien ne référence n'est pas envoyé
const normMap = JSON.parse(readFileSync('src/data/logoNorm.json', 'utf8'));
for (const src of Object.keys(normMap)) {
  const f = join(DIST, src);
  if (!existsSync(f) || corpus.includes(basename(f))) continue;
  bytes += statSync(f).size; unlinkSync(f); n++;
}
console.log(`prune-dist : ${n} originaux retirés, ${(bytes / 1e6).toFixed(1)} Mo gagnés`);

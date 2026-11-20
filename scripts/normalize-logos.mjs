// Normalise les logos clients pour qu'ils aient tous le même poids visuel sur le site.
// Pour chaque logo de src/data/clientLogos.json :
//  1. rendu en image (les SVG à haute densité), recadré au plus près du dessin (marges retirées) ;
//  2. enregistré en WebP dans public/logos/norm/ (fond transparent conservé) ;
//  3. mesure de sa « densité d'encre » (part de l'image réellement dessinée) et de ses proportions.
// Les mesures vont dans src/data/logoNorm.json ; src/lib/logoSize.js en tire la hauteur d'affichage de chaque logo.
// À relancer après tout ajout ou remplacement de logo : node scripts/normalize-logos.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const logos = JSON.parse(fs.readFileSync(path.join(root, 'src/data/clientLogos.json'), 'utf8'));
const outDir = path.join(root, 'public/logos/norm');
fs.mkdirSync(outDir, { recursive: true });

const H = 160;                      // hauteur de travail des images normalisées
const out = {};
const seen = new Map();
for (const [key, { src }] of Object.entries(logos)) {
  if (seen.has(src)) { out[src] = seen.get(src); continue; }
  const file = path.join(root, 'public', src);
  if (!fs.existsSync(file)) { console.warn('absent :', key, src); continue; }
  const isSvg = src.endsWith('.svg');
  // SVG : densité choisie pour un rendu d'environ 1600 px de large (net, sans dépasser la mémoire)
  let density = 72;
  if (isSvg) { const m = await sharp(file, { density: 72 }).metadata(); density = Math.max(24, Math.min(1200, Math.round(72 * 1600 / Math.max(m.width || 1, m.height || 1)))); }
  let img = sharp(file, isSvg ? { density, limitInputPixels: false } : { limitInputPixels: false }).ensureAlpha();
  // fond blanc opaque (images sans transparence, hors logos blancs) : rendu transparent pour le recadrage et la mesure
  const meta = await sharp(file, isSvg ? { density: 72 } : {}).metadata();
  const opaqueBg = !isSvg && !meta.hasAlpha && !logos[key].dark;
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.from(data);
  if (opaqueBg) for (let i = 0; i < px.length; i += 4) {
    if (px[i] > 245 && px[i + 1] > 245 && px[i + 2] > 245) px[i + 3] = 0;
  }
  const trimmed = await sharp(px, { raw: info, limitInputPixels: false }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).toBuffer({ resolveWithObject: true });
  const tw = trimmed.info.width, th = trimmed.info.height;
  const scale = Math.min(H / th, 900 / tw);
  const w = Math.max(1, Math.round(tw * scale)), h = Math.max(1, Math.round(th * scale));
  const resized = sharp(trimmed.data, { raw: trimmed.info, limitInputPixels: false }).resize(w, h);
  const name = src.replace(/^\/logos\//, '').replace(/[/.]/g, '-') + '.webp';
  await resized.clone().webp({ quality: 88, alphaQuality: 90 }).toFile(path.join(outDir, name));
  // densité d'encre : pixels réellement dessinés / surface du cadre
  const raw = await resized.clone().raw().toBuffer();
  let ink = 0;
  for (let i = 3; i < raw.length; i += 4) if (raw[i] > 40) ink++;
  const entry = { src: '/logos/norm/' + name, w, h, cov: +(ink / (w * h)).toFixed(3) };
  out[src] = entry; seen.set(src, entry);
}
fs.writeFileSync(path.join(root, 'src/data/logoNorm.json'), JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, 'logos normalisés');

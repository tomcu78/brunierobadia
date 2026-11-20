// Taille d'affichage d'un logo pour un poids visuel égal (voir scripts/normalize-logos.mjs).
// Un logo large et fin (un nom écrit) doit être plus bas qu'un logo carré et plein (un emblème) pour paraître
// aussi gros : on égalise une « surface perçue » = largeur × hauteur × densité d'encre atténuée.
import norm from '../data/logoNorm.json';
// réglage manuel, logo par logo, après contrôle à l'œil (1 = taille calculée ; 1.2 = 20 % plus grand)
import tune from '../data/logoTune.json';

// base : hauteur (en unités du site) d'un logo carré de densité moyenne
export function logoSize(src, base = 30) {
  const n = norm[src];
  if (!n) return null;
  const ratio = n.w / n.h;
  const dens = Math.min(0.9, Math.max(0.12, n.cov));
  // même surface pour tous (largeur × hauteur constante), corrigée par la densité : un logo plein (pomme Apple)
  // paraît plus lourd, il est un peu réduit ; un logo fin (nom en lettres déliées) un peu agrandi
  let h = (base / Math.sqrt(ratio)) * Math.pow(0.45 / dens, 0.25);
  h = Math.min(h, base * 1.5);                            // un emblème ne devient pas énorme
  if (h * ratio > base * 3.4) h = (base * 3.4) / ratio;   // un nom très long ne s'étale pas
  h = Math.max(h, base * 0.3);
  h *= tune[src] || 1;
  return { src: n.src, w: n.w, h: n.h, size: +h.toFixed(1) };
}
